'use strict';
const StudyPlanner = (() => {
  const key = 'lexsophia.planner.toeic.v1';
  const day = 86400000;
  function dateKey(d = new Date()) {
    return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
  }
  // UTC arithmetic on local calendar keys avoids DST shifts.
  const offset = (date, days) => new Date(Date.parse(date) + days * day).toISOString().slice(0,10);
  const distance = (a,b) => (Date.parse(b) - Date.parse(a)) / day;
  function hours(from, to) {
    let tenths = 0;
    for (const [limit, rate] of [[600,21],[730,24],[850,28],[990,36]]) {
      tenths += Math.max(0, Math.min(to,limit) - from) * rate;
      from = Math.max(from,limit);
    }
    return Math.round(tenths / 10);
  }
  function valid(p) {
    const score = n => Number.isInteger(n) && n >= 5 && n <= 990 && n % 5 === 0;
    const time = n => Number.isInteger(n) && n >= 0 && n <= 720;
    const date = d => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d) &&
      Number.isFinite(Date.parse(d)) && offset(d,0) === d;
    return !!p && date(p.start) && date(p.exam) && distance(p.start,p.exam) > 0 &&
      distance(p.start,p.exam) <= 730 && score(p.current) && p.current >= 10 && score(p.goal) && p.goal >= 300 &&
      time(p.week) && time(p.weekend) && Number.isInteger(p.focus) && p.focus >= 0 && p.focus <= 7 &&
      (p.balance === null || (score(p.balance) && p.balance <= 495 && score(p.current-p.balance) && p.current-p.balance <= 495));
  }
  function load() {
    try {
      const plan = JSON.parse(localStorage.getItem(key));
      return valid(plan) ? plan : null;
    } catch { return null; }
  }
  function budget(p,date) {
    if (p.previousBudgets && Object.hasOwn(p.previousBudgets,date)) return p.previousBudgets[date];
    return [0,6].includes(new Date(date).getUTCDay()) ? p.weekend : p.week;
  }
  function summary(p, today) {
    const need = hours(p.current,p.goal);
    let minutes = 0, count = 0;
    for (let i = 0; i < distance(today,p.exam); i++) {
      const t = budget(p,offset(today,i));
      minutes += t;
      if (t) count++;
    }
    return {need, minutes, count};
  }
  function schedule(p,date) {
    const left = distance(date,p.exam);
    if (left <= 0 || date < p.start) return null;
    const minutes = budget(p,date) + (p.extra?.[date] || 0);
    const i = distance(p.start,date);
    const early = i < distance(p.start,p.exam) * .35;
    const phase = left <= 7 ? '直前復習' : early ? '基礎固め' : '実戦演習';
    const listening = p.focus && p.focus <= 4 ? p.focus : early ? 2 : [3,4,2][i%3];
    const reading = p.focus >= 5 ? p.focus : early || p.current < 500 ? 5 : [7,6,7,5][i%4];
    const tilt = p.balance === null ? 0 : (p.current - 2*p.balance)/600;
    const share = Math.max(.25,Math.min(.75,.5 + tilt + (p.focus ? p.focus <= 4 ? .12 : -.12 : 0)));
    const review = Math.round(minutes * (left <= 7 ? .35 : .15));
    const words = Math.round(minutes * (left <= 7 ? .1 : early ? .25 : .15));
    const work = minutes - review - words;
    const l = Math.round(work * share);
    const tasks = [
      ['単語・言い換え', words, '/?view=vocab'],
      ['Listening · Part ' + listening, l, '/?practice=' + listening],
      ['Reading · Part ' + reading, work-l, '/?practice=' + reading],
      ['解き直し・解説確認', review, '/?view=planner-review']
    ].filter(t => t[1] > 0);
    return {minutes, phase, tasks};
  }
  return {key, dateKey, offset, distance, valid, hours, load, budget, summary, schedule};
})();
if (typeof module !== 'undefined') module.exports = StudyPlanner;
