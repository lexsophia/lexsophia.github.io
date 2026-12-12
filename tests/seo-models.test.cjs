const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const raw = require('../assets/lexsophia-toeic-raw.js');
const planner = require('../study-planner/model.js');

function body(slug) {
  return readFileSync(path.join(__dirname, '..', slug, 'index.html'), 'utf8').split('<body')[1];
}

test('TOEIC static score table and guide examples match the shared conversion model', () => {
  const page = body('toeic-score-calculator');
  const rows = [...page.matchAll(/<tr data-target="(\d+)">(.+?)<\/tr>/g)];
  assert.deepEqual(rows.map(r => Number(r[1])), [500,600,730,800,860,900]);
  for (const [,target,row] of rows) {
    const { lRaw, rRaw } = raw.exampleForTarget(Number(target));
    const counts = [...row.matchAll(/<td>(\d+)問<\/td>/g)].map(m => Number(m[1]));
    assert.deepEqual(counts, [lRaw+rRaw,lRaw,rRaw], target);
  }
  for (const [slug, target] of [['toeic-score-calculator',600], ['toeic-no-score-es',600], ['toeic-730-guide',730]]) {
    const { lRaw, rRaw } = raw.exampleForTarget(target);
    assert.ok(body(slug).includes(`Listening ${lRaw}問＋Reading ${rRaw}問の合計${lRaw+rRaw}問`), slug);
  }
});

test('published study-hour examples use the planner estimates', () => {
  const page = body('toeic-study-hours');
  for (const [from,to] of [[400,600],[600,730],[730,860],[860,900]]) {
    assert.match(page, new RegExp(from+'点 → '+to+'点[^<]*</strong>：約'+planner.hours(from,to)+'時間'));
  }
  for (const [slug,from,to] of [['toeic-500-600-gap',500,600],['toeic-600-700-gap',600,700],['toeic-730-guide',600,730]]) {
    assert.ok(body(slug).includes('仮定では'+planner.hours(from,to)+'時間'),slug);
  }
});

test('IELTS raw conversion, reference table and Band 6.5 guidance agree', () => {
  const page = body('ielts/band-calculator');
  const api = {};
  const functions = page.match(/function rawTo(?:Reading|Listening)Band\([^)]*\)\{[\s\S]*?\n  \}/g);
  assert.equal(functions.length,2);
  vm.runInNewContext(functions.join('\n'),api);
  function range(convert,band) {
    const counts = Array.from({length:41},(_,i)=>i).filter(n=>convert(n)===band);
    return (counts.length === 1 ? counts[0] : counts[0]+'〜'+counts.at(-1))+'問';
  }
  for (let band=5;band<=8.5;band+=0.5) {
    const l = range(api.rawToListeningBand,band);
    const r = range(n=>api.rawToReadingBand(n,'academic'),band);
    const g = range(n=>api.rawToReadingBand(n,'general'),band);
    assert.ok(page.includes(`<strong>${band.toFixed(1)}</strong></td><td>${l}</td><td>${r}</td><td>${g}</td>`));
    if (band === 6.5) {
      for (const slug of ['ielts/band-calculator','ielts/band-65-guide','ielts/target-scores']) {
        const copy = body(slug).replace(/\s/g,'');
        assert.ok(copy.includes('Listening'+l) || copy.includes('Listeningは'+l),slug);
        assert.ok(copy.includes('AcademicReading'+r) || copy.includes('AcademicReadingは'+r),slug);
      }
    }
  }
});
