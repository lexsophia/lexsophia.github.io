const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const engine = require('../vocab/engine.js');
const records = require('../vocab/records.js');
const read = name => fs.readFileSync(require.resolve('../'+name),'utf8');

function store(t) {
  const map = new Map();
  global.localStorage = {getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};
  t.after(()=>delete global.localStorage);
  return map;
}
function finish(game,n) {
  for (let q; (q=game.next());) game.answer(q.turn,q.turn<=n ? 0 : null,1000);
  return game.result();
}

test('all skips do not count, five attempts count even when incorrect',t=>{
  const map = store(t);
  for (const mode of ['challenge','adaptive']) {
    assert.equal(records.record(finish(engine.create({mode}),0)),false);
  }
  for (const n of [0,1,4]) {
    assert.equal(records.record(finish(engine.practice({day:records.today()}),n)),false);
  }
  assert.equal(map.size,0);
  const daily = finish(engine.practice({day:records.today()}),5);
  assert.equal(records.answered(daily),5);
  assert.ok(records.record({...daily,correct:0}));
  assert.equal(records.streak(records.read().daily),1);
});

test('old history remains readable and new runs retain valid skill counts', t=>{
  const map=store(t);
  map.set(records.key,JSON.stringify({daily:[],runs:[{day:'2026-12-10',score:72,estimate:5500,rank:'A',mode:'adaptive'}]}));
  const res=finish(engine.create(),30);
  assert.ok(records.record(res));
  const {runs}=records.read();
  assert.equal(runs[0].score,72);
  assert.equal(runs[0].correct,null);
  assert.equal(runs[1].correct,res.correct);
  assert.equal(runs[1].bySkill.meaning.total,22);
  assert.ok(!map.get(records.key).includes(res.seed));
});

test('review starts next day, caps each round at ten, resets and graduates after two correct reviews',t=>{
  store(t);
  const res=finish(engine.create(),1);
  records.record(res);
  const data=records.read();
  assert.equal(records.due(data).length,0);
  const next=records.today(Date.now()+86400000);
  assert.equal(records.due(data,next).length,10);
  const id=data.words[0].id;
  const review=ok=>records.record({mode:'review',ids:[id],review:ok?[]:[{id}]});
  review(true);review(false);review(true);
  assert.equal(records.read().words.find(w=>w.id===id).hits,1);
  review(true);
  assert.equal(records.read().words.find(w=>w.id===id).hits,2);
  records.record(res);
  assert.equal(records.read().words.find(w=>w.id===id).hits,0);
});

test('sub-second differences draw, accuracy still takes precedence',()=>{
  const a={mode:'challenge',seed:'same',version:engine.version,correct:25,elapsedMs:50000};
  assert.equal(engine.compare(a,{...a,elapsedMs:50999}),0);
  assert.equal(engine.compare(a,{...a,elapsedMs:49001}),0);
  assert.equal(engine.compare(a,{...a,elapsedMs:51000}),1);
  assert.equal(engine.compare(a,{...a,correct:24,elapsedMs:10000}),1);
  for (const [rank,min] of Object.entries(engine.thresholds)) {
    assert.equal(engine.rankFor(min),rank);
    if(min) assert.notEqual(engine.rankFor(min-1),rank);
  }
});

test('private transfers strip legacy parameters before analytics and work once',()=>{
  const entries=new Map();
  const env={URL,URLSearchParams,location:new URL('https://mylexsophia.com/toeic-score-sugoi/'),
    sessionStorage:{getItem:k=>entries.get(k),removeItem:k=>entries.delete(k),setItem:(k,v)=>entries.set(k,v)},
    history:{replaceState:(_,title,url)=>env.location=new URL(url)},document:{addEventListener(){}}};
  const load=()=>vm.runInNewContext(read('assets/tool-flow.js')+'\nToolFlow',{...env});
  assert.ok(load().transfer('/toeic-percentile/',{current:735}));
  env.document.referrer=env.location.href;
  env.location=new URL('https://mylexsophia.com/toeic-percentile/?score=655&mode=demo');
  const target=load();
  assert.equal(env.location.search,'?mode=demo');
  assert.equal(target.initial.get('score'),'655');
  assert.equal(target.take().current,735);
  assert.equal(target.take(),undefined);
  assert.doesNotMatch(read('toeic-score-sugoi/index.html'),/name="score"/);
});

test('first answer fires only once and empty results never imply completion',()=>{
  const events=[];
  const context={window:{gtag:(_,name)=>events.push(name)},location:new URL('https://mylexsophia.com/teap/'),document:{referrer:''}};
  vm.runInNewContext(read('assets/learning-events.js'),context);
  for(const phase of ['start','result','start','first_answer','first_answer','result','complete'])
    context.window.trackLearning('teap_'+phase,{skill:'reading'});
  assert.deepEqual(events,['teap_start','teap_result','teap_start','teap_first_answer','teap_result','teap_complete']);
});

test('every same-origin homepage script, stylesheet and hero source is precached at the exact version',()=>{
  const html=read('index.html');
  const core=vm.runInNewContext(read('sw.js')+'\nCORE_ASSETS',{self:{addEventListener(){}}});
  for(const [,url] of html.matchAll(/<(?:script[^>]*?src|link rel="stylesheet" href)="(\/[^"]+)"/g))
    assert.ok(core.includes(url),url);
  for(const [url] of html.matchAll(/img\/lexsophia-owls-hero[-\w]*\.png/g))
    assert.ok(core.includes('/'+url));
});
