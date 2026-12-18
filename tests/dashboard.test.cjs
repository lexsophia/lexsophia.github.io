const {test} = require('node:test');
const assert = require('node:assert/strict');
const {seriesFor,resumable,nextActions} = require('../dashboard/dashboard.js');
const {dayOf} = require('../assets/study-records.js');
const today = '2026-12-18';

test('score lines keep scales separate, skip partial and self checks, preserve chronology', () => {
  const data = {toeicHist:[
    {takenAt:today,mode:'combined',score:685,readingScore:325,listeningScore:360},
    {takenAt:'2026-12-16',mode:'reading',score:310},
    {takenAt:'2026-12-15',mode:'combined',score:650},
    {takenAt:today,score:999}
  ], sessions:['reading','writing','speaking','listening'].map(skill=>({
    exam:'teap',skill,correct:3,total:4,answered:skill==='listening'?3:4,createdAt:today
  })),records:{daily:[{day:today,correct:7}],diagnoses:[{day:today,score:55,mode:'adaptive'}]}};
  const groups = seriesFor(data,'all',dayOf,today);
  const points = label=>groups.find(g=>g.label===label).points.map(p=>p.value);
  assert.deepEqual(points('TOEIC 総合'),[650,685]);
  assert.deepEqual(points('TOEIC Reading'),[310,325]);
  assert.deepEqual(points('TEAP Reading 正答率'),[75]);
  assert.deepEqual(seriesFor(data,'teap',dayOf,today).map(g=>g.label),['TEAP Reading 正答率']);
  assert.deepEqual(seriesFor(data,'vocab',dayOf,today).map(g=>g.max),[100,10]);
  assert.deepEqual(seriesFor(data,'ielts',dayOf,today),[]);
});

test('saved diagnosis is preferred until expiry, then writing, review, and quick launch', () => {
  const s = {v:1,savedAt:Date.now(),elapsedSeconds:4,index:1,questionIds:['a','b'],responses:[{},{}]};
  const context = {safeJson:()=>s,ui:{exam:'all'},timeline:[],drafts:{'ielts:IELTS-W-T2':{text:'draft'}},
    quickReviewItems:[{badge:'b-toeic',href:'/?mode=quick-review'}]};
  const href = ()=>nextActions(context)[0].href;
  assert.equal(href(),'/?mode=resume');
  assert.equal(resumable({...s,index:2},Date.now()),false);
  assert.equal(resumable({...s,responses:[]},Date.now()),false);
  s.savedAt -= 7*86400000+1;
  assert.equal(href(),'/ielts/writing-practice/?task=IELTS-W-T2');
  context.ui.exam='toeic';
  assert.equal(href(),'/?mode=quick-review');
  context.ui.exam='vocab';
  assert.equal(href(),'/vocab/#vc-daily');
});
