const test = require('node:test');
const assert = require('node:assert/strict');
const bank = require('../vocab/bank.js');
const engine = require('../vocab/engine.js');

function play(mode, seed, hits, ms = 1000, nationalNorm = null) {
  const game = engine.create({ mode, seed, nationalNorm });
  const turns = [];
  const items = [];
  for (let q; (q = game.next());) {
    const item = bank.find(x => x.prompt === q.prompt);
    turns.push(q);
    items.push(item);
    game.answer(q.turn, q.turn <= hits ? q.choices.indexOf(item.key) : null, ms);
  }
  assert.equal(new Set(items.map(x => x.word)).size, 30);
  const result = game.result();
  assert.equal(result.correct, hits);
  assert.equal(result.review.length, 30 - hits);
  for (const [skill, stats] of Object.entries(result.bySkill)) assert.equal(stats.total, skill === 'meaning' ? 22 : 2);
  return { result, turns, items };
}

test('unique vocabulary, complete skill × level cells and unambiguous option keys', () => {
  for (const field of ['id','word','prompt']) assert.equal(new Set(bank.map(x => x[field])).size, 1000);
  const counts = {};
  for (const q of bank) {
    const cell = q.skill + q.level;
    counts[cell] = (counts[cell] || 0) + 1;
    assert.equal(q.others.length, 3);
    assert.equal(new Set([q.key, ...q.others]).size, 4);
    assert.ok(q.prompt && q.key && q.others.every(Boolean));
    if (q.skill === 'collocation') assert.ok(q.prompt.includes('___'));
  }
  assert.equal(Object.keys(counts).length, 25);
  for (const [cell, n] of Object.entries(counts)) assert.equal(n, cell.startsWith('meaning') ? 176 : 6);
});

test('turns are stable, answers stay hidden, invalid or duplicate submissions cannot advance', () => {
  const game = engine.create();
  const q = game.next();
  assert.equal(game.result(), null);
  assert.ok(!('key' in q || 'id' in q));
  q.choices.length = 0;
  assert.equal(game.next().choices.length, 4);
  for (const bad of [undefined, '1', -1, 4, 1.5]) assert.throws(() => game.answer(1, bad));
  assert.throws(() => game.answer(1, 0, -1));
  const item = bank.find(x => x.prompt === q.prompt);
  game.answer(1, game.next().choices.indexOf(item.others[0]));
  game.next();
  assert.throws(() => game.answer(1, 0));
  for (let i = 2; i <= 30; i++) game.answer(game.next().turn, null);
  const r = game.result();
  assert.equal(r.wrong, 1);
  assert.equal(r.unknown, 29);
  assert.equal(r.review[0].answer, item.key);
  assert.equal(r.review[0].selected, item.others[0]);
  assert.equal(r.elapsedMs, null);
  assert.equal(game.next(), null);
});

test('adaptive difficulty follows responses, with anchors and bounded estimates', () => {
  for (let n = 0; n <= 30; n++) {
    const { result: r } = play('adaptive', String(n), n);
    assert.ok(r.byLevel.every(b => b.total > 0));
    assert.ok(r.modelRange90[0] >= 0 && r.modelRange90[1] <= 100);
  }
  const high = play('adaptive','x',30);
  const low = play('adaptive','x',0);
  assert.ok(high.items[1].level > low.items[1].level);
  assert.ok(high.result.score >= 95 && low.result.score <= 5);
  assert.throws(() => engine.compare(high.result, low.result));
});

test('challenge uses identical questions and choices, six per level, accuracy before speed', () => {
  const a = play('challenge','group',21,500);
  const b = play('challenge','group',20,100);
  assert.deepEqual(a.turns,b.turns);
  assert.ok(a.result.byLevel.every(x => x.total === 6));
  assert.equal(engine.compare(a.result,b.result), 1);
  assert.equal(engine.compare(a.result,play('challenge','group',21,400).result), -1);
  assert.equal(engine.compare(a.result,play('challenge','group',21,null).result), 0);
  assert.throws(() => engine.compare(a.result,play('challenge','other',21).result));
});

test('experimental vocabulary and synthetic deviation do not imply national data', () => {
  for (const mode of ['adaptive', 'challenge']) {
    const low = play(mode, 'range', 0).result;
    assert.equal(low.vocabulary, null);
    assert.equal(low.referenceDeviation, null);
    const mid = play(mode, 'range', 16).result;
    const high = play(mode, 'range', 30).result;
    assert.equal(mid.nationalDeviation, null);
    assert.equal(mid.estimateStatus, 'model-only');
    assert.ok(mid.referenceDeviation.value < high.referenceDeviation.value);
    assert.ok(mid.vocabulary.estimate < high.vocabulary.estimate);
    assert.equal(high.vocabulary.limit, 'upper');
    assert.equal(mid.vocabulary.estimate % 500, 0);
    const [lo, hi] = mid.vocabulary.range;
    assert.ok(lo <= mid.vocabulary.estimate && hi >= mid.vocabulary.estimate);
  }
});

test('national deviation requires matching scale and keeps provenance', () => {
  const norm = { version: engine.version, mode: 'adaptive', metric: 'score',
    representativeJapan: true, mean: 50, sd: 10, sampleSize: 500,
    population: 'test only', asOf: '2026-12-14', source: 'synthetic fixture' };
  const r = play('adaptive', 'norm', 18, 1000, norm).result;
  assert.equal(r.nationalDeviation.value, r.score);
  assert.equal(r.nationalDeviation.source, norm.source);
  for (const bad of [{ sd: 0 }, { mean: NaN }, { version: 'old' }, { source: '' },
    { representativeJapan: false }, { mode: 'challenge' }, { metric: 'words' }])
    assert.throws(() => engine.create({ nationalNorm: { ...norm, ...bad } }));
});

test('breadth covers every band four times without reusing option pools', () => {
  for (const mode of ['adaptive', 'challenge']) {
    const seen = new Set();
    for (let trial = 0; trial < 20; trial++) {
      const { items, result } = play(mode, 'bands-' + trial, 15);
      const probes = items.filter(q => q.optionGroup);
      assert.equal(probes.length, 20);
      assert.equal(new Set(probes.map(q => q.optionGroup)).size, 20);
      assert.ok(result.vocabulary.byBand.every(b => b.total === 4));
      probes.forEach(q => seen.add(q.word));
    }
    assert.ok(seen.size > 200);
  }
});

test('depth cannot change a fixed vocabulary estimate and guessing differs from skipping', () => {
  function run(depth, wrong) {
    const game = engine.create({ mode: 'challenge', seed: 'separate' });
    for (let q; (q = game.next());) {
      const item = bank.find(x => x.prompt === q.prompt);
      const correct = item.optionGroup ? item.level <= 3 : depth;
      game.answer(q.turn, correct ? q.choices.indexOf(item.key)
        : wrong ? q.choices.indexOf(item.others[0]) : null);
    }
    return game.result();
  }
  const skip = run(false, false);
  assert.deepEqual(skip.vocabulary, run(true, false).vocabulary);
  assert.ok(skip.vocabulary.estimate > run(false, true).vocabulary.estimate);
  const game = engine.create();
  for (let q; (q = game.next());) {
    const item = bank.find(x => x.prompt === q.prompt);
    game.answer(q.turn, item.optionGroup ? null : q.choices.indexOf(item.key));
  }
  assert.equal(game.result().vocabulary, null);
  assert.equal(game.result().estimateStatus, 'insufficient-evidence');
});
