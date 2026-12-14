const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const engine = require('../vocab/engine.js');
const records = require('../vocab/records.js');

function run(game, keys = {}) {
  const turns = [];
  for (let q; (q = game.next());) {
    turns.push(q);
    game.answer(q.turn, keys[q.prompt] ? q.choices.indexOf(keys[q.prompt]) : null);
  }
  return {turns, result:game.result()};
}

test('daily sets rotate at midnight in Japan and never issue a 30-item estimate', () => {
  const midnight = Date.parse('2026-12-15T00:00:00+09:00');
  assert.equal(records.today(midnight-1), '2026-12-14');
  assert.equal(records.today(midnight), '2026-12-15');
  const daily = day => run(engine.practice({day}));
  const first = daily('2026-12-14');
  assert.deepEqual(daily('2026-12-14'), first);
  assert.notDeepEqual(first.turns, daily('2026-12-15').turns);
  assert.equal(first.result.total,10);
  assert.equal(first.result.review.length,10);
  assert.equal(first.result.vocabulary, undefined);
  assert.equal(new Set(first.result.review.map(r=>r.word)).size,10);
  assert.ok(first.turns.every(q=>q.choices.length===4));
});

test('retry only incorrect items, clear after correction, preserve original result', () => {
  const original = run(engine.create()).result;
  const misses = original.review.slice(0,4);
  const keys = Object.fromEntries(misses.slice(1).map(m=>[m.prompt,m.answer]));
  const retry = run(engine.practice({ids:misses.map(r=>r.id)}),keys).result;
  assert.equal(retry.total,4);
  assert.equal(retry.correct,3);
  assert.equal(retry.review[0].id,misses[0].id);
  assert.equal(original.review.length,30);
});

test('one daily record per day, best retained, missing days break a streak and storage denial is safe', () => {
  const data = new Map();
  global.localStorage = {getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
  for (const [day, correct] of [['2026-12-10',2],['2026-12-12',8],['2026-12-12',2],['2026-12-13',3]]) {
    records.record({mode:'daily',day,correct});
  }
  const {daily} = records.read();
  assert.equal(daily.length,3);
  assert.equal(daily[1].correct,8);
  assert.equal(records.streak(daily,'2026-12-14'),2);
  assert.equal(records.streak(daily,'2026-12-15'),0);
  records.record({mode:'adaptive',rank:'A',score:76,vocabulary:{estimate:6500},seed:'private'});
  assert.equal(records.read().runs.length,1);
  assert.ok(![...data.values()][0].includes('private'));
  delete global.localStorage;
  assert.equal(records.record({mode:'daily',day:'2026-12-14',correct:9}),false);
  assert.deepEqual(records.read().runs,[]);
});

test('invitation scores require explicit consent and stay in the fragment', () => {
  const res = {mode:'challenge',version:engine.version,seed:'試験 + #1',elapsedMs:30100,rank:'B',correct:20,vocabulary:{estimate:5500}};
  const parse = url => records.parseInvite(url.hash.slice(1),engine.version);
  const plain = new URL(records.challengeURL(res,false));
  const withScore = new URL(records.challengeURL(res,true));
  assert.equal(plain.search,'?mode=challenge');
  assert.equal(withScore.search,plain.search);
  assert.deepEqual(parse(plain),{seed:res.seed});
  assert.equal(engine.compare(res,parse(withScore).opponent),0);
  assert.equal(parse(withScore).opponent.vocabulary.estimate,5500);
  assert.equal(records.parseInvite('v=v2&seed=x&r=[90,0,"A",9000]',engine.version).opponent,undefined);
  assert.equal(records.parseInvite('v=wrong&seed=x',engine.version),null);
  assert.equal(records.parseInvite('mode=challenge&seed=old',engine.version).seed,'old');
});

test('learning analytics exclude answers, scores, invitations and unknown fields', () => {
  const events = [];
  const window = {gtag:(...args)=>events.push(args)};
  vm.runInNewContext(fs.readFileSync(require.resolve('../assets/learning-events.js'),'utf8'),{
    window, location:new URL('https://mylexsophia.com/vocab/?seed=private#secret'),document:{referrer:'https://example.com/?private#secret'}
  });
  window.trackLearning('vocab_progress',{mode:'challenge',milestone:10,answer:'private',score:92,method:'secret'});
  window.trackLearning('private',{});
  assert.equal(events.length,1);
  assert.equal(events[0][2].milestone,10);
  assert.doesNotMatch(JSON.stringify(events),/secret|private|92|seed/);
});
