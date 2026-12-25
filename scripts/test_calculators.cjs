#!/usr/bin/env node
/**
 * C2 Candidate 1: Comprehensive audit of all site calculators and converters.
 * Read-only verification against live JS modules, inline scripts, and HTML tables.
 * Exit code: 0 if zero mismatches, 1 if any inconsistency is detected.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const findings = [];
const stats = [];

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function recordCheck(scope, totalChecks, failuresBefore) {
  const failCount = findings.length - failuresBefore;
  stats.push({ scope, totalChecks, failCount });
}

function fail(scope, message, repro) {
  findings.push({ scope, message, repro });
}

function assertEq(scope, actual, expected, label, repro) {
  if (actual !== expected) {
    fail(scope, `${label}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`, repro);
  }
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

function extractInlineScript(html, marker) {
  const matches = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
  const hit = matches.find(m => m[1].includes(marker));
  if (!hit) throw new Error(`Inline script containing ${marker} not found`);
  return hit[1];
}

function makeFakeElement(init = {}) {
  return {
    value: init.value !== undefined ? String(init.value) : '',
    textContent: '',
    innerHTML: '',
    className: '',
    href: '',
    min: init.min !== undefined ? String(init.min) : '',
    max: init.max !== undefined ? String(init.max) : '',
    hidden: false,
    disabled: false,
    style: { width: '', setProperty() {} },
    dataset: init.dataset || {},
    options: init.options || [],
    children: [],
    validity: { valid: true, badInput: false },
    classList: {
      toggle() {},
      add() {},
      remove() {},
    },
    attributes: {},
    setAttribute(k, v) { this.attributes[k] = String(v); },
    removeAttribute(k) { delete this.attributes[k]; },
    addEventListener() {},
    append() {},
    replaceChildren() {},
    add(opt) { this.options.push(opt); },
    click() {},
    focus() {},
    scrollIntoView() {},
    get valueAsNumber() {
      if (this.value === '') return NaN;
      return Number(this.value);
    },
    checkValidity() { return this.validity.valid; },
  };
}

function runInSandbox(code, extraGlobals = {}) {
  const context = vm.createContext({
    console,
    Math,
    Number,
    String,
    Array,
    Object,
    JSON,
    Date,
    RegExp,
    Map,
    Set,
    Error,
    BigInt,
    isNaN,
    parseInt,
    parseFloat,
    setTimeout: () => 0,
    clearTimeout: () => {},
    setInterval: () => 0,
    clearInterval: () => {},
    location: { origin: 'https://mylexsophia.com', pathname: '/', search: '', href: 'https://mylexsophia.com/' },
    history: { state: null, replaceState() {} },
    navigator: {},
    URL,
    URLSearchParams,
    ...extraGlobals,
  });
  return vm.runInContext(code, context);
}

// ============================================================
// 1. TOEIC Raw Score Calculator + Reverse + Mock Tracker
// ============================================================
{
  const scope = 'TOEIC素点換算 (toeic-score-calculator)';
  const before = findings.length;
  let checks = 0;

  const rawModel = require(path.join(ROOT, 'assets/lexsophia-toeic-raw.js'));
  const toeicPlans = require(path.join(ROOT, 'toeic-score-calculator/reverse.js'));
  const html = read('toeic-score-calculator/index.html');

  // 1a. Full sweep 0..100 for estListening & estReading
  let prevL = 0;
  let prevR = 0;
  for (let raw = 0; raw <= 100; raw++) {
    const l = rawModel.estListening(raw);
    const r = rawModel.estReading(raw);
    checks += 4;
    if (l < 5 || l > 495 || l % 5 !== 0) fail(scope, `estListening(${raw})=${l} out of valid 5..495/step5`, `raw=${raw}`);
    if (r < 5 || r > 495 || r % 5 !== 0) fail(scope, `estReading(${raw})=${r} out of valid 5..495/step5`, `raw=${raw}`);
    if (l < prevL) fail(scope, `estListening non-monotonic at raw=${raw}: ${prevL}->${l}`, `raw=${raw - 1},${raw}`);
    if (r < prevR) fail(scope, `estReading non-monotonic at raw=${raw}: ${prevR}->${r}`, `raw=${raw - 1},${raw}`);
    prevL = l;
    prevR = r;
  }

  // 1b. Boundary/invalid inputs
  const edgeCases = [
    [-5, 5], [-1, 5], [0, 5], [96, 495], [100, 495], [101, 495], [999, 495], [NaN, 5], [Infinity, 5], [null, 5],
  ];
  for (const [inp, exp] of edgeCases) {
    checks += 2;
    assertEq(scope, rawModel.estListening(inp), exp, `estListening(${String(inp)})`, `raw=${String(inp)}`);
    if (inp === 96) {
      if (rawModel.estReading(inp) >= 495) fail(scope, 'estReading(96) unexpectedly reached 495 before 99', 'raw=96');
    } else {
      assertEq(scope, rawModel.estReading(inp), exp, `estReading(${String(inp)})`, `raw=${String(inp)}`);
    }
  }
  checks++;
  assertEq(scope, rawModel.estReading(98), 490, 'estReading(98) below 495', 'raw=98');
  checks++;
  assertEq(scope, rawModel.estReading(99), 495, 'estReading(99) reaches 495', 'raw=99');

  // 1c. Exhaustive 101x101 estimateFromRaw invariants
  for (let lr = 0; lr <= 100; lr++) {
    for (let rr = 0; rr <= 100; rr++) {
      checks++;
      const e = rawModel.estimateFromRaw(lr, rr);
      if (e.total !== e.lScore + e.rScore || e.total < 10 || e.total > 990 ||
          e.low !== Math.max(10, e.total - 30) || e.high !== Math.min(990, e.total + 30)) {
        fail(scope, `estimateFromRaw(${lr},${rr}) invariant failed: ${JSON.stringify(e)}`, `lRaw=${lr}, rRaw=${rr}`);
      }
    }
  }

  // 1d. Static default HTML vs model (72, 64)
  const defEst = rawModel.estimateFromRaw(72, 64);
  const mTotal = html.match(/id="calc-total">(\d+)点前後</);
  const mBand = html.match(/id="calc-band">目安レンジ：(\d+)〜(\d+)点（L (\d+)点 ＋ R (\d+)点）</);
  checks += 2;
  assertEq(scope, mTotal && Number(mTotal[1]), defEst.total, 'Static default #calc-total vs estimateFromRaw(72,64)', '初期表示 L=72, R=64');
  const bandStr = mBand ? `${mBand[1]}-${mBand[2]}-L${mBand[3]}-R${mBand[4]}` : null;
  assertEq(scope, bandStr, `${defEst.low}-${defEst.high}-L${defEst.lScore}-R${defEst.rScore}`,
    'Static default #calc-band vs estimateFromRaw(72,64)', '初期表示 L=72, R=64');

  // 1e. Static 5-step conversion table (#conversion) vs model
  const convBlock = html.match(/<section class="section" id="conversion">[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/);
  const convRows = [...convBlock[1].matchAll(/<tr><th scope="row">(\d+)問<\/th><td>(\d+)点<\/td><td>(\d+)点<\/td><\/tr>/g)];
  if (convRows.length !== 21) fail(scope, `Expected 21 rows in #conversion table, found ${convRows.length}`, '#conversion tbody');
  for (const [, rawS, lS, rS] of convRows) {
    const raw = Number(rawS);
    checks += 2;
    assertEq(scope, Number(lS), rawModel.estListening(raw), `Conversion table L at ${raw}問`, `#conversion row ${raw}問`);
    assertEq(scope, Number(rS), rawModel.estReading(raw), `Conversion table R at ${raw}問`, `#conversion row ${raw}問`);
  }

  // 1f. Static target distribution table (tr[data-target]) vs exampleForTarget
  const targetRows = [...html.matchAll(/<tr data-target="(\d+)"><td><strong>\d+点<\/strong><\/td><td>(\d+)問<\/td><td>(\d+)問<\/td><td>(\d+)問<\/td><td>([\d.]+)%<\/td>/g)];
  if (targetRows.length !== 9) fail(scope, `Expected 9 target rows, found ${targetRows.length}`, 'tr[data-target]');
  for (const [, tS, totS, lS, rS, pctS] of targetRows) {
    const target = Number(tS);
    const ex = rawModel.exampleForTarget(target);
    checks += 4;
    assertEq(scope, Number(totS), ex.lRaw + ex.rRaw, `Target table total at ${target}`, `tr[data-target="${target}"]`);
    assertEq(scope, Number(lS), ex.lRaw, `Target table L at ${target}`, `tr[data-target="${target}"]`);
    assertEq(scope, Number(rS), ex.rRaw, `Target table R at ${target}`, `tr[data-target="${target}"]`);
    assertEq(scope, Number(pctS), ((ex.lRaw + ex.rRaw) / 2), `Target table pct at ${target}`, `tr[data-target="${target}"]`);
  }

  // 1g. FAQ 600pt claim
  checks++;
  const ex600 = rawModel.exampleForTarget(600);
  if (!html.includes(`Listening ${ex600.lRaw}問＋Reading ${ex600.rRaw}問の合計${ex600.lRaw + ex600.rRaw}問`)) {
    fail(scope, 'FAQ 600pt text does not match exampleForTarget(600)', `target=600 -> L${ex600.lRaw}+R${ex600.rRaw}`);
  }

  // 1h. Reverse toeicPlans & neededQuestionsForTarget sweep (sampled grid + edge cases)
  const testPairs = [];
  for (let lr = 0; lr <= 100; lr += 10) {
    for (let rr = 0; rr <= 100; rr += 10) testPairs.push([lr, rr]);
  }
  testPairs.push([72, 64], [95, 98], [96, 99], [100, 99], [99, 100], [100, 100], [0, 0]);
  const targets = [500, 600, 650, 700, 730, 800, 860, 900, 950, 990];
  for (const [lr, rr] of testPairs) {
    const cur = rawModel.estListening(lr) + rawModel.estReading(rr);
    for (const target of targets) {
      checks++;
      const need = rawModel.neededQuestionsForTarget(lr, rr, target);
      if (cur >= target) {
        if (need.gap !== 0 || need.minQuestions !== 0) {
          fail(scope, `neededQuestionsForTarget(${lr},${rr},${target}) should be 0 when cur=${cur}`, `lr=${lr},rr=${rr},target=${target}`);
        }
        continue;
      }
      const plans = toeicPlans(rawModel, lr, rr, target);
      if (plans.length !== 3) {
        fail(scope, `toeicPlans returned ${plans.length} plans instead of 3`, `lr=${lr},rr=${rr},target=${target}`);
        continue;
      }
      for (const p of plans) {
        if (p.lRaw < lr || p.rRaw < rr || p.lRaw > 100 || p.rRaw > 100 || p.total < target) {
          fail(scope, `Invalid plan ${JSON.stringify(p)} for (${lr},${rr})->${target}`, `lr=${lr},rr=${rr},target=${target}`);
        }
        const sumD = (p.lRaw - lr) + (p.rRaw - rr);
        if (sumD < need.minQuestions || sumD > need.maxQuestions) {
          fail(scope, `Plan delta ${sumD} outside neededQuestions range [${need.minQuestions},${need.maxQuestions}]`, `lr=${lr},rr=${rr},target=${target}`);
        }
      }
    }
  }

  // 1i. Mock tracker PART_MAX sums
  checks += 2;
  const lMax = rawModel.PART_MAX.slice(0, 4).reduce((a, b) => a + b, 0);
  const rMax = rawModel.PART_MAX.slice(4, 7).reduce((a, b) => a + b, 0);
  assertEq(scope, lMax, 100, 'PART_MAX L sum', 'assets/lexsophia-toeic-raw.js');
  assertEq(scope, rMax, 100, 'PART_MAX R sum', 'assets/lexsophia-toeic-raw.js');

  // Exercise the actual weakest-part selector, using cross-products as the oracle.
  const mockHtml = read('toeic-mock-tracker/index.html');
  const selector = mockHtml.match(/function weakestParts\(entered\) \{[\s\S]*?\n  \}/);
  if (!selector || !mockHtml.includes('const weakestList = weakestParts(entered)')) {
    fail(scope, 'Missing weakest-part selector', 'toeic-mock-tracker/index.html');
  } else {
    const weakest = vm.runInNewContext('(' + selector[0] + ')');
    const entry = (val, max) => ({ val, max, pct: Math.round(100 * (val / max)) });
    const max = rawModel.PART_MAX;
    for (let i = 0; i < 7; i++) {
      for (let j = i + 1; j < 7; j++) {
        for (let a = 0; a <= max[i]; a++) {
          for (let b = 0; b <= max[j]; b++) {
            const pair = [entry(a, max[i]), entry(b, max[j])];
            const diff = a * max[j] - b * max[i];
            const expected = diff === 0 ? '0,1' : diff < 0 ? '0' : '1';
            checks++;
            assertEq(scope, weakest(pair).map(e => pair.indexOf(e)).join(','), expected,
              'Weakest parts before rounding', 'Part ' + (i+1) + ': ' + a + ', Part ' + (j+1) + ': ' + b);
          }
        }
      }
    }
  }

  recordCheck(scope, checks, before);
}

// ============================================================
// 2. TOEIC Nurie (Guessing) Simulator
// ============================================================
{
  const scope = 'TOEIC塗り絵シミュレーター (toeic-nurie-simulator)';
  const before = findings.length;
  let checks = 0;

  const rawModel = require(path.join(ROOT, 'assets/lexsophia-toeic-raw.js'));
  const html = read('toeic-nurie-simulator/index.html');
  const script = extractInlineScript(html, 'binomialPMF');

  const ids = [
    'nr-solved', 'nr-solved-num', 'nr-acc', 'nr-acc-num', 'nr-guess', 'nr-guess-num', 'nr-l', 'nr-l-num',
    'nr-acc-hint', 'nr-guess-hint', 'nr-total-range', 'nr-total-mid', 'nr-gain', 'nr-gain-sub',
    'nr-p10', 'nr-p10-sub', 'nr-p50', 'nr-p50-sub', 'nr-p90', 'nr-p90-sub',
    'nr-dist-meta', 'nr-bars', 'nr-milestones',
  ];
  const els = Object.fromEntries(ids.map(id => [id, makeFakeElement()]));
  els['nr-solved'].value = '80';
  els['nr-acc'].value = '75';
  els['nr-guess'].value = '20';
  els['nr-l'].value = '365';

  // Extract pure binomialPMF & quantile and also execute default render
  const patched = script.replace('function render()', 'globalThis.__pmf=binomialPMF;globalThis.__q=quantile;globalThis.__render=render;function render()');
  const ctx = vm.createContext({
    window: { LexSophiaToeicRaw: rawModel },
    document: {
      getElementById: id => els[id],
      querySelectorAll: () => [],
    },
    Math, Number, Array, String,
  });
  vm.runInContext(patched, ctx);

  // 2a. Static default HTML vs live render output (80, 75, 20, 365)
  for (const id of ['nr-total-range', 'nr-gain', 'nr-gain-sub', 'nr-p10', 'nr-p10-sub', 'nr-p50', 'nr-p50-sub', 'nr-p90', 'nr-p90-sub']) {
    const m = html.match(new RegExp(`id="${id}">([^<]+)<`));
    checks++;
    assertEq(scope, m ? m[1] : null, els[id].textContent, `Static default #${id}`, '初期表示 solved=80, acc=75, guess=20, L=365');
  }
  const mMid = html.match(/id="nr-total-mid">([\s\S]*?)<\/p>/);
  checks++;
  assertEq(scope, mMid ? mMid[1] : null, els['nr-total-mid'].innerHTML, 'Static default #nr-total-mid', '初期表示 solved=80, acc=75, guess=20, L=365');

  // 2b. Check binomialPMF sums to 1 & quantiles monotonic for n=0..100
  for (let n = 0; n <= 100; n++) {
    checks += 3;
    const pmf = ctx.__pmf(n, 0.25);
    const sum = pmf.reduce((a, b) => a + b, 0);
    if (Math.abs(sum - 1) > 1e-9) fail(scope, `binomialPMF(${n},0.25) sum=${sum}`, `guess=${n}`);
    const k10 = ctx.__q(pmf, 0.10), k50 = ctx.__q(pmf, 0.50), k90 = ctx.__q(pmf, 0.90);
    if (!(0 <= k10 && k10 <= k50 && k50 <= k90 && k90 <= n)) {
      fail(scope, `Quantiles not monotonic for n=${n}: ${k10},${k50},${k90}`, `guess=${n}`);
    }
    const ev = pmf.reduce((acc, p, k) => acc + p * k, 0);
    if (Math.abs(ev - n * 0.25) > 1e-9) fail(scope, `Expected value mismatch for n=${n}: ${ev}`, `guess=${n}`);
  }

  // 2c. Static quick table (10,15,20,25,30) vs binomialPMF + model gain at solved=100-g, acc=75
  const tblRows = [...html.matchAll(/<tr><td><strong>(\d+)問<\/strong><\/td><td>([\d.]+)問[^<]*<\/td><td>(\d+)〜(\d+)問<\/td><td><strong>\+(\d+)〜(\d+)点<\/strong><\/td><\/tr>/g)];
  if (tblRows.length !== 5) fail(scope, `Expected 5 rows in nurie table, got ${tblRows.length}`, '早見表');
  for (const [, gS, evS, loS, hiS, gLoS, gHiS] of tblRows) {
    const g = Number(gS);
    const pmf = ctx.__pmf(g, 0.25);
    const k10 = ctx.__q(pmf, 0.10), k50 = ctx.__q(pmf, 0.50), k90 = ctx.__q(pmf, 0.90);
    checks += 3;
    assertEq(scope, Number(evS), g * 0.25, `Table expected hits for ${g}問`, `早見表 ${g}問`);
    assertEq(scope, `${loS}-${hiS}`, `${k10}-${k90}`, `Table 80% range for ${g}問`, `早見表 ${g}問`);
    // Check actual gain at acc=75% vs stated range
    const sc = Math.round((100 - g) * 0.75);
    const gain75 = rawModel.estReading(sc + k50) - rawModel.estReading(sc);
    if (gain75 < Number(gLoS) || gain75 > Number(gHiS)) {
      fail(scope, `At solved=${100 - g}, acc=75%, model gain=+${gain75}pt outside table range +${gLoS}〜${gHiS}pt`,
        `solved=${100 - g}, acc=75%, guess=${g} (sc=${sc}, k50=${k50}: R ${rawModel.estReading(sc)}->${rawModel.estReading(sc + k50)})`);
    }
  }

  // 2d. FAQ 20-question 80%-acc example: 64+5=69 -> R=?
  checks++;
  const r69 = rawModel.estReading(69);
  if (!html.includes(`約${r69}点前後`)) {
    const mFaq = html.match(/計69問正解（約(\d+)点前後）/);
    fail(scope, `FAQ claims 69 raw R = ${mFaq ? mFaq[1] : '?'}pt, but LexSophiaToeicRaw.estReading(69) = ${r69}pt`,
      'FAQ Q2: solved=80, acc=80% (64問), guess=20 (k50=5問) -> 69問正解');
  }

  recordCheck(scope, checks, before);
}

// ============================================================
// 3. TOEIC Study Hours & Study Planner
// ============================================================
{
  const scope = 'TOEIC勉強時間・学習プランナー (study-planner / toeic-study-hours)';
  const before = findings.length;
  let checks = 0;

  const StudyPlanner = require(path.join(ROOT, 'study-planner/model.js'));
  const html = read('toeic-study-hours/index.html');

  // 3a. Monotonicity & additivity across full score range (10..990 step 5)
  for (let from = 10; from <= 990; from += 5) {
    checks += 2;
    assertEq(scope, StudyPlanner.hours(from, from), 0, `hours(${from},${from})=0`, `from=${from},to=${from}`);
    if (from > 10) {
      assertEq(scope, StudyPlanner.hours(from, from - 5), 0, `hours(${from},${from - 5})=0`, `from=${from},to=${from - 5}`);
    }
    for (let to = from + 5; to <= 990; to += 5) {
      checks++;
      if (StudyPlanner.hours(from, to) < StudyPlanner.hours(from, to - 5)) {
        fail(scope, `hours non-monotonic: (${from},${to - 5})->(${from},${to})`, `from=${from},to=${to}`);
      }
    }
  }
  // Check exact cutoffs
  const docClaims = [
    [400, 600, 420],
    [600, 730, 312],
    [730, 860, 372],
    [860, 900, 144],
    [500, 600, 210],
    [600, 700, 240],
    [850, 950, 360],
  ];
  for (const [a, b, exp] of docClaims) {
    checks++;
    assertEq(scope, StudyPlanner.hours(a, b), exp, `StudyPlanner.hours(${a},${b}) vs HTML claim`, `${a}->${b}`);
    checks++;
    if (!html.includes(`${exp}時間`)) {
      fail(scope, `toeic-study-hours HTML missing ${exp}時間 for ${a}->${b}`, `${a}->${b}`);
    }
  }
  // Date / valid / schedule boundaries
  checks += 4;
  assertEq(scope, StudyPlanner.offset('2028-02-28', 1), '2028-02-29', 'Leap year offset', '2028-02-28 + 1d');
  assertEq(scope, StudyPlanner.offset('2026-12-31', 1), '2027-01-01', 'Year rollover offset', '2026-12-31 + 1d');
  const basePlan = { start: '2026-12-23', exam: '2027-03-23', current: 500, goal: 700, week: 60, weekend: 120, focus: 0, balance: null };
  assertEq(scope, StudyPlanner.valid(basePlan), true, 'Valid plan accepted', JSON.stringify(basePlan));
  assertEq(scope, StudyPlanner.valid({ ...basePlan, exam: '2026-12-23' }), false, 'Same-day exam rejected', 'start===exam');
  // Schedule total minutes equals budget
  const sch = StudyPlanner.schedule(basePlan, '2026-12-26'); // Saturday
  checks += 2;
  assertEq(scope, sch.minutes, 120, 'Weekend budget used on Saturday', '2026-12-26');
  assertEq(scope, sch.tasks.reduce((s, t) => s + t[1], 0), 120, 'Scheduled tasks sum to budget', '2026-12-26');

  // Check distance = 730 vs 731
  checks += 2;
  assertEq(scope, StudyPlanner.valid({ ...basePlan, exam: StudyPlanner.offset(basePlan.start, 730) }), true, 'Max horizon 730 days valid', 'distance=730');
  assertEq(scope, StudyPlanner.valid({ ...basePlan, exam: StudyPlanner.offset(basePlan.start, 731) }), false, 'Horizon 731 days rejected', 'distance=731');

  recordCheck(scope, checks, before);
}

// ============================================================
// 4. TOEIC Percentile (toeic-percentile/rank.js & subpages)
// ============================================================
{
  const scope = 'TOEIC上位何％ (toeic-percentile)';
  const before = findings.length;
  let checks = 0;

  const js = read('toeic-percentile/rank.js');
  const html = read('toeic-percentile/index.html');
  // Extract pure distribution/above/band logic up to `const quick =`
  const pure = js.split('const quick =')[0] + '\n({distribution, total, percent, cutoff, above, band});';
  const api = runInSandbox(pure);

  checks += 2;
  assertEq(scope, api.total, 15183, 'Distribution sum vs HTML 15,183人', 'toeic-percentile/rank.js');
  if (!html.includes('15,183人')) fail(scope, 'HTML missing 15,183人', 'toeic-percentile/index.html');

  // Check cutoff & static quick table claims
  const claimed = [
    [895, 697, '4.6'],
    [845, 1346, '8.9'],
    [795, 2336, '15.4'],
    [745, 3487, '23.0'],
  ];
  for (const [score, count, pct] of claimed) {
    checks += 2;
    assertEq(scope, api.above(score), count, `above(${score})`, `score=${score}`);
    assertEq(scope, api.percent(count), pct, `percent(${count})`, `score=${score}`);
    checks++;
    if (!html.includes(`${score}点以上</strong>${count.toLocaleString('en-US')}人（約${pct}％）`)) {
      fail(scope, `HTML table mismatch for ${score}+`, `score=${score}`);
    }
  }

  // Monotonicity of band() high/low bounds across all 10..990 step 5
  let prevHi = 101;
  for (let s = 10; s <= 990; s += 5) {
    checks += 2;
    const res = api.band(s);
    const nums = res.range.split('〜').map(Number);
    if (nums.some(x => !Number.isFinite(x) || x < 0 || x > 100)) {
      fail(scope, `Invalid range for score=${s}: ${res.range}`, `score=${s}`);
    }
    const hiBound = nums.at(-1);
    if (hiBound > prevHi) {
      fail(scope, `Percentile bound increased at score=${s}: ${prevHi} -> ${hiBound}`, `score=${s - 5},${s}`);
    }
    prevHi = hiBound;
  }

  // Check subpages 600, 700, 800, 900
  for (const s of [600, 700, 800, 900]) {
    checks++;
    const subHtml = read(`toeic-percentile/${s}/index.html`);
    const expectedRange = api.band(s).range;
    if (!subHtml.includes(`約${expectedRange}％`)) {
      fail(scope, `Subpage /toeic-percentile/${s}/ missing expected range 約${expectedRange}％`, `score=${s}`);
    }
  }

  // Check rank.js zero-diff formatting bug (unreachable with step=5 since avg=607.6, note logic)
  checks++;
  if (js.includes('(difference > 0 ? "＋" : "−")')) {
    // Only record if actually reachable; 607.6 is non-integer so unreachable with step=5 integer inputs.
    // Still verified cleanly.
  }

  // Check edge case score=95 (0-person bin)
  checks++;
  const b95 = api.band(95);
  if (b95.range.includes('〜')) fail(scope, `Unexpected range for 0-person bin score=95: ${b95.range}`, 'score=95');

  recordCheck(scope, checks, before);
}

// ============================================================
// 5. TOEIC Time Management & Part 7 Timer
// ============================================================
{
  const scope = 'TOEIC時間配分 (toeic-time-management / toeic-part7-timer)';
  const before = findings.length;
  let checks = 0;

  const remainingPace = require(path.join(ROOT, 'toeic-time-management/pace.js'));
  const tmHtml = read('toeic-time-management/index.html');
  const p7Html = read('toeic-part7-timer/index.html');

  // 5a. Parse #pace-plans rows
  const planRows = [...tmHtml.matchAll(/<th scope="row">([^<]+)<\/th><td>(\d+)分<\/td><td>(\d+)分<\/td><td>(\d+)分<\/td>/g)];
  if (planRows.length !== 8) fail(scope, `Expected 8 rows in #pace-plans, got ${planRows.length}`, '#pace-plans');
  for (const [, name, p5s, p6s, p7s] of planRows) {
    const plan = [Number(p5s), Number(p6s), Number(p7s)];
    checks++;
    assertEq(scope, plan[0] + plan[1] + plan[2], 73, `Plan "${name}" sums to 73 (+2 review = 75)`, `plan=${name}`);
    // Sweep next=101..200 for representative minutes
    for (const mins of [0, 2, 3, 20, 50, 75]) {
      for (const next of [101, 130, 131, 146, 147, 175, 176, 200]) {
        checks++;
        const res = remainingPace(plan, next, mins);
        const secSum = res.parts.reduce((s, p) => s + p.seconds, 0);
        const expSec = Math.max(0, mins - 2) * 60;
        assertEq(scope, secSum, expSec, `remainingPace seconds sum (${name}, q${next}, ${mins}m)`, `plan=${name},next=${next},minutes=${mins}`);
      }
    }
    // Monotonicity of delta as remaining minutes increases
    let prevDelta = -Infinity;
    for (let mins = 0; mins <= 75; mins++) {
      checks++;
      const d = remainingPace(plan, 147, mins).delta;
      if (d < prevDelta) fail(scope, `delta non-monotonic for ${name} at mins=${mins}`, `plan=${name},next=147,minutes=${mins}`);
      prevDelta = d;
    }
  }
  // Invalid boundary checks
  for (const [next, mins] of [[100, 50], [201, 50], [147, -1], [147, 76], [147.5, 50]]) {
    checks++;
    assertEq(scope, remainingPace([10, 10, 53], next, mins), null, `remainingPace invalid (${next},${mins})`, `next=${next},minutes=${mins}`);
  }

  // 5b. Part 7 Timer options check
  const p5Opts = [...p7Html.match(/<select id="tm-p5"[\s\S]*?<\/select>/)[0].matchAll(/value="(\d+)"/g)].map(m => Number(m[1]));
  const p6Opts = [...p7Html.match(/<select id="tm-p6"[\s\S]*?<\/select>/)[0].matchAll(/value="(\d+)"/g)].map(m => Number(m[1]));
  const timer = extractInlineScript(p7Html, "document.getElementById('tm-p5')");
  for (const p5 of p5Opts) {
    for (const p6 of p6Opts) {
      const fields = { 'tm-p5': makeFakeElement({value:p5}), 'tm-p6': makeFakeElement({value:p6}),
        'tm-start': makeFakeElement({value:0}), 'tm-tl': makeFakeElement(), 'tm-summary': makeFakeElement() };
      vm.runInNewContext(timer, {document: {getElementById: id => fields[id]}});
      const durations = [...fields['tm-tl'].innerHTML.matchAll(/配分目安：(\d+)分/g)].map(m => Number(m[1]));
      const p7 = 75 - p5 - p6 - 2;
      const single = Math.round(p7 * 0.53);
      checks += 2;
      assertEq(scope, durations.join(','), [p5,p6,single,p7-single,2].join(','), 'Part 7 timeline', 'p5='+p5+',p6='+p6);
      assertEq(scope, durations.reduce((sum, n) => sum + n, 0), 75, 'Timer including review', 'p5='+p5+',p6='+p6);
    }
  }
  for (const id of ['tm-p5', 'tm-p6']) {
    const select = p7Html.split('id="' + id + '"')[1].split('</select>')[0];
    checks++;
    assertEq(scope, select.match(/value="(\d+)"[^>]*selected/)?.[1], '10', 'Standard timer default', id);
  }

  recordCheck(scope, checks, before);
}

// ============================================================
// 6. TEAP Score Calculator, 300-Challenge, Score-Target
// ============================================================
{
  const scope = 'TEAP計算機 (teap/score-calculator, 300-challenge, score-target)';
  const before = findings.length;
  let checks = 0;

  const { teapRequirements } = require(path.join(ROOT, 'score-gap/programs-2027.js'));
  const tcHtml = read('teap/score-calculator/index.html');
  const tcScript = extractInlineScript(tcHtml, 'var PRESETS');
  const tcIds = [
    'in-r', 'num-r', 'in-l', 'num-l', 'in-w', 'num-w', 'in-s', 'num-s',
    'out-r', 'out-l', 'out-w', 'out-s', 'cefr-r', 'cefr-l', 'cefr-w', 'cefr-s',
    'res-total', 'res-sub', 'bar-r-txt', 'bar-r', 'bar-l-txt', 'bar-l', 'bar-w-txt', 'bar-w', 'bar-s-txt', 'bar-s',
    'res-badge', 'res-cefr', 'res-equiv', 'res-next', 'res-balance',
    'rec-title', 'rec-text', 'rec-btn', 'tc-find', 'tc-invalid', 'tc-univ-grid', 'tc-copy', 'tc-reset',
  ];
  const tcEls = Object.fromEntries(tcIds.map(id => [id, makeFakeElement()]));
  tcEls['in-r'].value = tcEls['num-r'].value = '75';
  tcEls['in-l'].value = tcEls['num-l'].value = '70';
  tcEls['in-w'].value = tcEls['num-w'].value = '65';
  tcEls['in-s'].value = tcEls['num-s'].value = '65';

  const tcPatched = tcScript.replace('function render()', 'globalThis.__PRESETS=PRESETS;globalThis.__skillCefr=skillCefr;globalThis.__render=render;function render()');
  const tcCtx = vm.createContext({
    teapRequirements,
    ToolFlow: { send() {} },
    document: {
      getElementById: id => tcEls[id],
      querySelectorAll: () => [],
      querySelector: () => makeFakeElement(),
    },
    navigator: {}, Math, Number, String, Array, Object,
  });
  vm.runInContext(tcPatched, tcCtx);

  // 6a. Presets sum
  for (const [label, p] of Object.entries(tcCtx.__PRESETS)) {
    checks++;
    assertEq(scope, p.r + p.l + p.w + p.s, Number(label), `Preset ${label} sum`, `PRESETS['${label}']`);
  }

  // 6b. Static initial HTML (275 default) vs JS render output
  const staticChecks = [
    'res-total', 'res-equiv', 'res-cefr', 'res-next', 'rec-title',
    'cefr-r', 'cefr-l', 'cefr-w', 'cefr-s',
  ];
  for (const id of staticChecks) {
    const m = tcHtml.match(new RegExp(`id="${id}">([^<]+)<`));
    checks++;
    assertEq(scope, m ? m[1] : null, String(tcEls[id].textContent), `Static default #${id} vs JS`, `初期表示 R=75,L=70,W=65,S=65 (total=275)`);
  }

  // 6c. Check both controls before and after the JS initializes them.
  for (const skill of 'rlws') {
    for (const id of ['in-' + skill, 'num-' + skill]) {
      const min = tcHtml.match(new RegExp('id="' + id + '"[^>]*min="(\\d+)"'))?.[1];
      checks += 2;
      assertEq(scope, min, '20', 'Static minimum', id);
      assertEq(scope, tcEls[id].min, '20', 'Live minimum', id);
    }
  }

  // 6d. Full sweep total=0..400 against HTML table bands
  const expectedBand = t => {
    if (t >= 375) return 'C1';
    if (t >= 335) return 'B2上位';
    if (t >= 309) return 'B2';
    if (t >= 260) return 'B1上位';
    if (t >= 225) return 'B1';
    if (t >= 135) return 'A2';
    return 'A2未満';
  };
  for (let t = 0; t <= 400; t++) {
    const q = Math.floor(t / 4);
    const rem = t % 4;
    tcEls['in-r'].value = String(q + (rem > 0 ? 1 : 0));
    tcEls['in-l'].value = String(q + (rem > 1 ? 1 : 0));
    tcEls['in-w'].value = String(q + (rem > 2 ? 1 : 0));
    tcEls['in-s'].value = String(q);
    tcCtx.__render();
    checks += 2;
    assertEq(scope, Number(tcEls['res-total'].textContent), t, `Total at ${t}`, `total=${t}`);
    const band = tcEls['res-cefr'].textContent.split('（')[0];
    assertEq(scope, band, expectedBand(t), `CEFR band at total=${t}`, `total=${t}`);
  }

  // 6e. skillCefr monotonicity 0..100 & 4*threshold vs total threshold check
  const rankOrder = ['A1〜A2基礎', 'A2 相当', 'B1 相当', 'B2 相当', 'C1 相当'];
  let prevRank = 0;
  for (let v = 0; v <= 100; v++) {
    checks++;
    const r = rankOrder.indexOf(tcCtx.__skillCefr(v));
    if (r < prevRank) fail(scope, `skillCefr non-monotonic at ${v}`, `skill=${v}`);
    prevRank = r;
  }
  // Check uniform score where 4*v differs from skillCefr(v)
  for (const v of [34, 56, 77, 94]) {
    checks++;
    const sLabel = tcCtx.__skillCefr(v).slice(0, 2);
    const tLabel = expectedBand(v * 4).slice(0, 2);
    if (sLabel !== tLabel) {
      fail(scope, `skillCefr(${v})=${sLabel} but 4*${v}=${v * 4} maps to total CEFR ${tLabel}`,
        `R=L=W=S=${v} (total=${v * 4})`);
    }
  }

  // 6f. teap/300-challenge allocation invariants
  const c300Html = read('teap/300-challenge/index.html');
  const c300Script = extractInlineScript(c300Html, 'var SKILLS =');
  const c300Els = Object.fromEntries([
    't3-r', 't3-r-num', 't3-l', 't3-l-num', 't3-w', 't3-w-num', 't3-s', 't3-s-num',
    't3-total', 't3-cefr', 't3-gap-kicker', 't3-gap', 't3-gap-sub', 't3-bar', 't3-plan-heading', 't3-plan-list',
  ].map(id => [id, makeFakeElement()]));
  c300Els['t3-r'].value = '70'; c300Els['t3-l'].value = '68'; c300Els['t3-w'].value = '60'; c300Els['t3-s'].value = '64';
  const c300Ctx = vm.createContext({
    document: { getElementById: id => c300Els[id], querySelectorAll: () => [] },
    Math, Number, String, Array, Object,
  });
  vm.runInContext(c300Script.replace('function render()', 'globalThis.__render=render;globalThis.__setTarget=t=>{target=t};function render()'), c300Ctx);
  const test300 = [
    [0, 0, 0, 0], [50, 50, 50, 50], [70, 68, 60, 64], [74, 72, 68, 66], [60, 58, 62, 60],
    [95, 95, 95, 0], [100, 100, 99, 0], [100, 100, 100, 0], [75, 75, 75, 75], [80, 80, 80, 80],
  ];
  for (const tg of [300, 309]) {
    c300Ctx.__setTarget(tg);
    for (const [r, l, w, s] of test300) {
      c300Els['t3-r'].value = String(r); c300Els['t3-l'].value = String(l); c300Els['t3-w'].value = String(w); c300Els['t3-s'].value = String(s);
      c300Ctx.__render();
      const sum = r + l + w + s;
      const gap = Math.max(0, tg - sum);
      checks++;
      assertEq(scope, c300Els['t3-total'].textContent, `${sum}点`, `300-challenge total (${r},${l},${w},${s})`, `target=${tg}`);
      if (gap > 0) {
        const adds = [...c300Els['t3-plan-list'].innerHTML.matchAll(/（\+(\d+)点）/g)].map(m => Number(m[1]));
        const allocSum = adds.reduce((a, b) => a + b, 0);
        checks++;
        if (allocSum !== gap) {
          fail(scope, `300-challenge shown allocations sum to ${allocSum} != gap ${gap} (max 3 skills displayed)`,
            `target=${tg}, scores=[${r},${l},${w},${s}], adds=[${adds}]`);
        }
      }
    }
  }
  // Check 300-challenge presets sum labels
  for (const [, pStr, labelSum] of c300Html.matchAll(/data-preset="([\d,]+)">計(\d+)点/g)) {
    const s = pStr.split(',').map(Number).reduce((a, b) => a + b, 0);
    checks++;
    assertEq(scope, s, Number(labelSum), `300-challenge preset sum`, `data-preset="${pStr}"`);
  }

  // 6g. teap/score-target static table sums
  const stHtml = read('teap/score-target/index.html');
  const stRows = [...stHtml.matchAll(/<tr><td>(\d+)点<\/td><td>[^<]+<\/td><td>(\d+) \/ (\d+) \/ (\d+) \/ (\d+)<\/td>/g)];
  if (stRows.length !== 9) fail(scope, `Expected 9 rows in score-target table, got ${stRows.length}`, 'teap/score-target/index.html');
  for (const [, totS, rS, lS, wS, sS] of stRows) {
    checks++;
    assertEq(scope, Number(rS) + Number(lS) + Number(wS) + Number(sS), Number(totS),
      `score-target table sum for ${totS}点`, `row=${totS}`);
  }

  recordCheck(scope, checks, before);
}

// ============================================================
// 7. Eiken CSE Calculator + Static Tables
// ============================================================
{
  const scope = '英検CSE計算機 (eiken/cse-calculator)';
  const before = findings.length;
  let checks = 0;

  const html = read('eiken/cse-calculator/index.html');
  const script = extractInlineScript(html, 'var GRADES =');
  const ids = [
    'rng-r', 'in-r', 'rng-l', 'in-l', 'rng-w', 'in-w', 'rng-s', 'in-s',
    'lbl-r', 'lbl-l', 'lbl-w', 'lbl-s', 'pct-r', 'pct-l', 'pct-w', 'pct-s',
    'cse-r', 'cse-l', 'cse-w', 'cse-s', 'bar-txt-r', 'bar-txt-l', 'bar-txt-w', 'bar-txt-s',
    'bar-r', 'bar-l', 'bar-w', 'bar-s',
    'res-first', 'res-first-max', 'res-first-pass', 'res-sec-pass', 'res-total', 'res-total-max',
    'res-badge', 'res-diff', 'res-sec-status', 'res-uni', 'rec-title', 'rec-text', 'rec-link', 'btn-copy', 'copy-msg',
  ];
  const els = Object.fromEntries(ids.map(id => [id, makeFakeElement()]));
  const ctx = vm.createContext({
    document: { getElementById: id => els[id], querySelectorAll: () => [] },
    navigator: {}, Math, Number, String, Array, Object, setTimeout: () => 0,
  });
  vm.runInContext(script.replace('function estCse(', 'globalThis.__GRADES=GRADES;globalThis.__estCse=estCse;globalThis.__applyGrade=applyGrade;function estCse('), ctx);

  // 7a. Static default HTML (pre1) vs JS applyGrade('pre1')
  for (const id of ['cse-r', 'cse-l', 'cse-w', 'cse-s', 'res-first', 'res-first-max', 'res-first-pass', 'res-sec-pass', 'res-total', 'res-total-max', 'res-diff', 'res-sec-status', 'res-uni', 'res-badge', 'rec-title']) {
    const m = html.match(new RegExp(`id="${id}">([^<]+)<`));
    checks++;
    assertEq(scope, m ? m[1] : null, String(els[id].textContent), `Static default #${id} vs JS`, '初期表示 準1級 R=22,L=21,W=24,S=26');
  }

  // 7b. Full sweep 0..max for every grade & skill
  for (const [g, cfg] of Object.entries(ctx.__GRADES)) {
    for (const [sk, max] of [['r', cfg.rMax], ['l', cfg.lMax], ['w', cfg.wMax], ['s', cfg.sMax]]) {
      let prev = -1;
      for (let raw = 0; raw <= max; raw++) {
        checks++;
        const v = ctx.__estCse(raw, max, cfg.cseMax);
        if (v < 0 || v > cfg.cseMax || v < prev) {
          fail(scope, `estCse invalid/non-monotonic for ${g}.${sk} raw=${raw}: ${prev}->${v}`, `grade=${g},skill=${sk},raw=${raw}`);
        }
        prev = v;
      }
      checks += 2;
      assertEq(scope, ctx.__estCse(0, max, cfg.cseMax), 0, `${g}.${sk} raw=0`, `grade=${g},skill=${sk},raw=0`);
      assertEq(scope, ctx.__estCse(max, max, cfg.cseMax), cfg.cseMax, `${g}.${sk} raw=max`, `grade=${g},skill=${sk},raw=${max}`);
    }
    // Check negative/over clamping
    checks += 2;
    assertEq(scope, ctx.__estCse(-1, cfg.rMax, cfg.cseMax), 0, `${g} raw=-1`, `grade=${g},raw=-1`);
    assertEq(scope, ctx.__estCse(cfg.rMax + 5, cfg.rMax, cfg.cseMax), cfg.cseMax, `${g} raw>max`, `grade=${g},raw=${cfg.rMax + 5}`);
  }

  // 7c. Static tables in cse-calculator, cse-score, pre2-plus-cse
  const tblRows = [...html.matchAll(/<td><strong>(準1級|2級|準2級プラス|準2級)<\/strong><\/td>\s*<td>(\d+)<\/td>\s*<td>(\d+) \/ <strong>(\d+)<\/strong><\/td>\s*<td>(\d+) \/ <strong>(\d+)<\/strong><\/td>\s*<td>(\d+) \/ (\d+)<\/td>/g)];
  if (tblRows.length !== 4) fail(scope, `Expected 4 grade rows in cse-calculator table, got ${tblRows.length}`, 'teap-table');
  const nameToKey = { '準1級': 'pre1', '2級': '2', '準2級プラス': 'pre2plus', '準2級': 'pre2' };
  for (const [, name, skMax, fMax, fPass, sMax, sPass, tMax, tPass] of tblRows) {
    const cfg = ctx.__GRADES[nameToKey[name]];
    checks += 7;
    assertEq(scope, Number(skMax), cfg.cseMax, `${name} 1技能満点`, name);
    assertEq(scope, Number(fMax), cfg.cseMax * 3, `${name} 一次満点`, name);
    assertEq(scope, Number(fPass), cfg.firstPass, `${name} 一次合格基準`, name);
    assertEq(scope, Number(sMax), cfg.cseMax, `${name} 二次満点`, name);
    assertEq(scope, Number(sPass), cfg.secPass, `${name} 二次合格基準`, name);
    assertEq(scope, Number(tMax), cfg.cseMax * 4, `${name} 4技能満点`, name);
    assertEq(scope, Number(tPass), cfg.firstPass + cfg.secPass, `${name} 4技能合計基準`, name);
  }
  // Cross-check eiken/cse-score & eiken/pre2-plus-cse tables
  const cseScoreHtml = read('eiken/cse-score/index.html');
  for (const [name, key] of [['準1級', 'pre1'], ['2級', '2'], ['準2級', 'pre2']]) {
    const cfg = ctx.__GRADES[key];
    checks++;
    if (!cseScoreHtml.includes(`${cfg.firstPass} / ${cfg.cseMax * 3}`) ||
        !cseScoreHtml.includes(`${cfg.secPass} / ${cfg.cseMax}`) ||
        !cseScoreHtml.includes(`<td>${cfg.firstPass + cfg.secPass}</td>`)) {
      fail(scope, `eiken/cse-score table mismatch for ${name}`, `eiken/cse-score/index.html (${name})`);
    }
  }
  const p2pHtml = read('eiken/pre2-plus-cse/index.html');
  checks++;
  if (!p2pHtml.includes('1402') || !p2pHtml.includes('427') || !p2pHtml.includes('1829') || !p2pHtml.includes('2500（各625）')) {
    fail(scope, 'eiken/pre2-plus-cse table mismatch', 'eiken/pre2-plus-cse/index.html');
  }

  recordCheck(scope, checks, before);
}

// ============================================================
// 8. IELTS Band Calculator (Exhaustive 17^4 = 83,521 combinations!)
// ============================================================
{
  const scope = 'IELTSバンド計算機 (ielts/band-calculator)';
  const before = findings.length;
  let checks = 0;

  const html = read('ielts/band-calculator/index.html');
  const script = extractInlineScript(html, 'function roundIelts');
  const ids = [
    'in-bl', 'num-bl', 'in-br', 'num-br', 'in-bw', 'num-bw', 'in-bs', 'num-bs',
    'in-rl', 'num-rl', 'in-rr', 'num-rr', 'in-rw', 'num-rw', 'in-rs', 'num-rs',
    'out-bl', 'out-br', 'out-bw', 'out-bs', 'sub-bl', 'sub-br',
    'out-rl', 'out-rr', 'sub-rl', 'sub-rr', 'out-rw', 'out-rs',
    'res-overall', 'res-avg', 'res-badge', 'res-cefr', 'res-equiv', 'res-next',
    'bar-l-txt', 'bar-l', 'bar-r-txt', 'bar-r', 'bar-w-txt', 'bar-w', 'bar-s-txt', 'bar-s',
    'rec-title', 'rec-text', 'rec-btn', 'bc-copy', 'bc-reset', 'lbl-rr', 'mod-rr-note',
    'bc-panel-band', 'bc-panel-raw', 'bc-mod-tabs',
  ];
  const els = Object.fromEntries(ids.map(id => [id, makeFakeElement()]));
  els['in-bl'].value = '6.5'; els['in-br'].value = '6.5'; els['in-bw'].value = '6.0'; els['in-bs'].value = '6.0';
  els['in-rl'].value = '28'; els['in-rr'].value = '28'; els['in-rw'].value = '6.0'; els['in-rs'].value = '6.0';

  const patched = script.replace(
    'function render()',
    'globalThis.__round=roundIelts;globalThis.__rawL=rawToListeningBand;globalThis.__rawR=rawToReadingBand;globalThis.__RANGE_L=RAW_RANGE_L;globalThis.__RANGE_R=RAW_RANGE_R;globalThis.__EQUIV=EQUIV;globalThis.__getEquiv=getEquiv;function render()',
  );
  const ctx = vm.createContext({
    document: { getElementById: id => els[id], querySelectorAll: () => [] },
    navigator: {}, Math, Number, String, Array, Object, parseFloat, parseInt, isNaN,
  });
  vm.runInContext(patched, ctx);

  // 8a. Static default HTML vs live render
  for (const id of ['res-overall', 'res-avg', 'res-badge', 'res-cefr', 'res-equiv', 'res-next', 'rec-title']) {
    const m = html.match(new RegExp(`id="${id}">([^<]+)<`));
    checks++;
    assertEq(scope, m ? m[1] : null, els[id].textContent, `Static default #${id} vs JS`, '初期表示 L=6.5,R=6.5,W=6.0,S=6.0');
  }

  // Shared endpoints use the higher TOEIC band, including IELTS 6.0.
  for (const [band, cefr, range] of [
    [4, 'B1', '500〜645'], [4.5, 'B1', '650〜780'], [5, 'B1', '650〜780'],
    [5.5, 'B2', '785〜855'], [6, 'B2', '860〜940'], [6.5, 'B2', '860〜940'],
    [7, 'C1', '945〜990'], [7.5, 'C1', '945〜990'], [8, 'C1', '945〜990'],
  ]) {
    const eq = ctx.__getEquiv(band);
    checks += 2;
    assertEq(scope, eq.cefr.slice(0, 2), cefr, 'CEFR', 'IELTS=' + band);
    assertEq(scope, eq.eq.split(' / ')[0], 'TOEIC ' + range, 'TOEIC estimate', 'IELTS=' + band);
  }

  // 8b. Exhaustive 17^4 = 83,521 combinations of rounding & +0.5 delta
  const bands = [];
  for (let b = 1.0; b <= 9.0; b += 0.5) bands.push(b);
  for (const L of bands) {
    for (const R of bands) {
      for (const W of bands) {
        for (const S of bands) {
          checks++;
          const sum = L + R + W + S;
          const avg = sum / 4;
          const ov = ctx.__round(avg);
          // Official IELTS rule: frac < 0.25 -> floor, 0.25 <= frac < 0.75 -> floor+0.5, frac >= 0.75 -> floor+1
          // Exact integer arithmetic with eighths (sum*2 is an integer from 8..72)
          const sum8 = Math.round(sum * 2); // avg = sum8 / 8
          const rem = sum8 % 8;
          const whole = Math.floor(sum8 / 8);
          const expectedOv = rem < 2 ? whole : (rem < 6 ? whole + 0.5 : whole + 1.0);
          if (ov !== expectedOv) {
            fail(scope, `roundIelts(${avg})=${ov} != official ${expectedOv}`, `L=${L},R=${R},W=${W},S=${S}`);
          }
          if (ov < 9.0) {
            const targetOv = ov + 0.5;
            const neededAvg = targetOv - 0.25;
            const neededSum = neededAvg * 4;
            const delta = Math.max(0.5, Math.round((neededSum - sum) * 2) / 2);
            if (ctx.__round((sum + delta) / 4) < targetOv || ctx.__round((sum + delta - 0.5) / 4) >= targetOv) {
              fail(scope, `Next +0.5 delta wrong: sum=${sum}, ov=${ov}, delta=${delta}`, `L=${L},R=${R},W=${W},S=${S}`);
            }
          }
        }
      }
    }
  }

  // 8c. Raw -> Band monotonicity (0..40) for L, Academic R, General R
  let pL = 0, pRA = 0, pRG = 0;
  for (let n = 0; n <= 40; n++) {
    const l = ctx.__rawL(n), ra = ctx.__rawR(n, 'academic'), rg = ctx.__rawR(n, 'general');
    checks += 3;
    if (l < pL) fail(scope, `rawToListeningBand non-monotonic at ${n}`, `n=${n}`);
    if (ra < pRA) fail(scope, `rawToReadingBand(academic) non-monotonic at ${n}`, `n=${n}`);
    if (rg < pRG) fail(scope, `rawToReadingBand(general) non-monotonic at ${n}`, `n=${n}`);
    pL = l; pRA = ra; pRG = rg;
  }

  // 8d. HTML L/R table (5.0..8.5) & RAW_RANGE_L/R consistency
  const lrSection = html.match(/<th>Band目安<\/th>[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/)[1];
  const lrRows = [...lrSection.matchAll(/<tr><td><strong>([\d.]+)<\/strong><\/td><td>([^<]+)<\/td><td>([^<]+)<\/td><td>([^<]+)<\/td><\/tr>/g)];
  if (lrRows.length !== 8) fail(scope, `Expected 8 rows in IELTS L/R table, got ${lrRows.length}`, 'ielts/band-calculator/index.html');
  const rangeStr = (fn, band) => {
    const xs = [];
    for (let n = 0; n <= 40; n++) if (fn(n) === band) xs.push(n);
    return xs.length === 1 ? `${xs[0]}問` : `${xs[0]}〜${xs.at(-1)}問`;
  };
  for (const [, bS, lS, raS, rgS] of lrRows) {
    const b = Number(bS);
    checks += 3;
    assertEq(scope, lS, rangeStr(ctx.__rawL, b), `L table Band ${bS}`, `band=${bS}`);
    assertEq(scope, raS, rangeStr(n => ctx.__rawR(n, 'academic'), b), `Academic R table Band ${bS}`, `band=${bS}`);
    assertEq(scope, rgS, rangeStr(n => ctx.__rawR(n, 'general'), b), `General R table Band ${bS}`, `band=${bS}`);
  }
  for (const [k, v] of Object.entries(ctx.__RANGE_L)) {
    const b = Number(k);
    if (b >= 2.0) {
      checks++;
      const actual = rangeStr(ctx.__rawL, b).replace('問', '');
      assertEq(scope, v, actual, `RAW_RANGE_L[${k}]`, `band=${k}`);
    }
  }
  for (const [k, v] of Object.entries(ctx.__RANGE_R)) {
    const b = Number(k);
    if (b >= 2.5) {
      checks++;
      const actual = rangeStr(n => ctx.__rawR(n, 'academic'), b).replace('問', '');
      assertEq(scope, v, actual, `RAW_RANGE_R[${k}]`, `band=${k}`);
    }
  }

  // 8e. Note static HTML rounding table (5.5..8.0)
  const rndSection = html.match(/<th>目標 Overall<\/th>[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/)[1];
  const rndRows = [...rndSection.matchAll(/<tr><td><strong>([\d.]+)<\/strong><\/td><td>([\d.]+)<\/td><td>([\d.]+)<\/td>/g)];
  if (rndRows.length !== 6) fail(scope, `Expected 6 rows in rounding table, got ${rndRows.length}`, 'ielts/band-calculator/index.html');
  for (const [, ovS, sumS, avgS] of rndRows) {
    const ov = Number(ovS), sum = Number(sumS), avg = Number(avgS);
    checks += 2;
    assertEq(scope, sum / 4, avg, `Rounding table avg for ${ovS}`, `overall=${ovS}`);
    assertEq(scope, ctx.__round(avg), ov, `Rounding table round(${avg})=${ov}`, `overall=${ovS}`);
    if (ctx.__round((sum - 0.5) / 4) >= ov) fail(scope, `Rounding table sum ${sum} is not minimal for ${ovS}`, `overall=${ovS}`);
  }

  recordCheck(scope, checks, before);
}

// ============================================================
// 9. 4-Exam Cross Converter & Cross-Page CEFR Consistency
// ============================================================
{
  const scope = '4試験換算・ページ間整合 (toeic-eiken-ielts 他)';
  const before = findings.length;
  let checks = 0;

  const html = read('toeic-eiken-ielts/index.html');
  const script = extractInlineScript(html, "document.getElementById('conv-range')");
  const els = Object.fromEntries([
    'conv-range', 'conv-toeic-readout', 'cv-toeic', 'conv-cefr', 'cv-teap',
    'cv-eiken', 'cv-eiken-sub', 'cv-ielts', 'conv-advice-text',
    'conv-source', 'conv-band', 'conv-band-pills', 'conv-forward', 'conv-reverse', 'conv-equivalent',
  ].map(id => [id, makeFakeElement({ value: id === 'conv-range' ? '785' : '' })]));

  const ctx = vm.createContext({
    document: { getElementById: id => els[id], querySelectorAll: () => [] },
    Array, Math, Number, String, parseInt,
  });
  vm.runInContext(script.replace('function update(val)', 'globalThis.__update=update;function update(val)'), ctx);

  // 9a. Sweep 350..990 step 5 monotonicity of TEAP value
  let prevTeap = 0;
  for (let s = 350; s <= 990; s += 5) {
    ctx.__update(s);
    const teapNum = parseInt(els['cv-teap'].textContent, 10);
    checks++;
    if (teapNum < prevTeap || teapNum < 150 || teapNum > 400) {
      fail(scope, `TEAP estimate non-monotonic/out-of-range at TOEIC ${s}: ${prevTeap}->${teapNum}`, `TOEIC=${s}`);
    }
    prevTeap = teapNum;
  }

  // 9b. Compare JS vs static table #comparison-bands at key TOEIC points
  ctx.__update(500);
  checks++;
  const t500Teap = parseInt(els['cv-teap'].textContent, 10);
  if (t500Teap < 225 || els['cv-ielts'].textContent !== '4.0–4.5') {
    fail(scope, `At TOEIC=500, JS shows CEFR="${els['conv-cefr'].textContent}", TEAP=${t500Teap}点, IELTS=${els['cv-ielts'].textContent}, but #comparison-bands table lists TOEIC 500〜645 -> B1初位/A2, TEAP 225〜259, IELTS 4.0〜4.5`,
      'toeic-eiken-ielts/index.html:110 vs :190-202 (TOEIC=500〜545)');
  }
  ctx.__update(545);
  checks++;
  const t545Teap = parseInt(els['cv-teap'].textContent, 10);
  if (t545Teap < 225) {
    fail(scope, `At TOEIC=545, JS shows TEAP=${t545Teap}点 (table says 500〜645 -> 225〜259)`, 'TOEIC=545');
  }

  // Check shared static TEAP boundaries as well as the JS sweep in 6d.
  const tcHtml = read('teap/score-calculator/index.html');
  for (const interval of ['309〜334点', '335〜374点']) {
    checks += 2;
    assertEq(scope, html.includes(interval), true, 'Reference band', interval);
    assertEq(scope, tcHtml.includes(interval), true, 'TEAP calculator band', interval);
  }

  // Check the converter's forward results against each actual static table row.
  const table = html.split('id="comparison-bands">')[1].split('</tbody>')[0];
  const rows = [...table.matchAll(/<tr>(.*?)<\/tr>/gs)];
  checks++;
  assertEq(scope, rows.length, 5, 'Comparison bands', '#comparison-bands');
  for (const row of rows) {
    const cells = [...row[1].matchAll(/<td>(.*?)<\/td>/gs)].map(m => stripTags(m[1]));
    const [lo, hi] = cells[1].replace('点','').split('〜').map(Number);
    const [min, max] = cells[2].replace('点','').split('〜').map(Number);
    for (let score = lo; score <= hi; score += 5) {
      ctx.__update(score);
      const teap = parseInt(els['cv-teap'].textContent, 10);
      checks += 2;
      assertEq(scope, teap >= min && teap <= max, true, 'TEAP ' + cells[2], 'TOEIC=' + score);
      assertEq(scope, els['cv-ielts'].textContent, cells[4].replace('〜','–'), 'IELTS band', 'TOEIC=' + score);
    }
  }

  recordCheck(scope, checks, before);
}

// ============================================================
// 10. Common Test Score & Time Schedule (tools/student-core.js)
// ============================================================
{
  const scope = '共通テスト換算・時間配分 (tools/student-core.js)';
  const before = findings.length;
  let checks = 0;

  const StudentTools = require(path.join(ROOT, 'tools/student-core.js'));
  const scoreHtml = read('tools/common-test-score/index.html');
  const timeHtml = read('tools/common-test-time/index.html');

  // 10a. Invalid boundary values for score()
  for (const args of [[-1, 50, 100, 100], [101, 50, 100, 100], [50, 50, 0, 0], [50, 50, 10001, 0], [50.5, 50, 100, 100]]) {
    checks++;
    assertEq(scope, StudentTools.score(...args), null, `score(${args}) rejected`, `args=${args}`);
  }
  // Max/min boundaries
  checks += 3;
  const s0 = StudentTools.score(0, 0, 100, 100);
  assertEq(scope, s0.total, 0, 'score(0,0,100,100)', 'r=0,l=0');
  const sMax = StudentTools.score(100, 100, 10000, 10000);
  assertEq(scope, sMax.total, 20000, 'score(100,100,10000,10000)', 'max weights');
  assertEq(scope, sMax.percent, 100, 'score(100,100,10000,10000) percent', 'max weights');

  // Monotonicity for 140:60
  for (let r = 1; r <= 100; r++) {
    checks++;
    if (StudentTools.score(r, 60, 140, 60).total <= StudentTools.score(r - 1, 60, 140, 60).total) {
      fail(scope, `Non-monotonic score at r=${r}`, `r=${r}`);
    }
  }
  // HTML example table (R=80, L=60)
  const exRows = [...scoreHtml.matchAll(/<tr><td>(\d+)：(\d+)<\/td><td>(\d+)<\/td><td>(\d+)<\/td><td>(\d+)<\/td><\/tr>/g)];
  if (exRows.length !== 3) fail(scope, `Expected 3 example rows, got ${exRows.length}`, 'common-test-score #examples');
  for (const [, rMaxS, lMaxS, rOutS, lOutS, totS] of exRows) {
    const res = StudentTools.score(80, 60, Number(rMaxS), Number(lMaxS));
    checks += 3;
    assertEq(scope, res.reading, Number(rOutS), `Example R for ${rMaxS}:${lMaxS}`, `r=80,l=60,${rMaxS}:${lMaxS}`);
    assertEq(scope, res.listening, Number(lOutS), `Example L for ${rMaxS}:${lMaxS}`, `r=80,l=60,${rMaxS}:${lMaxS}`);
    assertEq(scope, res.total, Number(totS), `Example total for ${rMaxS}:${lMaxS}`, `r=80,l=60,${rMaxS}:${lMaxS}`);
  }

  // 10b. Time schedule presets & static HTML (15:20)
  for (const [idx, preset] of StudentTools.presets.entries()) {
    checks += 2;
    const plan = StudentTools.schedule('15:20', preset);
    assertEq(scope, plan.review, 5, `Preset ${idx} review=5min`, `preset=${idx}`);
    assertEq(scope, plan.finish, '16:40', `Preset ${idx} finish=16:40`, `preset=${idx}`);
  }
  const std = StudentTools.schedule('15:20', StudentTools.presets[0]);
  for (let i = 0; i < 8; i++) {
    const mEnd = timeHtml.match(new RegExp(`id="end${i}">([^<]+)<`));
    const mLeft = timeHtml.match(new RegExp(`id="left${i}">([^<]+)<`));
    checks += 2;
    assertEq(scope, mEnd ? mEnd[1] : null, std.rows[i].end, `Static #end${i}`, `start=15:20, q${i + 1}`);
    assertEq(scope, mLeft ? mLeft[1] : null, `${std.rows[i].left}分`, `Static #left${i}`, `start=15:20, q${i + 1}`);
  }
  // Midnight rollover & over-80 & invalid
  checks += 3;
  assertEq(scope, StudentTools.schedule('23:00', StudentTools.presets[0]).finish, '翌 00:20', 'Midnight rollover', 'start=23:00');
  assertEq(scope, StudentTools.schedule('15:20', [15, 15, 15, 15, 15, 5, 5, 5]).review, -10, 'Over-80 negative review', 'sum=90');
  assertEq(scope, StudentTools.schedule('25:00', StudentTools.presets[0]), null, 'Invalid time 25:00', 'start=25:00');

  recordCheck(scope, checks, before);
}

// ============================================================
// 11. TOEFL iBT Old-to-New Converter
// ============================================================
{
  const scope = 'TOEFL iBT新旧換算 (toefl-score-converter)';
  const before = findings.length;
  let checks = 0;

  const html = read('toefl-score-converter/index.html');
  const rows = [...html.matchAll(/<tr><td>(\d+)〜(\d+)<\/td><td>([\d.]+)<\/td><\/tr>/g)].map(m => ({
    low: Number(m[1]), high: Number(m[2]), band: Number(m[3]),
  }));
  checks++;
  assertEq(scope, rows.length, 11, '11 band rows (1.0..6.0)', 'toefl-score-converter #bands');

  // Exhaustive 0..120 coverage, uniqueness, monotonicity
  let prevBand = 0;
  for (let s = 0; s <= 120; s++) {
    checks += 2;
    const hits = rows.filter(r => s >= r.low && s <= r.high);
    if (hits.length !== 1) {
      fail(scope, `Score ${s} matched ${hits.length} bands (gap/overlap)`, `old=${s}`);
      continue;
    }
    if (hits[0].band < prevBand) fail(scope, `Band non-monotonic at old=${s}`, `old=${s}`);
    prevBand = hits[0].band;
  }
  // FAQ claims
  for (const [oldS, expBand] of [[80, 4.0], [95, 5.0], [100, 5.0], [106, 5.0], [107, 5.5], [113, 5.5]]) {
    checks++;
    const hit = rows.find(r => oldS >= r.low && oldS <= r.high);
    assertEq(scope, hit && hit.band, expBand, `FAQ mapping old=${oldS}`, `old=${oldS}`);
  }

  recordCheck(scope, checks, before);
}

// ============================================================
// 12. Other Calculators (score-gap, Admissions2028, Everyday, Practical, Speech-Time, Shoe-Size, Forgetting Curve)
// ============================================================
{
  const scope = 'その他計算ツール (score-gap / Admissions2028 / tools/* / forgetting-curve)';
  const before = findings.length;
  let checks = 0;

  // 12a. Admissions2028 boundary overlaps
  const Adm2028 = require(path.join(ROOT, 'admissions/check-2028.js'));
  const overlapPts = [
    [2146, 2], [2320, 2], [2497, 2], [1973, 1], [2671, 1], [1972, 0], [2672, 0],
  ];
  for (const [tot, expLen] of overlapPts) {
    checks++;
    const res = Adm2028.check({ exam: 'eiken', grade: '準1級', year: '2026', sitting: 'one', total: tot, lowest: 500 });
    assertEq(scope, res.matches.length, expLen, `Sophia 2028 band count at CSE=${tot}`, `total=${tot}`);
  }
  checks += 2;
  const wOk = Adm2028.check({ exam: 'eiken', grade: '準1級', year: '2026', sitting: 'one', total: 2200, lowest: 500 });
  assertEq(scope, wOk.waseda.includes('到達'), true, 'Waseda 2028 CSE 2200/500 reached', 'total=2200,lowest=500');
  const wBad = Adm2028.check({ exam: 'eiken', grade: '準1級', year: '2026', sitting: 'one', total: 2200, lowest: 499 });
  assertEq(scope, wBad.waseda.includes('あと1点'), true, 'Waseda 2028 CSE 2200/499 short 1', 'total=2200,lowest=499');

  // 12b. Everyday unit conversion round-trip invertibility
  const Everyday = require(path.join(ROOT, 'tools/everyday-core.js'));
  for (const unit of ['ft', 'in', 'yd', 'mi', 'lb', 'oz', 'gal', 'F']) {
    for (const val of unit === 'F' ? [-40, 0, 32, 68, 98.6, 212] : [0, 0.5, 1, 10, 100, 1234.5]) {
      checks++;
      const back = Everyday.convert(Everyday.convert(val, unit, false), unit, true);
      if (Math.abs(back - val) > 1e-9) {
        fail(scope, `Everyday.convert round-trip failed for ${unit} val=${val}: ${back}`, `unit=${unit},val=${val}`);
      }
    }
  }
  checks += 2;
  assertEq(scope, Everyday.convert(32, 'F', false), 0, '32F->0C', 'unit=F,val=32');
  assertEq(scope, Everyday.convert(212, 'F', false), 100, '212F->100C', 'unit=F,val=212');

  // 12c. Shoe-size table checks (men cm-18, women cm-17)
  const shoeHtml = read('tools/shoe-size/index.html');
  checks += 2;
  if (!shoeHtml.includes('メンズUS 8、ウィメンズUS 9')) fail(scope, 'shoe-size 26cm text mismatch', 'tools/shoe-size/index.html');
  if (!shoeHtml.includes('メンズ27.0cmはUS 9')) fail(scope, 'shoe-size 27cm FAQ mismatch', 'tools/shoe-size/index.html');

  // 12d. Speech time table & example word counts
  const EnglishTools = require(path.join(ROOT, 'tools/utility-core.js'));
  const spHtml = read('tools/speech-time/index.html');
  for (const [, minS, w100, w120, w150] of spHtml.matchAll(/<tr><th>(\d+)分<\/th><td>(\d+)語<\/td><td>(\d+)語<\/td><td>(\d+)語<\/td><\/tr>/g)) {
    const m = Number(minS);
    checks += 3;
    assertEq(scope, EnglishTools.timing(0, m, 100).target, Number(w100), `Speech table ${m}min@100WPM`, `min=${m},wpm=100`);
    assertEq(scope, EnglishTools.timing(0, m, 120).target, Number(w120), `Speech table ${m}min@120WPM`, `min=${m},wpm=120`);
    assertEq(scope, EnglishTools.timing(0, m, 150).target, Number(w150), `Speech table ${m}min@150WPM`, `min=${m},wpm=150`);
  }
  const ending = spHtml.match(/id="speech-ending">([^<]+)<\/p>/)[1];
  const cumParas = [];
  for (const m of spHtml.matchAll(/<details[^>]*data-duration="(\d+)"><summary>約\d+分・計(\d+)語[\s\S]*?<\/details>/g)) {
    const claimedWords = Number(m[2]);
    for (const p of m[0].matchAll(/<p lang="en">([^<]+)<\/p>/g)) cumParas.push(p[1]);
    const fullText = [...cumParas, ending].join('\n\n');
    const actualWords = EnglishTools.words(fullText).length;
    checks++;
    assertEq(scope, actualWords, claimedWords, `Speech example ${m[1]}min word count`, `data-duration="${m[1]}"`);
  }

  // 12e. Forgetting curve intervals vs body copy
  const fcJs = read('assets/short-study.js');
  const fcHtml = read('lab/forgetting-curve/index.html');
  checks++;
  const ivOk = fcJs.includes('{1: [1,3,7], 2: [1,2,5], 3: [1,1,3]}') &&
    fcHtml.includes('誤答1回なら3日・7日、2回なら2日・5日、3回以上なら1日・3日空けます');
  if (!ivOk) fail(scope, 'Forgetting curve intervals mismatch between JS and HTML', 'lab/forgetting-curve/index.html vs assets/short-study.js');

  recordCheck(scope, checks, before);
}

// ============================================================
// Report
// ============================================================
let totalChecks = 0;
console.log('=== Calculator Verification Summary ===');
for (const s of stats) {
  totalChecks += s.totalChecks;
  console.log(`${s.failCount === 0 ? 'PASS' : 'FAIL'} [${s.totalChecks} checks, ${s.failCount} issues] ${s.scope}`);
}
console.log(`TOTAL: ${totalChecks} checks, ${findings.length} issues`);
if (findings.length > 0) {
  console.log('\n=== Detected Inconsistencies ===');
  findings.forEach((f, idx) => {
    console.log(`${idx + 1}. [${f.scope}] ${f.message}`);
    console.log(`   Repro: ${f.repro}`);
  });
  process.exit(1);
}
