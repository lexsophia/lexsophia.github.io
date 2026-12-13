const test = require('node:test');
const assert = require('node:assert/strict');
const log = require('../study-planner/log.js');
const model = require('../study-planner/model.js');
const p = {start:'2026-12-01',exam:'2027-03-11',current:600,goal:730,balance:null,week:60,weekend:60,focus:0};
const today = '2026-12-11';

test('local midnight splits an active interval across years',()=>{
  const rows={};
  const t=new Date(2026,11,31,23,59,50).getTime();
  log.logInterval(rows,'reading',t,t+25000);
  assert.equal(log.seconds(rows['2026-12-31']),10);
  assert.equal(log.seconds(rows['2027-01-01']),15);
});

test('weekly comparison uses Monday to Sunday and combines automatic and manual minutes',()=>{
  const data={
    '2026-12-06':{auto:{review:120}},
    '2026-12-07':{manual:[{category:'other',minutes:25}],parts:{5:{total:2,correct:1}}},
    '2026-12-13':{auto:{reading:60},parts:{5:{total:3,correct:3},6:{total:1,correct:0}}}
  };
  const w=log.week(data,'2026-12-13');
  assert.deepEqual([w.minutes,w.total,w.correct,w.weakest],[26,6,4,'6']);
  assert.equal(log.week(data,today,1).minutes,2);
});

test('elapsed minutes reduce required hours and today consumes available time',()=>{
  const data={};
  for(let i=0;i<10;i++) data[model.offset(p.start,i)]={auto:{reading:36000}};
  const r=log.progress(p,today,data);
  assert.deepEqual([r.remaining,r.days,r.count,r.pace],[212*60,90,90,142]);
  data[today]={auto:{reading:3600}};
  assert.equal(log.progress(p,today,data).count,89);
});

test('reassessment excludes earlier automatic and manual study even after edits',()=>{
  const row={auto:{reading:300},manual:[{category:'other',minutes:10,created:1}]};
  const data={[today]:row};
  const plan=log.baseline(p,today,data,2);
  row.auto.reading+=120;
  row.manual[0].minutes=20;
  row.manual.push({category:'other',minutes:15,created:3});
  assert.equal(log.progress(plan,today,data).done,17);
});

test('editing the daily budget preserves prior targets',()=>{
  const plan=log.revise(p,{...p,week:120},today,{});
  assert.equal(model.budget(plan,'2026-12-10'),60);
  assert.equal(model.budget(plan,today),120);
  assert.equal(log.progress(plan,today,{}).difference,-600);
});

test('catch-up is opt-in, bounded by seven days and skips rest days',()=>{
  const plan={...p,weekend:0};
  const r=log.progress(plan,today,{});
  assert.deepEqual(r.adjusted.extra,{});
  const adjusted=log.progress({...plan,redistribute:true},today,{}).adjusted;
  assert.deepEqual(adjusted.extra,{'2026-12-11':30,'2026-12-14':30,'2026-12-15':30,'2026-12-16':30,'2026-12-17':30});
  assert.deepEqual(log.progress(adjusted,today,{}).adjusted,adjusted);
  assert.equal(log.progress({...plan,week:715},today,{}).extra[today],5);
});

test('no remaining days or score gap never produces invalid pace',()=>{
  const r=log.progress({...p,current:730},p.exam,{});
  assert.deepEqual([r.count,r.remaining,r.pace],[0,0,null]);
});

test('invalid entries cannot break valid days in local storage',t=>{
  global.localStorage={getItem:()=>JSON.stringify({
    '2026-12-07':null,
    '2026-12-08':{manual:{},auto:{reading:120,vocab:'NaN'},parts:{5:null}}
  })};
  t.after(()=>{delete global.localStorage;});
  assert.equal(log.week(log.read(),today).minutes,2);
});

test('heat levels include untimed activity and graded answers',()=>{
  assert.equal(log.heatDay().level,0);
  assert.equal(log.heatDay(null,true).level,1);
  assert.equal(log.heatDay({parts:{5:{total:3},6:{total:2}}}).answers,5);
  assert.deepEqual([1,900,1800,3600].map(reading=>log.heatDay({auto:{reading}}).level),[1,2,3,4]);
});

test('mission respects focus, diagnostic, weekly evidence and locks after starting',()=>{
  const mission=log.mission(null,6,2,1);
  assert.equal(mission.count,4);
  assert.equal(log.mission({mission},3,5,2).part,6);
  assert.equal(log.mission(null,0,2,1,true,true).count,3);
  assert.equal(log.mission(null,0,null,1).part,1);
  assert.equal(log.mission(null,0,5,1,false,true).count,10);
});
