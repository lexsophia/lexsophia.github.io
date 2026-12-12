const test = require('node:test');
const assert = require('node:assert/strict');
const m = require('../study-planner/model.js');
const plan = { start:'2026-12-28', exam:'2027-01-04', current:600, goal:730,
  week:60, weekend:120, balance:350, focus:5 };

test('study hours prorate 5-point differences across bands', () => {
  assert.equal(m.hours(400,600),420);
  assert.equal(m.hours(600,730),312);
  assert.equal(m.hours(730,860),372);
  assert.equal(m.hours(845,855),32);
  assert.equal(m.hours(900,860),0);
});

test('calendar excludes exam, includes weekends and leap day', () => {
  assert.deepEqual(m.summary(plan,plan.start), {need:312,minutes:540,count:7});
  assert.deepEqual(m.summary({...plan,week:0},plan.start), {need:312,minutes:240,count:2});
  assert.equal(m.summary(plan,'2027-01-03').minutes,120);
  assert.equal(m.schedule(plan,plan.exam),null);
  assert.equal(m.offset('2028-02-28',1),'2028-02-29');
  assert.equal(m.schedule({...plan,week:0},plan.start).tasks.length,0);
});

test('reject invalid local records and impossible section scores', () => {
  assert.ok(m.valid(plan));
  assert.ok(m.valid({...plan,current:10,balance:5}));
  for (const patch of [{balance:100},{focus:8},{week:-1},{exam:'2027-02-29'},{exam:plan.start},{goal:731}]) {
    assert.ok(!m.valid({...plan,...patch}));
  }
});

test('per-day assignments conserve minutes in all phases and target the weaker skill', () => {
  const long = {...plan,exam:'2027-04-01'};
  for (const date of [long.start,'2027-03-01','2027-03-31']) {
    for (let week=0;week<=720;week++) {
      const d=m.schedule({...long,week},date);
      assert.equal(d.tasks.reduce((sum,t)=>sum+t[1],0),week);
    }
  }
  const tasks = m.schedule(plan,plan.start).tasks;
  assert.ok(tasks.find(t=>t[0].startsWith('Reading'))[1] > tasks.find(t=>t[0].startsWith('Listening'))[1]);
});
