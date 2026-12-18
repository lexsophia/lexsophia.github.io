const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const dates = require('../assets/toeic-dates.js');
const remainingPace = require('../toeic-time-management/pace.js');

test('certificate dates prefer published dates over offsets, including year-end', () => {
  assert.deepEqual(dates.calculate('2026-12-19','2027-01-09'), {
    listed:true,online:'2027-01-05',pdf:'2027-01-08',paper:'2027-01-18',pdfDays:1,paperDays:-9
  });
  assert.equal(dates.calculate('2026-12-06').pdf,'2026-12-23');
  for (const exam of dates.exams) {
    const {pdf,paper} = dates.calculate(exam);
    assert.ok(pdf>exam && paper>pdf);
  }
});
test('uncatalogued dates, leap days and same-day deadlines', () => {
  assert.equal(dates.calculate(''),null);
  assert.equal(dates.calculate('2027-02-29'),null);
  const r = dates.calculate('2028-02-29','2028-03-19');
  assert.equal(r.listed,false);
  assert.equal(r.pdfDays,0);
  assert.match(dates.message(r.pdfDays,false),/当日/);
  assert.match(dates.message(0,true),/必着/);
  assert.equal(dates.message(dates.calculate('2027-03-14').pdfDays,false),'');
});
test('every plan fits 75 minutes and reallocation preserves remaining time', () => {
  const page = fs.readFileSync(require.resolve('../toeic-time-management/index.html'),'utf8');
  const table = page.match(/id="pace-plans"[\s\S]*?<tbody>(.*?)<\/tbody>/)[1];
  const rows = [...table.matchAll(/<tr>(.*?)<\/tr>/g)];
  assert.ok(rows.length>=8);
  for (const [,row] of rows) {
    const plan = [...row.matchAll(/<td>(\d+)分/g)].map(m=>+m[1]);
    assert.equal(plan.reduce((a,b)=>a+b)+2,75);
    assert.equal(remainingPace(plan,101,75).delta,0);
    assert.equal(remainingPace(plan,147,plan[2]+2).delta,0);
    for (let next=101;next<=200;next++) {
      for (const left of [0,2,3,19,75]) {
        const {parts} = remainingPace(plan,next,left);
        assert.equal(parts.reduce((n,p)=>n+p.count,0),201-next);
        assert.equal(parts.reduce((n,p)=>n+p.seconds,0),Math.max(0,left-2)*60);
        assert.ok(parts.every(p=>p.seconds>=0 && (p.count>0 || p.seconds===0)));
      }
    }
  }
});
test('standard plan matches single and multiple document checkpoints', () => {
  const plan = [10,10,53];
  assert.deepEqual(remainingPace(plan,147,55).parts.map(p=>p.seconds),[0,0,1680,1500]);
  assert.equal(remainingPace(plan,176,27).delta,0);
  for (const pair of [[NaN,5],[201,10],[100,21],[150,76],[170,0.5]]) {
    assert.equal(remainingPace(plan,...pair),null);
  }
});

test('the public release calendar agrees with the deadline tool for every listed winter exam', () => {
  const html = fs.readFileSync(require.resolve('../toeic-result-date/index.html'),'utf8');
  const calendar = html.match(/<table class="rd-calendar"[^>]*>([\s\S]*?)<\/table>/)[1];
  const rows = [...calendar.matchAll(/<tr><th scope="row">(.*?)<\/tr>/g)].map(([,row]) =>
    [...row.matchAll(/<time datetime="([^"]+)">([^<]+)<\/time>/g)].map(([,iso,text]) => {
      const [,month,day] = iso.split('-');
      assert.equal(text, Number(month)+'月'+Number(day)+'日');
      return iso;
    }));
  assert.deepEqual(rows, dates.exams.filter(d=>d>='2026-12-01' && d<'2027-04-01').map(exam => {
    const {online,pdf,paper} = dates.calculate(exam);
    return [exam,online,pdf,paper];
  }));
});
