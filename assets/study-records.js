'use strict';
// Read-only view. Keep the original stores as the only source of truth.
const StudyRecords = (() => {
  const planner = typeof module === 'undefined' ? StudyPlanner : require('../study-planner/model.js');
  const log = typeof module === 'undefined' ? StudyLog : require('../study-planner/log.js');
  const vocab = typeof module === 'undefined' ? VocabRecords : require('../vocab/records.js');

  function dayOf(value) {
    if (!value || !['string','number'].includes(typeof value)) return null;
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return null;
    // Keep date-only keys (including the Japanese daily challenge) as written.
    if (/^\d{4}-\d\d-\d\d$/.test(value)) return date.toISOString().startsWith(value) ? value : null;
    return planner.dateKey(date);
  }

  function collect(history, streak, progress, today = planner.dateKey()) {
    const days = new Set();
    function add(value) {
      const day = dayOf(value);
      if (day && day <= today) days.add(day);
    }
    function addStreak(record) {
      if (Array.isArray(record)) return record.forEach(add);
      const last = dayOf(record?.lastDate);
      if (!last || last > today || !Number.isInteger(record.count)) return;
      // Sessions can age out before the streak ends. Bound damaged counters.
      for (let i = 0; i < Math.min(record.count, 36500); i++) days.add(planner.offset(last,-i));
    }
    addStreak(streak);
    addStreak(progress?.streak);
    if (Array.isArray(history)) history.forEach(h => add(h?.takenAt || h?.date || h?.createdAt));
    if (Array.isArray(progress?.sessions)) progress.sessions.forEach(s => add(s?.createdAt));

    const {runs, daily, words} = vocab.read();
    const valid = r => dayOf(r.day) && r.day <= today;
    const diagnoses = runs.filter(valid);
    const best = new Map();
    for (const r of daily) {
      if (valid(r) && (!best.has(r.day) || best.get(r.day).correct < r.correct)) best.set(r.day, r);
    }
    diagnoses.forEach(r => days.add(r.day));
    best.forEach(r => days.add(r.day));

    const times = [];
    let weekSeconds = 0;
    const start = planner.offset(today,-6);
    for (const [day,row] of Object.entries(log.read())) {
      if (!dayOf(day) || day > today) continue;
      const seconds = log.seconds(row);
      if (!(seconds > 0 && Number.isFinite(seconds))) continue;
      days.add(day);
      const manual = (row.manual || []).reduce((n,item) => n + item.minutes * 60, 0);
      times.push({day,seconds,manual});
      if (day >= start) weekSeconds += seconds;
    }
    let cursor = days.has(today) ? today : planner.offset(today,-1);
    let count = 0;
    while (days.has(cursor)) {
      count++;
      cursor = planner.offset(cursor,-1);
    }
    return {days, streak:count, diagnoses, daily:[...best.values()], due:vocab.due({words}).length,
      times, weekSeconds, weekDays:[...days].filter(day => day >= start).length};
  }
  return {collect, dayOf};
})();
if (typeof module !== 'undefined') module.exports = StudyRecords;
