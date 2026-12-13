'use strict';
const StudyLog = (() => {
  const m = typeof module === 'undefined' ? StudyPlanner : require('./model.js');
  const key = 'lexsophia.studyTime.v1';
  const labels = { listening:'Listening', reading:'Reading', vocab:'英単語', review:'復習', other:'参考書・塾など' };
  const categories = Object.keys(labels);
  function read() {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
      // Isolate malformed entries so a damaged day cannot prevent home from loading.
      for (const [date,row] of Object.entries(data)) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !row || typeof row !== 'object' || Array.isArray(row)) {
          delete data[date];
          continue;
        }
        if (row.manual) row.manual = Array.isArray(row.manual) ? row.manual.filter(item =>
          item && categories.includes(item.category) && Number.isInteger(item.minutes) && item.minutes>0) : [];
        for (const field of ['auto','parts']) {
          const group=row[field];
          if (!group || typeof group!=='object' || Array.isArray(group)) {
            delete row[field];
            continue;
          }
          for (const [id,v] of Object.entries(group)) {
            const valid = field==='auto' ? categories.includes(id) && Number.isFinite(v) && v>=0 :
              /^[1-7]$/.test(id) && Number.isInteger(v?.total) && Number.isInteger(v?.correct) &&
              v.correct>=0 && v.correct<=v.total;
            if (!valid) delete group[id];
          }
        }
      }
      return data;
    } catch {}
    return {};
  }
  function change(fn) {
    const data = read();
    fn(data);
    try {
      localStorage.setItem(key,JSON.stringify(data));
      return true;
    } catch {
      const message = document.getElementById('log-status');
      if (message) message.textContent = '記録を保存できません。ブラウザの空き容量と設定をご確認ください。';
      return false;
    }
  }
  function seconds(row, category) {
    return category ? (row?.auto?.[category] || 0) +
      (row?.manual || []).reduce((n,x) => n + (x.category === category ? x.minutes * 60 : 0),0)
      : categories.reduce((n,k) => n + seconds(row,k),0);
  }
  function logInterval(data,category,from,to) {
    if (!category || !(to > from)) return;
    const start = new Date(from);
    const end = new Date(start);
    end.setHours(24,0,0,0);
    const date = m.dateKey(start);
    const row = data[date] ||= {};
    const auto = row.auto ||= {};
    auto[category] = (auto[category] || 0) + (Math.min(+end,to)-from)/1000;
    if (to > end) logInterval(data,category,+end,to);
  }
  function mission(row,focus,weak,weekly,urgent,stretch) {
    const prior=row?.mission;
    if (prior && /^[1-7]$/.test(prior.part) && Number.isInteger(prior.count) && prior.count>0 && prior.count<=10) return prior;
    const part=focus || weak || weekly;
    if (!Number.isInteger(part) || part<1 || part>7) return null;
    const count=part===6 ? 4 : [3,4,7].includes(part) ? 6 : urgent ? 3 : stretch ? 10 : 5;
    return {part,count,reason:focus?'計画の重点Part':weak?'直近の診断から':'今週の正答率から'};
  }
  function heatDay(row,studied) {
    const secondsLogged=seconds(row);
    const answers=Object.values(row?.parts || {}).reduce((n,p)=>n+p.total,0);
    const level=secondsLogged>=3600 ? 4 : secondsLogged>=1800 ? 3 : secondsLogged>=900 ? 2 :
      secondsLogged || answers || studied ? 1 : 0;
    return {level,answers,secondsLogged};
  }
  function record(questions,responses,dailyMission) {
    change(data => {
      const row = data[m.dateKey()] ||= {};
      const parts = row.parts ||= {};
      if (dailyMission) row.mission ||= dailyMission;
      questions.forEach((q,i) => {
        const r = responses[i];
        if (r?.skipped || r?.choice == null) return;
        const part = parts[q.part] ||= {correct:0,total:0};
        part.total++;
        if (q.answer === r.choice) part.correct++;
      });
    });
  }
  function week(data,today,back=0) {
    const monday = m.offset(today,-((new Date(today).getUTCDay()+6)%7)-back*7);
    const totals = Object.fromEntries(categories.map(k => [k,0]));
    const parts = {};
    let total=0,correct=0;
    for (let i=0;i<7;i++) {
      const row = data[m.offset(monday,i)];
      for (const k of categories) totals[k] += seconds(row,k);
      for (const [id,p] of Object.entries(row?.parts || {})) {
        const group = parts[id] ||= {total:0,correct:0};
        total += p.total;
        correct += p.correct;
        group.total += p.total;
        group.correct += p.correct;
      }
    }
    const weakest = Object.keys(parts).filter(id => parts[id].correct < parts[id].total)
      .sort((a,b) => parts[a].correct/parts[a].total - parts[b].correct/parts[b].total)[0];
    return {monday,totals,correct,total,weakest,minutes:Math.floor(Object.values(totals).reduce((a,b)=>a+b,0)/60)};
  }
  function baseline(p,date,data,now=Date.now()) {
    // Only time logged after a reassessment can count toward the new estimate.
    const row = data[date];
    const auto = categories.reduce((n,k)=>n+(row?.auto?.[k] || 0),0);
    return {...p, anchor:{date,auto,now}};
  }
  function revise(saved,p,today,data) {
    if (!saved) return p;
    if (saved.paused || saved.exam<=today || saved.start>today || m.distance(saved.start,p.exam)>730) {
      return baseline(p,today,data);
    }
    // Changing weekday budgets should never revise an earlier day's target.
    const previousBudgets = {};
    for (let date=saved.start; date<today; date=m.offset(date,1)) {
      previousBudgets[date]=m.budget(saved,date);
    }
    const next = {...p,start:saved.start,previousBudgets,anchor:saved.anchor};
    return saved.current===p.current ? next : baseline(next,today,data);
  }
  function progress(p,today,data) {
    const days = m.distance(today,p.exam);
    const base = p.anchor || {date:p.start,auto:0,now:0};
    let elapsed=0, past=0, planned=0;
    for (let date=p.start; date<=today && date<p.exam; date=m.offset(date,1)) {
      const row = data[date];
      const time = seconds(row);
      if (date<today) {
        planned += m.budget(p,date);
        past += time;
      }
      if (date < base.date) continue;
      elapsed += time;
      if (date === base.date) {
        elapsed -= base.auto;
        for (const item of row?.manual || []) if (item.created <= base.now) elapsed -= item.minutes*60;
      }
    }
    const done = Math.max(0,Math.floor(elapsed/60));
    const todayDone = Math.floor(seconds(data[today])/60);
    const need = m.hours(p.current,p.goal)*60;
    const remaining = Math.max(0,need-done);
    const difference = Math.floor(past/60)-planned;
    const slots=[];
    for (let i=0;i<days;i++) {
      const date=m.offset(today,i);
      const n=m.budget(p,date);
      if (n) slots.push({date,n});
    }
    // Distribute yesterday's cumulative shortfall across the next seven calendar days.
    // Always recompute from the original budgets so a missed day is never charged twice.
    const upcoming = slots.filter(s=>m.distance(today,s.date)<7);
    let deficit = Math.max(0,-difference);
    const extra={};
    while (deficit && upcoming.length) {
      const open=upcoming.filter(({date,n})=>(extra[date]||0)<Math.min(30,720-n));
      if (!open.length) break;
      const per=Math.ceil(deficit/open.length);
      for (const {date,n} of open) {
        const old=extra[date]||0;
        const add=Math.min(deficit,per,Math.min(30,720-n)-old);
        extra[date]=old+add;
        deficit-=add;
      }
    }
    const adjusted = {...p, extra:p.redistribute ? extra : {}};
    const available = slots.map(({date,n})=>Math.max(0,n+(adjusted.extra[date]||0)-(date===today?todayDone:0)));
    const count = available.filter(Boolean).length;
    const minutes = available.reduce((a,b)=>a+b,0);
    const pace = count ? Math.ceil(remaining/count) : null;
    const status = difference>0 ? '前倒し' : difference===0 ? '順調' :
      deficit ? '計画の見直し' : Math.max(...Object.values(extra))<=10 ? 'やや遅れ' : '要調整';
    return {days,done,todayDone,remaining,need,minutes,count,pace,status,difference,extra,deficit,adjusted};
  }
  const duration = n => n>=60 ? Math.floor(n/60)+'時間'+(n%60 ? n%60+'分':'') : n+'分';
  function paceText(r) {
    const msg = r.difference===0 ? '昨日までの予定どおり' :
      duration(Math.abs(r.difference))+(r.difference>0?'先行':'不足');
    return r.status+' · '+msg;
  }
  return {key,labels,categories,read,change,seconds,logInterval,mission,heatDay,record,week,baseline,revise,progress,duration,paceText};
})();
if (typeof module !== 'undefined') module.exports = StudyLog;
