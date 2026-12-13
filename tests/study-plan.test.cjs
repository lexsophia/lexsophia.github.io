const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const source = require('node:fs').readFileSync(require.resolve('../assets/lexsophia-home.js'), 'utf8');
const api = { Date };
for (const name of ['localDateKey', 'reviewDate', 'scheduleReview', 'reviewQueue', 'growthSummary', 'assessmentModeLabel', 'takeGuideGoal']) {
  const start = source.indexOf('function ' + name + '(');
  vm.runInNewContext(source.slice(start, source.indexOf('\n}', start) + 2), api);
}

test('miss, early practice, due reviews, graduation and retention check', () => {
  const r = { active:true, correctStreak:0 };
  const answer = (ok, date) => api.scheduleReview(r, ok, date + 'T12:00:00');
  answer(false, '2026-12-31');
  assert.equal(r.reviewOn, '2027-01-01');
  answer(true, '2026-12-31');
  assert.equal(api.reviewQueue([r], '2026-12-31').length, 0);
  answer(true, '2027-01-01');
  assert.equal(r.reviewOn, '2027-01-04');
  r.active = false;
  answer(true, '2027-01-04');
  assert.equal(r.reviewOn, '2027-01-11');
  assert.equal(api.reviewQueue([r], '2027-01-11').length, 1);
  answer(true, '2027-01-11');
  assert.equal(api.reviewQueue([r], '2027-01-12').length, 0);
  answer(false, '2027-01-12');
  assert.equal(r.reviewOn, '2027-01-13');
});

test('growth compares the same mode and length only', () => {
  const h = {mode:'combined', quick:true, total:20, correct:14, maxScore:990, score:700};
  const mixed = [h, {...h, quick:false}, {...h, total:40}];
  assert.equal(api.growthSummary(mixed), '');
  assert.match(api.growthSummary([...mixed, {...h, correct:12, score:650}]), /[+]50点.*[+]10ポイント/);
});

test('one-time article handoff protects an existing goal', () => {
  let saved = 800, pending, events = 0;
  Object.assign(api, {
    sessionStorage: {getItem:()=>pending, removeItem:()=>{ pending = null; }},
    getTargetScore:()=>saved, URLSearchParams, location:{search:'?mode=quick'},
    STORAGE_KEYS:{goal:'goal'}, writeStored:(_,n)=>saved=n, planEvent:()=>events++
  });
  const launch = () => {
    pending = JSON.stringify({goal:730,at:Date.now()});
    api.takeGuideGoal();
    assert.equal(pending,null);
  };
  launch();
  assert.equal(saved,800);
  saved = null;
  launch();
  assert.equal(saved,730);
  assert.equal(events,1);
});

test('repeated misses shorten both checks and early practice keeps the due date',()=>{
  for (const [wrongCount,first,second] of [[1,'05','12'],[2,'04','09'],[3,'03','06']]) {
    const r={wrongCount,active:true,correctStreak:0};
    api.scheduleReview(r,false,'2027-01-01T12:00:00');
    api.scheduleReview(r,true,'2027-01-02T12:00:00');
    assert.equal(r.reviewOn,'2027-01-'+first);
    api.scheduleReview(r,true,'2027-01-02T14:00:00');
    assert.equal(r.reviewStep,1);
    api.scheduleReview(r,true,r.reviewOn+'T12:00:00');
    assert.equal(r.reviewOn,'2027-01-'+second);
  }
});
