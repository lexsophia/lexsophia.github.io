const {test} = require('node:test');
const assert = require('node:assert/strict');
const {summarize,bests,goalWeek,csv} = require('../dashboard/reports.js');

const day='2027-01-03'; // Sunday
const rows = new Map([
  ['2026-12-27',[{exam:'toeic',detail:'private'}]],
  ['2026-12-28',[{exam:'time'}]],
  ['2026-12-29',[{exam:'toeic'},{exam:'teap'}]],
  ['2027-01-03',[{exam:'toeic'}]],
  ['2027-01-04',[{exam:'toeic'}]]
]);
const data = {
  '2026-12-27':{manual:[{category:'other',minutes:80}],parts:{5:{correct:8,total:10}}},
  '2026-12-28':{manual:[{category:'other',minutes:20}]},
  '2026-12-29':{parts:{5:{correct:2,total:2}}},
  '2027-01-03':{auto:{reading:90},parts:{5:{correct:4,total:8}}},
  '2027-01-04':{manual:[{category:'other',minutes:100}],parts:{5:{correct:8,total:20}}}
};
test('rolling week isolates earlier dates, counts time-only days and weights questions',()=>{
  const r=summarize(rows,data,day);
  assert.deepEqual(r,{start:'2026-12-28',end:day,days:3,sessions:3,seconds:1290,parts:{5:{correct:6,total:10}}});
  assert.equal(summarize(rows,data,'2026-12-27').sessions,1);
  assert.equal(summarize(new Map(),{},day).days,0);
});
test('personal best streak crosses Monday, weekly records reset Monday and exclude future data',()=>{
  assert.deepEqual(bests(rows,data,day),{longest:3,most:3,questions:10});
  assert.deepEqual(bests(new Map(),{},day),{longest:0,most:0,questions:0});
});
test('weekly plan respects historic budgets, start, weekend and exam boundaries',()=>{
  const plan={start:'2026-12-29',exam:day,week:20,weekend:50,previousBudgets:{'2026-12-29':10}};
  assert.deepEqual(goalWeek(plan,data,day),{start:'2026-12-28',end:day,target:120,minutes:0});
  const full = {...plan,start:'2026-12-28',exam:'2027-01-04'};
  assert.equal(goalWeek(full,data,'2026-12-30').minutes,20);
  assert.equal(goalWeek(full,data,day).minutes,21);
  assert.equal(goalWeek(full,data,day).target,190);
});
test('CSV only includes aggregate fields and omits shared time for exam filters',()=>{
  const out=csv(rows,data,true);
  assert.ok(out.includes('2026-12-28,0,1200'));
  assert.ok(!out.includes('private'));
  assert.equal(csv(rows,data,false).split('\r\n')[1],'2026-12-27,1');
});
