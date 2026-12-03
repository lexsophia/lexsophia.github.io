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

test('each English listening set uses all four answer positions', () => {
  const window = {};
  loadScript('eiken/data/eiken-listening-bank.js', { window });
  for (const grade of Object.values(window.EIKEN_LISTENING_BANK)) {
    for (const set of [1, 2]) {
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
