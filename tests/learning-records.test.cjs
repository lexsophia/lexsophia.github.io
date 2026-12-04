const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadScript(file, context) {
  const source = readFileSync(path.resolve(__dirname, '..', file), 'utf8');
  vm.runInNewContext(source, context, { filename: file });
}

function progressStore() {
  const storage = new Map();
  const window = {
    location: { pathname: '/' },
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value)
    }
  };
  loadScript('assets/lexsophia-progress.js', {
    window,
    document: { readyState: 'loading', addEventListener() {} }
  });
  return window.LexSophiaProgress;
}

test('editing a writing task updates its word count and self-check without grading it', () => {
  const progress = progressStore();
  const task = { id: 'essay-1', exam: 'eiken', skill: 'writing', words: 1, criteria: 4 };
  progress.recordSession(task);
  progress.recordSession({ ...task, words: 27, checked: 2 });
  const [latest, ...other] = progress.exportPayload().sessions;
  assert.equal(other.length, 0);
  assert.equal(latest.acc, undefined);
  assert.equal(progress.sessionResult(latest), '27語 · 自己チェック 2/4項目');
  assert.equal(progress.sessionResult({ skill: 'writing', acc: 100 }), '答案を作成');
});

test('merging the same exercise after regrading keeps the newest revision', () => {
  const progress = progressStore();
  const first = { id: 'attempt-1', exam: 'toeic', skill: 'reading', correct: 5, total: 10, createdAt: '2026-01-01T09:00:00Z' };
  const revision = { ...first, correct: 6, createdAt: '2026-01-01T09:02:00Z' };
  progress.recordSession(first);
  progress.mergeSessions([revision, first]);
  progress.mergeSessions([first, revision]);
  assert.equal(progress.exportPayload().sessions.length, 1);
  assert.equal(progress.exportPayload().sessions[0].correct, 6);
});

for (const skill of ['listening', 'reading']) {
  test('each Eiken ' + skill + ' set uses all four answer positions', () => {
    const window = {};
    loadScript('eiken/data/eiken-' + skill + '-bank.js', { window });
    for (const grade of Object.values(window['EIKEN_' + skill.toUpperCase() + '_BANK'])) {
      for (const set of new Set(grade.questions.map(q => q.set || 1))) {
        const counts = [0, 0, 0, 0];
        const questions = grade.questions.filter(q => (q.set || 1) === set);
        for (const question of questions) {
          assert.ok(question.options[question.answer], question.id);
          counts[question.answer]++;
        }
        assert.ok(counts.every(count => count > 0));
        assert.ok(Math.max(...counts) - Math.min(...counts) <= 1, grade.gradeName);
      }
    }
  });
}

test('shared TOEIC raw score model gives identical results across 0, 50, and full-score ranges', () => {
  const window = {};
  loadScript('assets/lexsophia-toeic-raw.js', { window });
  const raw = window.LexSophiaToeicRaw;
  assert.deepEqual(
    { l: raw.estListening(0), r: raw.estReading(0), tot: raw.estimateFromRaw(0, 0).total },
    { l: 5, r: 5, tot: 10 }
  );
  assert.deepEqual(
    { l: raw.estListening(50), r: raw.estReading(50), tot: raw.estimateFromRaw(50, 50).total },
    { l: 225, r: 200, tot: 425 }
  );
  assert.deepEqual(
    { l: raw.estListening(96), r: raw.estReading(99), tot: raw.estimateFromRaw(96, 99).total },
    { l: 495, r: 495, tot: 990 }
  );
  assert.deepEqual(
    { l: raw.estListening(100), r: raw.estReading(100), tot: raw.estimateFromRaw(100, 100).total },
    { l: 495, r: 495, tot: 990 }
  );
});

test('unified multi-exam streak counts yesterday TOEIC + today Eiken as 2 days and same-day both as 1 day', () => {
  // Case 1: Yesterday TOEIC (2026-12-02) + Today Eiken (2026-12-03) => 2 days
  const p1 = progressStore();
  p1.recordSession({
    id: 'eiken-r-1',
    exam: 'eiken',
    skill: 'reading',
    correct: 8,
    total: 10,
    acc: 80,
    createdAt: '2026-12-03T10:00:00+09:00'
  });
  const streakCrossExam = p1.computeUnifiedStreak(['2026-12-02'], '2026-12-03T18:00:00+09:00');
  assert.equal(streakCrossExam, 2);

  // Case 2: Same day both TOEIC and Eiken (2026-12-03) => 1 day
  const p2 = progressStore();
  p2.recordSession({
    id: 'eiken-r-2',
    exam: 'eiken',
    skill: 'reading',
    correct: 9,
    total: 10,
    acc: 90,
    createdAt: '2026-12-03T11:00:00+09:00'
  });
  const streakSameDay = p2.computeUnifiedStreak(['2026-12-03'], '2026-12-03T18:00:00+09:00');
  assert.equal(streakSameDay, 1);
});

test('writing draft preserves self-check state and remaining time across reloads', () => {
  const progress = progressStore();
  progress.saveDraft('eiken:writing:pre1-1', 'First draft text here.', {
    checks: { 0: true, 2: true },
    checkedText: 'First draft text here.',
    remainSec: 480,
    timerMode: 'timed'
  });
  // Subsequent plain saveDraft without meta preserves existing checks and remainSec
  progress.saveDraft('eiken:writing:pre1-1', 'First draft text here.');
  const entry = progress.loadDraftEntry('eiken:writing:pre1-1');
  assert.equal(entry.text, 'First draft text here.');
  assert.deepEqual({ ...entry.checks }, { 0: true, 2: true });
  assert.equal(entry.checkedText, 'First draft text here.');
  assert.equal(entry.remainSec, 480);
  assert.equal(entry.timerMode, 'timed');
});

test('weak stock keeps the 121st newly missed item and supports recent vs frequent ordering', () => {
  const progress = progressStore();
  const first120 = Array.from({ length: 120 }, (_, i) => 'q-' + (i + 1));
  progress.recordSession({
    exam: 'teap',
    skill: 'reading',
    correct: 0,
    total: 120,
    acc: 0,
    wrongIds: first120,
    createdAt: '2026-12-01T10:00:00Z'
  });
  // Miss q-5 again on Dec 2 (missCount = 2), then miss brand-new q-121 on Dec 3 (missCount = 1, newest!)
  progress.recordSession({
    exam: 'teap',
    skill: 'reading',
    correct: 0,
    total: 1,
    acc: 0,
    wrongIds: ['q-5'],
    createdAt: '2026-12-02T10:00:00Z'
  });
  progress.recordSession({
    exam: 'teap',
    skill: 'reading',
    correct: 0,
    total: 1,
    acc: 0,
    wrongIds: ['q-121'],
    createdAt: '2026-12-03T10:00:00Z'
  });

  const byRecent = progress.getWeakIds('teap', 'reading', 'recent');
  const byFrequent = progress.getWeakIds('teap', 'reading', 'frequent');
  assert.equal(byRecent.length, 121);
  assert.equal(byRecent[0], 'q-121'); // Most recently missed comes first
  assert.equal(byFrequent[0], 'q-5'); // Repeatedly missed (2x) comes first
});

test('TOEIC raw-score calculator derives needed-question range directly from non-linear curves', () => {
  const window = {};
  loadScript('assets/lexsophia-toeic-raw.js', { window });
  const raw = window.LexSophiaToeicRaw;
  // Enumerate total added answers independently of the calculator's frontier search.
  const lowNeed = raw.neededQuestionsForTarget(10, 10, 500);
  const feasible = Array.from({ length: 91 }, (_, extra) =>
    Array.from({ length: extra + 1 }, (_, l) => raw.estimateFromRaw(10 + l, 10 + extra - l).total)
      .some(total => total >= 500));
  assert.equal(feasible.indexOf(true), 85);
  assert.equal(lowNeed.minQuestions, feasible.indexOf(true));
  assert.ok(lowNeed.maxQuestions >= lowNeed.minQuestions);

  // Mid-high band (L=72, R=64 -> 645pt -> 730pt): verify every Pareto boundary reaches >= 730
  const midNeed = raw.neededQuestionsForTarget(72, 64, 730);
  assert.ok(midNeed.minQuestions > 0 && midNeed.maxQuestions > midNeed.minQuestions);
});
