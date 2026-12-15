const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const raw=require('../assets/lexsophia-toeic-raw.js');
const read=file=>fs.readFileSync(require.resolve('../'+file),'utf8');

test('calculator first paint and live estimate agree',()=>{
  const html=read('toeic-score-calculator/index.html');
  const initial=id=>Number(html.match(new RegExp('id="'+id+'"[^>]*value="(\\d+)"'))[1]);
  for(const id of ['calc-l','calc-r']) assert.equal(initial(id),initial(id+'-val'));
  const {total,low,high,lScore,rScore}=raw.estimateFromRaw(initial('calc-l'),initial('calc-r'));
  assert.ok(html.includes('id="calc-total">'+total+'点前後'));
  assert.ok(html.includes('目安レンジ：'+low+'〜'+high+'点（L '+lScore+'点 ＋ R '+rScore+'点）'));
});

function browser() {
  let click;
  const store=new Map(),events=[];
  const env={
    location:new URL('https://mylexsophia.com/toeic-score-calculator/'),URL,URLSearchParams,
    document:{addEventListener:(name,handler)=>{click=handler;}},
    sessionStorage:{setItem:(k,v)=>store.set(k,v),getItem:k=>store.get(k),removeItem:k=>store.delete(k)},
    gtag:(...args)=>events.push(args)
  };
  const api=vm.runInNewContext(read('assets/tool-flow.js')+'\nToolFlow',env);
  const link=new URL('/study-planner/',env.location);
  api.send(link,()=>({current:655,goal:730}));
  const follow=()=>{
    click({target:{closest:()=>link}});
    link.onclick({});
    env.document.referrer=env.location.href;
    env.location=link;
  };
  return {api,env,events,follow,store};
}

test('handoff is single use, and navigation events contain only routes',()=>{
  const {api,events,follow}=browser();
  follow();
  assert.equal(api.take().current,655);
  assert.equal(api.take(),undefined);
  assert.equal(events[0][1],'tool_navigation');
  assert.equal(events[0][2].to_tool,'/study-planner/');
  assert.doesNotMatch(JSON.stringify(events),/655|730/);
});

test('unrelated pages, stale transfers and blocked storage fail safely',()=>{
  const a=browser();
  a.follow();
  a.env.location.pathname='/admissions/';
  assert.equal(a.api.take(),undefined);
  const b=browser();
  b.follow();
  for (const [key,value] of b.store) b.store.set(key,JSON.stringify({...JSON.parse(value),at:0}));
  assert.equal(b.api.take(),undefined);
  const c=browser();
  c.env.sessionStorage=null;
  c.follow();
  assert.equal(c.api.take(),undefined);
});

const criteria=vm.runInNewContext(['score-gap/programs-2027.js','admissions/additions.js','admissions/criteria.js'].map(read).join('\n')+'\n;({entries,assess,supportsExam})');
test('every searchable program handles all supported exam types and unselected grade',()=>{
  for(const p of criteria.entries) for(const exam of ['cse','ielts','teap']){
    if(!criteria.supportsExam(p,exam)) continue;
    for(const grade of ['2級','準1級','']){
      const row=criteria.assess(p,exam,{cse:2150,ielts:5.5,teap:280}[exam],Array(4).fill(NaN),{grade});
      assert.doesNotMatch(row.text,/undefined|NaN/,p.name);
      assert.ok([0,1,2,3].includes(row.rank));
    }
  }
});

test('shared criteria distinguish a near miss, next bonus, and missing pass information',()=>{
  const get=name=>criteria.entries.find(p=>p.name.startsWith(name));
  const judge=(name,n)=>criteria.assess(get(name),'cse',n,[],{grade:'準1級'});
  assert.equal(judge('津田塾',1910).near,true);
  assert.equal(judge('津田塾',2100).gap,24);
  assert.equal(judge('広島',2400).rank,2);
  assert.match(judge('芝浦',2150).text,/70点/);
});

test('TEAP uses the same 20-point window and checks Waseda skill minima',()=>{
  const judge=(name,scores)=>criteria.assess(criteria.entries.find(p=>p.name.startsWith(name)),
    'teap',scores.reduce((a,b)=>a+b),scores,{});
  assert.equal(judge('中央大学',[60,60,60,50]).near,true);
  assert.equal(!!judge('中央大学',[60,60,60,49]).near,false);
  assert.equal(judge('早稲田',[70,70,70,70]).rank,0);
  assert.match(judge('早稲田',[90,65,60,65]).text,/Writing あと5/);
});
