const test = require('node:test');
const assert = require('node:assert/strict');
const records = require('../assets/study-records.js');
const log = require('../study-planner/log.js');
const vocab = require('../vocab/records.js');

function seed(t, words, times) {
  const store = { [vocab.key]:JSON.stringify(words), [log.key]:JSON.stringify(times) };
  global.localStorage = {getItem:key=>store[key]};
  t.after(()=>delete global.localStorage);
}

test('cross-exam streak bridges vocabulary, TOEIC and time without duplicate days', t => {
  const run = {day:'2026-12-10',mode:'adaptive',score:80,rank:'A',estimate:6000};
  seed(t,{runs:[run,run],daily:[{day:run.day,correct:3},{day:run.day,correct:8}]},{
    '2026-12-11':{auto:{reading:90},manual:[{category:'review',minutes:3}],parts:{5:{correct:2,total:2}}},
    '2026-12-04':{auto:{reading:120}},
    '2026-12-12':{auto:{vocab:0}},
    '2026-12-13':{auto:{reading:120}}
  });
  const view = records.collect([{takenAt:'2026-12-09T23:56:00'}], ['2026-12-09'], {
    sessions:[{createdAt:'2026-12-08T00:05:00'}], streak:{lastDate:'2026-12-08',count:2}
  },'2026-12-12');
  assert.equal(view.streak,5);
  assert.equal(view.weekDays,5);
  assert.equal(view.days.size,6);
  assert.equal(view.weekSeconds,270);
  assert.equal(view.times.length,2);
  assert.equal(view.times[0].manual,180);
  assert.equal(view.diagnoses.length,2);
  assert.deepEqual(view.daily,[{day:run.day,correct:8}]);
});

test('invalid, empty or unavailable records leave other sources usable', t=>{
  seed(t,{}, {'2026-02-31':{auto:{reading:30}},'2026-02-28':{manual:[null]}});
  assert.equal(records.collect([],[],{},'2026-03-01').days.size,0);
  global.localStorage.getItem=()=>{throw Error('disabled')};
  const r=records.collect([{date:'2026-02-28'}],['2026-02-25'],{sessions:[null]},'2026-03-01');
  assert.equal(r.streak,1);
  assert.equal(r.weekDays,2);
  assert.equal(r.times.length,0);
  assert.equal(records.dayOf('2026-03-01'),'2026-03-01');
});
