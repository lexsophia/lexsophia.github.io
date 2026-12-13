'use strict';
const ToeicInsights = (() => {
  // Counterfactuals use the actual scoring function, including rounding and pace.
  function sensitivity(section, grade, result) {
    const {questions,responses} = section;
    let down=0, up=0;
    questions.forEach((q,i)=>{
      const changed=responses.slice();
      changed[i]={...responses[i],choice:responses[i].choice===q.answer ? -1 : q.answer};
      const delta=grade(questions,changed).score-result.score;
      down=Math.max(down,-delta);
      up=Math.max(up,delta);
    });
    return {down,up};
  }

  function breakdown(rows,benchmarks) {
    const parts=new Map(), topics=new Map();
    for (const r of rows) {
      if (r.developerSkipped) continue;
      const key=r.part+'|'+(r.focus || r.skill);
      const topic=topics.get(key) || {part:r.part,focus:r.focus,skill:r.skill,total:0,miss:0};
      topic.total++;
      if (!r.correct) topic.miss++;
      topics.set(key,topic);
      const p=parts.get(r.part) || {part:r.part,total:0,correct:0,seconds:0,fast:0,slow:0,other:0};
      p.total++;
      p.seconds+=r.seconds;
      const target=benchmarks[r.part];
      if (r.correct) p.correct++;
      else if (target && r.seconds>target*1.4) p.slow++;
      else if (r.part===5 && r.seconds>0 && r.seconds<target*.4) p.fast++;
      else p.other++;
      parts.set(r.part,p);
    }
    const weak=[...topics.values()].filter(t=>t.miss)
      .sort((a,b)=>b.miss-a.miss || b.miss/b.total-a.miss/a.total);
    return {parts:[...parts.values()],weak};
  }

  // Use the latest result per local day, never mix quick and full tests.
  function forecast(history,goal,dateKey) {
    const last=history[0];
    if (!goal || last?.mode!=='combined' || !last.total) return '';
    if (last.score>=goal) return '今回の推定値は目標に到達しています。';
    const days=new Map();
    for (const h of history) {
      if (h.mode!==last.mode || !!h.quick!==!!last.quick || h.total!==last.total ||
          !Number.isFinite(h.score) || !Number.isFinite(Date.parse(h.takenAt))) continue;
      const date=Date.parse(dateKey(h.takenAt))/86400000;
      if (!days.has(date)) days.set(date,h.score);
    }
    const points=[...days].slice(0,8);
    const note='同じ形式で14日以上にわたり4日分の総合診断を記録すると、伸びの傾向を確認できます。';
    if (points.length<4 || points[0][0]-points.at(-1)[0]<14) return note;
    const slopes=[];
    for (const [day,score] of points) for (const [old,previous] of points) {
      if (day-old>=7) slopes.push((score-previous)/(day-old));
    }
    slopes.sort((a,b)=>a-b);
    const rate=(slopes[Math.floor((slopes.length-1)/2)]+slopes[Math.floor(slopes.length/2)])/2;
    const weeks=Math.ceil((goal-last.score)/(7*rate));
    if (!(rate>0) || weeks>26) return '直近の傾向では半年以内の目標到達時期を見積もれません。';
    return '目標'+goal+'点まで約'+weeks+'週間。同形式の直近'+points.length+'日分の伸びが続くと仮定した試算です。';
  }

  function prioritize(groups,records,history,today,preferred) {
    const recent=new Set(history.slice(0,3).flatMap(h=>h.wrongIds || []));
    const weight=q=>{
      const r=records[q.id];
      const due=r?.reviewOn && r.reviewOn<=today;
      return (preferred && q.focus===preferred ? 10 : 0)+(due ? 5 :
        r?.reviewOn>today ? -2 : r?.active ? 3 : recent.has(q.id) && !r?.graduatedAt ? 1 : 0);
    };
    return groups.map(group=>({group,rank:Math.max(...group.map(weight))}))
      .sort((a,b)=>b.rank-a.rank).map(x=>x.group);
  }
  return {sensitivity,breakdown,forecast,prioritize};
})();
if (typeof module!=='undefined') module.exports=ToeicInsights;
