const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { score, schedule, presets, shuffle } = require('../tools/student-core.js');
const { order, parts } = require('../tools/student-bank.js');

test('Common Test scales each section independently without intermediate rounding', () => {
  assert.deepEqual(score(80,60,140,60), {reading:112,listening:36,total:148,max:200,percent:74});
  assert.equal(score(83,71,125,75).total, 157);
  assert.equal(score(1,1,33,17).total, 0.5);
  assert.equal(score(0,100,0,50).percent, 100);
  assert.equal(score(0,0,100,100).percent, 0);
  for (const args of [[1,2,0,0],[101,90,100,100],[90,-1,100,100],[1,2,3.5,4],[NaN,2,3,4],[1,2,3]]) {
    assert.equal(score(...args), null);
  }
});

test('Reading presets reserve five minutes and keep the exam end fixed', () => {
  for (const minutes of presets) {
    const plan = schedule('15:20',minutes);
    assert.equal(plan.rows.length, 8);
    assert.deepEqual(plan.rows[7], {end:'16:35',left:5});
    assert.equal(plan.review, 5);
    assert.equal(plan.finish, '16:40');
  }
  const late = schedule('23:30',Array(8).fill(11));
  assert.equal(late.finish,'翌 00:50');
  assert.equal(late.review,-8);
  assert.equal(schedule('09:00',Array(8).fill(10)).review,0);
  assert.equal(schedule('24:00',presets[0]),null);
  assert.equal(schedule('08:30',[5]),null);
  assert.equal(schedule('08:30',Array(8).fill(0)),null);
});

test('Exercises have distinct prompts, complete answers and explanations', () => {
  for (const bank of [order,parts]) {
    assert.equal(new Set(bank.map(q=>q[0])).size,bank.length);
    assert.ok(bank.every(q=>q.length===3 && q.every(s=>s.trim())));
  }
  assert.equal(order.length,20);
  for (const [,pattern] of order) {
    const words = pattern.split('/');
    assert.ok(words.length>1 && words.every(Boolean));
    const original = [...words];
    assert.deepEqual(shuffle(words).sort(),original.slice().sort());
    assert.deepEqual(words,original);
  }
  const types = new Set(parts.map(q=>q[1]));
  assert.equal(types.size,8);
  for (const type of types) assert.equal(parts.filter(q=>q[1]===type).length,3);
  for (const [prompt] of parts) assert.equal(prompt.match(/\[[^\]]+\]/g)?.length,1);
  const html = fs.readFileSync(require.resolve('../tools/irregular-verbs/index.html'),'utf8');
  const rows = [...html.matchAll(/<tr><td>([^<]+)<\/td>(?:<td>[^<]+<\/td>){3}<\/tr>/g)];
  assert.equal(rows.length,70);
  assert.equal(new Set(rows.map(row=>row[1])).size,70);
});
