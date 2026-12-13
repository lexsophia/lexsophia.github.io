const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const model=require('../assets/toeic-insights.js');
const source=fs.readFileSync(require.resolve('../assets/lexsophia-home.js'),'utf8');
const api={state:{},TEST_CONFIG:{total:20}};
vm.runInNewContext(source.slice(source.indexOf('const SCORING ='),source.indexOf('function pct(')),api);

test('score stays on scale and one-answer sensitivity follows actual grading without mutation',()=>{
  for (const quick of [false,true]) for (const fn of [api.estimateListeningScore,api.estimateScore]) {
    api.state.isQuick=quick;
    const questions=Array.from({length:quick?10:20},(_,i)=>({answer:1,difficulty:i%2?'easy':'hard'}));
    const responses=questions.map(()=>({choice:0}));
    const grade=(qs,rs)=>fn(qs,rs,360);
    let score=0;
    for (let i=0;i<=questions.length;i++) {
      const result=grade(questions,responses);
      assert.ok(result.score>=score && result.score>=5 && result.score<=495);
      assert.equal(result.score%5,0);
      const before=JSON.stringify(responses);
      const {up,down}=model.sensitivity({questions,responses},grade,result);
      assert.equal(JSON.stringify(responses),before);
      assert.ok(result.score+up<=495 && result.score-down>=5);
      if (!i) assert.equal(down,0);
      if (i===questions.length) assert.equal(up,0);
      else responses[i].choice=1;
      score=result.score;
    }
  }
});

test('audio and grouped questions are not classified as rushed Part 5 guesses',()=>{
  const rows=[1,5,5,6,7].map((part,i)=>({part,focus:'detail',correct:false,seconds:i===2?50:5}));
  const {parts,weak}=model.breakdown([...rows,{developerSkipped:true}],{5:30,6:45,7:75});
  assert.deepEqual(parts.map(p=>p.fast),[0,1,0,0]);
  assert.equal(parts[1].slow,1);
  assert.equal(weak[0].miss,2);
});

test('forecast ignores retakes on the same day, incompatible tests, and declining trends',()=>{
  const h=[660,640,620,600].map((score,i)=>({score,total:40,mode:'combined',takenAt:'2026-12-'+(29-i*7).toString().padStart(2,'0')}));
  const forecast=rows=>model.forecast(rows,700,x=>x);
  assert.match(forecast(h),/約2週間/);
  assert.match(forecast([...h.slice(0,3),h[2],{...h[3],quick:true}]),/4日分/);
  assert.match(forecast(h.map(x=>({...x,score:1200-x.score}))),/見積もれません/);
  assert.equal(forecast([{...h[0],mode:'reading'}]),'');
});

test('practice ranks complete groups and respects due dates and preferred focus',()=>{
  const groups=[[{id:1}],[{id:2},{id:3}],[{id:4,focus:'tense'}]];
  const records={1:{active:true,reviewOn:'2027-01-02'},3:{reviewOn:'2027-01-01'}};
  const rank=focus=>model.prioritize(groups,records,[],'2027-01-01',focus);
  assert.deepEqual(rank(),[groups[1],groups[2],groups[0]]);
  assert.equal(rank('tense')[0],groups[2]);
});

function syncHarness() {
  let items=[{id:'old',mode:'reading',score:320,takenAt:'2026-12-13T00:00:00.001Z'}];
  const client={
    from(){return this;},select(){return this;},eq(){return this;},order(){return this;},
    limit:async()=>({data:[]}),
    insert:async()=>({error:null})
  };
  const ctx={sbClient:client,cloudUser:{id:'A'},STORAGE_KEYS:{history:'history'},
    getHistory:()=>structuredClone(items),writeStored:(_,value)=>{items=value;}};
  for (const name of ['function historyItemSignature','function cloudRowFromItem','function localItemFromCloudRow','async function syncCloudHistory']) {
    const i=source.indexOf(name+'(');
    vm.runInNewContext(source.slice(i,source.indexOf('\n}',i)+2),ctx);
  }
  return ctx;
}

test('sync preserves results completed while uploading even in the same second',async()=>{
  const ctx=syncHarness();
  ctx.sbClient.insert=async()=>{
    const [item]=ctx.getHistory();
    ctx.writeStored(null,[{...item,id:'new',takenAt:'2026-12-13T00:00:00.900Z'},item]);
    return {};
  };
  await ctx.syncCloudHistory();
  const [latest,old]=ctx.getHistory();
  assert.equal(latest.id,'new');
  assert.equal(old.synced,true);
  assert.ok(!latest.synced);
});

test('an upload finishing after account change cannot restore old history',async()=>{
  const ctx=syncHarness();
  ctx.sbClient.insert=async()=>{
    ctx.cloudUser={id:'B'};
    ctx.writeStored(null,[]);
    return {};
  };
  await ctx.syncCloudHistory();
  assert.equal(ctx.getHistory().length,0);
});
