const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {execFileSync} = require('node:child_process');
const read = file => fs.readFileSync(require.resolve('../'+file),'utf8');

test('ETS total comparison covers 0–120 exactly once with all 11 thresholds', () => {
  const page = read('toefl-score-converter/index.html');
  const rows = [...page.matchAll(/<tr><td>(\d+)〜(\d+)<\/td><td>([\d.]+)<\/td>/g)].reverse();
  const bounds = [0,12,24,34,44,58,72,86,95,107,114,121];
  assert.equal(rows.length,11);
  rows.forEach(([,min,max,band],i) => {
    assert.deepEqual([+min,+max,+band],[bounds[i],bounds[i+1]-1,1+i/2]);
  });
});

test('IP practice includes four complete units with no repeated questions or shared passages across units', () => {
  execFileSync(process.execPath,[require.resolve('../scripts/build-ip-mock.cjs'),'--check']);
  const {units} = JSON.parse(read('toeic-ip-mock/questions.json'));
  assert.deepEqual(units.map(unit => [1,2,3,4,5,6,7].map(n=>unit.filter(q=>q.part===n).length)),
    [[3,4,9,9,0,0,0],[0,5,9,6,0,0,0],[0,0,0,0,5,4,16],[0,0,0,0,7,4,9]]);
  assert.equal(new Set(units.flat().map(q=>q.id)).size,90);
  const seen = new Set();
  for (const unit of units) {
    for (const q of unit) {
      if (q.part <= 4) assert.ok(q.audio.length);
      assert.ok(!seen.has(q.audioId || q.passageId));
    }
    for (const q of unit) if (q.audioId || q.passageId) seen.add(q.audioId || q.passageId);
  }
});

test('public admissions distinguish submission, grade, date, and pass requirements', () => {
  const {entries,assess} = vm.runInNewContext(['score-gap/programs-2027.js','admissions/additions.js','admissions/criteria.js'].map(read).join('\n')+'\n;({entries,assess})');
  const rank = (name,grade,total,taken='2025-04-01',passResult='不合格') =>
    assess(entries.find(p=>p.name.startsWith(name)),'cse',total,[],{grade,taken,passResult}).rank;
  for (const [grade,min] of [['3級',1400],['準2級',1400],['準2級プラス',1550],['2級',1728],['準1級',1980],['1級',2304]]) {
    assert.equal(rank('東京都立',grade,min),0);
    assert.equal(rank('東京都立',grade,min-1),1);
    assert.equal(rank('東京都立',grade,min,'2024-03-31'),3);
  }
  assert.equal(rank('岡山','1級',2600),0);
  assert.equal(rank('岡山','準1級',2600),3);
  assert.equal(rank('岡山','1級',2600,'2025-03-31'),3);
  assert.equal(rank('広島','準1級',2400),3);
  assert.equal(rank('広島','準1級',2400,'2025-04-01','合格'),0);
});
