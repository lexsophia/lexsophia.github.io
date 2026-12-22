applyHomeBookRecommendations();
function listeningGraphicFor(q) {
  if (!q) return null;
  let graphicId = LISTENING_GRAPHIC_QUESTION_IDS[q.id];
  /* Preserve the graphic even if a future pool build rewrites question IDs. */
  if (!graphicId && /what monthly rate will the man pay/i.test(q.text || '')) {
    graphicId = 'lx-p3-set05';
  }
  if (!graphicId && /media suite.*session.*start/i.test(q.text || '')) {
    graphicId = 'lx-p4-set04';
  }
  return graphicId ? LISTENING_GRAPHICS[graphicId] : null;
}

/* =====================================================================
   TEST CONFIGURATION
   ---------------------------------------------------------------------
   Every assessment is a fresh 20-question form drawn from the 134-item
   pool: 10 Part 5 + one complete Part 6 set (4) + two complete Part 7
   sets (3 each). Change the blueprint here, not in the selection code.
   ===================================================================== */

const TEST_CONFIG = {
  partCounts: { 5: 10, 6: 4, 7: 6 },
  part6Sets: 1,                 // one complete 4-question Part 6 passage set
  part7Sets: 2,                 // two complete 3-question Part 7 passage sets
  difficultyTarget: { easy: 5, medium: 10, hard: 5 },
  // Part 5 skill mixes that each total 10 and stay inside the blueprint
  // guardrails (grammar 4-5, vocabulary 2-3, structure 2-3). One is
  // picked at random per form so successive tests feel different.
  part5SkillMixes: [
    { grammar: 5, vocabulary: 3, structure: 2 },
    { grammar: 5, vocabulary: 2, structure: 3 },
    { grammar: 4, vocabulary: 3, structure: 3 }
  ],
  maxPerFocus: 2,               // soft cap so one focus can't dominate Part 5
  get total() { return Object.values(this.partCounts).reduce((a, b) => a + b, 0); }
};

// 10-question Reading blueprint used inside the 20-question quick combined test.
// Part 6 and Part 7 remain complete passage sets so no question loses its text.
const QUICK_READING_CONFIG = {
  partCounts: { 5: 3, 6: 4, 7: 3 },
  part6Sets: 1,
  part7Sets: 1,
  difficultyTarget: { easy: 3, medium: 5, hard: 2 },
  part5SkillMixes: [
    { grammar: 1, vocabulary: 1, structure: 1 }
  ],
  maxPerFocus: 1,
  get total() { return Object.values(this.partCounts).reduce((a, b) => a + b, 0); }
};

/* =====================================================================
   BALANCED RANDOM SELECTION
   ---------------------------------------------------------------------
   Order of operations (deliberate — not blind retries):
     1. Pick the Part 6 and Part 7 passage sets. These are atomic: every
        question that belongs to a chosen passage comes with it, in bank
        order, so linked questions are never split from their text.
     2. Subtract what those sets already contribute to the difficulty
        target, leaving the exact easy/medium/hard quota Part 5 must fill.
     3. Fill that quota one slot at a time, scarcest difficulty first,
        honouring a skill quota and a per-focus cap. Each constraint has
        an explicit fallback, so selection always terminates with a valid
        20-question form even at the edges of the pool.
   `previousIds` (the last form taken this session) is used only as a
   preference: candidates not seen last time win ties, so a retake is
   substantially different without ever failing when the pool is thin.
   ===================================================================== */

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

/** Group a part's questions into complete passage sets, preserving bank order. */
function buildPassageSets(bank, part) {
  const sets = new Map();
  bank.forEach(q => {
    if (q.part !== part || !q.passageId) return;
    if (!sets.has(q.passageId)) sets.set(q.passageId, []);
    sets.get(q.passageId).push(q);
  });
  return [...sets.values()];
}

/** Choose `count` whole sets, preferring ones not used in the previous form. */
function pickPassageSets(sets, count, previousIds) {
  const fresh = sets.filter(set => !set.some(q => previousIds.has(q.id)));
  const primary = shuffle(fresh.length >= count ? fresh : sets);
  const chosen = primary.slice(0, count);
  if (chosen.length < count) {                       // pool smaller than asked for
    const rest = shuffle(sets.filter(s => !chosen.includes(s)));
    chosen.push(...rest.slice(0, count - chosen.length));
  }
  return chosen;
}

/** Group Listening Part 3/4 questions by the audio shared by each three-question set. */
function buildAudioSets(bank, part) {
  const sets = new Map();
  bank.forEach(q => {
    if (q.part !== part || !q.audioId) return;
    if (!sets.has(q.audioId)) sets.set(q.audioId, []);
    sets.get(q.audioId).push(q);
  });
  return [...sets.values()];
}

/** Pick individual questions, favouring items not used in the previous quick test. */
function pickFreshQuestions(pool, count, previousIds) {
  const fresh = shuffle(pool.filter(q => !previousIds.has(q.id)));
  const repeated = shuffle(pool.filter(q => previousIds.has(q.id)));
  return [...fresh, ...repeated].slice(0, count);
}

/** Build a balanced 10-question Listening section without splitting Part 3/4 sets. */
function selectQuickListeningQuestions(bank, previousIds) {
  const seen = new Set(previousIds || []);
  const part1 = pickFreshQuestions(bank.filter(q => q.part === 1), 1, seen);
  const part2 = pickFreshQuestions(bank.filter(q => q.part === 2), 3, seen);
  const part3 = pickPassageSets(buildAudioSets(bank, 3), 1, seen).flat();
  const part4 = pickPassageSets(buildAudioSets(bank, 4), 1, seen).flat();
  return [...part1, ...part2, ...part3, ...part4];
}


/** Build a fresh 20-question Listening form from the 60-question pool. */
function selectListeningDiagnosticQuestions(bank, previousIds) {
  const seen = new Set(previousIds || []);
  const part1 = pickFreshQuestions(bank.filter(q => q.part === 1), 2, seen);
  const part2 = pickFreshQuestions(bank.filter(q => q.part === 2), 6, seen);
  const part3 = pickPassageSets(buildAudioSets(bank, 3), 2, seen).flat();
  const part4 = pickPassageSets(buildAudioSets(bank, 4), 2, seen).flat();
  return [...part1, ...part2, ...part3, ...part4];
}

/** Turn the remaining difficulty target into exactly `total` slots. */
function resolveDifficultyQuota(target, taken, total, pool) {
  const quota = {};
  Object.keys(target).forEach(d => {
    quota[d] = Math.max(0, target[d] - (taken[d] || 0));
  });
  const keys = Object.keys(quota);
  const sum = () => keys.reduce((n, d) => n + quota[d], 0);
  // Trim any overshoot from the largest bucket first.
  while (sum() > total) {
    const d = keys.reduce((a, b) => (quota[a] >= quota[b] ? a : b));
    quota[d]--;
  }
  // Top up shortfall wherever the pool has the most headroom.
  while (sum() < total) {
    const avail = d => pool.filter(q => q.difficulty === d).length - quota[d];
    const d = keys.reduce((a, b) => (avail(a) >= avail(b) ? a : b));
    quota[d]++;
  }
  return quota;
}

/**
 * Pick one question for a difficulty slot. Preference order:
 *   unused this session  >  under the per-focus cap  >  rarest focus so far.
 * Each filter is skipped rather than enforced when it would empty the list.
 */
function pickBalanced(candidates, previousIds, focusCount, maxPerFocus) {
  let pool = candidates.filter(q => !previousIds.has(q.id));
  if (!pool.length) pool = candidates;
  const under = pool.filter(q => (focusCount[q.focus] || 0) < maxPerFocus);
  if (under.length) pool = under;
  const lowest = Math.min(...pool.map(q => focusCount[q.focus] || 0));
  return pickRandom(pool.filter(q => (focusCount[q.focus] || 0) === lowest));
}

/** Fill the Part 5 difficulty quota while balancing skill and focus. */
function selectPart5(bank, quota, config, previousIds) {
  const pool = bank.filter(q => q.part === 5);
  const skillQuota = { ...pickRandom(config.part5SkillMixes) };
  const focusCount = {};
  const used = new Set();
  const chosen = [];

  // Scarcest difficulty first: tight requirements get the widest choice.
  const slots = [];
  Object.keys(quota).forEach(d => { for (let i = 0; i < quota[d]; i++) slots.push(d); });
  const supply = d => pool.filter(q => q.difficulty === d).length;
  slots.sort((a, b) => supply(a) - supply(b));

  slots.forEach(difficulty => {
    const free = pool.filter(q => !used.has(q.id));
    let candidates = free.filter(q => q.difficulty === difficulty && skillQuota[q.skill] > 0);
    if (!candidates.length) candidates = free.filter(q => q.difficulty === difficulty); // relax skill mix
    if (!candidates.length) candidates = free;                                          // relax difficulty
    const q = pickBalanced(candidates, previousIds, focusCount, config.maxPerFocus);
    chosen.push(q);
    used.add(q.id);
    skillQuota[q.skill]--;
    focusCount[q.focus] = (focusCount[q.focus] || 0) + 1;
  });

  return shuffle(chosen);   // vary the order Part 5 items appear in
}

/**
 * Build one 20-question form, always ordered Part 5 -> Part 6 -> Part 7.
 * Questions inside a passage set keep their authored order.
 */
function selectQuestions(bank, config, previousIds) {
  const seen = new Set(previousIds || []);
  const part6 = pickPassageSets(buildPassageSets(bank, 6), config.part6Sets, seen);
  // Keep longer passages in practice while preserving the diagnostic question count.
  const part7Size = config.partCounts[7] / config.part7Sets;
  const part7 = pickPassageSets(buildPassageSets(bank, 7).filter(set => set.length === part7Size), config.part7Sets, seen);

  const fromSets = [...part6, ...part7].flat();
  const taken = {};
  fromSets.forEach(q => { taken[q.difficulty] = (taken[q.difficulty] || 0) + 1; });

  const quota = resolveDifficultyQuota(
    config.difficultyTarget, taken, config.partCounts[5], bank.filter(q => q.part === 5));
  const part5 = selectPart5(bank, quota, config, seen);

  return [...part5, ...part6.flat(), ...part7.flat()];
}

/* =====================================================================
   SCORING (provisional, easy to edit)
   ---------------------------------------------------------------------
   score = MIN + weightedAccuracy * (MAX - MIN - headroom) + speedAdjust
   - weightedAccuracy: correct answers weighted by difficulty
   - speedAdjust: small bonus/penalty based on total time vs. target
   Result is clamped to 5–495 and rounded to the nearest 5.
   ===================================================================== */

const SCORING = {
  MIN: 5,
  MAX: 495,
  difficultyWeight: { easy: 1.0, medium: 1.5, hard: 2.0 },
  targetSeconds: 720,        // 12 minutes: baseline pace
  fastSeconds: 540,          // faster than this earns the full bonus
  slowSeconds: 1080,         // slower than this takes the full penalty
  speedBonusMax: 15,         // only applied when accuracy >= speedBonusMinAccuracy
  speedPenaltyMax: 15,
  speedBonusMinAccuracy: 0.6,
  rangeWidth: 20,            // +/- around the point estimate
  quickAccuracyExponent: 1.10,
  quickPriorAccuracy: 0.50,    // neutral prior for a short 10-question sample
  quickPriorStrength: 0.75,    // light shrinkage; perfect quick sections still reach about 475
  quickDifficultyBlend: 0.35,  // prevent a few hard-item hits from dominating the estimate
  // Per-question benchmark seconds used for the time management rating
  benchmarkSeconds: { 5: 30, 6: 45, 7: 75 }
};

function roundTo5(n) { return Math.round(n / 5) * 5; }
function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

function calibratedQuickAccuracy(rawAccuracy, difficultyAccuracy, questionCount) {
  const blended = rawAccuracy * (1 - SCORING.quickDifficultyBlend) +
    difficultyAccuracy * SCORING.quickDifficultyBlend;
  const shrunk = (blended * questionCount +
    SCORING.quickPriorAccuracy * SCORING.quickPriorStrength) /
    (questionCount + SCORING.quickPriorStrength);
  return Math.pow(shrunk, SCORING.quickAccuracyExponent);
}

function estimateScore(questions, responses, totalSeconds) {
  let earned = 0, possible = 0, correct = 0;
  questions.forEach((q, i) => {
    const w = SCORING.difficultyWeight[q.difficulty] || 1;
    possible += w;
    if (responses[i].choice === q.answer) { earned += w; correct++; }
  });
  const rawAccuracy = correct / questions.length;
  const observedAccuracy = possible ? earned / possible : 0;
  // Quick sections blend raw and difficulty-weighted accuracy, then apply a
  // light neutral prior. This reduces lucky upward swings from ten items.
  const weightedAccuracy = state.isQuick
    ? calibratedQuickAccuracy(rawAccuracy, observedAccuracy, questions.length)
    : observedAccuracy;

  const span = SCORING.MAX - SCORING.MIN;
  let score = SCORING.MIN + weightedAccuracy * span;

  // Keep the same per-question pace standard for both 20-question Reading
  // and the 10-question Reading section inside the quick combined test.
  const paceScale = Math.max(questions.length / TEST_CONFIG.total, 0.1);
  const targetSeconds = SCORING.targetSeconds * paceScale;
  const fastSeconds = SCORING.fastSeconds * paceScale;
  const slowSeconds = SCORING.slowSeconds * paceScale;

  // Speed adjustment
  let speedAdjust = 0;
  if (!state.isQuick && totalSeconds < targetSeconds && rawAccuracy >= SCORING.speedBonusMinAccuracy) {
    const t = clamp((targetSeconds - totalSeconds) / (targetSeconds - fastSeconds), 0, 1);
    speedAdjust = t * SCORING.speedBonusMax;
  } else if (totalSeconds > targetSeconds) {
    const t = clamp((totalSeconds - targetSeconds) / (slowSeconds - targetSeconds), 0, 1);
    speedAdjust = -t * SCORING.speedPenaltyMax;
  }
  score = roundTo5(clamp(score + speedAdjust, SCORING.MIN, SCORING.MAX));

  return {
    score,
    low: clamp(score - SCORING.rangeWidth, SCORING.MIN, SCORING.MAX),
    high: clamp(score + SCORING.rangeWidth, SCORING.MIN, SCORING.MAX),
    correct,
    rawAccuracy,
    weightedAccuracy,
    speedAdjust
  };
}

function estimateListeningScore(questions, responses) {
  let earned = 0, possible = 0, correct = 0;
  questions.forEach((q, i) => {
    const w = SCORING.difficultyWeight[q.difficulty] || 1;
    possible += w;
    if (responses[i].choice === q.answer) { earned += w; correct++; }
  });
  const observedAccuracy = possible ? earned / possible : 0;
  const rawAccuracy = questions.length ? correct / questions.length : 0;
  const weightedAccuracy = state.isQuick
    ? calibratedQuickAccuracy(rawAccuracy, observedAccuracy, questions.length)
    : observedAccuracy;
  const score = roundTo5(clamp(SCORING.MIN + weightedAccuracy * (SCORING.MAX - SCORING.MIN), SCORING.MIN, SCORING.MAX));
  return {
    score,
    low: clamp(score - SCORING.rangeWidth, SCORING.MIN, SCORING.MAX),
    high: clamp(score + SCORING.rangeWidth, SCORING.MIN, SCORING.MAX),
    correct,
    rawAccuracy,
    weightedAccuracy
  };
}

/** Quick tests use fewer samples, so show an honestly wider score interval. */
function applyQuickScoreRange(result) {
  if (!state.isQuick) return result;
  const width = 50;
  return {
    ...result,
    low: clamp(result.score - width, SCORING.MIN, SCORING.MAX),
    high: clamp(result.score + width, SCORING.MIN, SCORING.MAX)
  };
}

/* =====================================================================
   ANALYSIS
   ===================================================================== */

function pct(n, d) { return d ? Math.round((n / d) * 100) : 0; }

function analyze(questions, responses, totalSeconds) {
  const parts = {}, skills = {};
  questions.forEach((q, i) => {
    const r = responses[i];
    const ok = r.choice === q.answer;
    parts[q.part] = parts[q.part] || { total: 0, correct: 0, seconds: 0 };
    parts[q.part].total++; parts[q.part].correct += ok ? 1 : 0; parts[q.part].seconds += r.seconds;
    skills[q.skill] = skills[q.skill] || { total: 0, correct: 0, seconds: 0 };
    skills[q.skill].total++; skills[q.skill].correct += ok ? 1 : 0; skills[q.skill].seconds += r.seconds;
  });

  // Time management: compare actual pace to per-part benchmarks
  let benchmark = 0;
  questions.forEach(q => { benchmark += SCORING.benchmarkSeconds[q.part] || 45; });
  const paceRatio = totalSeconds / benchmark;
  let timing;
  if (paceRatio <= 0.85) timing = { label: '非常に良い', note: '目安の時間よりかなり早く解き終えています。', level: 3 };
  else if (paceRatio <= 1.1) timing = { label: '良い', note: 'このテストの目安に近いペースです。', level: 2 };
  else if (paceRatio <= 1.4) timing = { label: 'やや遅め', note: '目安より時間がかかっています。易しい問題は素早く処理しましょう。', level: 1 };
  else timing = { label: '要改善', note: '目安より大幅に時間がかかっています。', level: 0 };

  // Strongest / weakest across skills, then parts as a tie-breaker context
  const skillList = Object.keys(skills).map(k => ({ key: k, name: SKILLS[k], acc: skills[k].correct / skills[k].total, ...skills[k] }));
  const sorted = [...skillList].sort((a, b) => b.acc - a.acc || b.total - a.total);
  const strongest = sorted[0];
  const weakest = pickWeakestSkill(skillList);

  // Slowest part relative to benchmark
  const partList = Object.keys(parts).map(p => ({ part: +p, acc: parts[p].correct / parts[p].total, avg: parts[p].seconds / parts[p].total, benchmark: SCORING.benchmarkSeconds[p], ...parts[p] }));
  const slowestPart = [...partList].sort((a, b) => (b.avg / b.benchmark) - (a.avg / a.benchmark))[0];
  const lowestPart = [...partList].sort((a, b) => a.acc - b.acc)[0];

  const priority = recommendPriority({ weakest, strongest, slowestPart, lowestPart, timing, skillList });

  return { parts: partList, skills: skillList, timing, strongest, weakest, priority, paceRatio };
}

function pickWeakestSkill(skillList) {
  if (!skillList.length) return null;
  const rank = list => [...list].sort((a, b) =>
    a.acc - b.acc ||
    ((b.total - b.correct) - (a.total - a.correct)) ||
    b.total - a.total
  )[0];
  const reliable = skillList.filter(s => s.total >= 2 && s.correct < s.total);
  if (reliable.length) return rank(reliable);
  const missed = skillList.filter(s => s.correct < s.total);
  return rank(missed.length ? missed : skillList);
}

function analyzeListening(questions, responses) {
  const parts = {}, skills = {};
  questions.forEach((q, i) => {
    const ok = responses[i].choice === q.answer;
    parts[q.part] = parts[q.part] || { total: 0, correct: 0 };
    skills[q.skill] = skills[q.skill] || { total: 0, correct: 0 };
    parts[q.part].total++; parts[q.part].correct += ok ? 1 : 0;
    skills[q.skill].total++; skills[q.skill].correct += ok ? 1 : 0;
  });
  const partList = Object.keys(parts).map(p => ({ part:+p, acc:parts[p].correct / parts[p].total, ...parts[p] }));
  const skillList = Object.keys(skills).map(k => ({ key:k, name:SKILLS[k], acc:skills[k].correct / skills[k].total, ...skills[k] }));
  const sorted = [...skillList].sort((a, b) => b.acc - a.acc || b.total - a.total);
  return { parts:partList, skills:skillList, strongest:sorted[0], weakest:pickWeakestSkill(skillList) };
}

function recommendPriority({ weakest, slowestPart, lowestPart, timing, skillList }) {
  // Speed problem on Part 7 outranks everything else
  if (slowestPart && slowestPart.part === 7 && slowestPart.avg / slowestPart.benchmark > 1.25 && lowestPart.part === 7) {
    return { title: 'Part 7 の読解スピードを上げる', detail: 'まず文章全体の構成を素早くつかみ、その後に設問で求められている情報を探す練習をしましょう。' };
  }
  if (timing.level === 0) {
    return { title: '時間配分を身につける', detail: '1問ごとに制限時間を決めて演習しましょう。目安はPart 5が約30秒、Part 7が1問75秒です。' };
  }
  if (skillList.every(skill => skill.acc >= 0.9)) {
    const total = skillList.reduce((sum, skill) => sum + skill.total, 0);
    const correct = skillList.reduce((sum, skill) => sum + skill.correct, 0);
    if (skillList.some(skill => skill.total < 3)) {
      return { title: '別の問題でも確かめる', detail: '今回は' + total + '問中' + correct + '問正解です。出題が少ない分野は、別のセットでも確かめましょう。' };
    }
    return { title: '本番形式の演習に進む', detail: '今回出た分野で高い正答率でした（' + total + '問中' + correct + '問正解）。100問通しの時間制限つき演習で、この精度を保つ練習をしましょう。' };
  }
  switch (weakest.key) {
    case 'grammar':
      return { title: '基本の文法項目を復習する', detail: 'Part 5 に出る時制・品詞（名詞・形容詞・副詞）・前置詞・関係代名詞を中心に確認しましょう。' };
    case 'vocabulary':
      return { title: 'ビジネス語彙を増やす', detail: '職場でよく使う単語とコロケーションを覚えましょう。in-・un-・dis- など意味を変える接頭辞にも注意が必要です。' };
    case 'structure':
      return { title: '接続語と文構造に慣れる', detail: 'despite・although・however など、前置詞・接続詞・副詞の使い分けを整理しましょう。' };
    default:
      return { title: 'Part 7 で情報を探す練習をする', detail: '設問のキーワードを見つけ、答えの根拠となる一文を本文で特定してから選択肢を選びましょう。' };
  }
}

/* =====================================================================
   APP STATE & UI
   ===================================================================== */

const state = {
  questions: [],
  mode: 'diagnostic',   // diagnostic | weak
  assessmentMode: 'reading', // reading | listening | combined
  index: 0,
  responses: [],       // { choice: number|null, seconds: number }
  startedAt: 0,
  questionShownAt: 0,
  questionActiveCarrySec: 0,
  questionActiveSince: 0,
  timerId: null,
  selected: null,
  materialReturnScreen: 'results',
  lastTestIds: [],   // previous form this session; used only to vary retakes
  lastQuickIds: [],  // previous quick form; used to vary the next quick test
  lastListeningIds: [], // previous Listening form; used to vary the next draw
  isQuick: false,
  responseLog: [],   // per-item record for future analytics (see buildResponseLog)
  reviewItems: [],   // incorrect answers from the completed session
  reviewIndex: 0,
  playedAudioItems: new Set(),
  playedListeningPassages: new Set(),
  speaking: false,
  audioPaused: false,
  audioPendingResumeFn: null,
  speechRun: 0,
  activeAudio: null,
  audioGapTimer: null,
  developerSkipped: false,
  shareResult: null,
  diagnosticStages: null,
  isQuickReview: false,
  selfAnalysisPractice: false
};

const $ = id => document.getElementById(id);
const LETTERS = ['A', 'B', 'C', 'D'];

function trackDiagnosticStage(stage) {
  const stages = state.diagnosticStages;
  if (state.mode !== 'diagnostic' || !stages || stages.has(stage) ||
      state.developerSkipped || developerSkipEnabled() || typeof gtag !== 'function') return;
  const mode = state.isQuick ? 'quick' : state.assessmentMode;
  if (!['quick', 'combined', 'reading', 'listening'].includes(mode)) return;
  stages.add(stage);
  gtag('event', `diagnostic_${mode}_${stage}`, analyticsPage);
}

function showScreen(id) {
  if (activeScoreReveal && activeScoreReveal.screen !== id) activeScoreReveal.finish();
  if (id !== 'test') pauseQuestionActiveClock();
  if (id === 'section-transition') {
    const remaining = state.questions.length - state.index;
    $('transition-summary').textContent = `Listeningの回答は保存されました。準備ができたらReading ${remaining}問を始めてください。`;
  }
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('is-active', s.id === id));
  if (id === 'test') startQuestionActiveClock();
  document.dispatchEvent(new Event('study-screen'));
  window.scrollTo(0, 0);
  if (id === 'section-transition') trackDiagnosticStage('listening_complete');
}

function fmtTime(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function fmtDuration(sec) {
  sec = Math.round(sec);
  const m = Math.floor(sec / 60), s = sec % 60;
  if (m === 0) return `${s}秒`;
  return `${m}分${s}秒`;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const DEFAULT_PAGE_TITLE = document.title;
let bookGuideReturnScreen = 'home';
let currentArticleSlug = '';

function setRoute(hash) {
  const base = `${location.pathname}${location.search}`;
  history.pushState(null, '', `${base}${hash}`);
}

function clearContentRoute() {
  const base = `${location.pathname}${location.search}`;
  history.pushState(null, '', base);
  document.title = DEFAULT_PAGE_TITLE;
}

function renderBookGuide() {
  const books = Object.values(BOOK_CATALOG);
  $('book-list').innerHTML = books.map(book => {
    const isbn = book.isbn ? ` · ISBN ${escapeHtml(book.isbn)}` : '';
    const button = book.url
      ? `<a class="btn btn--primary" href="${escapeHtml(book.url)}" target="_blank" rel="sponsored noopener noreferrer" aria-label="${escapeHtml(book.title)}をAmazonで見る（別タブ）">Amazonで見る ↗</a>`
      : '<button class="btn btn--ghost" disabled>Amazonリンク準備中</button>';
    return `<article class="book-card">
      <div class="book-mark" aria-hidden="true"><b>${escapeHtml(book.code)}</b><span>LEX<br>SOPHIA</span></div>
      <div>
        <div class="book-topline"><span class="book-tag">${escapeHtml(book.focus)}</span><span class="book-level">目安 ${escapeHtml(book.level)}</span></div>
        <h2 class="book-title">${escapeHtml(book.title)}</h2>
        <p class="book-meta">${escapeHtml(book.publisher)}${isbn}</p>
        <p class="book-desc">${escapeHtml(book.description)}</p>
        <p class="book-fit"><b>この本が合う人：</b>${escapeHtml(book.fit)}</p>
      </div>${button}
    </article>`;
  }).join('');
  const hasAffiliate = books.some(book => book.url && book.affiliateEnabled);
  $('book-affiliate-disclosure').hidden = !hasAffiliate;
  document.querySelectorAll('.book-link').forEach(button => button.addEventListener('click', () => {
    if (button.dataset.url) window.open(button.dataset.url, '_blank', 'noopener');
  }));
}

function openBookGuide(returnScreen = 'home', updateRoute = true) {
  bookGuideReturnScreen = returnScreen;
  $('btn-book-back').textContent = returnScreen === 'materials' ? '← おすすめ教材に戻る' : '← ホームに戻る';
  renderBookGuide();
  if (updateRoute) setRoute('#books');
  document.title = `教材ガイド｜LexSophia`;
  showScreen('book-guide');
}

function renderArticleList() {
  $('article-list').innerHTML = TOEIC_ARTICLES.map((article, index) => `<article class="article-card">
    <button type="button" data-article="${escapeHtml(article.slug)}" aria-label="${escapeHtml(article.title)}を読む">
      <p class="article-kicker">${String(index + 1).padStart(2, '0')} · ${escapeHtml(article.kicker)}</p>
      <h2>${escapeHtml(article.title)}</h2>
      <p>${escapeHtml(article.summary)}</p>
      <p class="article-meta">読了目安 ${article.minutes}分</p>
      <span class="article-open">記事を読む →</span>
    </button>
  </article>`).join('');
  document.querySelectorAll('[data-article]').forEach(button => {
    button.addEventListener('click', () => openArticle(button.dataset.article));
  });
}

function openArticles(updateRoute = true) {
  renderArticleList();
  if (updateRoute) setRoute('#articles');
  document.title = 'TOEIC学習記事｜LexSophia';
  showScreen('articles');
}

function articleSectionHtml(section) {
  const paragraphs = (section.paragraphs || []).map(p => `<p>${escapeHtml(p)}</p>`).join('');
  const bullets = section.bullets && section.bullets.length
    ? `<ul>${section.bullets.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : '';
  return `<section class="article-section"><h2>${escapeHtml(section.title)}</h2>${paragraphs}${bullets}</section>`;
}

function openArticle(slug, updateRoute = true) {
  const article = TOEIC_ARTICLES.find(item => item.slug === slug);
  if (!article) { openArticles(updateRoute); return; }
  currentArticleSlug = slug;
  $('article-kicker').textContent = article.kicker;
  $('article-title').textContent = article.title;
  $('article-summary').textContent = article.summary;
  $('article-meta').textContent = `読了目安 ${article.minutes}分 · LexSophia編集部`;
  $('article-body').innerHTML = article.sections.map(articleSectionHtml).join('');
  $('article-takeaway').textContent = article.takeaway;
  $('share-status').textContent = '';
  if (updateRoute) setRoute(`#article/${slug}`);
  document.title = `${article.title}｜LexSophia`;
  showScreen('article-detail');
}

async function shareCurrentArticle() {
  const article = TOEIC_ARTICLES.find(item => item.slug === currentArticleSlug);
  if (!article) return;
  const shareUrl = /^https?:/.test(location.protocol)
    ? new URL(`/articles/${article.slug}/`, location.origin).href
    : (() => { const u = new URL(location.href); u.hash = `article/${article.slug}`; return u.href; })();
  try {
    if (navigator.share) {
      await navigator.share({ title:article.title, text:article.summary, url:shareUrl });
      $('share-status').textContent = '共有メニューを開きました';
    } else if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(shareUrl);
      $('share-status').textContent = '記事URLをコピーしました';
    } else {
      window.prompt('このリンクをコピーしてください', shareUrl);
    }
  } catch (error) {
    if (error && error.name !== 'AbortError') $('share-status').textContent = '共有できませんでした。URLをコピーしてお使いください。';
  }
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function fitCanvasText(ctx, text, maxWidth, startSize, minSize = 24) {
  let size = startSize;
  while (size > minSize) {
    ctx.font = `700 ${size}px -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  }
  return size;
}

function getScoreRank(score, maxScore) {
  const bands = maxScore === 990
    ? [
        { min:900, level:5, name:'Mastery' },
        { min:800, level:4, name:'Advanced' },
        { min:700, level:3, name:'Upper Intermediate' },
        { min:600, level:2, name:'Intermediate' },
        { min:0, level:1, name:'Foundation' }
      ]
    : [
        { min:450, level:5, name:'Mastery' },
        { min:400, level:4, name:'Advanced' },
        { min:350, level:3, name:'Upper Intermediate' },
        { min:300, level:2, name:'Intermediate' },
        { min:0, level:1, name:'Foundation' }
      ];
  const rank = bands.find(band => score >= band.min) || bands[bands.length - 1];
  const nextBand = bands.find(band => band.level === rank.level + 1);
  const nextTarget = nextBand ? nextBand.min : maxScore;
  const remaining = Math.max(0, nextTarget - score);
  const nextText = remaining === 0
    ? '最高Levelに到達'
    : rank.level === 5 ? `満点まであと${remaining}点` : `次のLevelまであと${remaining}点`;
  return { ...rank, nextTarget, remaining, nextText };
}


// IIBC official_data.html snapshot: 2026-09-26, N=20,269.
// Each row is [inclusive lower score bound, number in score band].
// Use band lower bound; do not invent within-band precision or interpolate tails.
const TOEIC_REFERENCE_COUNTS = {
 total: [[10,6],[45,4],[95,3],[145,35],[195,186],[245,426],[295,749],[345,1106],[395,1444],[445,1715],[495,1915],[545,2147],[595,2105],[645,2019],[695,1893],[745,1478],[795,1290],[845,887],[895,861]],
 listening: [[5,7],[45,1],[70,22],[95,80],[120,195],[145,257],[170,589],[195,736],[220,1306],[245,1758],[270,1671],[295,1967],[320,2094],[345,2575],[370,1906],[395,1291],[420,1520],[445,1314],[470,980]],
 reading: [[5,24],[45,51],[70,329],[95,659],[120,1185],[145,1177],[170,1383],[195,1499],[220,1602],[245,2127],[270,1800],[295,1702],[320,1901],[345,1327],[370,1273],[395,1057],[420,562],[445,344],[470,267]]
};
function estimateTopPercent(score, kind) {
 const rows=TOEIC_REFERENCE_COUNTS[kind];
 const max=kind==='total'?990:495;
 if(!rows || !Number.isFinite(score) || score<rows[0][0] || score>max) return null;
 let index=0;
 rows.forEach((row,i)=>{if(score>=row[0]) index=i;});
 const n=rows.reduce((sum,row)=>sum+row[1],0);
 const above=rows.slice(index).reduce((sum,row)=>sum+row[1],0);
 return {percent:above/n*100, lower:rows[index][0], upper:index+1<rows.length?rows[index+1][0]-5:max};
}
function renderPercentile(prefix, score, kind) {
 const result=estimateTopPercent(score,kind);
 const label=kind==='total'?'総合':kind==='reading'?'Reading':'Listening';
 $(`${prefix}-percentile-label`).textContent=`${label.toUpperCase()} · YOUR POSITION`;
 $(`${prefix}-percentile-value`).textContent=result?`TOP ${result.percent.toFixed(1)}%`:'比較データなし';
 $(`${prefix}-percentile-caption`).textContent=result?`推定・上位約${result.percent.toFixed(1)}％相当 ｜ ${label} ${result.lower}〜${result.upper}点の区分`:'このスコアは比較対象外です。';
}



/** Create a 9:16 result card that can be posted to Instagram Stories or other SNS. */
function shareTopLabel(result) {
  const kind=result.maxScore===990?'total':result.title.includes('Listening')?'listening':'reading';
  const position=estimateTopPercent(result.score,kind);
  return position ? `TOP ${position.percent.toFixed(1)}%` : 'YOUR SCORE';
}

function pickShareOwlPath(result) {
  if (!result) return 'img/owl-blue.png';
  const ratio = result.maxScore ? result.score / result.maxScore : 0;
  if (ratio >= 0.8) return 'img/owl-amber.png';
  if (result.maxScore === 990) return 'img/owl-violet.png';
  if (result.readingScore != null && result.listeningScore == null) return 'img/owl-pink.png';
  return 'img/owl-blue.png';
}

function loadShareOwlImage(result) {
  return new Promise(resolve => {
    const img = new Image();
    const timer = setTimeout(() => resolve(null), 1500);
    img.onload = () => { clearTimeout(timer); resolve(img); };
    img.onerror = () => { clearTimeout(timer); resolve(null); };
    img.src = pickShareOwlPath(result);
  });
}

function createScoreShareCanvas(result, owlImg = null) {
  const canvas=document.createElement('canvas'); canvas.width=1080; canvas.height=1920;
  const ctx=canvas.getContext('2d');
  const ink='#24292f',blue='#0176f0',mint='#00c291',violet='#7d3bff',muted='#424a53';
  const font='"Geist", "Noto Sans JP", -apple-system, BlinkMacSystemFont, sans-serif';
  function text(value,x,y,size=28,color=ink,weight=700,max=920) {
    ctx.textAlign='left'; ctx.fillStyle=color;
    while(size>14){ctx.font=`${weight} ${size}px ${font}`;if(ctx.measureText(String(value)).width<=max)break;size--;}
    ctx.fillText(String(value),x,y);
  }
  function box(x,y,w,h,fill='#ffffff',r=32){ctx.fillStyle=fill;drawRoundedRect(ctx,x,y,w,h,r);ctx.fill();}
  ctx.fillStyle='#eaeef2';ctx.fillRect(0,0,1080,1920);
  text('LexSophia',64,95,49,ink,700);text('MY SCORE REPORT',64,134,18,muted,600);
  text(result.title,700,92,25,ink,700,315);
  box(56,177,968,462,blue,40);
  ctx.save();drawRoundedRect(ctx,56,177,968,462,40);ctx.clip();
  ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=88;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(10,590);ctx.bezierCurveTo(320,380,680,470,1070,220);ctx.stroke();
  if (owlImg && owlImg.naturalWidth > 0 && owlImg.naturalHeight > 0) {
    const owlH = 222;
    const owlW = Math.round(owlH * (owlImg.naturalWidth / owlImg.naturalHeight));
    const owlX = 994 - owlW;
    const owlY = 392;
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.beginPath();
    ctx.arc(owlX + owlW / 2, owlY + owlH * 0.56, 108, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.shadowColor = 'rgba(18, 28, 45, 0.28)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 10;
    ctx.drawImage(owlImg, owlX, owlY, owlW, owlH);
    ctx.restore();
  }
  ctx.restore();
  text('予想TOEIC®スコア',88,232,25,'rgba(255,255,255,0.86)',600);
  text(result.score,88,409,156,'#ffffff',700,470);
  text(`/ ${result.maxScore}`,100,462,30,'rgba(255,255,255,0.82)',600);
  text(shareTopLabel(result),620,296,57,'#ffffff',700,370);
  text('推定・公式分布との区分比較',620,336,20,'rgba(255,255,255,0.84)',500,370);
  text(`スコア目安 ${result.low}–${result.high}`,88,519,25,'rgba(255,255,255,0.88)',600);
  const sections=[];
  if(result.listeningScore!=null) sections.push(`L  ${result.listeningScore} / 495`);
  if(result.readingScore!=null) sections.push(`R  ${result.readingScore} / 495`);
  text(sections.join('     ｜     '),88,592,33,'#ffffff',700,680);
  const acc=result.total?Math.round(result.correct/result.total*100):0;
  const secs=Math.max(0,Math.round(result.seconds||0));
  const stats=[['正答率',`${acc}%`],['正解数',`${result.correct} / ${result.total}`],['所要時間',`${Math.floor(secs/60)}分${String(secs%60).padStart(2,'0')}秒`]];
  stats.forEach(([label,value],i)=>{let x=56+i*329;box(x,663,310,154,'#ffffff',28);text(label,x+25,705,22,muted,600);text(value,x+25,771,43,ink,700,260);});
  box(56,841,968,431,'#ffffff',32);
  text('PART別の正答率',86,893,28,ink,700);
  const parts=(result.parts||[]).filter(p=>p.total>0).sort((a,b)=>a.part-b.part);
  const barColors=[blue,mint,violet,'#f5c749','#ff92d5',blue,violet];
  parts.forEach((p,i)=>{
    const y=942+i*43,rate=Math.round(p.correct/p.total*100);
    const barColor=barColors[i%barColors.length];
    text(`Part ${p.part}`,86,y,24,muted,600,115);
    box(220,y-19,540,16,'#eaeef2',8);if(rate>0)box(220,y-19,Math.max(16,540*rate/100),16,barColor,8);
    text(`${rate}%`,787,y,24,ink,700,90);text(`${p.correct}/${p.total}`,911,y,22,muted,600,82);
  });
  if(!parts.length)text('Part別データなし',86,965,25,muted,500);
  const tags=(values,x,y)=>{(values||[]).slice(0,2).forEach((v,i)=>text(v,x,y+i*45,29,ink,700,398));};
  box(56,1296,472,205,'#e3f9f2',28);box(552,1296,472,205,'#fef6dc',28);
  text('得意な分野',84,1345,23,'#007a5a',700);tags(result.strengths||[result.strongest],84,1402);
  text('次に伸ばす分野',580,1345,23,'#945d00',700);tags(result.focus,580,1402);
  text('友達は何％？ 次はあなたの番。',64,1583,38,ink,700,950);
  text('同じ診断モードで、スコアと得意分野を比べよう。',64,1633,25,muted,500);
  box(56,1670,968,79,ink,40);text('無料で診断  →  mylexsophia.com',90,1722,32,'#ffffff',700,900);
  text('推定順位：IIBC公式掲載の公開テスト20,269人のスコア区分と比較。',64,1795,19,muted,500);
  text('2026/9/26参照 · 出典：iibc-global.org/toeic/official_data.html',64,1829,18,muted,500);
  text('独自問題による非公式の予測値です。本番スコアや実順位を保証しません。',64,1865,18,muted,500);
  return canvas;
}

function canvasToPngBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('画像を作成できませんでした')), 'image/png');
  });
}

function downloadScoreImage(blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  const rank = state.shareResult ? getScoreRank(state.shareResult.score, state.shareResult.maxScore) : null;
  link.download = rank ? `LexSophia_${state.shareResult.score}_Result.png` : 'LexSophia_score.png';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function shareScoreResult(statusId, buttonId) {
  const result = state.shareResult;
  if (!result) return;
  const status = $(statusId);
  const button = $(buttonId);
  button.disabled = true;
  status.textContent = 'シェア画像を作成しています…';
  try {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const owlImg = await loadShareOwlImage(result);
    const blob = await canvasToPngBlob(createScoreShareCanvas(result, owlImg));
    const rank = getScoreRank(result.score, result.maxScore);
    const fileName = `LexSophia_${result.score}_Result.png`;
    const file = new File([blob], fileName, { type:'image/png' });
    const baseText = `LexSophiaで予想TOEICスコア ${result.score}/${result.maxScore}\n${shareTopLabel(result)}（推定・公式掲載分布のスコア区分との比較）\n${result.title}｜同じモードで比べてみよう！\n#LexSophia #TOEIC`;
    const pageUrl = /^https?:/.test(location.href) ? location.href.split('#')[0] : '';
    const canShareImage = Boolean(navigator.share && navigator.canShare && navigator.canShare({ files:[file] }));
    if (canShareImage) {
      const shareData = { files:[file], title:'LexSophia 診断結果', text:baseText };
      if (pageUrl) shareData.url = pageUrl;
      await navigator.share(shareData);
      status.textContent = '共有メニューを開きました';
    } else {
      downloadScoreImage(blob);
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(pageUrl ? `${baseText}\n${pageUrl}` : baseText);
        status.textContent = '画像を保存し、投稿文をコピーしました。Instagramで画像を選んで投稿できます。';
      } else {
        status.textContent = '画像を保存しました。Instagramで画像を選んで投稿できます。';
      }
    }
  } catch (error) {
    if (error && error.name === 'AbortError') status.textContent = '共有をキャンセルしました';
    else status.textContent = '共有できませんでした。もう一度お試しください。';
  } finally {
    button.disabled = false;
  }
}

function openPracticeSelect(updateRoute = true) {
  if (updateRoute) setRoute('#practice');
  document.title = DEFAULT_PAGE_TITLE;
  showScreen('practice-select');
  window.scrollTo(0, 0);
}

function routeFromHash() {
  const hash = location.hash.replace(/^#/, '');
  if (hash === 'auth') {
    document.title = DEFAULT_PAGE_TITLE;
    showScreen('home');
    setTimeout(() => { if (typeof openAuthModal === 'function') openAuthModal(cloudUser ? 'account' : 'login'); }, 60);
    return;
  }
  if (hash === 'diagnosis') { document.title = DEFAULT_PAGE_TITLE; showScreen('mode-select'); return; }
  if (hash === 'log-panel') {
    openTodayMenu(false);
    const panel = document.getElementById('log-panel');
    panel.open = true;
    requestAnimationFrame(() => panel.scrollIntoView({block:'center'}));
    return;
  }
  if (hash === 'today') { openTodayMenu(false); return; }
  if (hash === 'practice') { openPracticeSelect(false); return; }
  if (hash === 'analytics' || hash === 'history') { openHistory('home', false); return; }
  if (hash === 'books') { openBookGuide('home', false); return; }
  if (hash === 'articles') { openArticles(false); return; }
  if (hash.startsWith('article/')) { openArticle(hash.slice(8), false); return; }
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (!hash && isStandalone) { openTodayMenu(false); return; }
  document.title = DEFAULT_PAGE_TITLE;
  showScreen('home');
}

function questionSection(q) { return q.section === 'listening' ? 'listening' : 'reading'; }

function pairedSection(section) {
  const questions = [], responses = [];
  state.questions.forEach((q, i) => {
    if (questionSection(q) === section) { questions.push(q); responses.push(state.responses[i]); }
  });
  return { questions, responses };
}

/* ---------- Device-local learning data ---------- */

const STORAGE_KEYS = {
  history: 'lexsophia.history.v1',
  selfAnalysisPractice: 'lexsophia.selfAnalysisPractice.v1',
  planner: 'lexsophia.planner.toeic.v1',
  weak: 'lexsophia.weak.v1',
  career: 'lexsophia.career.v1',
  goal: 'lexsophia.goal.v1',
  streak: 'lexsophia.streak.v1',
  daily: 'lexsophia.daily.v1',
  session: 'lexsophia.session.v1',
  vocab: 'lexsophia.vocab.v1',
  paraphrase: 'lexsophia.paraphrase.v1',
  bookmarks: 'lexsophia.bookmarks.v1',
  badges: 'lexsophia.badges.v1',
  examDate: 'lexsophia.examDate.v1',
  pwaDismissed: 'lexsophia.pwa.dismissed.v1',
  owner: 'lexsophia.owner.v1'
};

function readStored(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value == null ? fallback : value;
  } catch (e) {
    return fallback;
  }
}

function writeStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    return false;
  }
}

function getHistory() {
  const value = readStored(STORAGE_KEYS.history, []);
  return Array.isArray(value) ? value.filter(h=>h && typeof h==='object' && Number.isFinite(h.score)) : [];
}

function getWeakRecords() {
  const value = readStored(STORAGE_KEYS.weak, {});
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  if ('_meta' in value) {
    const clean = Object.assign({}, value);
    delete clean._meta;
    return clean;
  }
  return value;
}

/* ---------- Streak & Target Score ---------- */

function localDateKey(dateInput = new Date()) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(d.getTime())) return null;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getStoredStreakDays() {
  const raw = readStored(STORAGE_KEYS.streak, []);
  return Array.isArray(raw) ? raw.filter(s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s)) : [];
}

function getStaticToeicSessions() {
  try {
    const raw = JSON.parse(localStorage.getItem('lexsophia_progress_v1') || 'null');
    if (!raw || !Array.isArray(raw.sessions)) return [];
    return raw.sessions.filter(s => s && s.exam === 'toeic');
  } catch (e) {
    return [];
  }
}

function getLastActivity() {
  try {
    const raw = JSON.parse(localStorage.getItem('lexsophia.lastActivity.v1') || 'null');
    if (!raw || !raw.path || !raw.updatedAt) return null;
    if (Date.now() - Date.parse(raw.updatedAt) > 14 * 86400000) return null;
    return raw;
  } catch (e) {
    return null;
  }
}

function getStudyRecords() {
  return StudyRecords.collect(readStored(STORAGE_KEYS.history, []), readStored(STORAGE_KEYS.streak, []),
    readStored('lexsophia_progress_v1', {}));
}

function getAllStudyDaySet() {
  return getStudyRecords().days;
}

function recordStudyActivity() {
  const today = localDateKey(new Date());
  if (!today) return;
  const days = Array.from(new Set([...getStoredStreakDays(), today])).sort().slice(-120);
  writeStored(STORAGE_KEYS.streak, days);
  cloudSaveLearningState();
}

function getStreakStats(records = getStudyRecords()) {
  return { streak: records.streak, studiedToday: records.days.has(localDateKey(new Date())), totalDays: records.days.size };
}

let importedGuideGoal = null;
function getTargetScore() {
  const v = Number(readStored(STORAGE_KEYS.goal, 0));
  return (Number.isFinite(v) && v >= 300 && v <= 990) ? v : null;
}

function setTargetScore(score) {
  const n = Number(score);
  if (!Number.isFinite(n) || n < 300 || n > 990) return;
  importedGuideGoal = null;
  writeStored(STORAGE_KEYS.goal, n);
  syncLinkedPlan();
  cloudSaveLearningState();
  refreshHomeLearning();
  renderHistory();
  refreshResultGoalCoaches();
}

const goalCoachContexts = { res: null, audio: null };
const GOAL_MILESTONES = [500, 600, 730, 800, 860, 900];

function pickWeakestPartLabel(parts) {
  const valid = (parts || []).filter(p => p && p.total > 0);
  if (!valid.length) return '苦手分野';
  const sorted = [...valid].sort((a, b) =>
    (a.correct / a.total - b.correct / b.total) || ((b.total - b.correct) - (a.total - a.correct))
  );
  const w = sorted[0];
  return `Part ${w.part}（${PART_NAMES[w.part] || ''}）`;
}

function updateGoalCoachCard(prefix, ctx) {
  if (!ctx) return;
  const headlineEl = $(`${prefix}-goal-headline`);
  const adviceEl = $(`${prefix}-goal-advice`);
  if (!headlineEl || !adviceEl) return;

  const savedGoal = getTargetScore();
  syncGoalChipActiveStates(savedGoal);

  const approx990 = ctx.maxScore === 990 ? ctx.score : ctx.score * 2;
  const goal990 = savedGoal || GOAL_MILESTONES.find(m => m > approx990) || 900;
  const provisional = !savedGoal;
  const weakLabel = escapeHtml(pickWeakestPartLabel(ctx.parts));

  if (ctx.maxScore === 990) {
    const gap = goal990 - ctx.score;
    const tag = provisional ? '（次の目安 · 下で変更可）' : '';
    if (gap <= 0) {
      headlineEl.textContent = `目標 ${goal990}点ラインに到達しています！`;
      adviceEl.innerHTML = `今回の予測は <strong>${ctx.score}点</strong>（目標比 +${Math.abs(gap)}点）。定着させるため <strong>${weakLabel}</strong> の取りこぼしを減らし、1つ上の目標にも挑戦してみましょう。`;
    } else {
      const needQs = Math.max(1, Math.ceil((gap / 950) * Math.max(ctx.total || 20, 1)));
      const lowerSec = (ctx.readingScore != null && ctx.listeningScore != null && ctx.readingScore < ctx.listeningScore) ? 'Reading' : 'Listening';
      headlineEl.textContent = `目標 ${goal990}点まで あと +${gap}点${tag}`;
      adviceEl.innerHTML = `この診断（${ctx.total}問）換算で <strong>あと約${needQs}問の正解上積み</strong> が目安です。伸びしろが大きい <strong>${lowerSec}</strong>、特に最優先の <strong>${weakLabel}</strong> から集中対策しましょう。`;
    }
  } else {
    const secGoal = clamp(Math.round((goal990 / 2) / 5) * 5, 5, 495);
    const gap = secGoal - ctx.score;
    const tag = provisional ? '（仮目標）' : '';
    if (gap <= 0) {
      headlineEl.textContent = `目標 ${goal990}点ペース（${ctx.sectionLabel}目安 ${secGoal}点）に到達！`;
      adviceEl.innerHTML = `今回の${escapeHtml(ctx.sectionLabel)}予測は <strong>${ctx.score}/495点</strong> です。もう一方のセクションも含めた「クイック総合診断」で990点満点の現在地を確認しましょう。`;
    } else {
      const needQs = Math.max(1, Math.ceil((gap / 475) * Math.max(ctx.total || 20, 1)));
      headlineEl.textContent = `目標 ${goal990}点${tag}の${ctx.sectionLabel}目安（${secGoal}点）まで あと +${gap}点`;
      adviceEl.innerHTML = `${ctx.total}問換算で <strong>あと約${needQs}問の正解上積み</strong> が目安です。まずは正答率が最も低い <strong>${weakLabel}</strong> を集中演習して得点源に変えましょう。`;
    }
  }
}

function refreshResultGoalCoaches() {
  if (goalCoachContexts.res) updateGoalCoachCard('res', goalCoachContexts.res);
  if (goalCoachContexts.audio) updateGoalCoachCard('audio', goalCoachContexts.audio);
}

/* ---------- Daily 5-Question Part 5 Challenge (Home) ---------- */

let currentDailyQuestion = null;

function hashDateString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function renderDailyQuizQuestion(q, preselectedChoice = null) {
  if (!q || !$('daily-quiz-card')) return;
  currentDailyQuestion = q;
  const focusLabel = FOCUS_LABELS[q.focus] || SKILLS[q.skill] || '文法・語彙';
  $('daily-quiz-focus').textContent = `Part 5 · ${focusLabel}`;
  $('daily-quiz-stem').innerHTML = escapeHtml(q.text).replace(/___/g, '<span class="gap" aria-label="空欄">-------</span>');

  const box = $('daily-quiz-choices');
  box.innerHTML = '';
  q.choices.forEach((choiceText, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'daily-choice';
    btn.innerHTML = `<span class="k" aria-hidden="true">${LETTERS[idx]}</span><span>${escapeHtml(choiceText)}</span>`;
    btn.addEventListener('click', () => answerDailyQuiz(idx, true));
    box.appendChild(btn);
  });

  refreshDailyProgress();
  $('daily-quiz-owl').src = 'img/owl-pink.png';
  $('daily-quiz-feedback').hidden = true;
  $('daily-quiz-feedback').classList.remove('is-miss');

  if (preselectedChoice != null && preselectedChoice >= 0 && preselectedChoice < q.choices.length) {
    answerDailyQuiz(preselectedChoice, false);
  }
}

function answerDailyQuiz(chosenIdx, persistAndRecord = true) {
  const q = currentDailyQuestion;
  if (!q || !$('daily-quiz-choices')) return;
  const buttons = $('daily-quiz-choices').querySelectorAll('.daily-choice');
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer) btn.classList.add('is-correct');
    else if (idx === chosenIdx) btn.classList.add('is-wrong');
  });

  const isCorrect = chosenIdx === q.answer;
  $('daily-quiz-owl').src = isCorrect ? 'img/owl-amber.png' : 'img/owl-pink-oops.png';


  const fb = $('daily-quiz-feedback');
  fb.classList.toggle('is-miss', !isCorrect);
  $('daily-fb-status').textContent = isCorrect
    ? `正解！ ${LETTERS[q.answer]} · ${q.choices[q.answer]}`
    : `惜しい！ 正解は ${LETTERS[q.answer]} · ${q.choices[q.answer]}`;

  const explanation = QUESTION_EXPLANATIONS[q.id] || `${FOCUS_LABELS[q.focus] || '文構造'}と文脈から判断します。`;
  $('daily-fb-reason').textContent = explanation;

  const tr = QUESTION_TRANSLATIONS[q.id];
  $('daily-fb-tr').textContent = (tr && tr.text) ? `和訳：${tr.text}` : '';
  fb.hidden = false;

  if (persistAndRecord) {
    const today = localDateKey(new Date());
    if (today !== dailyDate) return loadDailySet();
    recordMissionAnswers([q], [{choice:chosenIdx}]);
    if (!dailyBonus) {
      dailyAnswers.push({ qId: q.id, choice: chosenIdx });
      updateWeakRecords([q], [{ choice: chosenIdx }]);
      if (dailyAnswers.length === dailySet.length) planEvent('daily_complete');
      writeStored(STORAGE_KEYS.daily, { date: today, ...dailyAnswers[0], answers: dailyAnswers });
    }
    if (typeof addWeeklyExtraCount === 'function') addWeeklyExtraCount(1);
    recordStudyActivity();
    refreshHomeLearning();
    refreshDailyProgress();
  }
}

let dailyDate = '';
let dailySet = [];
let dailyAnswers = [];
let dailyBonus = false;

function refreshDailyProgress() {
  if (!dailySet.length) return;
  const count = dailyAnswers.length;
  const done = count === dailySet.length;
  const correct = dailyAnswers.filter((a, i) => a.choice === dailySet[i].answer).length;
  const days = daysUntilDateKey(getSavedExamDate());
  const exam = days === 0 ? ' · 今日が試験日' : days > 0 ? ` · 試験まであと${days}日` : '';
  $('daily-progress').textContent = `${count}/${dailySet.length}問回答 · ${correct}問正解 · ${getStreakStats().streak}日連続${exam}`;
  $('daily-quiz-done').hidden = !done;
  $('daily-quiz-label').textContent = dailyBonus ? '追加練習' : '今日の5問';
  $('btn-daily-another').textContent = done ? '追加でもう1問 ↻' : '次の問題へ →';
}

function loadDailySet() {
  dailyDate = localDateKey(new Date());
  dailyBonus = false;
  const pool = QUESTION_BANK.filter(q => q.part === 5);
  if (!pool.length) return;
  const saved = readStored(STORAGE_KEYS.daily, null);
  // The previous one-question format stores the first answer directly.
  const entries = saved?.date === dailyDate ? (Array.isArray(saved.answers) ? saved.answers : [saved]) : [];
  dailySet = [];
  dailyAnswers = [];
  for (const entry of entries.slice(0, 5)) {
    const q = pool.find(item => item.id === entry?.qId);
    if (!q || dailySet.includes(q) || !Number.isInteger(entry.choice) || !q.choices[entry.choice]) break;
    dailySet.push(q);
    dailyAnswers.push(entry);
  }
  const start = hashDateString(dailyDate) % pool.length;
  for (let i = 0; i < pool.length && dailySet.length < 5; i++) {
    const q = pool[(start + i) % pool.length];
    if (!dailySet.includes(q)) dailySet.push(q);
  }
  const next = dailySet[dailyAnswers.length];
  if (next) renderDailyQuizQuestion(next);
  else renderDailyQuizQuestion(dailySet.at(-1), dailyAnswers.at(-1).choice);
}

function initDailyQuiz() {
  if (!$('daily-quiz-card')) return;
  loadDailySet();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && dailyDate !== localDateKey(new Date())) {
      loadDailySet();
      refreshHomeLearning();
    }
  });
  window.addEventListener('storage', event => {
    if (event.key === STORAGE_KEYS.daily || event.key === null) {
      loadDailySet();
      refreshHomeLearning();
    }
  });
  $('btn-daily-another').addEventListener('click', () => {
    if (dailyDate !== localDateKey(new Date())) return loadDailySet();
    const next = dailySet[dailyAnswers.length];
    if (next) renderDailyQuizQuestion(next);
    else {
      dailyBonus = true;
      const pool = QUESTION_BANK.filter(q => q.part === 5 && q !== currentDailyQuestion);
      renderDailyQuizQuestion(pool[Math.floor(Math.random() * pool.length)]);
    }
    $('daily-quiz-stem').focus();
  });
  const part5Btn = $('btn-daily-part5');
  if (part5Btn) {
    part5Btn.addEventListener('click', () => startListeningPractice(5));
  }
}

function activeWeakRecords() {
  const records = getWeakRecords();
  return Object.values(records)
    .filter(r => r && r.active && ALL_QUESTION_BANK.some(q => q.id === r.questionId))
    .sort((a, b) => (b.wrongCount - a.wrongCount) || (b.lastWrongAt || '').localeCompare(a.lastWrongAt || ''));
}

function updateWeakRecords(questions, responses, previouslyMissed = false, deferSync = false) {
  const records = getWeakRecords();
  const now = new Date().toISOString();
  questions.forEach((q, i) => {
    if (responses[i] && responses[i].skipped) return;
    const correct = responses[i].choice === q.answer;
    let record = records[q.id];
    // A never-missed item does not need a record. Existing weak items do,
    // because two consecutive correct answers are required for graduation.
    if (!record && correct && !previouslyMissed) return;
    if (!record) {
      record = records[q.id] = {
        questionId: q.id, wrongCount: Number(previouslyMissed), attempts: Number(previouslyMissed),
        correctStreak: 0, active: previouslyMissed, lastWrongAt: null
      };
    }
    record.attempts += 1;
    record.lastAttemptAt = now;
    if (correct) {
      record.correctStreak += 1;
      record.lastCorrectAt = now;
      if (record.correctStreak >= 2) {
        record.active = false;
        record.graduatedAt = now;
      }
    } else {
      record.wrongCount += 1;
      record.correctStreak = 0;
      record.active = true;
      record.lastWrongAt = now;
      record.graduatedAt = null;
    }
    scheduleReview(record, correct, now);
  });
  writeStored(STORAGE_KEYS.weak, records);
  if (!deferSync) cloudSaveLearningState();
}

function saveHistoryItem(item) {
  item = Object.assign({}, item, { qualificationProfile: diagnosticQualificationProfile ? JSON.parse(JSON.stringify(diagnosticQualificationProfile)) : null });
  const history = getHistory();
  const entry = Object.assign({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    takenAt: new Date().toISOString(),
    synced: false
  }, item);
  history.unshift(entry);
  writeStored(STORAGE_KEYS.history, history.slice(0, 30));
  if (entry.mode === 'combined') {
    const plan = StudyPlanner.load();
    const today = localDateKey();
    if (plan && !plan.paused && plan.exam > today) {
      const focus = pickWeakestPart(Object.entries(entry.parts || {}).map(([part, stats]) => ({part:Number(part), ...stats})).filter(x=>x.correct<x.total));
      const next = {...plan, current:entry.score, balance:entry.listeningScore, focus:focus?.part || 0};
      if (StudyPlanner.valid(next)) writeStored(STORAGE_KEYS.planner, StudyLog.baseline(next,today,StudyLog.read()));
    }
  }
  cloudSaveHistoryItem(entry);
}

/* ---------- Cloud Auth & Sync (Supabase: Email/Password + Google OAuth) ---------- */

const SUPABASE_URL = 'https://jbkezofgisyspgfsgtpi.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impia2V6b2ZnaXN5c3BnZnNndHBpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQ1Mzg5NjgsImV4cCI6MjExMDExNDk2OH0.IWBm7tBOIwKNBnlzcdipAzqNhCAw8kafXjQ-i4Cd7dI';
const INITIAL_AUTH_HASH = window.location.hash || '';
const INITIAL_AUTH_SEARCH = window.location.search || '';

let sbClient = null;
let cloudUser = null;
let authModalMode = 'login';   // 'login' | 'signup'
let authModalView = 'credentials'; // 'credentials' | 'reset' | 'newpass' | 'account'
let authReturnFocus = null;
let authBusy = false;
let authUIBound = false;
let cloudAuthConnected = false;
let recoveryPending = /(?:^|[&#?])type=recovery(?:&|$)/.test(INITIAL_AUTH_HASH) || /(?:^|[?&])type=recovery(?:&|$)/.test(INITIAL_AUTH_SEARCH);
let syncInFlight = null, syncingOwner = null;

function syncModalBackdropState() {
  const anyOpen = [$('exit-dialog'), $('auth-modal'), $('fb-overlay')].some(el => el && !el.hidden);
  const main = $('main-app');
  if (main && 'inert' in HTMLElement.prototype) main.inert = anyOpen;
  const fab = $('fb-fab');
  if (fab && 'inert' in HTMLElement.prototype) fab.inert = anyOpen;
  document.body.style.overflow = anyOpen ? 'hidden' : '';
}

function ensureSupabaseClient() {
  if (sbClient) return sbClient;
  try {
    if (window.supabase) sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  } catch (e) { sbClient = null; }
  return sbClient;
}
ensureSupabaseClient();

function getAuthRedirectUrl() {
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(window.location.origin)) {
    return window.location.origin + window.location.pathname;
  }
  return 'https://mylexsophia.com/';
}

function getUserProviderLabel(user) {
  if (!user) return '';
  const providers = (user.app_metadata && Array.isArray(user.app_metadata.providers))
    ? user.app_metadata.providers
    : (user.app_metadata && user.app_metadata.provider ? [user.app_metadata.provider] : []);
  if (providers.includes('google')) return 'Google連携';
  return 'メール認証';
}

function getShortUserLabel(user) {
  if (!user || !user.email) return 'アカウント';
  const localPart = user.email.split('@')[0] || 'アカウント';
  return localPart.length > 10 ? `${localPart.slice(0, 9)}…` : localPart;
}

function setAccountStatus(text) {
  const el = $('account-status');
  if (el) el.textContent = text || '';
}

function showModalStatus(text, kind = 'info') {
  const el = $('auth-modal-status');
  if (!el) return;
  if (!text) {
    el.hidden = true;
    el.textContent = '';
    el.className = 'auth-status';
    return;
  }
  el.hidden = false;
  el.textContent = text;
  el.className = 'auth-status' + (kind === 'ok' ? ' is-ok' : kind === 'err' ? ' is-err' : '');
}

function setAuthBusy(busy) {
  authBusy = busy;
  ['btn-google-oauth', 'btn-auth-submit', 'btn-reset-submit', 'btn-newpass-submit', 'btn-modal-sync', 'btn-modal-logout', 'btn-history-google', 'btn-history-sync', 'btn-logout'].forEach(id => {
    const btn = $(id);
    if (btn) btn.disabled = busy;
  });
}

function setAuthTab(mode) {
  authModalMode = mode === 'signup' ? 'signup' : 'login';
  const isLogin = authModalMode === 'login';
  if ($('auth-tab-login')) {
    $('auth-tab-login').classList.toggle('is-active', isLogin);
    $('auth-tab-login').setAttribute('aria-selected', String(isLogin));
  }
  if ($('auth-tab-signup')) {
    $('auth-tab-signup').classList.toggle('is-active', !isLogin);
    $('auth-tab-signup').setAttribute('aria-selected', String(!isLogin));
  }
  if ($('auth-password')) {
    $('auth-password').setAttribute('autocomplete', isLogin ? 'current-password' : 'new-password');
    $('auth-password').placeholder = isLogin ? 'パスワード' : '6文字以上で設定';
  }
  if ($('auth-forgot-row')) $('auth-forgot-row').hidden = !isLogin;
  if ($('btn-auth-submit')) $('btn-auth-submit').textContent = isLogin ? 'ログインする' : '無料で登録する';
  showModalStatus('');
}

function setAuthModalView(view) {
  authModalView = view;
  const views = {
    credentials: $('auth-view-credentials'),
    reset: $('auth-view-reset'),
    newpass: $('auth-view-newpass'),
    account: $('auth-view-account')
  };
  Object.entries(views).forEach(([k, el]) => { if (el) el.hidden = (k !== view); });

  const titleEl = $('auth-modal-title');
  const descEl = $('auth-modal-desc');
  if (view === 'reset') {
    if (titleEl) titleEl.textContent = 'パスワードの再設定';
    if (descEl) descEl.textContent = '登録したメールアドレス宛に、再設定用のリンクをお送りします。';
  } else if (view === 'newpass') {
    if (titleEl) titleEl.textContent = '新しいパスワードを設定';
    if (descEl) descEl.textContent = '今後使用する6文字以上の新しいパスワードを入力してください。';
  } else if (view === 'account') {
    if (titleEl) titleEl.textContent = 'アカウント設定';
    if (descEl) descEl.textContent = '学習データはこの端末とクラウドの両方に保存されています。';
  } else {
    if (titleEl) titleEl.textContent = 'ログイン・無料登録';
    if (descEl) descEl.textContent = '診断履歴と苦手問題をクラウドに保存し、スマホ・PC間で同期できます。';
  }
}

function openAuthModal(preferredView) {
  const modal = $('auth-modal');
  if (!modal) return;
  if (modal.hidden) authReturnFocus = document.activeElement;
  showModalStatus('');
  const targetView = preferredView || (recoveryPending ? 'newpass' : (cloudUser ? 'account' : 'credentials'));
  setAuthModalView(targetView);
  updateAccountUI();
  modal.hidden = false;
  syncModalBackdropState();
  if ($('auth-dialog')) $('auth-dialog').focus();
}

function closeAuthModal() {
  const modal = $('auth-modal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  syncModalBackdropState();
  if (authReturnFocus && typeof authReturnFocus.focus === 'function') authReturnFocus.focus();
  authReturnFocus = null;
}

function updateResultsCloudBanners(loggedIn) {
  [['res-cloud-banner', 'res-cloud-title', 'res-cloud-sub', 'btn-res-auth'],
   ['audio-cloud-banner', 'audio-cloud-title', 'audio-cloud-sub', 'btn-audio-auth']].forEach(([boxId, titleId, subId, btnId]) => {
    const box = $(boxId);
    if (!box) return;
    box.classList.toggle('is-synced', loggedIn);
    if ($(titleId)) {
      $(titleId).textContent = loggedIn
        ? '診断結果と苦手問題をクラウドに自動保存しました'
        : '今回の診断結果と苦手問題をクラウド保存';
    }
    if ($(subId)) {
      $(subId).hidden = loggedIn;
    }
    if ($(btnId)) {
      $(btnId).hidden = loggedIn;
    }
  });
}

function updateAccountUI() {
  const loggedIn = !!cloudUser;
  const historyCount = getHistory().length;
  const weakCount = activeWeakRecords().length;

  // 1. Header pill button
  if ($('auth-nav-dot')) $('auth-nav-dot').hidden = !loggedIn;
  if ($('auth-nav-label')) $('auth-nav-label').textContent = loggedIn ? getShortUserLabel(cloudUser) : 'ログイン';

  // 2. Results screen cloud save banners
  updateResultsCloudBanners(loggedIn);

  // 3. History screen account card
  if ($('account-actions-guest')) $('account-actions-guest').hidden = loggedIn;
  if ($('account-actions-user')) $('account-actions-user').hidden = !loggedIn;
  if ($('account-badge')) {
    $('account-badge').hidden = !loggedIn;
    if (loggedIn) $('account-badge').textContent = `${getUserProviderLabel(cloudUser)} · 同期ON`;
  }
  if ($('account-note')) {
    $('account-note').textContent = loggedIn
      ? `${cloudUser.email || 'アカウント'} でログイン中です（診断履歴 ${historyCount}件 · 復習対象 ${weakCount}問）。別の端末でも同じアカウントで続きから再開できます。`
      : 'ログインすると、診断結果と苦手問題がクラウドに保存され、スマホ・PCなど別の端末でも続きから学習できます。ログインしなくても今まで通り使えます。';
  }

  // 4. Auth Modal Account View details
  if (loggedIn) {
    if ($('auth-user-provider')) $('auth-user-provider').textContent = getUserProviderLabel(cloudUser);
    if ($('auth-user-email')) $('auth-user-email').textContent = cloudUser.email || 'ログイン済みユーザー';
    if ($('auth-user-meta')) {
      $('auth-user-meta').textContent = `同期データ：診断履歴 ${historyCount}件 · 苦手問題 ${weakCount}問`;
    }
    if ($('auth-modal') && !$('auth-modal').hidden && authModalView === 'credentials' && !recoveryPending) {
      setAuthModalView('account');
    }
  } else if ($('auth-modal') && !$('auth-modal').hidden && authModalView === 'account') {
    setAuthModalView('credentials');
  }
}

function resetAccountLearning() {
  clearActiveSession();
  for (const key of ['daily','history','planner','examDate','selfAnalysisPractice','weak','career','goal','streak','owner']) {
    localStorage.removeItem(STORAGE_KEYS[key]);
  }
  localStorage.removeItem(StudyLog.key);
  localStorage.removeItem('lexsophia.lastActivity.v1');
  // Static TOEIC sessions are included in the next cloud upload. Leave other exams intact.
  const progress=readStored('lexsophia_progress_v1',null);
  if (Array.isArray(progress?.sessions)) {
    progress.sessions=progress.sessions.filter(s=>s?.exam!=='toeic');
    writeStored('lexsophia_progress_v1',progress);
  }
  state.selfAnalysisPractice=false;
  loadDailySet();
  document.dispatchEvent(new Event('study-account-reset'));
}

function ensureLocalOwnerMatchesUser(user) {
  if (!user) return;
  const prevOwner = readStored(STORAGE_KEYS.owner, null);
  if (prevOwner && prevOwner !== user.id) resetAccountLearning();
  writeStored(STORAGE_KEYS.owner, user.id);
}

function historyItemSignature(takenAt, mode, score) {
  const timestamp = new Date(takenAt).getTime();
  if (Number.isNaN(timestamp)) return `${takenAt}:${mode}:${score}`;
  return `${timestamp}:${mode || ''}:${score != null ? score : ''}`;
}

function cloudRowFromItem(item) {
  return {
    user_id: cloudUser.id,
    mode: item.mode,
    quick: !!item.quick,
    score: item.score != null ? item.score : null,
    max_score: item.maxScore != null ? item.maxScore : null,
    listening_score: item.listeningScore != null ? item.listeningScore : null,
    reading_score: item.readingScore != null ? item.readingScore : null,
    correct: item.correct,
    total: item.total,
    seconds: item.seconds != null ? Math.round(item.seconds) : null,
    parts: item.parts || {},
    skills: item.skills || {},
    wrong_ids: item.wrongIds || [],
    created_at: item.takenAt
  };
}

async function cloudSaveHistoryItem(item) {
  if (!sbClient || !cloudUser) return;
  const owner=cloudUser.id;
  try {
    const { error } = await sbClient.from('diagnostic_results').insert(cloudRowFromItem(item));
    if (!error && owner===cloudUser?.id) {
      const list = getHistory().map(h => h.id === item.id ? Object.assign({}, h, { synced: true }) : h);
      writeStored(STORAGE_KEYS.history, list);
    }
  } catch (e) { /* クラウド保存に失敗してもローカル保存で継続 */ }
}

function localItemFromCloudRow(row) {
  return {
    id: `cloud-${row.id}`,
    takenAt: row.created_at,
    mode: row.mode,
    quick: row.quick,
    score: row.score,
    maxScore: row.max_score,
    listeningScore: row.listening_score,
    readingScore: row.reading_score,
    correct: row.correct,
    total: row.total,
    seconds: row.seconds,
    parts: row.parts || {},
    skills: row.skills || {},
    wrongIds: row.wrong_ids || [],
    synced: true
  };
}

function mergeWeakMaps(localMap, cloudMap) {
  const merged = {};
  const keys = new Set([...Object.keys(cloudMap || {}), ...Object.keys(localMap || {})]);
  keys.forEach(qid => {
    const l = localMap && localMap[qid];
    const c = cloudMap && cloudMap[qid];
    if (l && !c) { merged[qid] = l; return; }
    if (c && !l) { merged[qid] = c; return; }
    if (!l && !c) return;
    const lTime = l.lastAttemptAt ? new Date(l.lastAttemptAt).getTime() : 0;
    const cTime = c.lastAttemptAt ? new Date(c.lastAttemptAt).getTime() : 0;
    const latest = lTime !== cTime ? (lTime > cTime ? l : c)
      : ((l.attempts || 0) >= (c.attempts || 0) ? l : c);
    const lastCorrectAt = [l, c].map(record => record.lastCorrectAt || (record.correctStreak > 0 ? record.lastAttemptAt : '') || '')
      .sort().pop();
    merged[qid] = lastCorrectAt ? { ...latest, lastCorrectAt } : latest;
  });
  return merged;
}

function buildCloudWeakPayload(weakObj, goalScore, streakDays) {
  const payload = Object.assign({}, weakObj || {});
  delete payload._meta;
  const practiceSessions = getStaticToeicSessions().slice(0, 50);
  const lastActivity = getLastActivity();
  if (goalScore || (streakDays && streakDays.length > 0) || practiceSessions.length > 0 || lastActivity) {
    payload._meta = {
      targetScore: goalScore || null,
      studyDays: streakDays || [],
      practiceSessions: practiceSessions,
      lastActivity: lastActivity || null
    };
  }
  return payload;
}

async function cloudSaveLearningState() {
  if (!sbClient || !cloudUser) return;
  try {
    await sbClient.from('user_learning_state').upsert({
      user_id: cloudUser.id,
      weak_records: buildCloudWeakPayload(getWeakRecords(), getTargetScore(), getStoredStreakDays()),
      career_key: readStored(STORAGE_KEYS.career, null),
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id' });
  } catch (e) { /* user_learning_state 未作成環境でもローカル保存で継続 */ }
}

async function syncCloudHistory() {
  if (!sbClient || !cloudUser) return [];
  const owner=cloudUser.id;
  try {
    const { data, error } = await sbClient
      .from('diagnostic_results')
      .select('*')
      .eq('user_id', cloudUser.id)
      .order('created_at', { ascending: false })
      .limit(30);
    if (owner!==cloudUser?.id) return [];
    if (error || !data) return data || [];

    const cloudItems = data.map(localItemFromCloudRow);
    const cloudSigs = new Set(cloudItems.map(i => historyItemSignature(i.takenAt, i.mode, i.score)));
    const local = getHistory();

    // Upload any guest/offline local history items not yet in cloud
    const unsyncedLocal = local.filter(i => {
      if (!i || String(i.id || '').startsWith('cloud-') || i.synced) return false;
      i.synced=cloudSigs.has(historyItemSignature(i.takenAt, i.mode, i.score));
      return !i.synced;
    });

    if (unsyncedLocal.length > 0) {
      const rowsToInsert = unsyncedLocal.map(cloudRowFromItem);
      const { error: insertErr } = await sbClient.from('diagnostic_results').insert(rowsToInsert);
      if (!insertErr) {
        unsyncedLocal.forEach(i => { i.synced = true; });
      }
    }

    if (owner!==cloudUser?.id) return [];
    // Include results completed while the upload was in flight.
    const synced=new Set(local.filter(h=>h.synced).map(h=>h.id));
    const latest=getHistory().map(h=>synced.has(h.id)?{...h,synced:true}:h);
    // Deduplicate & merge newest 30
    const seen = new Set();
    const merged = [];
    [...latest, ...cloudItems]
      .sort((a, b) => new Date(b.takenAt) - new Date(a.takenAt))
      .forEach(item => {
        if (!item) return;
        const sig = historyItemSignature(item.takenAt, item.mode, item.score);
        if (seen.has(sig)) return;
        seen.add(sig);
        merged.push(item);
      });

    writeStored(STORAGE_KEYS.history, merged.slice(0, 30));
    return data;
  } catch (e) {
    return [];
  }
}

async function syncCloudLearningState(cloudHistoryRows) {
  const owner=cloudUser?.id;
  if (!sbClient || !cloudUser) return;
  try {
    const { data, error } = await sbClient
      .from('user_learning_state')
      .select('*')
      .eq('user_id', cloudUser.id)
      .maybeSingle();

    if (owner!==cloudUser?.id) return;
    // Gracefully skip if optional table is not yet created in Supabase
    if (error) return;

    const localWeak = getWeakRecords();
    const rawCloudWeak = (data && data.weak_records && typeof data.weak_records === 'object') ? data.weak_records : {};
    const cloudMeta = (rawCloudWeak._meta && typeof rawCloudWeak._meta === 'object') ? rawCloudWeak._meta : null;
    const cloudWeak = Object.assign({}, rawCloudWeak);
    delete cloudWeak._meta;

    let mergedWeak = mergeWeakMaps(localWeak, cloudWeak);

    // If neither cloud nor local has weak_records yet, seed from past cloud diagnostic wrong_ids
    if (!data && Object.keys(mergedWeak).length === 0 && Array.isArray(cloudHistoryRows) && cloudHistoryRows.length > 0) {
      const chronological = [...cloudHistoryRows].reverse();
      chronological.forEach(row => {
        const ts = row.created_at || new Date().toISOString();
        (row.wrong_ids || []).forEach(qid => {
          const rec = mergedWeak[qid] || { questionId: qid, wrongCount: 0, attempts: 0, correctStreak: 0, active: true, lastWrongAt: ts };
          rec.wrongCount += 1;
          rec.attempts += 1;
          rec.active = true;
          rec.lastWrongAt = ts;
          rec.lastAttemptAt = ts;
          mergedWeak[qid] = rec;
        });
      });
    }

    const localCareer = readStored(STORAGE_KEYS.career, null);
    const cloudCareer = data && data.career_key ? data.career_key : null;
    const mergedCareer = localCareer || cloudCareer || null;

    const cloudGoal = cloudMeta && Number.isFinite(Number(cloudMeta.targetScore)) && Number(cloudMeta.targetScore) >= 300
      ? Number(cloudMeta.targetScore) : null;
    const mergedGoal = (importedGuideGoal && cloudGoal) || getTargetScore() || cloudGoal || null;
    importedGuideGoal = null;

    const cloudDays = (cloudMeta && Array.isArray(cloudMeta.studyDays))
      ? cloudMeta.studyDays.filter(s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s)) : [];
    const mergedDays = Array.from(new Set([...getStoredStreakDays(), ...cloudDays])).sort().slice(-120);

    // Merge static/multi-exam practice sessions from cloud into local unified progress store
    if (cloudMeta && Array.isArray(cloudMeta.practiceSessions) && cloudMeta.practiceSessions.length > 0) {
      if (window.LexSophiaProgress && typeof window.LexSophiaProgress.mergeSessions === 'function') {
        window.LexSophiaProgress.mergeSessions(cloudMeta.practiceSessions);
      } else {
        try {
          const cur = JSON.parse(localStorage.getItem('lexsophia_progress_v1') || 'null') || { version: 1, streak: { count: 0, lastDate: null }, sessions: [], drafts: {}, weakItems: {} };
          const curList = Array.isArray(cur.sessions) ? cur.sessions : [];
          cloudMeta.practiceSessions.forEach(s => {
            if (!s || !s.exam || !s.id) return;
            const index = curList.findIndex(item => item.id === s.id);
            if (index < 0) curList.push(s);
            else if (String(s.createdAt) > String(curList[index].createdAt)) curList[index] = s;
          });
          curList.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
          cur.sessions = curList.slice(0, 120);
          cur.updatedAt = new Date().toISOString();
          localStorage.setItem('lexsophia_progress_v1', JSON.stringify(cur));
        } catch (e) {}
      }
    }
    if (cloudMeta && cloudMeta.lastActivity && cloudMeta.lastActivity.updatedAt) {
      const localLast = getLastActivity();
      if (!localLast || Date.parse(cloudMeta.lastActivity.updatedAt) > Date.parse(localLast.updatedAt || 0)) {
        try { localStorage.setItem('lexsophia.lastActivity.v1', JSON.stringify(cloudMeta.lastActivity)); } catch (e) {}
      }
    }

    writeStored(STORAGE_KEYS.weak, mergedWeak);
    if (mergedCareer) writeStored(STORAGE_KEYS.career, mergedCareer);
    if (mergedGoal) writeStored(STORAGE_KEYS.goal, mergedGoal);
    syncLinkedPlan();
    if (mergedDays.length > 0) writeStored(STORAGE_KEYS.streak, mergedDays);

    const nextWeakPayload = buildCloudWeakPayload(mergedWeak, mergedGoal, mergedDays);
    const hasDiff = !data
      || JSON.stringify(nextWeakPayload) !== JSON.stringify(rawCloudWeak)
      || mergedCareer !== cloudCareer;
    if (hasDiff && (Object.keys(nextWeakPayload).length > 0 || mergedCareer)) {
      await sbClient.from('user_learning_state').upsert({
        user_id: cloudUser.id,
        weak_records: nextWeakPayload,
        career_key: mergedCareer,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' });
    }
  } catch (e) { /* 取得・保存失敗時はローカル状態で継続 */ }
}

async function syncAllCloudData() {
  if (!sbClient || !cloudUser) return;
  const owner=cloudUser.id;
  if (syncInFlight) {
    if (syncingOwner===owner) return syncInFlight;
    await syncInFlight;
    if (cloudUser?.id===owner) return syncAllCloudData();
    return;
  }
  syncingOwner=owner;
  syncInFlight = (async () => {
    try {
      ensureLocalOwnerMatchesUser(cloudUser);
      const cloudRows = await syncCloudHistory();
      if (owner!==cloudUser?.id) return;
      await syncCloudLearningState(cloudRows);
      refreshHomeLearning();
      renderHistory();
      updateAccountUI();
    } finally {
      syncInFlight = null;
    }
  })();
  return syncInFlight;
}

function authErrorMessage(error) {
  if (!error) return '';
  const msg = String(error.message || error.error_description || '');
  if (msg.includes('Invalid login credentials')) return 'メールアドレスまたはパスワードが正しくありません。';
  if (msg.includes('Email not confirmed')) return 'メールアドレスの確認が未完了です。届いた確認メール内のリンクを開いてください。';
  if (msg.includes('User already registered')) return 'このメールアドレスは登録済みです。「ログイン」タブからログインしてください。';
  if (msg.includes('Password should be at least')) return 'パスワードは6文字以上で入力してください。';
  if (msg.includes('Unable to validate email address') || msg.includes('invalid format')) return 'メールアドレスの形式をご確認のうえ再入力してください。';
  if (msg.includes('For security purposes') || msg.includes('rate limit') || msg.includes('over_email_send_rate_limit')) {
    return '送信回数の上限に達しました。しばらく時間をおいてからお試しください。';
  }
  if (msg.includes('New password should be different')) return '現在とは異なる新しいパスワードを入力してください。';
  if (msg.includes('provider is not enabled') || msg.includes('Unsupported provider')) {
    return '現在Googleログインの設定準備中です。メールアドレスでのログインをご利用ください。';
  }
  if (msg.includes('expired') || msg.includes('otp_expired')) {
    return 'メールリンクの有効期限が切れています。もう一度メール送信をお試しください。';
  }
  return '認証処理に失敗しました。通信環境をご確認のうえ、もう一度お試しください。';
}

async function handleGoogleLogin() {
  ensureSupabaseClient();
  if (!sbClient) {
    showModalStatus('クラウドに接続できませんでした。', 'err');
    setAccountStatus('クラウドに接続できませんでした。');
    return;
  }
  setAuthBusy(true);
  showModalStatus('Googleのログイン画面へ移動しています…');
  setAccountStatus('Googleのログイン画面へ移動しています…');
  try {
    const { error } = await sbClient.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: getAuthRedirectUrl(),
        queryParams: { prompt: 'select_account' }
      }
    });
    if (error) {
      setAuthBusy(false);
      const errMsg = authErrorMessage(error);
      showModalStatus(errMsg, 'err');
      setAccountStatus(errMsg);
    }
  } catch (e) {
    setAuthBusy(false);
    const errMsg = 'Google認証を開始できませんでした。時間をおいてお試しください。';
    showModalStatus(errMsg, 'err');
    setAccountStatus(errMsg);
  }
}

async function handleCredentialsSubmit(e) {
  e.preventDefault();
  if (authBusy) return;
  ensureSupabaseClient();
  if (!sbClient) { showModalStatus('クラウドに接続できませんでした。', 'err'); return; }

  const email = ($('auth-email') ? $('auth-email').value : '').trim();
  const password = $('auth-password') ? $('auth-password').value : '';
  if (!email) { showModalStatus('メールアドレスを入力してください。', 'err'); $('auth-email').focus(); return; }
  if (!password || password.length < 6) {
    showModalStatus('パスワードは6文字以上で入力してください。', 'err');
    $('auth-password').focus();
    return;
  }

  setAuthBusy(true);
  try {
    if (authModalMode === 'login') {
      showModalStatus('ログインしています…');
      const { data, error } = await sbClient.auth.signInWithPassword({ email, password });
      if (error) { showModalStatus(authErrorMessage(error), 'err'); return; }
      cloudUser = data.user;
      await syncAllCloudData();
      setAuthModalView('account');
      showModalStatus('ログインしました。学習データを同期しました。', 'ok');
      setAccountStatus('ログインしました。');
    } else {
      showModalStatus('アカウントを登録しています…');
      const { data, error } = await sbClient.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: getAuthRedirectUrl() }
      });
      if (error) { showModalStatus(authErrorMessage(error), 'err'); return; }
      if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        setAuthTab('login');
        showModalStatus('このメールアドレスは既に登録されています。パスワードを入力してログインしてください。', 'err');
        return;
      }
      if (data.session && data.user) {
        cloudUser = data.user;
        await syncAllCloudData();
        setAuthModalView('account');
        showModalStatus('アカウント登録が完了し、ログインしました！', 'ok');
        setAccountStatus('登録してログインしました。');
      } else {
        showModalStatus('確認メールを送信しました。届いたメール内のリンクを開いて登録を完了してください。', 'ok');
        setAccountStatus('確認メールを送信しました。メール内のリンクを開いてください。');
      }
    }
  } finally {
    setAuthBusy(false);
  }
}

async function handleResetSubmit(e) {
  e.preventDefault();
  if (authBusy) return;
  ensureSupabaseClient();
  if (!sbClient) { showModalStatus('クラウドに接続できませんでした。', 'err'); return; }
  const email = ($('auth-reset-email') ? $('auth-reset-email').value : '').trim();
  if (!email) { showModalStatus('登録済みのメールアドレスを入力してください。', 'err'); $('auth-reset-email').focus(); return; }

  setAuthBusy(true);
  showModalStatus('再設定メールを送信しています…');
  try {
    const { error } = await sbClient.auth.resetPasswordForEmail(email, {
      redirectTo: getAuthRedirectUrl()
    });
    if (error) { showModalStatus(authErrorMessage(error), 'err'); return; }
    showModalStatus('パスワード再設定用のメールを送信しました。メール内のリンクを開いて新しいパスワードを設定してください。', 'ok');
  } finally {
    setAuthBusy(false);
  }
}

async function handleNewPasswordSubmit(e) {
  e.preventDefault();
  if (authBusy) return;
  ensureSupabaseClient();
  if (!sbClient) { showModalStatus('クラウドに接続できませんでした。', 'err'); return; }
  const password = $('auth-new-password') ? $('auth-new-password').value : '';
  if (!password || password.length < 6) {
    showModalStatus('新しいパスワードは6文字以上で入力してください。', 'err');
    $('auth-new-password').focus();
    return;
  }

  setAuthBusy(true);
  showModalStatus('パスワードを更新しています…');
  try {
    const { data, error } = await sbClient.auth.updateUser({ password });
    if (error) { showModalStatus(authErrorMessage(error), 'err'); return; }
    recoveryPending = false;
    if (data && data.user) cloudUser = data.user;
    if ($('auth-newpass-form')) $('auth-newpass-form').reset();
    setAuthModalView(cloudUser ? 'account' : 'credentials');
    updateAccountUI();
    showModalStatus('新しいパスワードを設定しました。', 'ok');
  } finally {
    setAuthBusy(false);
  }
}

async function handleManualSync() {
  if (!sbClient || !cloudUser || authBusy) return;
  setAuthBusy(true);
  showModalStatus('クラウドと同期しています…');
  setAccountStatus('クラウドと同期しています…');
  try {
    await syncAllCloudData();
    showModalStatus('最新の学習データを同期しました。', 'ok');
    setAccountStatus('最新の学習データを同期しました。');
  } finally {
    setAuthBusy(false);
  }
}

async function handleLogout() {
  if (!sbClient || authBusy) return;
  setAuthBusy(true);
  try {
    await syncAllCloudData();
  } catch (e) { /* ログアウト前のベストエフォート同期 */ }
  const pending=getHistory().some(h=>!h.synced && !String(h.id).startsWith('cloud-'));
  const warning=(pending?'未同期の診断履歴があります。':'')+
    'ログアウトすると、端末内のTOEIC学習時間・計画・途中回答・演習記録を消去します。クラウド未保存の記録は復元できません。ログアウトしますか？';
  if (!window.confirm(warning)) {
    setAuthBusy(false);
    return;
  }
  try {
    const result=await sbClient.auth.signOut();
    if (result?.error) throw result.error;
  } catch (e) {
    setAuthBusy(false);
    const message='ログアウトできませんでした。通信状態を確認して再試行してください。';
    setAccountStatus(message);
    showModalStatus(message,'error');
    return;
  }
  cloudUser = null;
  recoveryPending = false;
  resetAccountLearning();
  setAuthBusy(false);
  refreshHomeLearning();
  renderHistory();
  updateAccountUI();
  setAccountStatus('ログアウトしました。クラウドに保存済みのデータは再ログイン時に復元されます。');
  showModalStatus('ログアウトしました。クラウド上のデータは安全に保管されています。', 'ok');
}

function cleanAuthRedirectUrlIfNeeded() {
  const hasAuthHash = /(?:^|[&#])(access_token|refresh_token|error|error_description|type)=/.test(INITIAL_AUTH_HASH);
  const hasAuthQuery = /(?:^|[?&])(code|error|error_description)=/.test(INITIAL_AUTH_SEARCH);
  if (hasAuthHash || hasAuthQuery) {
    try {
      const url = new URL(window.location.href);
      ['code', 'error', 'error_code', 'error_description', 'type'].forEach(k => url.searchParams.delete(k));
      const qs = url.searchParams.toString();
      history.replaceState(null, '', url.pathname + (qs ? `?${qs}` : ''));
    } catch (e) { /* URL書き換え非対応環境では無視 */ }
  }
}

function extractInitialAuthError() {
  const raw = (INITIAL_AUTH_HASH.replace(/^#/, '') + '&' + INITIAL_AUTH_SEARCH.replace(/^\?/, ''));
  const params = new URLSearchParams(raw);
  const desc = params.get('error_description') || params.get('error');
  return desc ? desc.replace(/\+/g, ' ') : '';
}

function bindAuthUIEvents() {
  // Open modal triggers
  ['btn-auth-nav', 'btn-foot-auth', 'btn-res-auth', 'btn-audio-auth', 'btn-history-email'].forEach(id => {
    const btn = $(id);
    if (btn) btn.addEventListener('click', () => openAuthModal());
  });
  if ($('auth-modal-close')) $('auth-modal-close').addEventListener('click', closeAuthModal);
  if ($('auth-modal')) {
    $('auth-modal').addEventListener('click', e => {
      if (e.target === $('auth-modal')) closeAuthModal();
    });
  }
  document.addEventListener('keydown', e => {
    if ($('auth-modal') && !$('auth-modal').hidden && e.key === 'Escape') {
      closeAuthModal();
    }
  });

  // Tabs & view switches inside modal
  if ($('auth-tab-login')) $('auth-tab-login').addEventListener('click', () => setAuthTab('login'));
  if ($('auth-tab-signup')) $('auth-tab-signup').addEventListener('click', () => setAuthTab('signup'));
  if ($('btn-open-reset')) {
    $('btn-open-reset').addEventListener('click', () => {
      if ($('auth-email') && $('auth-reset-email') && $('auth-email').value.trim()) {
        $('auth-reset-email').value = $('auth-email').value.trim();
      }
      showModalStatus('');
      setAuthModalView('reset');
    });
  }
  if ($('btn-back-to-login')) {
    $('btn-back-to-login').addEventListener('click', () => {
      showModalStatus('');
      setAuthModalView('credentials');
    });
  }

  // Actions
  if ($('btn-google-oauth')) $('btn-google-oauth').addEventListener('click', handleGoogleLogin);
  if ($('btn-history-google')) $('btn-history-google').addEventListener('click', handleGoogleLogin);
  if ($('auth-credentials-form')) $('auth-credentials-form').addEventListener('submit', handleCredentialsSubmit);
  if ($('auth-reset-form')) $('auth-reset-form').addEventListener('submit', handleResetSubmit);
  if ($('auth-newpass-form')) $('auth-newpass-form').addEventListener('submit', handleNewPasswordSubmit);
  if ($('btn-modal-sync')) $('btn-modal-sync').addEventListener('click', handleManualSync);
  if ($('btn-history-sync')) $('btn-history-sync').addEventListener('click', handleManualSync);
  if ($('btn-modal-logout')) $('btn-modal-logout').addEventListener('click', handleLogout);
  if ($('btn-logout')) $('btn-logout').addEventListener('click', handleLogout);
}

async function initCloud() {
  if (!authUIBound) {
    bindAuthUIEvents();
    authUIBound = true;
  }
  updateAccountUI();
  ensureSupabaseClient();
  if (!sbClient) {
    const cdn = $('supabase-cdn-js');
    if (cdn && !cdn.dataset.lxBound) {
      cdn.dataset.lxBound = '1';
      cdn.addEventListener('load', () => { initCloud(); }, { once: true });
    }
    return;
  }
  if (cloudAuthConnected) return;
  cloudAuthConnected = true;

  try {
    const { data } = await sbClient.auth.getSession();
    cloudUser = data && data.session ? data.session.user : null;
  } catch (e) {
    cloudUser = null;
  }

  cleanAuthRedirectUrlIfNeeded();
  updateAccountUI();

  const initialErr = extractInitialAuthError();
  if (initialErr) {
    openAuthModal('credentials');
    showModalStatus(authErrorMessage({ message: initialErr }), 'err');
  } else if (recoveryPending) {
    openAuthModal('newpass');
  }

  if (cloudUser) {
    syncAllCloudData();
  }

  sbClient.auth.onAuthStateChange((event, session) => {
    cloudUser = session ? session.user : null;
    if (event === 'PASSWORD_RECOVERY') {
      recoveryPending = true;
      openAuthModal('newpass');
      return;
    }
    updateAccountUI();
    if (event === 'SIGNED_IN' && cloudUser) {
      syncAllCloudData();
    }
  });
}

function saveDiagnosticHistory(result, analysis, totalSeconds) {
  saveHistoryItem({
    mode: 'reading',
    score: result.score,
    maxScore: 495,
    low: result.low,
    high: result.high,
    correct: result.correct,
    total: state.questions.length,
    seconds: Math.round(totalSeconds),
    parts: Object.fromEntries(analysis.parts.map(p => [p.part, { correct: p.correct, total: p.total }])),
    skills: Object.fromEntries(analysis.skills.map(s => [s.key, { correct: s.correct, total: s.total }])),
    wrongIds: state.questions.filter((q, i) => state.responses[i].choice !== q.answer).map(q => q.id)
  });
}

function assessmentModeLabel(mode, quick = false) {
  if (quick && mode === 'combined') return 'クイック総合';
  return mode === 'combined' ? '総合' : mode === 'listening' ? 'Listening' : 'Reading';
}

function formatHistoryDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '日時不明';
  return d.toLocaleString('ja-JP', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

let trendScaleSelected = null; // 'total' | 'lr' (auto-picks best available until user clicks)

function computeGoalProgress(history, targetScore) {
  const combinedList = (history || []).filter(i => i && (i.maxScore === 990 || i.mode === 'combined'));
  const bestCombined = combinedList.length ? Math.max(...combinedList.map(i => Number(i.score) || 0)) : null;

  if (!targetScore) {
    return {
      hasGoal: false,
      badge: '目標 未設定',
      caption: '目標スコアを設定すると、達成度と残り点数が表示されます',
      value: '未設定',
      fillPct: 0
    };
  }
  if (bestCombined != null) {
    const gap = targetScore - bestCombined;
    const fillPct = clamp(Math.round((bestCombined / targetScore) * 100), 6, 100);
    if (gap <= 0) {
      return {
        hasGoal: true,
        badge: `目標 ${targetScore}点 · 達成`,
        caption: `目標 ${targetScore}点クリア！（総合ベスト ${bestCombined}点）`,
        value: '達成',
        fillPct: 100
      };
    }
    return {
      hasGoal: true,
      badge: `目標 ${targetScore}点`,
      caption: `総合自己ベスト ${bestCombined}点 → 目標 ${targetScore}点`,
      value: `あと ${gap}点`,
      fillPct
    };
  }
  if (history && history.length > 0) {
    const latest = history[0];
    const approxPct = clamp(Math.round(((Number(latest.score) || 0) * 2 / targetScore) * 100), 8, 92);
    return {
      hasGoal: true,
      badge: `目標 ${targetScore}点`,
      caption: `最新 ${assessmentModeLabel(latest.mode, latest.quick)} ${latest.score}/495 · 総合20問診断で残り点数を計測`,
      value: `目標 ${targetScore}点`,
      fillPct: approxPct
    };
  }
  return {
    hasGoal: true,
    badge: `目標 ${targetScore}点`,
    caption: `クイック20問診断を受けると、目標${targetScore}点までの距離がわかります`,
    value: `目標 ${targetScore}点`,
    fillPct: 0
  };
}

function syncGoalChipActiveStates(targetScore) {
  document.querySelectorAll('.goal-chip[data-goal-score]').forEach(btn => {
    const active = Number(btn.dataset.goalScore) === targetScore;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function syncTopBannersWrap() {
  const wrap = $('home-top-banners');
  if (!wrap) return;
  const hasResume = $('resume-banner') && !$('resume-banner').hidden;
  wrap.hidden = !hasResume;
}

let homeEmptyGateExpanded = false;

// Review intervals use calendar dates, including across daylight-saving changes.
function reviewDate(timestamp, interval) {
  const date = new Date(timestamp);
  date.setDate(date.getDate() + interval);
  return localDateKey(date);
}

function scheduleReview(record, correct, now) {
  if (!correct) {
    record.reviewStep = 0;
    record.reviewOn = reviewDate(now, 1);
  } else if (record.reviewOn || record.active || record.correctStreak === 2) {
    // Early practice must not push the scheduled check further away.
    if (record.reviewOn && record.reviewOn > localDateKey(now)) return;
    const step = Math.min(3, (record.reviewStep ?? Math.max(0, record.correctStreak - 1)) + 1);
    record.reviewStep = step;
    const intervals = record.wrongCount >= 3 ? [1,3] : record.wrongCount >= 2 ? [2,5] : [3,7];
    record.reviewOn = step === 3 ? null : reviewDate(now, intervals[step-1]);
  }
}

function reviewQueue(records, today) {
  return Object.values(records).filter(r => r && (r.active || r.reviewOn)).map(r => ({
    ...r, due: r.reviewOn || reviewDate(r.lastAttemptAt || r.lastWrongAt, r.correctStreak ? 3 : 1) || today
  })).filter(r => r.due <= today).sort((a,b) => a.due.localeCompare(b.due) || b.wrongCount - a.wrongCount);
}

function growthSummary(history) {
  const [last, ...older] = history;
  if (!last) return '';
  const prev = older.find(h => h.mode === last.mode && !!h.quick === !!last.quick &&
    h.maxScore === last.maxScore && h.total === last.total);
  if (!prev || !last.total || ![last.score, prev.score, last.correct, prev.correct].every(Number.isFinite)) return '';
  const signed = n => (n > 0 ? '+' : '') + n;
  const diff = Math.round(100 * (last.correct - prev.correct) / last.total);
  return assessmentModeLabel(last.mode, last.quick) + ' · 前回比　推定 ' +
    signed(last.score - prev.score) + '点 ／ 正答率 ' + signed(diff) + 'ポイント';
}

function planEvent(action) {
  if (typeof gtag === 'function' && !developerSkipEnabled()) gtag('event', 'study_' + action, analyticsPage);
}

function takeGuideGoal() {
  try {
    const pending = JSON.parse(sessionStorage.getItem('lx.guideGoal'));
    sessionStorage.removeItem('lx.guideGoal');
    if (!pending || getTargetScore() || Date.now() - pending.at > 60000 ||
        new URLSearchParams(location.search).get('mode') !== 'quick' ||
        !Number.isInteger(pending.goal) || pending.goal < 300 || pending.goal > 990) return;
    if (!writeStored(STORAGE_KEYS.goal, pending.goal)) return;
    importedGuideGoal = pending.goal;
    planEvent('goal_import');
  } catch {}
}

function syncLinkedPlan() {
  const p = StudyPlanner.load();
  if (!p?.linked) return;
  p.goal=getTargetScore() || p.goal;
  const exam=getSavedExamDate();
  p.paused=!exam || exam<=p.start;
  if (!p.paused) {
    if (StudyPlanner.distance(p.start,exam)>730) p.start=localDateKey();
    if (StudyPlanner.distance(p.start,exam)>730) p.paused=true;
    else p.exam=exam;
  }
  if (StudyPlanner.valid(p) && JSON.stringify(p)!==JSON.stringify(StudyPlanner.load())) writeStored(STORAGE_KEYS.planner,p);
}

function showSavedPlanner() {
  const p=StudyPlanner.load(), today=localDateKey(), data=StudyLog.read();
  const box=$('planner-today');
  $('log-continue').hidden=true;
  box.replaceChildren();
  const summary=document.createElement('p');
  box.append(summary);
  const time=Math.floor(StudyLog.seconds(data[today])/60);
  const active=p && !p.paused && p.start<=today && today<p.exam;
  $('planner-link').textContent=active ? '計画を確認・編集 →' : '試験日から学習計画を作る →';
  if (!active) {
    summary.textContent='今日の学習 '+StudyLog.duration(time)+(p?.paused?' · 試験日を設定すると計画を再開できます':'');
    return;
  }
  const r=StudyLog.progress(p,today,data);
  const day=StudyPlanner.schedule(r.adjusted,today);
  const percent=day.minutes ? Math.min(100,Math.floor(100*time/day.minutes)) : 0;
  summary.textContent=(p.linked ? '' : '個別計画 '+p.goal+'点 · '+p.exam+' ｜ ') +
    (day.minutes ? day.phase+'　'+time+' / '+day.minutes+'分（'+percent+'%）' : '今日は休み · '+time+'分記録');
  if (day.minutes) {
    const bar=document.createElement('progress');
    bar.setAttribute('aria-label','今日の学習達成率');
    bar.max=100;
    bar.value=percent;
    box.append(bar);
  }
  const status=document.createElement('p');
  status.textContent=StudyLog.paceText(r)+(r.adjusted.extra[today]?' · 今日に'+r.adjusted.extra[today]+'分追加':'');
  box.append(status);
  for (const [title,minutes,href] of day.tasks) {
    const category=href.includes('vocab')?'vocab':href.includes('review')?'review':title.startsWith('Listening')?'listening':'reading';
    const done=Math.floor(StudyLog.seconds(data[today],category)/60);
    const a=document.createElement('a'), amount=document.createElement('span');
    if (done<minutes) {
      a.dataset.pending='true';
      if ($('log-continue').hidden) {
        $('log-continue').hidden=false;
        $('log-continue').textContent='続きから学習する · '+title+' →';
      }
    }
    a.href=href;
    a.onclick=e=>{
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      e.preventDefault();
      const params=new URL(a.href).searchParams;
      const part=Number(params.get('practice'));
      if (part) startListeningPractice(part,selectListeningPractice(part,0));
      else launchPlannerView(params.get('view'));
    };
    amount.textContent=done+' / '+minutes+'分 →';
    a.append(title,amount);
    box.append(a);
  }
}
window.addEventListener('pageshow', e=>{ if (e.persisted) refreshHomeLearning(); });
window.addEventListener('storage', e=>{
  if ([STORAGE_KEYS.planner,STORAGE_KEYS.goal,STORAGE_KEYS.examDate,STORAGE_KEYS.streak,
       STORAGE_KEYS.history,StudyLog.key,VocabRecords.key,'lexsophia_progress_v1',null].includes(e.key)) refreshHomeLearning();
});

function recordMissionAnswers(questions,responses) {
  const active=$('mission').studyMission;
  StudyLog.record(questions,responses,active?.today===localDateKey() ? active.mission : null);
}

function renderStudyPlan(history, target) {
  const host = $('today-plan');
  if (!host) return;
  host.hidden = false;
  const last = history[0];
  const parts = Object.entries(last?.parts || {}).map(([id, p]) => ({ ...p, part: Number(id) }))
    .filter(p => p.part >= 1 && p.part <= 7 && p.correct < p.total);
  const focus = pickWeakestPart(parts);
  const due = selectWeakQuestions(5, reviewQueue(getWeakRecords(), localDateKey()));
  const days = daysUntilDateKey(getSavedExamDate());
  const urgent = days !== null && days >= 0 && days <= 7;
  const score = history.find(h => h.mode === 'combined')?.score;
  const stretch = target && score != null && target - score >= 100;
  const dailyLeft = dailySet.length - dailyAnswers.length;
  const savedPlan=StudyPlanner.load();
  const planned=savedPlan && !savedPlan.paused && savedPlan.start<=localDateKey() && savedPlan.exam>localDateKey();
  $('plan-context').textContent = [
    getStreakStats().streak ? getStreakStats().streak+'日連続' : '今日からスタート',
    target ? (score!=null ? '現在 '+score+'点 → ' : '')+'目標 '+target+'点' : '',
    days === 0 ? '試験当日' : days > 0 ? '試験まであと' + days + '日' : '',
    urgent ? '直前は短めに復習' : stretch ? '弱点を重点練習' : ''
  ].filter(Boolean).join(' · ');
  $('plan-growth').textContent = growthSummary(history);
  const actions = $('plan-actions');
  actions.replaceChildren();
  function add(text, action, run) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    button.onclick = () => { planEvent(action); run(); };
    actions.append(button);
  }
  if (due.length) add('復習 ' + due.length + '問 →', 'review_start', () => {
    beginTest(due, 'weak', 'weak', { scheduled: true });
  });
  if (dailyLeft) add('今日の5問 · 残り' + dailyLeft + '問', 'daily_open', () => {
    if (!$('home').classList.contains('is-active')) { setRoute(''); document.title = DEFAULT_PAGE_TITLE; showScreen('home'); }
    requestAnimationFrame(() => {
      $('daily-quiz-stem').focus({preventScroll:true});
      $('daily-quiz-card').scrollIntoView({block:'center'});
    });
  });
  const today=localDateKey();
  const data=StudyLog.read();
  const row=data[today];
  const weekly=Number(StudyLog.week(data,today).weakest);
  const mission=StudyLog.mission(row,planned && savedPlan.focus,focus?.part,weekly,urgent,stretch);
  const panel=$('mission');
  panel.hidden=false;
  panel.studyMission={today,mission};
  {
    const {part,count,reason}=mission || {part:5,count:5,reason:'まずは今日の5問から'};
    const answered=Math.min(count,row?.parts?.[part]?.total || 0);
    const done=answered===count;
    $('mission-name').textContent=(done?'達成 · ':'今日のミッション · ')+'Part '+part+'　'+answered+' / '+count+'問';
    $('mission-bar').max=count;
    $('mission-bar').value=answered;
    $('mission-note').textContent=reason+' ｜ 同じPartの採点済み回答を集計';
    if (!done && !(part===5 && dailyLeft>=count-answered)) add('Part '+part+' を練習 →','focus_start',()=>{
      startListeningPractice(part,selectListeningPractice(part,count-answered),{planFocus:true});
    });
  }
  if (!planned && !focus && !due.length && !dailyLeft) add('20問で現在地を診断', 'quiz_start', () => startDiagnosticDirect(startQuickCombinedDiagnostic));
  $('plan-title').textContent = '今日の学習メニュー'+(dailyLeft ? '' : ' · 5問達成');
  $('plan-note').hidden = !due.length;
  $('plan-actions').hidden = !actions.childElementCount;
  showSavedPlanner();
}

function refreshHomeLearning() {
  const history = getHistory();
  const staticSessions = getStaticToeicSessions();
  const weak = activeWeakRecords();
  const streak = getStreakStats();
  const target = getTargetScore();
  const goalInfo = computeGoalProgress(history, target);

  // Item 11: Progressive disclosure of empty dashboard for undiagnosed first-time visitors
  const hasLearningData = !!StudyPlanner.load() || history.length > 0 || staticSessions.length > 0 || weak.length > 0 || streak.totalDays > 0;
  const heroTodayBtn = $('hero-open-today-btn');
  if (heroTodayBtn) heroTodayBtn.hidden = false;
  const emptyGate = $('home-learning-empty-gate');
  const learningBody = $('home-learning-body');
  if (emptyGate && learningBody) {
    emptyGate.hidden = hasLearningData;
    learningBody.hidden = !hasLearningData && !homeEmptyGateExpanded;
  }

  const weakBtn = $('btn-weak-home');
  weakBtn.disabled = weak.length === 0;
  $('home-weak-count').textContent = weak.length
    ? `要復習 ${weak.length}問 · 2回連続で正解すると苦手から外れます（卒業）`
    : (history.length ? '現在、復習が必要な問題はありません' : '採点後に自動で記録されます（診断後に利用可能）');
  if (history.length) {
    const saBrief = computeSelfAnalysis(history, getWeakRecords(), readStored(STORAGE_KEYS.vocab, {}) || {}, target);
    const focusPart = saBrief.bottleneck ? `${saBrief.bottleneck.total < 5 ? '苦手候補' : '最優先'}：Part ${saBrief.bottleneck.part}` : `最新 ${history[0].score}/${history[0].maxScore || 495}`;
    $('home-history-note').textContent = `${focusPart} · 診断${history.length}回`;
  } else {
    $('home-history-note').textContent = '診断後に弱点と不足を自動分析';
  }

  // Home Streak & Goal Strip
  if ($('home-streak-pill')) {
    $('home-streak-pill').classList.toggle('is-active', streak.streak > 0);
  }
  if ($('home-streak-text')) {
    $('home-streak-text').textContent = streak.streak > 0
      ? `${streak.streak}日連続学習中`
      : (streak.totalDays > 0 ? `累計${streak.totalDays}日学習 · 今日から再開` : '今日から連続学習スタート');
  }
  if ($('home-streak-done')) {
    $('home-streak-done').hidden = !streak.studiedToday;
  }
  if ($('btn-home-goal-toggle')) {
    $('btn-home-goal-toggle').textContent = target ? `目標 ${target}点 ✎` : '目標スコアを設定';
  }
  if ($('home-goal-caption')) $('home-goal-caption').textContent = goalInfo.caption;
  if ($('home-goal-value')) $('home-goal-value').textContent = goalInfo.value;
  if ($('home-goal-bar-fill')) $('home-goal-bar-fill').style.width = `${goalInfo.fillPct}%`;
  syncGoalChipActiveStates(target);
  if (typeof refreshResumeBanner === 'function') refreshResumeBanner();
  if (typeof refreshExamCountdown === 'function') refreshExamCountdown();
  if (typeof refreshBookmarksCard === 'function') refreshBookmarksCard();
  if (typeof renderStudyHeatmap === 'function') renderStudyHeatmap();
  if (typeof renderAchievementBadges === 'function') renderAchievementBadges();
  if (typeof refreshWeeklyGoal === 'function') refreshWeeklyGoal(history);

  const returnStrip = $('home-return-strip');
  if (returnStrip) {
    const hasActivity = history.length > 0 || staticSessions.length > 0 || weak.length > 0;
    returnStrip.hidden = !hasActivity;
    if (hasActivity) {
      if ($('ret-streak')) $('ret-streak').textContent = `${streak.streak}日`;
      if ($('ret-score')) {
        $('ret-score').textContent = history.length
          ? `${assessmentModeLabel(history[0].mode, history[0].quick)}予想 ${history[0].score}/${history[0].maxScore || (history[0].mode === 'combined' ? 990 : 495)}点`
          : (staticSessions.length ? `演習 ${staticSessions[0].acc}%` : '未受験');
      }
      if ($('ret-weak')) $('ret-weak').textContent = `${weak.length}問`;
      if ($('ret-goal')) {
        $('ret-goal').textContent = (target && history.length)
          ? goalInfo.value
          : (target ? `目標${target}点` : '未設定');
      }
      const quickReview = selectQuickReviewMeta(history[0]);
      const quickReviewCount = quickReview.questions.length;
      const quickReviewButton = $('btn-quick-review-home');
      quickReviewButton.hidden = quickReviewCount === 0;
      if (quickReviewCount > 0) {
        quickReviewButton.textContent = quickReview.hasPastFallback
          ? `残っている苦手から${quickReviewCount}問 →`
          : `前回の間違いから${quickReviewCount}問 →`;
      }
      if ($('btn-return-weak')) {
        $('btn-return-weak').hidden = weak.length === 0;
        if (weak.length > 0) $('btn-return-weak').textContent = `苦手一覧を見る（${weak.length}問）`;
      }
    }
  }
  $('return-details').hidden=returnStrip.hidden;
  syncTopBannersWrap();
}

function formatShortChartDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

function buildSmoothCurvePath(pts, minY, maxY) {
  if (!pts || pts.length < 2) return '';
  if (pts.length === 2) {
    return `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)} L ${pts[1].x.toFixed(1)},${pts[1].y.toFixed(1)}`;
  }
  const n = pts.length;
  const dx = new Array(n - 1);
  const m = new Array(n - 1);
  for (let i = 0; i < n - 1; i++) {
    dx[i] = pts[i + 1].x - pts[i].x;
    m[i] = dx[i] ? (pts[i + 1].y - pts[i].y) / dx[i] : 0;
  }
  const t = new Array(n);
  t[0] = m[0];
  t[n - 1] = m[n - 2];
  for (let i = 1; i < n - 1; i++) {
    t[i] = (m[i - 1] * m[i] <= 0) ? 0 : (m[i - 1] + m[i]) / 2;
  }
  for (let i = 0; i < n - 1; i++) {
    if (Math.abs(m[i]) < 1e-6) {
      t[i] = 0;
      t[i + 1] = 0;
    } else {
      const a = t[i] / m[i];
      const b = t[i + 1] / m[i];
      const h = Math.hypot(a, b);
      if (h > 3) {
        const s = 3 / h;
        t[i] = s * a * m[i];
        t[i + 1] = s * b * m[i];
      }
    }
  }
  let d = `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i] / 3;
    const c1y = clamp(pts[i].y + t[i] * h, minY, maxY);
    const c2y = clamp(pts[i + 1].y - t[i + 1] * h, minY, maxY);
    d += ` C ${(pts[i].x + h).toFixed(1)},${c1y.toFixed(1)} ${(pts[i + 1].x - h).toFixed(1)},${c2y.toFixed(1)} ${pts[i + 1].x.toFixed(1)},${pts[i + 1].y.toFixed(1)}`;
  }
  return d;
}

function resolveTagYs(items, minGap, minY, maxY) {
  const sorted = items.map((it, idx) => ({ idx, y: clamp(it.y, minY, maxY) })).sort((a, b) => a.y - b.y);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i].y - sorted[i - 1].y < minGap) sorted[i].y = sorted[i - 1].y + minGap;
  }
  if (sorted.length && sorted.at(-1).y > maxY) {
    sorted.at(-1).y = maxY;
    for (let i = sorted.length - 2; i >= 0; i--) {
      if (sorted[i + 1].y - sorted[i].y < minGap) sorted[i].y = sorted[i + 1].y - minGap;
    }
  }
  const out = new Array(items.length);
  for (const s of sorted) out[s.idx] = clamp(s.y, minY, maxY);
  return out;
}

function renderTrendChart(history) {
  const box = $('trend-svg-box');
  const legend = $('trend-legend');
  const boxLr = $('trend-svg-box-lr');
  const legendLr = $('trend-legend-lr');
  if (!box || !legend) return;

  const allHistory = Array.isArray(history) ? history : [];
  const format = $('trend-format');
  const filterBar = $('trend-filter-bar');
  const pillsWrap = $('trend-format-pills');
  const selected = format.value;
  const isCombined = h => h && (h.mode === 'combined' || h.maxScore === 990);
  const key = h => isCombined(h) ? 'combined/990' : [h.mode, !!h.quick, h.total, h.maxScore].join('/');
  const labelFor = h => isCombined(h) ? '総合' : (assessmentModeLabel(h.mode, h.quick) + ' · ' + h.total + '問');
  const modes = new Map();
  for (const h of allHistory) {
    if (h && !modes.has(key(h))) modes.set(key(h), labelFor(h));
  }
  format.replaceChildren(new Option('すべて', ''));
  for (const [id, label] of modes) format.add(new Option(label, id));
  if (modes.has(selected)) format.value = selected;
  const activeFormat = format.value;
  const filtered = activeFormat ? allHistory.filter(h => key(h) === activeFormat) : allHistory;
  format.onchange = () => { renderTrendChart(getHistory()); };

  // Home-style segmented pill switcher (replaces native OS <select> popup)
  if (pillsWrap) {
    pillsWrap.replaceChildren();
    if (modes.size <= 1) {
      if (filterBar) filterBar.hidden = true;
    } else {
      if (filterBar) filterBar.hidden = false;
      const options = [['', 'すべて'], ...modes.entries()];
      options.forEach(([val, label]) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lx-seg-pill' + (val === activeFormat ? ' is-active' : '');
        btn.dataset.val = val;
        btn.setAttribute('aria-pressed', String(val === activeFormat));
        btn.textContent = label;
        btn.addEventListener('click', () => {
          if (format.value === val) return;
          format.value = val;
          renderTrendChart(getHistory());
        });
        pillsWrap.appendChild(btn);
      });
    }
  }

  const combinedPts = [...filtered]
    .filter(i => i && (i.maxScore === 990 || i.mode === 'combined') && Number.isFinite(Number(i.score)))
    .reverse()
    .slice(-10);

  const lrSource = [...filtered].reverse().slice(-10);
  const listenPts = [];
  const readPts = [];
  lrSource.forEach((item, index) => {
    if (!item) return;
    if (item.mode === 'listening' && Number.isFinite(Number(item.score))) {
      listenPts.push({ index, takenAt: item.takenAt, score: Number(item.score) });
    } else if (item.listeningScore != null && Number.isFinite(Number(item.listeningScore))) {
      listenPts.push({ index, takenAt: item.takenAt, score: Number(item.listeningScore) });
    }
    if (item.mode === 'reading' && Number.isFinite(Number(item.score))) {
      readPts.push({ index, takenAt: item.takenAt, score: Number(item.score) });
    } else if (item.readingScore != null && Number.isFinite(Number(item.readingScore))) {
      readPts.push({ index, takenAt: item.takenAt, score: Number(item.readingScore) });
    }
  });

  const deltaInlineHtml = (pts, allowDelta) => {
    if (!allowDelta || pts.length < 2) return '';
    const diff = pts.at(-1).score - pts[0].score;
    const cls = diff > 0 ? ' is-up' : (diff < 0 ? ' is-down' : '');
    const arrow = diff > 0 ? '↑' : (diff < 0 ? '↓' : '±');
    return `<span class="tc-inline-delta${cls}">${arrow} ${diff > 0 ? '+' : ''}${diff}</span>`;
  };

  const endPillSvg = (x, y, text, w, fill, stroke, textFill, dashed) =>
    `<g transform="translate(${x.toFixed(1)},${(y - 11).toFixed(1)})">` +
      `<rect width="${w}" height="22" rx="11" fill="${fill}" stroke="${stroke}" stroke-width="1.25"${dashed ? ' stroke-dasharray="3 2.5"' : ''}/>` +
      `<text x="${(w / 2).toFixed(1)}" y="14.5" text-anchor="middle" fill="${textFill}" font-size="10.5" font-weight="700" style="font-variant-numeric:tabular-nums">${escapeHtml(text)}</text>` +
    `</g>`;

  // Top panel: Total (990 scale) — Editorial Smooth Spline (Light Card)
  const growthTotal = $('trend-growth-total');
  if (growthTotal) {
    growthTotal.textContent = (combinedPts.length && modes.size > 1 && !activeFormat)
      ? '複数形式'
      : '';
  }
  if (combinedPts.length === 0) {
    box.innerHTML = `<div class="trend-empty">総合診断（クイック20問または総合40問）を受けると、ここに990点満点のスコア推移グラフが表示されます。</div>`;
    legend.innerHTML = '';
  } else {
    const points = combinedPts.map(record => ({
      record,
      day: localDateKey(record.takenAt || record.date || record.createdAt || null),
      value: Number(record.score)
    }));
    const goal = ScoreChart.target();
    const high = points.reduce((a, b) => a.value >= b.value ? a : b);
    const last = points.at(-1);
    const gap = goal != null ? goal - last.value : null;
    const allowTotalDelta = !!(activeFormat || modes.size === 1);
    const totalDiff = (allowTotalDelta && points.length > 1) ? last.value - points[0].value : null;
    const totalDeltaHtml = totalDiff != null
      ? `<span class="tc-inline-delta${totalDiff > 0 ? ' is-up' : (totalDiff < 0 ? ' is-down' : '')}">${totalDiff > 0 ? '↑ +' : (totalDiff < 0 ? '↓ ' : '± ')}${totalDiff}</span>`
      : '';

    box.innerHTML =
      `<div class="tc-hero-row">` +
        `<div class="tc-hero-stats">` +
          `<div class="tc-stat tc-stat--count">` +
            `<span class="tc-stat__v">${points.length}</span>` +
            `<span class="tc-stat__k">回数</span>` +
          `</div>` +
          `<div class="tc-stat tc-stat--main">` +
            `<span class="tc-stat__v">${last.value}</span>` +
            `<span class="tc-stat__k">最新スコア${totalDeltaHtml}</span>` +
          `</div>` +
          `<div class="tc-stat tc-stat--sub">` +
            `<span class="tc-stat__v">${high.value}</span>` +
            `<span class="tc-stat__k">自己ベスト</span>` +
          `</div>` +
        `</div>` +
        (goal != null
          ? `<div class="tc-goal-note${gap <= 0 ? ' is-done' : ''}">${gap > 0 ? `目標 ${goal} まであと <b>${gap}</b>` : `目標 ${goal} 達成`}</div>`
          : '') +
      `</div>` +
      `<div class="sc-scroll tc-scroll"><div class="tc-frame"></div></div>` +
      `<div class="tc-detail" aria-live="polite"></div>`;

    const frame = box.querySelector('.tc-frame');
    const scroll = frame.parentElement;
    const detail = box.querySelector('.tc-detail');
    let lastTotalW = 0;

    const renderDetail = i => {
      const p = points[i];
      const r = p.record || {};
      const chips = [];
      if (Number.isInteger(r.correct) && Number.isInteger(r.total) && r.total > 0) {
        chips.push(`<span class="tc-chip">正答 ${r.correct}/${r.total} (${Math.round(100 * r.correct / r.total)}%)</span>`);
      }
      if (Number.isFinite(r.listeningScore)) chips.push(`<span class="tc-chip is-l">L ${r.listeningScore}</span>`);
      if (Number.isFinite(r.readingScore)) chips.push(`<span class="tc-chip is-r">R ${r.readingScore}</span>`);
      detail.innerHTML =
        `<div class="tc-detail__main">` +
          `<span class="tc-detail__date">${escapeHtml(p.day || '日付不明')}</span>` +
          `<strong class="tc-detail__score">${p.value}<small>点</small></strong>` +
          (p === high && points.length > 1 ? `<span class="tc-best-badge">BEST</span>` : '') +
        `</div>` +
        (chips.length ? `<div class="tc-detail__chips">${chips.join('')}</div>` : '');
      frame.querySelectorAll('.tc-pt').forEach((el, idx) => el.setAttribute('aria-pressed', String(idx === i)));
      const guide = frame.querySelector('.tc-guide');
      const x = frame.querySelectorAll('.tc-pt')[i]?.dataset.x;
      if (guide && x) { guide.setAttribute('x1', x); guide.setAttribute('x2', x); guide.setAttribute('opacity', '0.55'); }
    };

    const paintTotal = () => {
      const countT = Math.max(1, points.length);
      const padL = 34, padR = 88, padT = 22, padB = 30, H = 208;
      const W = Math.max(460, scroll.clientWidth || 0, padL + padR + 40 + Math.max(0, countT - 1) * 58);
      if (W === lastTotalW) return;
      lastTotalW = W;
      const plotLeft = padL + 16, plotRight = W - padR - 8, plotW = plotRight - plotLeft, plotH = H - padT - padB;
      const baseY = padT + plotH;
      const yAt = v => padT + plotH - clamp(v / 990, 0, 1) * plotH;
      const xAt = i => countT === 1 ? (plotLeft + plotRight) / 2 : plotLeft + (i / (countT - 1)) * plotW;
      const prevIdx = Number(frame.querySelector('.tc-pt[aria-pressed="true"]')?.dataset.index);
      const activeIdx = Number.isInteger(prevIdx) && prevIdx >= 0 && prevIdx < points.length ? prevIdx : points.length - 1;
      const coords = points.map((p, i) => ({ x: xAt(i), y: yAt(p.value) }));
      const curveD = buildSmoothCurvePath(coords, padT, baseY);
      const areaD = coords.length > 1
        ? `${curveD} L ${coords.at(-1).x.toFixed(1)},${baseY.toFixed(1)} L ${coords[0].x.toFixed(1)},${baseY.toFixed(1)} Z`
        : '';
      const ticks = [0, 300, 600, 990];

      const rawTags = [{ key: 'last', y: coords.at(-1).y, text: `総合 ${last.value}`, fill: '#f6f3ff', stroke: '#5f22d9', textFill: '#4c1d95', dashed: false }];
      if (goal != null) rawTags.push({ key: 'goal', y: yAt(goal), text: `目標 ${goal}`, fill: '#ffffff', stroke: '#94a3b8', textFill: '#64748b', dashed: true });
      const tagYs = resolveTagYs(rawTags, 26, padT + 2, baseY - 2);
      const tagX = plotRight + 14;
      const endTagsSvg = rawTags.map((tg, idx) => endPillSvg(tagX, tagYs[idx], tg.text, 68, tg.fill, tg.stroke, tg.textFill, tg.dashed)).join('');

      frame.style.width = `${W}px`;
      frame.innerHTML =
        `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">` +
          `<defs><linearGradient id="tc-grad-total" x1="0" y1="0" x2="0" y2="1">` +
            `<stop offset="0%" stop-color="#5f22d9" stop-opacity="0.16"/>` +
            `<stop offset="85%" stop-color="#5f22d9" stop-opacity="0.02"/>` +
            `<stop offset="100%" stop-color="#5f22d9" stop-opacity="0"/>` +
          `</linearGradient></defs>` +
          ticks.map(t => `<line x1="${padL}" y1="${yAt(t).toFixed(1)}" x2="${plotRight}" y2="${yAt(t).toFixed(1)}" stroke="${t === 0 ? '#e5e7eb' : '#f1f5f9'}" stroke-width="1"/>` +
            `<text x="${padL - 8}" y="${(yAt(t) + 3.5).toFixed(1)}" text-anchor="end" fill="#94a3b8" font-size="10.5" font-weight="600" style="font-variant-numeric:tabular-nums">${t}</text>`).join('') +
          (goal != null ? `<line x1="${padL}" y1="${yAt(goal).toFixed(1)}" x2="${plotRight + 6}" y2="${yAt(goal).toFixed(1)}" stroke="#cbd5e1" stroke-width="1.25" stroke-dasharray="3 4"/>` : '') +
          `<line class="tc-guide" x1="${coords[activeIdx].x.toFixed(1)}" y1="${padT - 6}" x2="${coords[activeIdx].x.toFixed(1)}" y2="${baseY}" stroke="#5f22d9" stroke-width="1" stroke-dasharray="2 3" opacity="0.55"/>` +
          (areaD ? `<path d="${areaD}" fill="url(#tc-grad-total)"/>` : '') +
          (curveD ? `<path d="${curveD}" fill="none" stroke="#5f22d9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` : '') +
          points.map((p, i) => `<text x="${coords[i].x.toFixed(1)}" y="${H - 7}" text-anchor="middle" fill="#6e7781" font-size="11" font-weight="600" style="font-variant-numeric:tabular-nums">${p.day ? `${Number(p.day.slice(5, 7))}/${Number(p.day.slice(-2))}` : '—'}</text>`).join('') +
          endTagsSvg +
        `</svg>` +
        points.map((p, i) => {
          const x = coords[i].x.toFixed(1);
          const y = coords[i].y.toFixed(1);
          const isHigh = p === high && points.length > 1;
          return `<button type="button" class="tc-pt${isHigh ? ' is-best' : ''}" data-index="${i}" data-x="${x}" aria-pressed="${i === activeIdx}" aria-label="${escapeHtml((p.day || '') + ' ' + p.value + '点')}" style="left:${x}px;top:${y}px"></button>`;
        }).join('');
      frame.querySelectorAll('.tc-pt').forEach(btn => {
        btn.addEventListener('click', () => renderDetail(Number(btn.dataset.index)));
      });
      renderDetail(activeIdx);
      scroll.scrollLeft = scroll.scrollWidth;
    };
    paintTotal();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => {
        if (!frame.isConnected) ro.disconnect();
        else paintTotal();
      });
      ro.observe(scroll);
    }
    legend.innerHTML = `<span class="tc-legend-hint">点をタップすると各回の詳細を表示します</span>`;
  }

  // Bottom panel: L / R (495 scale) — Smooth Dual Splines + End Pills + Tap Detail
  if (!boxLr || !legendLr) return;
  const growth = $('trend-growth');
  const lSlice = listenPts.slice(-10);
  const rSlice = readPts.slice(-10);
  const allowLrDelta = !!(activeFormat || modes.size === 1);
  if (growth) {
    growth.innerHTML = (!activeFormat && modes.size > 1 && !combinedPts.length && (lSlice.length || rSlice.length))
      ? `<span class="trend-panel__note">複数形式</span>`
      : '';
  }

  if (lSlice.length === 0 && rSlice.length === 0) {
    boxLr.innerHTML = `<div class="trend-empty">診断を受けると、Listening・Reading（各495点満点）の推移グラフが表示されます。</div>`;
    legendLr.innerHTML = '';
    return;
  }

  const lLatest = lSlice.at(-1);
  const rLatest = rSlice.at(-1);
  boxLr.innerHTML =
    `<div class="tc-hero-row tc-hero-row--lr">` +
      `<div class="tc-hero-stats">` +
        (lLatest ? `<div class="tc-stat tc-stat--lr"><span class="tc-stat__v">${lLatest.score}</span><span class="tc-stat__k"><i class="trend-dot" style="background:#0176f0"></i>LISTENING${deltaInlineHtml(lSlice, allowLrDelta)}</span></div>` : '') +
        (rLatest ? `<div class="tc-stat tc-stat--lr"><span class="tc-stat__v">${rLatest.score}</span><span class="tc-stat__k"><i class="trend-dot" style="background:#00a87e"></i>READING${deltaInlineHtml(rSlice, allowLrDelta)}</span></div>` : '') +
      `</div>` +
    `</div>` +
    `<div class="sc-scroll tc-scroll"><div class="tc-frame tc-frame--lr"></div></div>` +
    `<div class="tc-detail tc-detail--lr" aria-live="polite"></div>`;

  const lrFrame = boxLr.querySelector('.tc-frame--lr');
  const lrScroll = lrFrame.parentElement;
  const lrDetail = boxLr.querySelector('.tc-detail--lr');
  const lByIdx = new Map(lSlice.map(p => [p.index, p.score]));
  const rByIdx = new Map(rSlice.map(p => [p.index, p.score]));
  const lrIndices = lrSource.map((_, idx) => idx).filter(idx => lByIdx.has(idx) || rByIdx.has(idx));
  const defaultLrIdx = lrIndices.at(-1) ?? 0;

  const renderLrDetail = idx => {
    const rec = lrSource[idx];
    const day = rec ? localDateKey(rec.takenAt || rec.date || rec.createdAt || null) : '';
    const lv = lByIdx.get(idx);
    const rv = rByIdx.get(idx);
    const chips = [];
    if (lv != null) chips.push(`<span class="tc-chip is-l">L ${lv}</span>`);
    if (rv != null) chips.push(`<span class="tc-chip is-r">R ${rv}</span>`);
    lrDetail.innerHTML =
      `<div class="tc-detail__main">` +
        `<span class="tc-detail__date">${escapeHtml(day || '日付不明')}</span>` +
      `</div>` +
      `<div class="tc-detail__chips">${chips.join('')}</div>`;
    lrFrame.querySelectorAll('.tc-pt-lr').forEach(el => {
      el.setAttribute('aria-pressed', String(Number(el.dataset.index) === idx));
    });
    const guide = lrFrame.querySelector('.tc-guide-lr');
    const x = lrFrame.querySelector(`.tc-pt-lr[data-index="${idx}"]`)?.dataset.x;
    if (guide && x) { guide.setAttribute('x1', x); guide.setAttribute('x2', x); guide.setAttribute('opacity', '0.45'); }
  };

  let lastLrW = 0;
  const paintLr = () => {
    const count = Math.max(1, lrSource.length);
    const padL = 34, padR = 76, padT = 20, padB = 30, H = 196;
    const W = Math.max(460, lrScroll.clientWidth || 0, padL + padR + 40 + Math.max(0, count - 1) * 58);
    if (W === lastLrW) return;
    lastLrW = W;
    const plotLeft = padL + 16, plotRight = W - padR - 8, plotW = plotRight - plotLeft, plotH = H - padT - padB;
    const baseY = padT + plotH;
    const yAt = val => padT + plotH - clamp(val / 495, 0, 1) * plotH;
    const xAt = idx => count === 1 ? (plotLeft + plotRight) / 2 : plotLeft + (idx / (count - 1)) * plotW;

    const prevLrIdx = Number(lrFrame.querySelector('.tc-pt-lr[aria-pressed="true"]')?.dataset.index);
    const activeLrIdx = (Number.isInteger(prevLrIdx) && (lByIdx.has(prevLrIdx) || rByIdx.has(prevLrIdx))) ? prevLrIdx : defaultLrIdx;

    const gridSvg = [0, 150, 300, 495].map(v => {
      const y = yAt(v).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${plotRight}" y2="${y}" stroke="${v === 0 ? '#e5e7eb' : '#f1f5f9'}" stroke-width="1"/>` +
             `<text x="${padL - 8}" y="${(Number(y) + 3.5).toFixed(1)}" text-anchor="end" fill="#94a3b8" font-size="10.5" font-weight="600" style="font-variant-numeric:tabular-nums">${v}</text>`;
    }).join('');

    const lCoords = lSlice.map(p => ({ x: xAt(p.index), y: yAt(p.score), idx: p.index, score: p.score }));
    const rCoords = rSlice.map(p => ({ x: xAt(p.index), y: yAt(p.score), idx: p.index, score: p.score }));
    const lCurve = buildSmoothCurvePath(lCoords, padT, baseY);
    const rCurve = buildSmoothCurvePath(rCoords, padT, baseY);
    const lArea = lCoords.length > 1 ? `${lCurve} L ${lCoords.at(-1).x.toFixed(1)},${baseY.toFixed(1)} L ${lCoords[0].x.toFixed(1)},${baseY.toFixed(1)} Z` : '';
    const rArea = rCoords.length > 1 ? `${rCurve} L ${rCoords.at(-1).x.toFixed(1)},${baseY.toFixed(1)} L ${rCoords[0].x.toFixed(1)},${baseY.toFixed(1)} Z` : '';

    const rawTags = [];
    if (lCoords.length) rawTags.push({ y: lCoords.at(-1).y, text: `L ${lCoords.at(-1).score}`, fill: '#eff6ff', stroke: '#0176f0', textFill: '#0058b8', dashed: false });
    if (rCoords.length) rawTags.push({ y: rCoords.at(-1).y, text: `R ${rCoords.at(-1).score}`, fill: '#ecfdf5', stroke: '#00a87e', textFill: '#007a5a', dashed: false });
    const tagYs = resolveTagYs(rawTags, 26, padT + 2, baseY - 2);
    const tagX = plotRight + 14;
    const endTagsSvg = rawTags.map((tg, idx) => endPillSvg(tagX, tagYs[idx], tg.text, 56, tg.fill, tg.stroke, tg.textFill, tg.dashed)).join('');

    const dateLabels = lrSource.map((p, i) =>
      `<text x="${xAt(i).toFixed(1)}" y="${H - 7}" text-anchor="middle" fill="#6e7781" font-size="11" font-weight="600" style="font-variant-numeric:tabular-nums">${escapeHtml(formatShortChartDate(p.takenAt))}</text>`
    ).join('');

    const lrDotBtns = [];
    lCoords.forEach(c => lrDotBtns.push(
      `<button type="button" class="tc-pt-lr is-l" data-index="${c.idx}" data-x="${c.x.toFixed(1)}" aria-pressed="${c.idx === activeLrIdx}" aria-label="${escapeHtml(formatShortChartDate(lrSource[c.idx].takenAt) + ' Listening ' + c.score + '点')}" style="left:${c.x.toFixed(1)}px;top:${c.y.toFixed(1)}px"></button>`
    ));
    rCoords.forEach(c => lrDotBtns.push(
      `<button type="button" class="tc-pt-lr is-r" data-index="${c.idx}" data-x="${c.x.toFixed(1)}" aria-pressed="${c.idx === activeLrIdx}" aria-label="${escapeHtml(formatShortChartDate(lrSource[c.idx].takenAt) + ' Reading ' + c.score + '点')}" style="left:${c.x.toFixed(1)}px;top:${c.y.toFixed(1)}px"></button>`
    ));

    lrFrame.style.width = `${W}px`;
    lrFrame.innerHTML =
      `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Listening・Reading推移グラフ">` +
        `<defs>` +
          `<linearGradient id="tc-grad-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0176f0" stop-opacity="0.12"/><stop offset="100%" stop-color="#0176f0" stop-opacity="0"/></linearGradient>` +
          `<linearGradient id="tc-grad-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#00a87e" stop-opacity="0.12"/><stop offset="100%" stop-color="#00a87e" stop-opacity="0"/></linearGradient>` +
        `</defs>` +
        gridSvg +
        `<line class="tc-guide-lr" x1="${xAt(activeLrIdx).toFixed(1)}" y1="${padT - 6}" x2="${xAt(activeLrIdx).toFixed(1)}" y2="${baseY}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 3" opacity="0.45"/>` +
        (lArea ? `<path d="${lArea}" fill="url(#tc-grad-l)"/>` : '') +
        (rArea ? `<path d="${rArea}" fill="url(#tc-grad-r)"/>` : '') +
        (lCurve ? `<path d="${lCurve}" fill="none" stroke="#0176f0" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>` : '') +
        (rCurve ? `<path d="${rCurve}" fill="none" stroke="#00a87e" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>` : '') +
        dateLabels +
        endTagsSvg +
      `</svg>` +
      lrDotBtns.join('');
    lrFrame.querySelectorAll('.tc-pt-lr').forEach(btn => {
      btn.addEventListener('click', () => renderLrDetail(Number(btn.dataset.index)));
    });
    renderLrDetail(activeLrIdx);
    lrScroll.scrollLeft = lrScroll.scrollWidth;
  };
  paintLr();
  if (typeof ResizeObserver !== 'undefined') {
    const roLr = new ResizeObserver(() => {
      if (!lrFrame.isConnected) roLr.disconnect();
      else paintLr();
    });
    roLr.observe(lrScroll);
  }
  legendLr.innerHTML = `<span class="tc-legend-hint">点をタップすると各回の L / R を表示します</span>`;
}

function targetBenchmarkPct(targetScore) {
  const t = Number(targetScore) || 730;
  if (t <= 500) return 55;
  if (t <= 600) return 65;
  if (t <= 730) return 75;
  if (t <= 800) return 82;
  if (t <= 860) return 88;
  return 92;
}

let saScopeMode = 'recent'; // 'recent' (last 7 runs, EWMA decay 0.78) | 'all'
let saScopeBound = false;

function computeSelfAnalysis(history, weakMap, vocabMap, targetScore, scope = 'recent') {
  const allRuns = Array.isArray(history) ? history : [];
  const isRecent = scope !== 'all';
  const DECAY = 0.78;
  const runs = isRecent ? allRuns.slice(0, 7) : allRuns;
  const benchScore = Number(targetScore) || 730;
  const benchPct = targetBenchmarkPct(benchScore);

  const partTotals = {};
  for (let p = 1; p <= 7; p++) partTotals[p] = { part: p, correct: 0, total: 0, wCorrect: 0, wTotal: 0 };
  const skillTotals = {};
  let totalQuestions = 0;
  let totalCorrect = 0;
  let wQuestions = 0;
  let wCorrect = 0;
  let wSeconds = 0;
  let wTimedQuestions = 0;
  let lCorrect = 0, lTotal = 0, rCorrect = 0, rTotal = 0;
  let wLCorrect = 0, wLTotal = 0, wRCorrect = 0, wRTotal = 0;

  const historyWrongCounts = {};
  const historyWrongWeights = {};
  runs.forEach((item, idx) => {
    if (!item) return;
    const w = isRecent ? Math.pow(DECAY, idx) : 1;
    if (Number.isFinite(Number(item.total)) && Number(item.total) > 0) {
      const t = Number(item.total);
      const c = Number(item.correct) || 0;
      totalQuestions += t;
      totalCorrect += c;
      wQuestions += t * w;
      wCorrect += c * w;
      if (Number.isFinite(Number(item.seconds)) && Number(item.seconds) > 0) {
        wSeconds += Number(item.seconds) * w;
        wTimedQuestions += t * w;
      }
    }
    if (item.parts) {
      for (let p = 1; p <= 7; p++) {
        const pr = item.parts[p] || item.parts[String(p)];
        if (pr && Number(pr.total) > 0) {
          const c = Number(pr.correct) || 0;
          const t = Number(pr.total) || 0;
          partTotals[p].correct += c;
          partTotals[p].total += t;
          partTotals[p].wCorrect += c * w;
          partTotals[p].wTotal += t * w;
          if (p <= 4) { lCorrect += c; lTotal += t; wLCorrect += c * w; wLTotal += t * w; }
          else { rCorrect += c; rTotal += t; wRCorrect += c * w; wRTotal += t * w; }
        }
      }
    }
    if (item.skills) {
      Object.entries(item.skills).forEach(([k, v]) => {
        if (!v || !Number(v.total)) return;
        const c = Number(v.correct) || 0;
        const t = Number(v.total) || 0;
        if (!skillTotals[k]) skillTotals[k] = { correct: 0, total: 0, wCorrect: 0, wTotal: 0 };
        skillTotals[k].correct += c;
        skillTotals[k].total += t;
        skillTotals[k].wCorrect += c * w;
        skillTotals[k].wTotal += t * w;
      });
    }
    if (Array.isArray(item.wrongIds)) {
      item.wrongIds.forEach(id => {
        historyWrongCounts[id] = (historyWrongCounts[id] || 0) + 1;
        historyWrongWeights[id] = (historyWrongWeights[id] || 0) + w;
      });
    }
  });

  const overallAcc = wQuestions > 0 ? Math.round((wCorrect / wQuestions) * 100) : 0;

  const parts = [];
  for (let p = 1; p <= 7; p++) {
    const pt = partTotals[p];
    const acc = pt.wTotal > 0 ? Math.round((pt.wCorrect / pt.wTotal) * 100) : null;
    const gap = acc != null ? acc - benchPct : null;
    parts.push({ part: p, name: PART_NAMES[p] || '', correct: pt.correct, total: pt.total, acc, gap });
  }

  const attemptedParts = parts.filter(p => p.total > 0);
  const established = attemptedParts.filter(p => p.total >= 5 && p.gap < 0);
  const candidates = established.length ? established : attemptedParts;
  const bottleneck = candidates.length
    ? [...candidates].sort((a, b) => {
        if (a.acc !== b.acc) return a.acc - b.acc;
        return (b.total - b.correct) - (a.total - a.correct);
      })[0]
    : null;

  const avgSec = wTimedQuestions > 0 ? Math.round((wSeconds / wTimedQuestions) * 10) / 10 : null;
  const speedPct = avgSec != null ? clamp(Math.round(135 - avgSec * 1.4), 15, 100) : null;

  const sumSkills = keys => keys.reduce((acc, k) => {
    const s = skillTotals[k];
    if (s) {
      acc.correct += s.correct;
      acc.total += s.total;
      acc.wCorrect += s.wCorrect;
      acc.wTotal += s.wTotal;
    }
    return acc;
  }, { correct: 0, total: 0, wCorrect: 0, wTotal: 0 });

  const listeningSum = lTotal > 0
    ? { correct: lCorrect, total: lTotal, wCorrect: wLCorrect, wTotal: wLTotal }
    : sumSkills(['photo', 'response', 'conversation', 'talk']);
  const grammarSum = sumSkills(['grammar', 'structure']);
  const vocabSum = sumSkills(['vocabulary']);
  const readingSum = skillTotals.reading && skillTotals.reading.total > 0
    ? skillTotals.reading
    : {
        correct: partTotals[6].correct + partTotals[7].correct,
        total: partTotals[6].total + partTotals[7].total,
        wCorrect: partTotals[6].wCorrect + partTotals[7].wCorrect,
        wTotal: partTotals[6].wTotal + partTotals[7].wTotal
      };

  const vocabMastered = (typeof LEXICON_VOCAB !== 'undefined' && Array.isArray(LEXICON_VOCAB))
    ? LEXICON_VOCAB.filter(v => vocabMap && vocabMap[v.id] === 'mastered').length
    : 0;
  const vocabTotalBank = (typeof LEXICON_VOCAB !== 'undefined' && Array.isArray(LEXICON_VOCAB)) ? LEXICON_VOCAB.length : 100;
  const vocabPct = vocabSum.wTotal > 0
    ? Math.round((vocabSum.wCorrect / vocabSum.wTotal) * 100)
    : (vocabMastered > 0 ? Math.round((vocabMastered / vocabTotalBank) * 100) : null);

  const axes = [
    { key: 'listening', label: 'リスニング', pct: listeningSum.wTotal > 0 ? Math.round((listeningSum.wCorrect / listeningSum.wTotal) * 100) : null, note: listeningSum.total > 0 ? `${listeningSum.correct}/${listeningSum.total}問` : '未受験' },
    { key: 'grammar', label: '文法・構造', pct: grammarSum.wTotal > 0 ? Math.round((grammarSum.wCorrect / grammarSum.wTotal) * 100) : null, note: grammarSum.total > 0 ? `${grammarSum.correct}/${grammarSum.total}問` : '未受験' },
    { key: 'vocabulary', label: '語彙', pct: vocabPct, note: vocabSum.total > 0 ? `${vocabSum.correct}/${vocabSum.total}問` : (vocabMastered > 0 ? `単語帳 ${vocabMastered}/${vocabTotalBank}` : '未受験') },
    { key: 'reading', label: '長文読解', pct: readingSum.wTotal > 0 ? Math.round((readingSum.wCorrect / readingSum.wTotal) * 100) : null, note: readingSum.total > 0 ? `${readingSum.correct}/${readingSum.total}問` : '未受験' },
    { key: 'speed', label: '処理スピード', pct: speedPct, note: avgSec != null ? `平均 ${avgSec}秒/問` : '未計測' }
  ];

  // Loss Pattern TOP 3 (Focus x Difficulty)
  const byId = new Map(ALL_QUESTION_BANK.map(q => [q.id, q]));
  const combinedWrongCounts = { ...historyWrongCounts };
  const combinedWrongWeights = { ...historyWrongWeights };
  const weakList = Object.values(weakMap || {}).filter(r => r && r.attempts > 0);
  if (!isRecent || Object.keys(combinedWrongCounts).length === 0) {
    weakList.forEach(r => {
      const wc = Number(r.wrongCount) || 0;
      if (wc > 0) {
        combinedWrongCounts[r.questionId] = Math.max(combinedWrongCounts[r.questionId] || 0, wc);
        combinedWrongWeights[r.questionId] = Math.max(combinedWrongWeights[r.questionId] || 0, wc);
      }
    });
  }

  const focusCounts = {};
  const focusWeights = {};
  const diffCounts = { easy: 0, medium: 0, hard: 0 };
  const diffWeights = { easy: 0, medium: 0, hard: 0 };
  Object.entries(combinedWrongCounts).forEach(([qId, cnt]) => {
    const q = byId.get(qId);
    if (!q || !cnt) return;
    const wt = combinedWrongWeights[qId] || cnt;
    const fKey = JSON.stringify([q.part, q.focus || q.skill]);
    focusCounts[fKey] = (focusCounts[fKey] || 0) + cnt;
    focusWeights[fKey] = (focusWeights[fKey] || 0) + wt;
    const dKey = (q.difficulty === 'easy' || q.difficulty === 'hard') ? q.difficulty : 'medium';
    diffCounts[dKey] += cnt;
    diffWeights[dKey] += wt;
  });

  const topFocuses = Object.entries(focusCounts)
    .sort((a, b) => (focusWeights[b[0]] - focusWeights[a[0]]) || (b[1] - a[1]))
    .slice(0, 3)
    .map(([group, count]) => {
      const [part, key] = JSON.parse(group);
      return { key, part, label: FOCUS_LABELS[key] || SKILLS[key] || key, count };
    });

  const totalDiffMiss = diffCounts.easy + diffCounts.medium + diffCounts.hard;
  const totalDiffWeight = diffWeights.easy + diffWeights.medium + diffWeights.hard;
  let diffProfileLabel = '失点データ収集中';
  if (totalDiffWeight > 0) {
    const easyShare = diffWeights.easy / totalDiffWeight;
    const hardShare = diffWeights.hard / totalDiffWeight;
    if (easyShare >= 0.35) diffProfileLabel = '基礎取りこぼし型';
    else if (hardShare >= 0.45) diffProfileLabel = '難問攻略フェーズ';
    else diffProfileLabel = '標準問題・定着フェーズ';
  }

  // Weakness Recovery Rate
  const totalWeak = weakList.length;
  const graduatedWeak = weakList.filter(r => r.active === false).length;
  const activeWeak = totalWeak - graduatedWeak;
  const recoveryPct = totalWeak > 0 ? Math.round((graduatedWeak / totalWeak) * 100) : null;

  // L/R Balance (weighted)
  const lAcc = wLTotal > 0 ? Math.round((wLCorrect / wLTotal) * 100) : null;
  const rAcc = wRTotal > 0 ? Math.round((wRCorrect / wRTotal) * 100) : null;

  // Skill verdicts (use actual sample counts so 1-question skills don't outrank multi-question misses)
  const skillVerdicts = Object.entries(skillTotals)
    .filter(([, v]) => v && v.total > 0)
    .map(([k, v]) => ({
      key: k,
      name: SKILLS[k] || k,
      correct: v.correct,
      total: v.total,
      misses: v.total - v.correct,
      acc: Math.round((v.correct / v.total) * 100)
    }))
    .filter(s => s.misses > 0 || s.total === 1)
    .sort((a, b) => {
      const aReliable = a.total >= 2 && a.misses > 0 ? 0 : 1;
      const bReliable = b.total >= 2 && b.misses > 0 ? 0 : 1;
      if (aReliable !== bReliable) return aReliable - bReliable;
      return a.acc - b.acc || b.misses - a.misses || b.total - a.total;
    });

  return {
    scope: isRecent ? 'recent' : 'all',
    runCount: runs.length,
    totalRunCount: allRuns.length,
    overallAcc,
    benchScore, benchPct, totalQuestions, totalCorrect, avgSec,
    axes, parts, bottleneck, lAcc, rAcc, lTotal, rTotal,
    topFocuses, diffCounts, totalDiffMiss, diffProfileLabel,
    totalWeak, graduatedWeak, activeWeak, recoveryPct,
    skillVerdicts
  };
}

function saveSelfAnalysisPractice(correct) {
  if (!state.selfAnalysisPractice || state.developerSkipped) return;
  const part = state.mode === 'part-practice' ? state.questions[0].part : null;
  const missesByFocus = new Map();
  state.questions.forEach((question, index) => {
    if (state.responses[index].choice === question.answer) return;
    const focus = question.focus || question.skill;
    if (!missesByFocus.has(focus)) missesByFocus.set(focus, []);
    missesByFocus.get(focus).push(question.id);
  });
  const topMisses = [...missesByFocus.values()].sort((a, b) => b.length - a.length)[0] || [];
  writeStored(STORAGE_KEYS.selfAnalysisPractice, {
    correct, total: state.questions.length, part, topMisses, relatedPractice: state.relatedPractice, completedAt: new Date().toISOString()
  });
}

function renderSelfAnalysis(history, targetScore) {
  const emptyEl = $('sa-empty-state');
  const contentEl = $('sa-content');
  if (!emptyEl || !contentEl) return;

  if (!history || !history.length) {
    const latestPractice = getStaticToeicSessions()[0];
    emptyEl.querySelector('h2').textContent = latestPractice ? '問題集の練習記録' : 'まずはクイック診断を受ける';
    emptyEl.querySelector('p').textContent = latestPractice
      ? `${latestPractice.title} · ${latestPractice.correct}/${latestPractice.total}問正解。20問診断でほかのPartも分析できます。`
      : '20問のクイック診断で、正答率と次に練習するパートがわかります。';
    emptyEl.hidden = false;
    contentEl.hidden = true;
    return;
  }

  if (!saScopeBound) {
    saScopeBound = true;
    document.querySelectorAll('[data-sa-scope]').forEach(btn => {
      btn.addEventListener('click', () => {
        saScopeMode = btn.dataset.saScope === 'all' ? 'all' : 'recent';
        document.querySelectorAll('[data-sa-scope]').forEach(b => {
          const on = b.dataset.saScope === saScopeMode;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        renderSelfAnalysis(getHistory(), getTargetScore());
      });
    });
  }

  const weakMap = getWeakRecords();
  const vocabMap = readStored(STORAGE_KEYS.vocab, {}) || {};
  const sa = computeSelfAnalysis(history, weakMap, vocabMap, targetScore, saScopeMode);

  emptyEl.hidden = true;
  contentEl.hidden = false;

  if ($('sa-scope-note')) {
    $('sa-scope-note').textContent = sa.scope === 'recent'
      ? `直近${sa.runCount}回を集計${sa.totalRunCount > sa.runCount ? `（全${sa.totalRunCount}回）` : ''}`
      : `全${sa.totalRunCount}回を集計（${sa.totalQuestions}問）`;
  }

  if ($('sa-sample-meta')) {
    $('sa-sample-meta').textContent = sa.scope === 'recent'
      ? `正答率 ${sa.overallAcc}%（${sa.totalCorrect}/${sa.totalQuestions}問）`
      : `全体正答率 ${sa.overallAcc}%（${sa.totalQuestions}問）`;
  }

  const latest = history[0];
  const previous = previousDiagnosticInSameMode(history);
  const changes = sa.parts.flatMap(({ part }) => {
    const current = latest?.parts?.[part];
    const earlier = previous?.parts?.[part];
    if (!(Number(current?.total) > 0 && Number(earlier?.total) > 0)) return [];
    const currentCorrect = Number(current.correct);
    const earlierCorrect = Number(earlier.correct);
    if (!Number.isFinite(currentCorrect) || !Number.isFinite(earlierCorrect)) return [];
    const delta = pct(currentCorrect, Number(current.total)) - pct(earlierCorrect, Number(earlier.total));
    return [{ part, currentCorrect, earlierCorrect, currentTotal: Number(current.total), earlierTotal: Number(earlier.total), delta }];
  }).sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta)).slice(0, 2);
  $('sa-last-comparison').hidden = changes.length === 0;
  $('sa-comparison-mode').textContent = `${assessmentModeLabel(latest.mode, latest.quick)}`;
  $('sa-comparison-parts').innerHTML = changes.map(change =>
    `<li><strong>Part ${change.part}</strong><span>${change.earlierCorrect}/${change.earlierTotal} → ${change.currentCorrect}/${change.currentTotal}</span>` +
    `<span>${change.delta ? `${change.delta > 0 ? '+' : ''}${change.delta}pt` : '±0pt'}</span></li>`
  ).join('');

  // 1. 5-Axis Radar + List
  const radarAxes = sa.axes.filter(a => a.pct != null).map(a => ({ label: a.label, pct: a.pct }));
  renderRadarBox('sa-radar-box', radarAxes, sa.scope === 'recent' ? '直近7回（0〜100）' : '全診断累計（0〜100）');

  if ($('sa-axis-list')) {
    $('sa-axis-list').innerHTML = sa.axes.map(a => {
      const cls = a.pct == null ? '' : (a.pct < sa.benchPct - 8 ? 'is-weak' : (a.pct >= sa.benchPct ? 'is-strong' : ''));
      const valText = a.pct != null ? `${a.pct}` : '—';
      return `<div class="sa-axis-row">` +
        `<span class="sa-axis-label">${escapeHtml(a.label)}</span>` +
        `<span class="sa-axis-right"><span class="sa-axis-note">${escapeHtml(a.note)}</span>` +
        `<span class="sa-axis-val ${cls}">${valText}${a.pct != null ? '<small style="font-size:11px;font-weight:600;color:var(--ink-muted)">/100</small>' : ''}</span></span>` +
        `</div>`;
    }).join('');
  }

  // L/R Balance
  if ($('sa-lr-balance') && $('sa-lr-sub')) {
    if (sa.lAcc != null && sa.rAcc != null) {
      const diff = sa.lAcc - sa.rAcc;
      if (Math.abs(diff) <= 6) {
        $('sa-lr-balance').textContent = `バランス良好（L ${sa.lAcc}% / R ${sa.rAcc}%）`;
        $('sa-lr-sub').textContent = 'L・R差が小さく安定';
      } else if (diff > 6) {
        $('sa-lr-balance').textContent = `Listening 優位（+${diff}%）`;
        $('sa-lr-sub').textContent = `L ${sa.lAcc}% / R ${sa.rAcc}% · Reading優先`;
      } else {
        $('sa-lr-balance').textContent = `Reading 優位（+${Math.abs(diff)}%）`;
        $('sa-lr-sub').textContent = `L ${sa.lAcc}% / R ${sa.rAcc}% · Listening優先`;
      }
    } else if (sa.lAcc != null) {
      $('sa-lr-balance').textContent = `Listening ${sa.lAcc}%`;
      $('sa-lr-sub').textContent = 'Reading未受験';
    } else if (sa.rAcc != null) {
      $('sa-lr-balance').textContent = `Reading ${sa.rAcc}%`;
      $('sa-lr-sub').textContent = 'Listening未受験';
    } else {
      $('sa-lr-balance').textContent = 'データ収集中';
      $('sa-lr-sub').textContent = '総合診断で比較';
    }
  }

  // Answer Speed
  if ($('sa-pace-readout') && $('sa-pace-sub')) {
    if (sa.avgSec != null) {
      $('sa-pace-readout').textContent = `平均 ${sa.avgSec}秒 / 問`;
      if (sa.avgSec <= 35) {
        $('sa-pace-sub').textContent = '本番目安（36秒/問）クリア';
      } else if (sa.avgSec <= 50) {
        $('sa-pace-sub').textContent = '標準ペース（目安 36秒/問）';
      } else {
        $('sa-pace-sub').textContent = '時間不足に注意（目安 36秒/問）';
      }
    } else {
      $('sa-pace-readout').textContent = '未計測';
      $('sa-pace-sub').textContent = '診断完了で自動計測';
    }
  }

  // 2. Part 1-7 Gap Bars (clickable to launch that Part directly)
  if ($('sa-part-bench-label')) {
    $('sa-part-bench-label').textContent = `目標 ${sa.benchScore}点 基準：${sa.benchPct}%`;
  }
  if ($('sa-part-bars')) {
    $('sa-part-bars').innerHTML = sa.parts.map(p => {
      if (p.total === 0) {
        return `<button type="button" class="sa-part-row sa-part-row--btn" data-sa-part="${p.part}">` +
          `<div class="sa-part-top"><span class="sa-part-name">Part ${p.part}<small>${escapeHtml(p.name)}</small></span>` +
          `<span class="sa-part-meta"><span class="sa-gap-tag is-none">未受験</span><span class="sa-part-go">練習 →</span></span></div>` +
          `<div class="sa-part-track"><i class="sa-part-fill" style="width:0%"></i><span class="sa-part-bench" style="left:${sa.benchPct}%" title="基準 ${sa.benchPct}%"></span></div>` +
          `</button>`;
      }
      const isShort = p.gap < 0;
      const tagCls = isShort ? 'is-short' : 'is-ok';
      const tagText = isShort ? `あと${-p.gap}pt` : '基準クリア';
      const fillCls = isShort ? 'is-short' : 'is-ok';
      return `<button type="button" class="sa-part-row sa-part-row--btn" data-sa-part="${p.part}">` +
        `<div class="sa-part-top"><span class="sa-part-name">Part ${p.part}<small>${escapeHtml(p.name)}</small></span>` +
        `<span class="sa-part-meta"><span class="sa-part-acc">${p.acc}%</span><span class="sa-part-ratio">(${p.correct}/${p.total})</span><span class="sa-gap-tag ${tagCls}">${tagText}</span><span class="sa-part-go">練習 →</span></span></div>` +
        `<div class="sa-part-track"><i class="sa-part-fill ${fillCls}" style="width:${p.acc}%"></i><span class="sa-part-bench" style="left:${sa.benchPct}%" title="基準 ${sa.benchPct}%"></span></div>` +
        `</button>`;
    }).join('');
    $('sa-part-bars').querySelectorAll('[data-sa-part]').forEach(btn => {
      btn.addEventListener('click', () => startListeningPractice(Number(btn.dataset.saPart)));
    });
  }

  // 3. Loss Pattern TOP 3 + Difficulty + Recovery (clickable to launch targeted drill)
  if ($('sa-diff-type')) $('sa-diff-type').textContent = sa.diffProfileLabel;
  if ($('sa-focus-top3')) {
    if (sa.topFocuses.length) {
      $('sa-focus-top3').innerHTML = sa.topFocuses.map((f, i) =>
        `<button type="button" class="sa-focus-item sa-focus-item--btn" data-sa-focus="${escapeHtml(f.key)}" data-part="${f.part}">` +
        `<span class="sa-focus-left"><span class="sa-focus-rank">${i + 1}</span><span class="sa-focus-name">${escapeHtml(f.label)}</span></span>` +
        `<span class="sa-focus-cnt">${f.count}回失点 · P${f.part} ${Math.min(10, focusPool(f.key, f.part).length)}問 →</span>` +
        `</button>`
      ).join('');
      $('sa-focus-top3').querySelectorAll('[data-sa-focus]').forEach(btn => {
        btn.addEventListener('click', () => launchFocusDrill(btn.dataset.saFocus, Number(btn.dataset.part)));
      });
    } else {
      $('sa-focus-top3').innerHTML = `<p class="sa-kpi-s">目立つ失点パターンなし</p>`;
    }
  }

  if ($('sa-diff-profile')) {
    if (sa.totalDiffMiss > 0) {
      const ePct = Math.round((sa.diffCounts.easy / sa.totalDiffMiss) * 100);
      const mPct = Math.round((sa.diffCounts.medium / sa.totalDiffMiss) * 100);
      const hPct = Math.max(0, 100 - ePct - mPct);
      $('sa-diff-profile').innerHTML =
        `<div class="sa-diff-row"><span>基礎（easy）</span><b>${sa.diffCounts.easy}回 (${ePct}%)</b></div>` +
        `<div class="sa-diff-row"><span>標準（medium）</span><b>${sa.diffCounts.medium}回 (${mPct}%)</b></div>` +
        `<div class="sa-diff-row"><span>応用（hard）</span><b>${sa.diffCounts.hard}回 (${hPct}%)</b></div>`;
    } else {
      $('sa-diff-profile').innerHTML = `<div class="sa-diff-row"><span>失点記録なし</span><b>全問正解</b></div>`;
    }
  }

  if ($('sa-recovery-rate') && $('sa-recovery-fill') && $('sa-recovery-sub')) {
    if (sa.totalWeak > 0) {
      $('sa-recovery-rate').textContent = `${sa.recoveryPct}%`;
      $('sa-recovery-fill').style.width = `${sa.recoveryPct}%`;
      $('sa-recovery-sub').textContent = `卒業 ${sa.graduatedWeak}問 / 累計 ${sa.totalWeak}問（残り ${sa.activeWeak}問）`;
    } else {
      $('sa-recovery-rate').textContent = '—';
      $('sa-recovery-fill').style.width = '0%';
      $('sa-recovery-sub').textContent = '復習記録なし';
    }
  }
  const saWeakReviewBtn = $('btn-sa-weak-review');
  if (saWeakReviewBtn) {
    const activeCnt = activeWeakRecords().length;
    saWeakReviewBtn.hidden = activeCnt === 0;
    if (activeCnt > 0) {
      saWeakReviewBtn.textContent = `苦手${activeCnt}問を復習する →`;
      saWeakReviewBtn.onclick = startWeakPractice;
    }
  }

  const rxBtn = $('btn-sa-rx');
  const bp = sa.bottleneck;
  const title = $('sa-rx-title');
  const detail = $('sa-rx-sub');
  const evidenceEl = $('sa-rx-evidence');
  const verdictsEl = $('sa-skill-verdicts');
  if (verdictsEl) {
    const topVerdicts = [];
    const primaryMissed = (sa.skillVerdicts || []).find(s => s.total >= 2 && s.misses > 0);
    if (primaryMissed) {
      topVerdicts.push({
        cls: '',
        html: `<strong>${escapeHtml(primaryMissed.name)}：</strong>${primaryMissed.total}問中${primaryMissed.misses}問で失点 → ${escapeHtml(primaryMissed.name)}を練習`
      });
    }
    const singleSample = (sa.skillVerdicts || []).find(s => s.total === 1);
    if (singleSample) {
      topVerdicts.push({
        cls: 'is-sample',
        html: `<strong>${escapeHtml(singleSample.name)}：</strong>判定材料は1問 → 別の問題で確認`
      });
    }
    verdictsEl.hidden = topVerdicts.length === 0;
    verdictsEl.innerHTML = topVerdicts.map(v => `<li class="${v.cls}">${v.html}</li>`).join('');
  }
  rxBtn.dataset.rxPart = '';
  const practice = readStored(STORAGE_KEYS.selfAnalysisPractice, null);
  const recap = $('sa-practice-recap');
  recap.hidden = !practice;
  if (practice) {
    const label = practice.relatedPractice ? '同じテーマの別問題' : practice.part ? `Part ${practice.part}の練習` : '苦手問題の復習';
    recap.textContent = `直近の${label}（${formatShortChartDate(practice.completedAt)}） · ${practice.total}問中${practice.correct}問正解`;
  }
  const focusQuestion = practice?.topMisses?.length ? ALL_QUESTION_BANK.find(q => q.id === practice.topMisses[0]) : null;
  const latestDiagnosticTime = Date.parse(latest.takenAt) || 0;
  const priorityFocus = bp && bp.total >= 5 && bp.gap < 0 ? sa.topFocuses.find(f => f.part === bp.part) : null;
  if (evidenceEl) evidenceEl.hidden = true;
  if (focusQuestion && Date.parse(practice.completedAt) >= latestDiagnosticTime) {
    const focus = FOCUS_LABELS[focusQuestion.focus] || SKILLS[focusQuestion.skill] || `Part ${focusQuestion.part}`;
    if (evidenceEl) {
      evidenceEl.textContent = `根拠：直近の練習で「${focus}」を${practice.total}問中${practice.correct}問正解`;
      evidenceEl.hidden = false;
    }
    rxBtn.dataset.rxType = 'practice-review';
    title.textContent = `${focus}を見直す`;
    detail.textContent = `間違えた${practice.topMisses.length}問をその場で解き直せます。`;
    rxBtn.textContent = '間違えた問題を解き直す →';
  } else if (priorityFocus) {
    const count = Math.min(3, focusPool(priorityFocus.key, bp.part).length);
    if (evidenceEl) {
      evidenceEl.textContent = `根拠：Part ${bp.part}で直近${bp.total}問中${bp.correct}問正解（${priorityFocus.label}で${priorityFocus.count}回失点）`;
      evidenceEl.hidden = false;
    }
    rxBtn.dataset.rxType = 'focus';
    rxBtn.dataset.rxPart = String(bp.part);
    rxBtn.dataset.focus = priorityFocus.key;
    title.textContent = `Part ${bp.part}の「${priorityFocus.label}」を${count}問練習`;
    detail.textContent = `最も失点が多い論点に絞って短時間で補強できます。`;
    rxBtn.textContent = `${priorityFocus.label}を練習する →`;
  } else if (bp && bp.gap < 0) {
    const accuracyLabel = sa.scope === 'recent' && sa.runCount > 1 ? '直近の加重正答率' : '正答率';
    const smallSample = bp.total < 5 ? ' 回答数が少ないため、傾向の目安です。' : '';
    if (evidenceEl) {
      evidenceEl.textContent = `根拠：Part ${bp.part}（${bp.name}）で直近${bp.total}問中${bp.correct}問正解（正答率${bp.acc}%）`;
      evidenceEl.hidden = false;
    }
    rxBtn.dataset.rxType = 'part';
    rxBtn.dataset.rxPart = String(bp.part);
    title.textContent = bp.total < 5 ? `苦手候補：Part ${bp.part}をもう少し解いて確認` : `Part ${bp.part}（${bp.name}）を練習する`;
    detail.textContent = `${accuracyLabel} ${bp.acc}%。学習の目安 ${sa.benchPct}% まであと ${-bp.gap}ポイント。${smallSample}`;
    rxBtn.textContent = `Part ${bp.part}を練習する →`;
  } else if (sa.activeWeak > 0 && activeWeakRecords().length > 0) {
    if (evidenceEl) {
      evidenceEl.textContent = `根拠：現在、要復習の苦手問題が${sa.activeWeak}問あります`;
      evidenceEl.hidden = false;
    }
    rxBtn.dataset.rxType = 'weak';
    title.textContent = '苦手問題を解き直す';
    detail.textContent = '過去に間違えた問題を復習できます。2回連続で正解すると苦手リストから外れます（卒業）。';
    rxBtn.textContent = '苦手問題を復習する →';
  } else {
    rxBtn.dataset.rxType = 'diagnostic';
    title.textContent = bp ? 'クイック診断で今の実力を確認する' : 'クイック診断でパート別の成績を確認する';
    detail.textContent = bp
      ? `今回の集計では、受験済みのパートが学習の目安 ${sa.benchPct}% に達しています。`
      : 'パート別の回答データが集まると、次に練習するパートを表示します。';
    rxBtn.textContent = 'クイック診断を始める →';
  }
}

function exportSelfAnalysisCardPng() {
  const history = getHistory();
  if (!history.length) return;
  const target = getTargetScore();
  const streak = getStreakStats();
  const sa = computeSelfAnalysis(history, getWeakRecords(), readStored(STORAGE_KEYS.vocab, {}) || {}, target, saScopeMode);
  const statusEl = $('sa-export-status');

  const W = 1200, H = 630;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const rRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  // Background
  ctx.fillStyle = '#eaeef2';
  ctx.fillRect(0, 0, W, H);
  rRect(36, 32, W - 72, H - 64, 32);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  // Header
  const now = new Date();
  const dateStr = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')}`;
  ctx.fillStyle = '#5f22d9';
  ctx.font = '700 22px -apple-system, BlinkMacSystemFont, "Hiragino Sans", sans-serif';
  ctx.fillText('LexSophia  ·  TOEIC 自己分析カルテ', 76, 86);
  ctx.fillStyle = '#64748b';
  ctx.font = '600 18px -apple-system, BlinkMacSystemFont, "Hiragino Sans", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`${dateStr}  ·  連続学習 ${streak.streak}日  ·  診断 ${history.length}回`, W - 76, 86);
  ctx.textAlign = 'left';

  // Left panel: Score + Radar
  const latest = history[0];
  const scale = latest.maxScore || 495;
  rRect(76, 114, 480, 110, 20);
  ctx.fillStyle = '#f5f3ff';
  ctx.fill();
  ctx.fillStyle = '#636c76';
  ctx.font = '700 16px -apple-system, BlinkMacSystemFont, "Hiragino Sans", sans-serif';
  ctx.fillText('最新予想スコア', 102, 148);
  ctx.fillStyle = '#0f172a';
  ctx.font = '800 44px -apple-system, BlinkMacSystemFont, "Hiragino Sans", sans-serif';
  ctx.fillText(`${latest.score}`, 102, 202);
  const scoreW = ctx.measureText(`${latest.score}`).width;
  ctx.fillStyle = '#64748b';
  ctx.font = '700 20px -apple-system, BlinkMacSystemFont, "Hiragino Sans", sans-serif';
  ctx.fillText(`/ ${scale}`, 110 + scoreW, 200);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#5f22d9';
  ctx.font = '700 17px -apple-system, BlinkMacSystemFont, "Hiragino Sans", sans-serif';
  ctx.fillText(`目標 ${sa.benchScore}点（基準 ${sa.benchPct}%）`, 532, 178);
  ctx.textAlign = 'left';

  // 5-Axis Radar on Left Bottom
  const cx = 316, cy = 396, R = 112;
  const axes = sa.axes.map(a => ({ label: a.label, pct: a.pct != null ? a.pct : 0 }));
  const N = axes.length;
  const ptAt = (i, ratio) => {
    const a = (-Math.PI / 2) + (i * 2 * Math.PI / N);
    return [cx + R * ratio * Math.cos(a), cy + R * ratio * Math.sin(a)];
  };
  [0.25, 0.5, 0.75, 1.0].forEach(r => {
    ctx.beginPath();
    axes.forEach((_, i) => {
      const [x, y] = ptAt(i, r);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  });
  axes.forEach((_, i) => {
    const [x, y] = ptAt(i, 1.0);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(x, y);
    ctx.strokeStyle = '#e2e8f0';
    ctx.stroke();
  });
  ctx.beginPath();
  axes.forEach((a, i) => {
    const [x, y] = ptAt(i, clamp(a.pct / 100, 0.08, 1.0));
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = 'rgba(95, 34, 217, 0.18)';
  ctx.fill();
  ctx.strokeStyle = '#5f22d9';
  ctx.lineWidth = 3;
  ctx.stroke();
  axes.forEach((a, i) => {
    const [x, y] = ptAt(i, clamp(a.pct / 100, 0.08, 1.0));
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#5f22d9';
    ctx.fill();
    const [lx, ly] = ptAt(i, 1.3);
    ctx.fillStyle = '#1e293b';
    ctx.font = '700 15px -apple-system, BlinkMacSystemFont, "Hiragino Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${a.label} ${a.pct}`, lx, ly + 5);
  });
  ctx.textAlign = 'left';

  // Right panel: 5-axis bars + bottleneck summary
  const rx = 600, rw = 524;
  ctx.fillStyle = '#0f172a';
  ctx.font = '700 20px -apple-system, BlinkMacSystemFont, "Hiragino Sans", sans-serif';
  ctx.fillText('5軸パラメータ ＆ 重点ポイント', rx, 140);

  sa.axes.forEach((a, i) => {
    const y = 166 + i * 54;
    ctx.fillStyle = '#334155';
    ctx.font = '700 16px -apple-system, BlinkMacSystemFont, "Hiragino Sans", sans-serif';
    ctx.fillText(a.label, rx, y + 18);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#0f172a';
    ctx.fillText(a.pct != null ? `${a.pct} / 100` : '未計測', rx + rw, y + 18);
    ctx.textAlign = 'left';
    rRect(rx, y + 28, rw, 10, 5);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();
    if (a.pct != null) {
      rRect(rx, y + 28, Math.max(10, (rw * a.pct) / 100), 10, 5);
      ctx.fillStyle = a.pct >= sa.benchPct ? '#24292f' : '#5f22d9';
      ctx.fill();
    }
  });

  // Summary box on right bottom
  rRect(rx, 450, rw, 104, 18);
  ctx.fillStyle = '#f5f3ff';
  ctx.fill();
  ctx.fillStyle = '#5f22d9';
  ctx.font = '700 15px -apple-system, BlinkMacSystemFont, "Hiragino Sans", sans-serif';
  ctx.fillText('次の最優先アクション', rx + 20, 480);
  ctx.fillStyle = '#0f172a';
  ctx.font = '700 20px -apple-system, BlinkMacSystemFont, "Hiragino Sans", sans-serif';
  const focusMsg = sa.bottleneck
    ? `Part ${sa.bottleneck.part}（${sa.bottleneck.name}）累計 ${sa.bottleneck.acc}%`
    : '総合診断で全Partを計測しよう';
  ctx.fillText(focusMsg, rx + 20, 514);
  ctx.fillStyle = '#475569';
  ctx.font = '600 15px -apple-system, BlinkMacSystemFont, "Hiragino Sans", sans-serif';
  const paceMsg = sa.avgSec != null ? `平均 ${sa.avgSec}秒/問` : 'ペース未計測';
  const recMsg = sa.recoveryPct != null ? `弱点克服率 ${sa.recoveryPct}%` : '弱点克服率 100%';
  ctx.fillText(`${paceMsg}  ·  ${recMsg}  ·  mylexsophia.com`, rx + 20, 540);

  canvas.toBlob(async blob => {
    if (!blob) return;
    const fname = `lexsophia-karte-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}.png`;
    try {
      const file = new File([blob], fname, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'LexSophia 自己分析カルテ', text: 'LexSophiaでTOEIC自己分析カルテを作成しました #LexSophia #TOEIC' });
        if (statusEl) statusEl.textContent = 'カルテ画像を共有しました';
        return;
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    if (statusEl) statusEl.textContent = `カルテ画像を保存しました（${fname}）`;
  }, 'image/png');
}

function focusPool(focus, part) {
  return ALL_QUESTION_BANK.filter(q => q.part === part && (q.focus || q.skill) === focus);
}

function launchFocusDrill(focus, part, limit = 10) {
  const questions = shuffle(focusPool(focus, part)).slice(0, limit);
  if (questions.length) startListeningPractice(part, questions, { selfAnalysisPractice: true });
}

function getCurrentWeekMondayIso() {
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = d.getDay(); // 0=Sun..6=Sat
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function addWeeklyExtraCount(delta) {
  const wk = getCurrentWeekMondayIso();
  const saved = readStored('lexsophia.weeklyextra.v1', { wk, count: 0 }) || { wk, count: 0 };
  const nextCount = (saved.wk === wk ? (Number(saved.count) || 0) : 0) + (Number(delta) || 0);
  writeStored('lexsophia.weeklyextra.v1', { wk, count: nextCount });
}

function refreshWeeklyGoal(history) {
  const labelEl = $('home-weekly-label');
  const fillEl = $('home-weekly-bar-fill');
  if (!labelEl || !fillEl) return;

  const target = Number(readStored('lexsophia.weeklygoal.v1', 30)) || 30;
  const wkIso = getCurrentWeekMondayIso();
  const wkStart = new Date(wkIso + 'T00:00:00').getTime();

  let solved = 0;
  (history || []).forEach(item => {
    if (!item || !item.takenAt) return;
    const t = new Date(item.takenAt).getTime();
    if (!Number.isNaN(t) && t >= wkStart) solved += Number(item.total) || 0;
  });
  const extra = readStored('lexsophia.weeklyextra.v1', null);
  if (extra && extra.wk === wkIso) solved += Number(extra.count) || 0;

  const rem = Math.max(0, target - solved);
  const fillPct = clamp(Math.round((solved / target) * 100), 0, 100);
  labelEl.textContent = rem === 0
    ? `今週の学習目標クリア（${solved} / ${target}問）`
    : `今週の学習目標：${solved} / ${target}問（あと${rem}問）`;
  fillEl.style.width = `${fillPct}%`;

  document.querySelectorAll('[data-weekly-target]').forEach(btn => {
    const isAct = Number(btn.dataset.weeklyTarget) === target;
    btn.classList.toggle('is-active', isAct);
    btn.setAttribute('aria-pressed', String(isAct));
  });
}

async function printWeakStudySheet() {
  const statusEl = $('sa-print-status');
  const byId = new Map(ALL_QUESTION_BANK.map(q => [q.id, q]));
  let ids = activeWeakRecords().map(r => r.questionId);
  if (!ids.length) {
    const hist = getHistory();
    const seen = new Set();
    hist.forEach(item => {
      (item.wrongIds || []).forEach(id => {
        if (!seen.has(id)) { seen.add(id); ids.push(id); }
      });
    });
  }
  const items = ids.map(id => byId.get(id)).filter(Boolean).slice(0, 50);
  if (!items.length) {
    if (statusEl) statusEl.textContent = '現在、印刷対象の弱点問題はありません。診断後に利用できます。';
    return;
  }

  const w = window.open('', '_blank');
  if (!w) {
    if (statusEl) statusEl.textContent = 'ポップアップがブロックされました。ブラウザ設定で許可してください。';
    return;
  }
  if (needsDetails(items)) {
    w.document.body.textContent = '復習シートを準備しています…';
    try {
      await loadDetails(items);
    } catch {
      w.close();
      if (statusEl) statusEl.textContent = '通信環境を確認し、もう一度お試しください。';
      return;
    }
    if (w.closed) return;
  }
  const letters = ['A', 'B', 'C', 'D'];
  const now = new Date();
  const dateStr = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')}`;
  const cardsHtml = items.map((q, idx) => {
    const focus = FOCUS_LABELS[q.focus] || SKILLS[q.skill] || '';
    const trObj = (typeof QUESTION_TRANSLATIONS !== 'undefined' && QUESTION_TRANSLATIONS[q.id])
      || (typeof LISTENING_TRANSLATIONS !== 'undefined' && LISTENING_TRANSLATIONS[q.id])
      || null;
    const trText = trObj ? (typeof trObj === 'string' ? trObj : (trObj.text || trObj.prompt || '')) : '';
    const exp = (typeof QUESTION_EXPLANATIONS !== 'undefined' && QUESTION_EXPLANATIONS[q.id])
      || (typeof LISTENING_EXPLANATIONS !== 'undefined' && LISTENING_EXPLANATIONS[q.id])
      || '';
    const choicesHtml = (q.choices || []).map((c, i) =>
      `<li${i === q.answer ? ' class="ans"' : ''}>(${letters[i]}) ${escapeHtml(c)}${i === q.answer ? '  [正解]' : ''}</li>`
    ).join('');
    return `<article class="q-card">` +
      `<div class="q-meta"><b>Q${idx + 1} · Part ${q.part}（${escapeHtml(PART_NAMES[q.part] || '')}）</b><span>${escapeHtml(focus)}</span></div>` +
      `<p class="q-text">${escapeHtml(q.text || q.prompt || '')}</p>` +
      `<ul class="q-choices">${choicesHtml}</ul>` +
      (trText ? `<p class="q-tr"><b>和訳：</b>${escapeHtml(trText)}</p>` : '') +
      (exp ? `<p class="q-exp"><b>解説：</b>${escapeHtml(exp)}</p>` : '') +
      `</article>`;
  }).join('');

  const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><title>LexSophia 弱点復習シート (${dateStr})</title><style>` +
    `@page{size:A4;margin:14mm;}body{font-family:-apple-system,BlinkMacSystemFont,"Hiragino Sans",sans-serif;color:#0f172a;line-height:1.6;margin:0;padding:18px;max-width:820px;margin:0 auto;}` +
    `.head{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2px solid #0f172a;padding-bottom:8px;margin-bottom:16px;}` +
    `.head h2{font-size:18px;margin:0;}.head span{font-size:12px;color:#475569;}` +
    `.q-card{border:1px solid #cbd5e1;border-radius:10px;padding:12px 14px;margin-bottom:12px;break-inside:avoid;}` +
    `.q-meta{display:flex;justify-content:space-between;font-size:12px;color:#0176f0;margin-bottom:6px;}` +
    `.q-text{font-size:13.5px;font-weight:700;margin:0 0 8px;}` +
    `.q-choices{list-style:none;padding:0;margin:0 0 8px;display:grid;grid-template-columns:1fr 1fr;gap:4px 12px;font-size:12.5px;}` +
    `.q-choices li.ans{font-weight:700;color:#047857;}` +
    `.q-tr,.q-exp{font-size:12px;color:#334155;margin:4px 0 0;}` +
    `.no-print{margin-bottom:14px;padding:10px 14px;background:#eef6ff;border-radius:10px;display:flex;justify-content:space-between;align-items:center;font-size:13px;}` +
    `.no-print button{padding:8px 16px;border:0;border-radius:999px;background:#0f172a;color:#fff;font-weight:700;cursor:pointer;}` +
    `@media print{.no-print{display:none;}}</style></head><body>` +
    `<div class="no-print"><span>ブラウザの印刷ダイアログから「PDFに保存」または印刷ができます。</span><button onclick="window.print()">印刷 / PDF保存</button></div>` +
    `<div class="head"><h2>LexSophia 自分専用・弱点復習シート（全${items.length}問）</h2><span>作成日：${dateStr} · mylexsophia.com</span></div>` +
    cardsHtml + `</body></html>`;

  w.document.open();
  w.document.write(html);
  w.document.close();
  if (statusEl) statusEl.textContent = `弱点復習シート（${items.length}問）を開きました`;
}

function previousDiagnosticInSameMode(history) {
  const latest = history[0];
  return history.slice(1).find(item => item && item.mode === latest.mode
    && Boolean(item.quick) === Boolean(latest.quick)
    && (item.maxScore || 495) === (latest.maxScore || 495));
}

function renderHistory() {
  const history = getHistory();
  const weak = activeWeakRecords();
  const streak = getStreakStats();
  const target = getTargetScore();
  const goalInfo = computeGoalProgress(history, target);

  // 1. 4-Card Summary
  if ($('h-streak')) $('h-streak').textContent = `${streak.streak}日`;
  if ($('h-streak-sub')) $('h-streak-sub').textContent = streak.studiedToday ? `今日達成 · 累計${streak.totalDays}日` : `累計 ${streak.totalDays}日`;

  const staticSessions = getStaticToeicSessions();
  if ($('h-count')) {
    $('h-count').textContent = staticSessions.length > 0
      ? `${history.length}回 · 演習${staticSessions.length}`
      : `${history.length}回`;
  }
  if ($('h-weak-sub')) $('h-weak-sub').textContent = `要復習 ${weak.length}問`;

  const spSec = $('static-practice-history-sec');
  const spList = $('static-practice-history-list');
  if (spSec && spList) {
    spSec.hidden = staticSessions.length === 0;
    if (staticSessions.length > 0) {
      spList.innerHTML = staticSessions.slice(0, 12).map(s => {
        const dt = s.createdAt ? formatShortChartDate(s.createdAt) : '';
        const titleTxt = escapeHtml(s.title || (s.part ? `Part ${s.part} 練習問題` : 'TOEIC演習'));
        const href = s.path ? escapeHtml(s.path) : '/practice/';
        return `<div class="history-item">` +
          `<div class="history-top">` +
            `<div><span class="history-mode">${s.part ? `Part ${s.part} 演習` : 'TOEIC 演習'}</span><span class="history-date">${escapeHtml(dt)}</span></div>` +
            `<strong class="history-score">${s.acc}%<small style="font-size:12px;color:var(--ink-muted)"> (${s.correct}/${s.total})</small></strong>` +
          `</div>` +
          `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:6px">` +
            `<span style="font-size:13px;color:var(--ink-secondary)">${titleTxt}</span>` +
            `<a href="${href}" style="font-size:12.5px;font-weight:700;color:var(--ink-blue);text-decoration:none">もう一度解く →</a>` +
          `</div>` +
        `</div>`;
      }).join('');
    }
  }

  if (history.length > 0) {
    const latest = history[0];
    const latestScale = latest.maxScore || 495;
    const previous = previousDiagnosticInSameMode(history);
    let deltaHtml = '';
    if (previous && Number.isFinite(Number(previous.score))) {
      const diff = Number(latest.score) - Number(previous.score);
      const sign = diff > 0 ? `+${diff}` : `${diff}`;
      const cls = diff > 0 ? 'is-up' : (diff < 0 ? 'is-down' : '');
      deltaHtml = `<span class="delta-tag ${cls}">${sign}</span>`;
    }
    if ($('h-latest')) $('h-latest').innerHTML = `${escapeHtml(String(latest.score))}<small style="font-size:12px;color:var(--ink-muted)">/${latestScale}</small> ${deltaHtml}`;
    if ($('h-latest-mode')) $('h-latest-mode').textContent = assessmentModeLabel(latest.mode, latest.quick);

    const combinedItems = history.filter(i => (i.maxScore === 990 || i.mode === 'combined'));
    if (combinedItems.length > 0) {
      const bestC = combinedItems.reduce((a, b) => (b.score > a.score ? b : a), combinedItems[0]);
      if ($('h-best')) $('h-best').innerHTML = `${escapeHtml(String(bestC.score))}<small style="font-size:12px;color:var(--ink-muted)">/990</small>`;
      if ($('h-best-sub')) $('h-best-sub').textContent = assessmentModeLabel(bestC.mode, bestC.quick);
    } else {
      const bestSolo = history.reduce((a, b) => (b.score > a.score ? b : a), history[0]);
      if ($('h-best')) $('h-best').innerHTML = `${escapeHtml(String(bestSolo.score))}<small style="font-size:12px;color:var(--ink-muted)">/495</small>`;
      if ($('h-best-sub')) $('h-best-sub').textContent = assessmentModeLabel(bestSolo.mode, bestSolo.quick);
    }
  } else {
    if ($('h-latest')) $('h-latest').textContent = '—';
    if ($('h-latest-mode')) $('h-latest-mode').textContent = '未受験';
    if ($('h-best')) $('h-best').textContent = '—';
    if ($('h-best-sub')) $('h-best-sub').textContent = '—';
  }

  // 2. Self-Analysis Dashboard
  renderSelfAnalysis(history, target);

  // 3. Goal Card
  if ($('h-goal-badge')) $('h-goal-badge').textContent = goalInfo.badge;
  if ($('h-goal-caption')) $('h-goal-caption').textContent = goalInfo.caption;
  if ($('h-goal-value')) $('h-goal-value').textContent = goalInfo.value;
  if ($('h-goal-bar-fill')) $('h-goal-bar-fill').style.width = `${goalInfo.fillPct}%`;
  syncGoalChipActiveStates(target);

  // 3. SVG Trend Chart
  renderTrendChart(history);

  // 4. History List (with expandable skill breakdown & direct wrong-question retry)
  $('history-empty').hidden = history.length > 0;
  $('history-list').innerHTML = history.map((item, idx) => {
    const partText = [1, 2, 3, 4, 5, 6, 7].map(part => {
      const p = item.parts && item.parts[part];
      return p ? `Part ${part} ${p.correct}/${p.total}` : null;
    }).filter(Boolean).join(' · ');
    const skillText = item.skills ? Object.entries(item.skills).map(([k, v]) => {
      if (!v || !v.total) return null;
      return `${SKILLS[k] || k} ${pct(v.correct, v.total)}% (${v.correct}/${v.total})`;
    }).filter(Boolean).join(' ｜ ') : '';
    const wrongCount = Array.isArray(item.wrongIds) ? item.wrongIds.length : 0;
    const retryBtnHtml = wrongCount > 0
      ? `<button type="button" class="history-wrong-btn" data-history-retry="${idx}">この回の誤答（${wrongCount}問）を復習演習する →</button>`
      : '';
    const detailHtml = (skillText || wrongCount > 0)
      ? `<details class="history-detail"><summary>スキル別内訳・復習 ▾</summary><div class="history-detail-body">` +
        (skillText ? `<p>${escapeHtml(skillText)}</p>` : '') +
        retryBtnHtml +
        `</div></details>`
      : '';
    return `<article class="history-item"><div class="top">` +
      `<p class="date">${escapeHtml(formatHistoryDate(item.takenAt))} · ${assessmentModeLabel(item.mode, item.quick)}</p>` +
      `<p class="score">予想 ${item.score} <small>/ ${item.maxScore || 495}</small></p></div>` +
      `<p class="meta">${item.correct}/${item.total}問正解 · ${escapeHtml(fmtDuration(item.seconds))}<br>${escapeHtml(partText)}</p>${detailHtml}</article>`;
  }).join('');
  document.querySelectorAll('[data-history-retry]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetItem = history[Number(btn.dataset.historyRetry)];
      if (targetItem && Array.isArray(targetItem.wrongIds)) startHistoryWrongDrill(targetItem.wrongIds);
    });
  });
}

function pickWeakestPart(partsList) {
  const valid = (partsList || []).filter(p => p && p.total > 0);
  if (!valid.length) return null;
  return [...valid].sort((a, b) => {
    const accDiff = (a.correct / a.total) - (b.correct / b.total);
    if (Math.abs(accDiff) > 1e-6) return accDiff;
    return (b.total - b.correct) - (a.total - a.correct);
  })[0];
}

function updateWeakPartCard(prefix, partsList) {
  const card = $(`${prefix}-weak-part-card`);
  const kicker = $(`${prefix}-weak-part-kicker`);
  const title = $(`${prefix}-weak-part-title`);
  const sub = $(`${prefix}-weak-part-sub`);
  const btn = $(`btn-${prefix}-weak-part`);
  if (!card || !btn) return;
  const weakest = pickWeakestPart(partsList);
  if (!weakest) {
    card.hidden = true;
    return;
  }
  card.hidden = false;
  const pNo = weakest.part;
  const pName = PART_NAMES[pNo] || '';
  const acc = pct(weakest.correct, weakest.total);
  const unit = pNo === 1 ? '6問' : (pNo === 2 || pNo === 5) ? '10問' : '2セット';
  const isPerfect = weakest.correct === weakest.total;
  btn.dataset.part = String(pNo);
  if (kicker) kicker.textContent = isPerfect ? 'さらなる定着演習' : '最優先の弱点パート';
  if (title) title.textContent = isPerfect ? `Part ${pNo}（${pName}）をさらに伸ばす` : `弱点の Part ${pNo}（${pName}）を集中対策`;
  if (sub) sub.textContent = `今回の正答率 ${acc}%（${weakest.correct}/${weakest.total}問） · ${unit}の日本語解説つき演習へ直行`;
  btn.textContent = isPerfect ? `Part ${pNo} をもう1セット練習する →` : `弱点の Part ${pNo} を今すぐ練習する →`;
}

function launchWeakPartFromResults(partNum) {
  const p = Number(partNum);
  if (!Number.isFinite(p) || p < 1 || p > 7) return;
  stopSpeech();
  startListeningPractice(p);
}

function openTodayMenu(updateRoute = true) {
  if (updateRoute) setRoute('#today');
  renderStudyPlan(getHistory(), getTargetScore());
  document.title = '今日の学習メニュー｜LexSophia';
  showScreen('today-menu');
  window.scrollTo(0, 0);
}

function openHistory(returnScreen, updateRoute = true) {
  state.historyReturn = (typeof returnScreen === 'string') ? returnScreen : 'home';
  if (state.historyReturn === 'home' && updateRoute) setRoute('#analytics');
  $('btn-history-back').textContent =
    state.historyReturn === 'home' ? '← ホームに戻る' : '← 診断結果に戻る';
  renderHistory();
  showScreen('history');
  window.scrollTo(0, 0);
}

function selectWeakQuestions(limit = 20, active = activeWeakRecords()) {
  const byId = new Map(ALL_QUESTION_BANK.map(q => [q.id, q]));
  const selected = [];
  const used = new Set();

  for (const record of active) {
    const q = byId.get(record.questionId);
    if (!q || used.has(q.id)) continue;
    // Linked Reading passages and Listening conversations stay together.
    const group = q.part === 6
      ? QUESTION_BANK.filter(x => x.part === 6 && x.passageId === q.passageId)
      : ([3, 4].includes(q.part)
        ? LISTENING_BANK.filter(x => x.part === q.part && x.audioId === q.audioId)
        : [q]);
    const fresh = group.filter(x => !used.has(x.id));
    if (selected.length && selected.length + fresh.length > limit) continue;
    fresh.forEach(x => { selected.push(x); used.add(x.id); });
    if (selected.length >= limit) break;
  }

  const order = new Map(ALL_QUESTION_BANK.map((q, i) => [q.id, i]));
  return selected.sort((a, b) => a.part - b.part || order.get(a.id) - order.get(b.id));
}

function selectQuickReviewMeta(latest) {
  const records = getWeakRecords();
  const diagnosticTime = latest?.takenAt ? Date.parse(latest.takenAt) : NaN;
  const byId = new Map(ALL_QUESTION_BANK.map(q => [q.id, q]));
  const selected = [];
  const usedIds = new Set();

  if (Array.isArray(latest?.wrongIds) && latest.wrongIds.length) {
    for (const id of new Set(latest.wrongIds)) {
      const question = byId.get(id);
      if (!question) continue;
      const record = records[id];
      const lastCorrectAt = record?.lastCorrectAt || (record?.correctStreak > 0 ? record.lastAttemptAt : null);
      if (Date.parse(lastCorrectAt) >= diagnosticTime) continue;
      selected.push(question);
      usedIds.add(id);
      if (selected.length === 3) break;
    }
  }

  const fromLatestCount = selected.length;
  if (selected.length < 3) {
    const pastWeak = selectWeakQuestions(20);
    for (const question of pastWeak) {
      if (usedIds.has(question.id)) continue;
      selected.push(question);
      usedIds.add(question.id);
      if (selected.length === 3) break;
    }
  }

  return {
    questions: selected,
    fromLatestCount,
    hasPastFallback: selected.length > fromLatestCount
  };
}

function selectQuickReviewQuestions(latest) {
  return selectQuickReviewMeta(latest).questions;
}

// Count returning learners only when the eligible review action is visible.
const returnReviewEvents = new Set();
function trackReturnReview(stage) {
  const date = getHistory()[0]?.takenAt;
  if (!date || localDateKey(date) >= localDateKey() || developerSkipEnabled() || typeof gtag !== 'function') return;
  const key = date + '|' + stage;
  if (returnReviewEvents.has(key)) return;
  returnReviewEvents.add(key);
  gtag('event', 'return_review_' + stage, analyticsPage);
}
if ('IntersectionObserver' in window) {
  new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) trackReturnReview('shown');
  }).observe($('btn-quick-review-home'));
}

function startQuickReview() {
  const questions = selectQuickReviewQuestions(getHistory()[0]);
  if (!questions.length) {
    refreshHomeLearning();
    showScreen('home');
    return;
  }
  trackReturnReview('start');
  beginTest(questions, 'weak', 'weak', { quickReview: true });
}

function startWeakPractice(options = {}) {
  const questions = selectWeakQuestions();
  if (!questions.length) {
    refreshHomeLearning();
    showScreen('home');
    return;
  }
  beginTest(questions, 'weak', 'weak', options);
}

/* ---------- Test flow ---------- */

// Part 5 and the daily quiz are immediately available. Load other details before
// starting any clock, including resumed sessions and mixed review sets.
let listeningLoad;
let listeningReady = false;
function installListeningDetails(data) {
  // Validate before mutating the bank shared by sessions, drills and review.
  for (const q of LISTENING_BANK) {
    const prompt = data.prompts?.[q.id];
    if (typeof prompt?.text !== 'string' || !Array.isArray(prompt.choices) ||
        prompt.choices.length !== q.choiceCount) throw new Error('Invalid prompt ' + q.id);
  }
  const maps = { LISTENING_AUDIO, HQ_LISTENING_AUDIO, LISTENING_TRANSLATIONS, LISTENING_EXPLANATIONS };
  for (const key of Object.keys(maps)) {
    if (!data[key] || typeof data[key] !== 'object') throw new Error('Invalid ' + key);
  }
  for (const key of Object.keys(maps)) Object.assign(maps[key], data[key]);
  for (const id of data.QUESTION_TRANSLATIONS) QUESTION_TRANSLATIONS[id] = LISTENING_TRANSLATIONS[id];
  for (const id of data.QUESTION_EXPLANATIONS) QUESTION_EXPLANATIONS[id] = LISTENING_EXPLANATIONS[id];
  for (const q of LISTENING_BANK) {
    Object.assign(q, data.prompts[q.id]);
    delete q.choiceCount;
  }
  listeningReady = true;
}
const DETAILS_HEADER_TIMEOUT_MS = 12000;
function fetchJsonWithTimeout(url) {
  const canAbort = typeof AbortController === 'function';
  const ctrl = canAbort ? new AbortController() : null;
  let timedOut = false;
  const timer = canAbort ? setTimeout(() => { timedOut = true; ctrl.abort(); }, DETAILS_HEADER_TIMEOUT_MS) : null;
  return fetch(url, { cache: 'force-cache', ...(ctrl ? { signal: ctrl.signal } : {}) })
    .then(response => {
      if (timer) clearTimeout(timer);
      if (!response.ok) throw new Error('HTTP ' + response.status + ' ' + url);
      return response.json();
    })
    .catch(error => {
      if (timer) clearTimeout(timer);
      if (timedOut) {
        const err = new Error('Timeout ' + url);
        err.code = 'TIMEOUT';
        throw err;
      }
      throw error;
    });
}
function loadListeningDetails(force = false) {
  if (force) listeningLoad = null;
  if (!listeningLoad) {
    listeningLoad = fetchJsonWithTimeout(listeningDataURL)
      .then(installListeningDetails)
      .catch(error => { listeningLoad = null; throw error; });
  }
  return listeningLoad;
}
function needsListening(questions) {
  return !listeningReady && questions.some(q => q.part <= 4);
}
let readingLoad;
let readingReady = false;
function installReadingDetails(data) {
  const maps = { PASSAGE_TRANSLATIONS, QUESTION_TRANSLATIONS, QUESTION_EXPLANATIONS };
  for (const key of Object.keys(maps)) {
    if (!data[key] || typeof data[key] !== 'object') throw new Error('Invalid ' + key);
  }
  for (const key of Object.keys(maps)) Object.assign(maps[key], data[key]);
  readingReady = true;
}
function loadReadingDetails(force = false) {
  if (force) readingLoad = null;
  if (!readingLoad) {
    readingLoad = fetchJsonWithTimeout(readingDataURL)
      .then(installReadingDetails)
      .catch(error => { readingLoad = null; throw error; });
  }
  return readingLoad;
}
function needsReading(questions) {
  return !readingReady && questions.some(q => q.part >= 6);
}
function needsDetails(questions) {
  return needsListening(questions) || needsReading(questions);
}
function loadDetails(questions, force = false, options = {}) {
  const pending = [];
  if (needsListening(questions)) pending.push(loadListeningDetails(force));
  if (options.requireReading !== false && needsReading(questions)) pending.push(loadReadingDetails(force));
  return Promise.all(pending);
}
function warmDiagnosticDetails(questions) {
  if (listeningReady && readingReady) return;
  const needL = !questions || needsListening(questions);
  const needR = !questions || needsReading(questions);
  if (needL && !listeningReady) loadListeningDetails().catch(() => {});
  if (needR && !readingReady) loadReadingDetails().catch(() => {});
}
function prepareDetails(questions, start, options = {}) {
  const dialog = $('listening-load');
  if (!dialog) {
    loadDetails(questions, false, options).then(start).catch(() => {});
    return;
  }
  if (dialog.open) return;
  dialog.showModal();
  const status = dialog.querySelector('p');
  const retry = dialog.querySelector('button[type=button]');
  let slowTimer = null;
  let retryTimer = null;
  let currentAttempt = 0;
  const clearTimers = () => {
    clearTimeout(slowTimer);
    clearTimeout(retryTimer);
    slowTimer = null;
    retryTimer = null;
  };
  const baseLabel = options.label || '問題データを読み込んでいます…';
  function attempt(forceRetry = false) {
    const token = ++currentAttempt;
    clearTimers();
    retry.hidden = true;
    status.textContent = baseLabel;
    slowTimer = setTimeout(() => {
      if (dialog.open && token === currentAttempt) {
        status.textContent = options.slowLabel || '音声・設問データを読み込んでいます…（通信環境により数秒かかります）';
      }
    }, 4000);
    retryTimer = setTimeout(() => {
      if (dialog.open && token === currentAttempt) retry.hidden = false;
    }, 10000);
    loadDetails(questions, forceRetry, options).then(() => {
      clearTimers();
      if (!dialog.open || token !== currentAttempt) return;
      dialog.close();
      start();
    }, err => {
      clearTimers();
      if (!dialog.open || token !== currentAttempt) return;
      status.textContent = (err && err.code === 'TIMEOUT')
        ? '読み込みに時間がかかっています。通信環境を確認して再試行してください。'
        : '読み込めませんでした。通信環境を確認してください。';
      retry.hidden = false;
    });
  }
  retry.onclick = () => attempt(true);
  dialog.onclose = () => {
    currentAttempt++;
    clearTimers();
    retry.onclick = null;
  };
  attempt(false);
}

function beginTest(questions, mode, assessmentMode = 'reading', options = {}) {
  // Start reading-details.json in the background (only needed on Review/Print, not Q1).
  if (needsReading(questions)) loadReadingDetails().catch(() => {});
  // Block entering #test only when Listening prompts/audio URLs are not ready yet.
  if (needsListening(questions)) {
    return prepareDetails(questions, () => beginTest(questions, mode, assessmentMode, options), { requireReading: false });
  }
  if (typeof clearSprintTimer === 'function') clearSprintTimer();
  if ($('sprint-bar-wrap')) $('sprint-bar-wrap').hidden = (mode !== 'sprint');
  state.gradedPracticeSets=new Set();
  state.planFocus = !!options.planFocus;
  state.scheduled = !!options.scheduled;
  state.activeChallenge = options.challenge || null;
  state.flaggedInSession = new Set();
  state.questions = questions;
  state.mode = mode;
  state.assessmentMode = assessmentMode;
  state.isQuick = Boolean(options.quick);
  state.isQuickReview = Boolean(options.quickReview);
  state.retryDiagnosticMode = options.retryDiagnosticMode || null;
  state.retryOrigin = options.retryOrigin || null;
  state.selfAnalysisPractice = Boolean(options.selfAnalysisPractice);
  state.relatedPractice = Boolean(options.relatedPractice);
  state.diagnosticStages = mode === 'diagnostic' ? new Set() : null;
  state.responseLog = [];
  state.playedAudioItems = new Set();
  state.playedListeningPassages = new Set();
  state.finished=false;
  state.developerSkipped = false;
  stopSpeech();
  state.index = 0;
  state.responses = state.questions.map(() => ({ choice: null, seconds: 0 }));
  state.startedAt = Date.now();
  state.selected = null;
  $('progress').setAttribute('aria-valuemax', state.questions.length);
  clearInterval(state.timerId);
  state.timerId = setInterval(updateTimer, 1000);
  updateTimer();
  showScreen('test');
  renderQuestion();
  trackDiagnosticStage('start');
  state.awaitingResumeAnswer = false;
}

function chooseReadingQuestions() {
  const questions = selectQuestions(QUESTION_BANK, TEST_CONFIG, state.lastTestIds);
  state.lastTestIds = questions.map(q => q.id);
  return questions;
}

function startReadingDiagnostic() {
  beginTest(chooseReadingQuestions(), 'diagnostic', 'reading');
}

function chooseListeningQuestions() {
  const questions = selectListeningDiagnosticQuestions(LISTENING_BANK, state.lastListeningIds);
  state.lastListeningIds = questions.map(q => q.id);
  return questions;
}

function startListeningDiagnostic() {
  beginTest(chooseListeningQuestions(), 'diagnostic', 'listening');
}

function startCombinedDiagnostic() {
  beginTest([...chooseListeningQuestions(), ...chooseReadingQuestions()], 'diagnostic', 'combined');
}

function startQuickCombinedDiagnostic() {
  const listeningQuestions = selectQuickListeningQuestions(LISTENING_BANK, state.lastQuickIds);
  const readingQuestions = selectQuestions(QUESTION_BANK, QUICK_READING_CONFIG, state.lastQuickIds);
  const questions = [...listeningQuestions, ...readingQuestions];
  state.lastQuickIds = questions.map(q => q.id);
  beginTest(questions, 'diagnostic', 'combined', { quick:true });
}

function updateTimer() {
  $('timer').textContent = fmtTime((Date.now() - state.startedAt) / 1000);
}

function isQuestionActivelyVisible() {
  const testEl = $('test');
  if (!testEl || !testEl.classList.contains('is-active') || !document.hasFocus()) return false;
  const exitEl = $('exit-dialog');
  if (exitEl && !exitEl.hidden) return false;
  if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return false;
  return true;
}

function startQuestionActiveClock() {
  if (isQuestionActivelyVisible() && !state.questionActiveSince) {
    state.questionActiveSince = Date.now();
  }
}

function pauseQuestionActiveClock() {
  if (state.questionActiveSince > 0) {
    state.questionActiveCarrySec += Math.max(0, (Date.now() - state.questionActiveSince) / 1000);
    state.questionActiveSince = 0;
  }
}

window.addEventListener('blur',pauseQuestionActiveClock);
window.addEventListener('focus',startQuestionActiveClock);

function peekQuestionActiveSeconds() {
  const live = state.questionActiveSince > 0 ? Math.max(0, (Date.now() - state.questionActiveSince) / 1000) : 0;
  return state.questionActiveCarrySec + live;
}

function consumeQuestionActiveSeconds() {
  pauseQuestionActiveClock();
  const sec = state.questionActiveCarrySec;
  state.questionActiveCarrySec = 0;
  return sec;
}

/* Part 6 blanks are authored with pool-wide numbers (11-14, 71-74, ...).
   Within a generated form they should read as the question numbers the user
   actually sees, so map each set's blanks onto its position in this test.
   The stored `blank` value is never modified. */
function displayBlankMap(passageId) {
  const map = {};
  const setQs = state.questions.filter(x => x.passageId === passageId && x.blank != null);
  const firstPos = state.questions.findIndex(x => x.passageId === passageId) + 1;
  setQs.forEach((x, i) => { map[x.blank] = firstPos + i; });
  return map;
}

function displayedQuestionText(q) {
  if (q.blank == null) return q.text;
  const shown = displayBlankMap(q.passageId)[q.blank] || q.blank;
  return q.text.replace(`(${q.blank})`, `(${shown})`);
}

function displayedTranslationText(q, text) {
  if (q.blank == null) return text;
  const shown = displayBlankMap(q.passageId)[q.blank] || q.blank;
  return text.replace(`(${q.blank})`, `(${shown})`).replace(`（${q.blank}）`, `（${shown}）`);
}

function graphicHtml(graphic) {
  const head = graphic.headers.map(x => `<th scope="col">${escapeHtml(x)}</th>`).join('');
  const rows = graphic.rows.map(row => `<tr>${row.map(x => `<td>${escapeHtml(x)}</td>`).join('')}</tr>`).join('');
  return `<div class="graphic-title">${escapeHtml(graphic.title)}</div>` +
    `<table class="graphic-table"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>` +
    `<div class="graphic-note">${escapeHtml(graphic.note)}</div>`;
}

/* Builds the passage markup for a question. Shared by the test and the
   review screen so a reviewed item shows exactly the passage — and the same
   blank numbering — that was displayed during the test. */
function renderPassageInto(el, q) {
  el.classList.remove('is-photo', 'is-graphic');
  if (q.photo) {
    el.classList.add('is-photo');
    el.innerHTML = `<img src="${q.photo}" alt="Part 1の設問写真" width="640" height="427" decoding="async">`;
    el.hidden = false;
    return;
  }
  const graphic = listeningGraphicFor(q);
  if (graphic) {
    el.classList.add('is-graphic');
    el.innerHTML = graphicHtml(graphic);
    el.hidden = false;
    return;
  }
  if (!q.passageId) {
    el.hidden = true;
    el.innerHTML = '';
    return;
  }
  const p = PASSAGES[q.passageId];
  const sections = p.sections || [{ header: p.header, body: p.body }];
  const blankMap = displayBlankMap(q.passageId);
  el.innerHTML = sections.map(sec => {
    const body = escapeHtml(sec.body).replace(/\[(\d+)\]/g, (m, num) => {
      const shown = blankMap[num] || num;
      return `<span class="blank ${+num === q.blank ? 'is-current' : ''}">(${shown}) ______</span>`;
    });
    return `<div class="hdr">${escapeHtml(sec.header)}</div>${body}`;
  }).join('<div class="divider"></div>');
  el.hidden = false;
}

function speechSupported() {
  return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

function setAudioPlayButtonIcon(mode) {
  const btn = $('btn-audio');
  if (!btn) return;
  const isPause = mode === 'pause';
  btn.innerHTML = isPause
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  btn.setAttribute('aria-label', isPause ? '音声を一時停止' : '音声を再生');
}

function stopSpeech() {
  state.speechRun++;
  clearTimeout(state.audioGapTimer);
  state.audioGapTimer = null;
  state.audioPendingResumeFn = null;
  state.audioPaused = false;
  if (state.activeAudio) {
    state.activeAudio.pause();
    state.activeAudio.removeAttribute('src');
    state.activeAudio.load();
    state.activeAudio = null;
  }
  if (speechSupported()) window.speechSynthesis.cancel();
  state.speaking = false;
  setAudioPlayButtonIcon('play');
  const rvBtn = $('btn-rv-audio');
  if (rvBtn) {
    rvBtn.classList.remove('is-playing');
    rvBtn.textContent = '▶ 問題の音声を聞き直す';
  }
  const dictBtn = $('btn-dict-audio');
  if (dictBtn) {
    dictBtn.classList.remove('is-playing');
    dictBtn.textContent = '▶ 音声を再生する';
  }
  if (typeof resetShadowingLoopState === 'function') resetShadowingLoopState();
}

function effectiveAudioRate() {
  if (state.mode === 'diagnostic' && $('test') && $('test').classList.contains('is-active')) return 1.0;
  return state.audioRate || 1.0;
}

function developerSkipEnabled() {
  return window.location.protocol === 'file:' || new URLSearchParams(window.location.search).get('dev') === '1';
}

function skipCurrentQuestionForDevelopment() {
  const q = state.questions[state.index];
  if (!q || questionSection(q) !== 'listening' || !developerSkipEnabled()) return;
  stopSpeech();
  const set = isListeningSetQuestion(q) ? currentListeningSet(q) : [q];
  const elapsedPerQuestion = Math.max(0, consumeQuestionActiveSeconds()) / set.length;
  set.forEach((item, offset) => {
    state.responses[state.index + offset] = { choice:-1, seconds:elapsedPerQuestion, skipped:true };
    state.playedAudioItems.add(item.id);
  });
  if ([3, 4].includes(q.part)) state.playedListeningPassages.add(q.audioId);
  state.developerSkipped = true;

  const current = set[set.length - 1];
  state.index += set.length;
  if (state.index >= state.questions.length) {
    finishTest();
    return;
  }

  const upcoming = state.questions[state.index];
  if (state.assessmentMode === 'combined' && questionSection(current) === 'listening' && questionSection(upcoming) === 'reading') {
    showScreen('section-transition');
    return;
  }
  renderQuestion();
  window.scrollTo(0, 0);
}

function isListeningSetQuestion(q) {
  return questionSection(q) === 'listening' && [3, 4].includes(q.part);
}

function currentListeningSet(q = state.questions[state.index]) {
  if (!q || !isListeningSetQuestion(q)) return q ? [q] : [];
  const set = [];
  for (let i = state.index; i < state.questions.length; i++) {
    const item = state.questions[i];
    if (item.part !== q.part || item.audioId !== q.audioId) break;
    set.push(item);
  }
  return set;
}

function audioSegmentsFor(q) {
  const audio = LISTENING_AUDIO[q.audioId];
  if (!audio) return [];
  const includePassage = ![3, 4].includes(q.part) || !state.playedListeningPassages.has(q.audioId);
  const segments = includePassage ? audio.segments.map(x => ({ ...x })) : [];
  if (isListeningSetQuestion(q)) {
    currentListeningSet(q).forEach(item => {
      const options = item.choices.map((c, i) => `${LETTERS[i]}. ${c}`).join(' ');
      segments.push({ role:'narrator', text:`Question. ${item.text} ${options}` });
    });
  }
  return segments;
}

function storedAudioSequenceFor(q) {
  const item = HQ_LISTENING_AUDIO[q.id];
  if (!item) return [];
  const includePassage = [3, 4].includes(q.part) && !state.playedListeningPassages.has(q.audioId);
  const passage = includePassage ? (item.passage || []).map(src => ({ src, kind:'passage' })) : [];
  const questions = isListeningSetQuestion(q)
    ? currentListeningSet(q).flatMap(groupQ => (HQ_LISTENING_AUDIO[groupQ.id]?.question || []).map(src => ({ src, kind:'question' })))
    : (item.question || []).map(src => ({ src, kind:'question' }));
  return passage.concat(questions);
}

function playbackConfigured(q) {
  return Boolean(HQ_LISTENING_AUDIO[q.id]) || speechSupported();
}

function setListeningChoicesEnabled(enabled) {
  document.querySelectorAll('#choices .choice').forEach(b => { b.disabled = !enabled; });
}

function enableListeningTextFallback(q, message) {
  const isSet = isListeningSetQuestion(q);
  document.querySelectorAll('#choices .choice').forEach((b, i) => {
    b.classList.remove('is-audio-only');
    const label = b.querySelector('span:last-child');
    if (label && !isSet) { label.className = ''; label.textContent = q.choices[i]; }
    b.disabled = false;
  });
  $('audio-warning').hidden = false;
  const audio = LISTENING_AUDIO[q.audioId];
  const transcript = audio ? audio.segments.map(s => s.text).join(' ') : '';
  $('audio-warning').textContent = transcript ? `${message} 音声内容：${transcript}` : message;
  if (isSet) {
    const set = currentListeningSet(q);
    set.forEach(item => state.playedAudioItems.add(item.id));
    state.playedListeningPassages.add(q.audioId);
    updateListeningSetProgress(set);
  }
  else $('btn-next').disabled = state.selected === null;
}

function listeningSetAnswered(set) {
  return set.length > 0 && set.every((_, offset) => state.responses[state.index + offset]?.choice != null);
}

function listeningSetPlayed(set) {
  return set.length > 0 && set.every(item => state.playedAudioItems.has(item.id));
}

function updateListeningSetProgress(set = currentListeningSet()) {
  const answered = set.filter((_, offset) => state.responses[state.index + offset]?.choice != null).length;
  $('btn-next').disabled = !listeningSetAnswered(set);
  $('hint').textContent = answered === set.length ? '回答がそろいました。音声の途中でも次へ進めます。' : `残り${set.length - answered}問に回答してください`;
}

function restoreAudioButton(q, completed) {
  const btn = $('btn-audio');
  const isSet = isListeningSetQuestion(q);
  const set = isSet ? currentListeningSet(q) : [q];
  btn.disabled = false;
  state.speaking = false;
  state.audioPaused = false;
  state.audioPendingResumeFn = null;
  state.activeAudio = null;
  setAudioPlayButtonIcon('play');
  $('audio-title').textContent = completed ? (isSet ? '設問音声をもう一度聞く' : 'もう一度聞く') : '音声を再生';
  $('audio-status').textContent = completed ? (isSet ? `${set.length}問すべて回答してください` : '回答を選択してください') : '再生後に回答を選択できます';
  if (completed) {
    set.forEach(item => state.playedAudioItems.add(item.id));
    if ([3, 4].includes(q.part)) state.playedListeningPassages.add(q.audioId);
    setListeningChoicesEnabled(true);
    if (isSet) updateListeningSetProgress(set);
    else $('btn-next').disabled = state.selected === null;
  }
}

function speakWithBrowser(q, run) {
  if (!speechSupported()) {
    restoreAudioButton(q, false);
    enableListeningTextFallback(q, '高品質音声が見つからず、このブラウザでは代替音声も利用できないため、文字を表示しています。');
    return;
  }
  $('audio-status').textContent = '代替のブラウザ音声で再生中';
  const voices = window.speechSynthesis.getVoices().filter(v => /^en([-_]|$)/i.test(v.lang));
  const segments = audioSegmentsFor(q);
  let index = 0;
  const playNext = () => {
    if (run !== state.speechRun) return;
    if (index >= segments.length) { restoreAudioButton(q, true); return; }
    const segment = segments[index++];
    const utterance = new SpeechSynthesisUtterance(segment.text);
    if (voices.length) {
      const voiceIndex = segment.role === 'speakerB' ? Math.min(1, voices.length - 1) : 0;
      utterance.voice = voices[voiceIndex];
    }
    utterance.lang = 'en-US';
    utterance.rate = (segment.role === 'narrator' ? 0.9 : 0.94) * effectiveAudioRate();
    utterance.pitch = segment.role === 'speakerB' ? 0.9 : 1.05;
    utterance.onend = () => { if (run === state.speechRun) setTimeout(playNext, 180); };
    utterance.onerror = () => {
      if (run !== state.speechRun) return;
      restoreAudioButton(q, false);
      enableListeningTextFallback(q, '音声を再生できなかったため、選択肢を文字で表示しています。');
    };
    window.speechSynthesis.speak(utterance);
  };
  playNext();
}

function playStoredAudio(q, run, onUnavailable) {
  const sequence = storedAudioSequenceFor(q);
  if (!sequence.length) return false;
  let index = 0;
  let failed = false;
  const player = new Audio();
  state.activeAudio = player;

  const fail = () => {
    if (failed || run !== state.speechRun) return;
    failed = true;
    if (state.activeAudio) state.activeAudio.pause();
    state.activeAudio = null;
    onUnavailable();
  };

  const playNext = () => {
    if (failed || run !== state.speechRun) return;
    state.audioPendingResumeFn = null;
    if (index >= sequence.length) {
      restoreAudioButton(q, true);
      return;
    }

    const clipIndex = index;
    const clip = sequence[index++];
    player.preload = 'auto';
    player.onerror = fail;
    player.onended = () => {
      if (run !== state.speechRun) return;
      const next = sequence[index];
      let gap = 180;
      if (q.part === 2 && clipIndex === 0) gap = 800;
      if (clip.kind === 'passage') gap = next && next.kind === 'passage' ? 450 : 900;
      if (clip.kind === 'question' && next && next.kind === 'question') gap = 700;
      state.audioPendingResumeFn = playNext;
      state.audioGapTimer = setTimeout(playNext, gap);
    };
    player.src = EMBEDDED_AUDIO[clip.src] || clip.src;
    const rate = effectiveAudioRate();
    player.defaultPlaybackRate = rate;
    player.playbackRate = rate;
    const started = player.play();
    if (started && typeof started.catch === 'function') started.catch(fail);
  };

  playNext();
  return true;
}

function speakCurrentAudio() {
  const q = state.questions[state.index];
  if (!q || questionSection(q) !== 'listening') return;
  const isPractice = state.mode !== 'diagnostic';
  const isSet = isListeningSetQuestion(q);

  if (state.speaking) {
    if (!isPractice) return;
    if (!state.audioPaused) {
      if (state.audioGapTimer) {
        clearTimeout(state.audioGapTimer);
        state.audioGapTimer = null;
      }
      if (state.activeAudio && !state.activeAudio.paused) {
        state.activeAudio.pause();
      } else if (speechSupported() && window.speechSynthesis.speaking) {
        window.speechSynthesis.pause();
      }
      state.audioPaused = true;
      setAudioPlayButtonIcon('play');
      $('audio-title').textContent = '一時停止中（タップで再開）';
      $('audio-status').textContent = '再生ボタンで続きから再開、↺で最初から再生できます';
      return;
    }
    state.audioPaused = false;
    setAudioPlayButtonIcon('pause');
    $('audio-title').textContent = '再生中…（タップで一時停止）';
    $('audio-status').textContent = isSet ? `${currentListeningSet(q).length}問の選択肢を見ながら回答できます` : '高品質音声を再生しています';
    if (state.audioPendingResumeFn) {
      const fn = state.audioPendingResumeFn;
      state.audioPendingResumeFn = null;
      fn();
    } else if (state.activeAudio) {
      state.activeAudio.playbackRate = effectiveAudioRate();
      const resumed = state.activeAudio.play();
      if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
    } else if (speechSupported() && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
    return;
  }

  if (state.mode === 'part-practice') state.playedListeningPassages.delete(q.audioId);
  stopSpeech();
  state.speaking = true;
  state.audioPaused = false;
  const run = state.speechRun;
  $('btn-audio').disabled = !isPractice;
  setAudioPlayButtonIcon(isPractice ? 'pause' : 'play');
  $('audio-title').textContent = isPractice ? '再生中…（タップで一時停止）' : '再生中…';
  $('audio-status').textContent = isSet ? `${currentListeningSet(q).length}問の選択肢を見ながら回答できます` : '高品質音声を再生しています';
  setListeningChoicesEnabled(true);
  if (isSet) updateListeningSetProgress();
  else $('btn-next').disabled = state.selected === null;

  const fallback = () => speakWithBrowser(q, run);
  if (!playStoredAudio(q, run, fallback)) fallback();
}

function renderListeningSetQuestions(set, n, total) {
  const box = $('choices');
  box.classList.add('is-listening-group');
  $('q-text').classList.add('listening-set-guide');
  $('q-text').lang = 'ja';
  $('q-text').textContent = `${set.length}問の設問と選択肢を確認してから音声を再生できます。`;

  set.forEach((item, offset) => {
    const questionIndex = state.index + offset;
    const graphic = listeningGraphicFor(item);
    const article = document.createElement('article');
    article.className = 'listening-group-question';
    article.setAttribute('aria-labelledby', `listening-set-q-${questionIndex}`);
    article.innerHTML = `<p class="listening-group-number">Question ${n + offset}</p>` +
      (graphic
        ? `<div class="listening-question-graphic" aria-label="${escapeHtml(graphic.title)}">${graphicHtml(graphic)}</div>`
        : '') +
      `<p class="listening-group-stem" id="listening-set-q-${questionIndex}">${escapeHtml(item.text)}</p>`;

    const options = document.createElement('div');
    options.className = 'listening-group-options';
    options.setAttribute('role', 'group');
    options.setAttribute('aria-label', `Question ${n + offset}の選択肢`);
    item.choices.forEach((choice, choiceIndex) => {
      const button = document.createElement('button');
      const selected = state.responses[questionIndex]?.choice === choiceIndex;
      button.type = 'button';
      button.className = 'choice';
      button.dataset.questionIndex = questionIndex;
      button.dataset.index = choiceIndex;
      button.setAttribute('aria-pressed', String(selected));
      button.setAttribute('aria-label', `${LETTERS[choiceIndex]} ${choice}`);
      button.innerHTML = `<span class="key" aria-hidden="true">${LETTERS[choiceIndex]}</span><span>${escapeHtml(choice)}</span>`;
      button.addEventListener('click', () => selectListeningSetChoice(questionIndex, choiceIndex));
      options.appendChild(button);
    });
    article.appendChild(options);
    box.appendChild(article);
  });

  setListeningChoicesEnabled(true);
  const next = $('btn-next');
  next.textContent = state.index + set.length >= total ? '結果を見る' : '次の音声へ';
  updateListeningSetProgress(set);
}

function renderDiagnosticQuestion() {
  document.dispatchEvent(new Event('study-flush'));
  const q = state.questions[state.index];
  const n = state.index + 1, total = state.questions.length;
  const isListening = questionSection(q) === 'listening';
  const isSet = isListeningSetQuestion(q);
  const set = isSet ? currentListeningSet(q) : [q];
  state.selected = null;
  const priorPartial = Number(state.responses[state.index]?.partialSeconds) || 0;
  if (state.responses[state.index] && 'partialSeconds' in state.responses[state.index]) {
    delete state.responses[state.index].partialSeconds;
  }
  state.questionActiveCarrySec = Math.max(0, priorPartial);
  state.questionActiveSince = 0;
  state.questionShownAt = Date.now();
  startQuestionActiveClock();
  $('q-text').lang = 'en';

  const retrying = state.mode === 'weak' && Boolean(state.retryOrigin);
  $('btn-test-home').textContent = retrying ? '← 診断結果に戻る' : '← ホーム';
  const position = isSet ? `${n}–${n + set.length - 1} / ${total}問` : `${n} / ${total}問`;
  $('q-count').textContent = retrying ? '誤答の解き直し · ' + position : position;
  $('q-count').parentElement.classList.toggle('is-diagnostic-retry', retrying);
  const bar = $('progress');
  bar.setAttribute('aria-valuenow', state.index);
  bar.querySelector('i').style.width = `${(state.index / total) * 100}%`;

  $('part-tag').innerHTML = `Part ${q.part} <small>· ${PART_NAMES[q.part]}</small>`;
  if (typeof syncTestFlagButton === 'function') syncTestFlagButton(q);

  $('audio-panel').hidden = !isListening;
  if ($('test-speed-row')) $('test-speed-row').hidden = !isListening || state.mode === 'diagnostic';
  const prevBtn = $('btn-prev');
  if (prevBtn) {
    const allowPrev = state.mode !== 'diagnostic' && state.mode !== 'sprint';
    prevBtn.hidden = !allowPrev;
    prevBtn.disabled = !allowPrev || state.index <= 0;
  }
  const skipBtn = ensureDeveloperSkipButton();
  if (skipBtn) {
    skipBtn.hidden = !isListening || !developerSkipEnabled();
    skipBtn.innerHTML = isSet
      ? `この${set.length}問をスキップ <span>開発用</span>`
      : 'この問題をスキップ <span>開発用</span>';
  }
  $('audio-warning').hidden = true;
  if (isListening) {
    const played = isSet ? listeningSetPlayed(set) : state.playedAudioItems.has(q.id);
    $('btn-audio').disabled = false;
    $('audio-title').textContent = played ? (isSet ? '設問音声をもう一度聞く' : 'もう一度聞く') : (isSet ? `音声と${set.length}問の設問を再生` : '音声を再生');
    $('audio-status').textContent = played ? (isSet ? `${set.length}問すべて回答してください` : '回答を選択してください') : (isSet ? `${set.length}問の選択肢は最初から確認できます` : '再生後に回答を選択できます');
  } else {
    stopSpeech();
  }

  renderPassageInto($('passage'), q);

  const box = $('choices');
  box.innerHTML = '';
  box.classList.remove('is-listening-group');
  $('q-text').classList.remove('listening-set-guide');
  $('q-text').hidden = false;

  if (isSet) {
    renderListeningSetQuestions(set, n, total);
    if (!playbackConfigured(q)) {
      enableListeningTextFallback(q, 'このブラウザでは音声再生を利用できないため、音声内容を文字で表示しています。');
    }
    return;
  }

  const concealQuestionText = isListening && (q.part === 1 || q.part === 2) && playbackConfigured(q);
  if (concealQuestionText) {
    $('q-text').hidden = true;
    $('q-text').textContent = '';
  } else {
    $('q-text').hidden = false;
    $('q-text').innerHTML = escapeHtml(displayedQuestionText(q)).replace(/___/g, '<span class="gap" aria-label="空欄"></span>');
  }

  q.choices.forEach((c, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    const conceal = isListening && q.hideChoiceText && playbackConfigured(q);
    b.className = `choice ${conceal ? 'is-audio-only' : ''}`;
    b.setAttribute('aria-pressed', 'false');
    b.setAttribute('aria-label', conceal ? `選択肢 ${LETTERS[i]}` : `${LETTERS[i]} ${c}`);
    b.dataset.index = i;
    b.innerHTML = `<span class="key" aria-hidden="true">${LETTERS[i]}</span><span lang="${conceal ? 'ja' : 'en'}" class="${conceal ? 'audio-answer-label' : ''}">${conceal ? '音声の選択肢' : escapeHtml(c)}</span>`;
    b.addEventListener('click', () => selectChoice(i));
    box.appendChild(b);
  });
  if (isListening) {
    const ready = state.playedAudioItems.has(q.id) || !playbackConfigured(q);
    setListeningChoicesEnabled(ready);
    if (!playbackConfigured(q)) {
      enableListeningTextFallback(q, 'このブラウザでは音声再生を利用できないため、音声内容を文字で表示しています。');
    }
  }

  const next = $('btn-next');
  const prevChoice = state.responses[state.index]?.choice;
  if (prevChoice != null && prevChoice >= 0 && prevChoice < q.choices.length) {
    if (isListening) setListeningChoicesEnabled(true);
    state.selected = prevChoice;
    document.querySelectorAll('#choices .choice').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.index === prevChoice)));
    next.disabled = false;
    $('hint').textContent = '';
  } else {
    next.disabled = true;
    $('hint').textContent = '回答を選択してください';
  }
  next.textContent = n === total ? '結果を見る' : '次へ';
}

function focusQuestionLandmark() {
  const countEl = $('q-count');
  if (countEl && typeof countEl.focus === 'function') {
    countEl.focus({ preventScroll: true });
  }
}

function prevQuestion() {
  if (state.mode === 'diagnostic' || state.mode === 'sprint' || state.index<=0) return;
  stopSpeech();
  let target = state.index - 1;
  const prevQ = state.questions[target];
  if (prevQ && isListeningSetQuestion(prevQ)) {
    while (target > 0 && state.questions[target - 1].part === prevQ.part && state.questions[target - 1].audioId === prevQ.audioId) {
      target--;
    }
  } else if (prevQ && state.mode === 'part-practice' && prevQ.part >= 6 && prevQ.passageId) {
    while (target > 0 && state.questions[target - 1].part === prevQ.part && state.questions[target - 1].passageId === prevQ.passageId) {
      target--;
    }
  }
  state.index = target;
  listeningPracticeChecked = false;
  renderQuestion();
  window.scrollTo(0, 0);
  focusQuestionLandmark();
}

function selectChoice(i) {
  if (state.mode === 'part-practice' && listeningPracticeChecked) return;
  const button = document.querySelector(`#choices .choice[data-index="${i}"]`);
  if (!button || button.disabled) return;
  state.selected = i;
  if (state.mode === 'diagnostic') state.responses[state.index].choice = i;
  document.querySelectorAll('.choice').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.index === i)));
  $('btn-next').disabled = false;
  $('hint').textContent = `選択肢 ${LETTERS[i]} を選択しました。次へ進めます`;
}

function selectListeningSetChoice(questionIndex, choiceIndex) {
  if (state.mode === 'part-practice' && listeningPracticeChecked) return;
  const button = document.querySelector(`#choices .choice[data-question-index="${questionIndex}"][data-index="${choiceIndex}"]`);
  if (!button || button.disabled) return;
  const previous = state.responses[questionIndex] || { choice: null, seconds: 0 };
  state.responses[questionIndex] = { ...previous, choice: choiceIndex };
  document.querySelectorAll(`#choices .choice[data-question-index="${questionIndex}"]`).forEach(item => {
    item.setAttribute('aria-pressed', String(+item.dataset.index === choiceIndex));
  });
  updateListeningSetProgress(currentListeningSet());
}

function trackSubmittedAnswer() {
  if (state.mode === 'weak' && state.retryDiagnosticMode) {
    const stages = state.retryOrigin?.savedState.diagnosticStages;
    if (stages && !stages.has('review_answered') && !developerSkipEnabled() && !state.developerSkipped && typeof gtag === 'function') {
      stages.add('review_answered');
      gtag('event', 'diagnostic_' + state.retryDiagnosticMode + '_review_answered', analyticsPage);
    }
    state.retryDiagnosticMode = null;
  }
  if (state.awaitingResumeAnswer) {
    trackDiagnosticStage('resumed_answer');
    state.awaitingResumeAnswer = false;
  }
}

function nextQuestion() {
  if (state.mode === 'sprint') { advanceSprintQuestion(false); return; }
  if (state.mode === "part-practice") { checkListeningPractice(); return; }
  const first = state.questions[state.index];
  if (isListeningSetQuestion(first)) {
    const set = currentListeningSet(first);
    if (!listeningSetAnswered(set)) return;
    trackSubmittedAnswer();
    stopSpeech();
    const elapsedPerQuestion = consumeQuestionActiveSeconds() / set.length;
    set.forEach((_, offset) => {
      const responseIndex = state.index + offset;
      const prevResp = { ...(state.responses[responseIndex] || {}) };
      delete prevResp.partialSeconds;
      state.responses[responseIndex] = { ...prevResp, seconds: elapsedPerQuestion };
    });

    const current = set[set.length - 1];
    state.index += set.length;
    state.selected = null;
    if (state.index < state.questions.length) {
      const upcoming = state.questions[state.index];
      if (state.assessmentMode === 'combined' && questionSection(current) === 'listening' && questionSection(upcoming) === 'reading') {
        stopSpeech();
        showScreen('section-transition');
        saveActiveSession('section-transition');
        return;
      }
      saveActiveSession('test');
      renderQuestion();
      window.scrollTo(0, 0);
      focusQuestionLandmark();
    } else {
      finishTest();
    }
    return;
  }

  if (state.selected === null) return;
  trackSubmittedAnswer();
  stopSpeech();
  const elapsed = consumeQuestionActiveSeconds();
  state.responses[state.index] = { choice: state.selected, seconds: elapsed };

  if (state.index + 1 < state.questions.length) {
    const current = state.questions[state.index];
    state.index++;
    state.selected = null;
    const upcoming = state.questions[state.index];
    if (state.assessmentMode === 'combined' && questionSection(current) === 'listening' && questionSection(upcoming) === 'reading') {
      stopSpeech();
      showScreen('section-transition');
      saveActiveSession('section-transition');
      return;
    }
    saveActiveSession('test');
    renderQuestion();
    window.scrollTo(0, 0);
    focusQuestionLandmark();
  } else {
    finishTest();
  }
}

/* Clean per-item record for every answered question. Kept in memory only —
   nothing is transmitted. This is the shape a future analytics or database
   layer would consume for item-level accuracy and difficulty calibration. */
function buildResponseLog() {
  return state.questions.map((q, i) => {
    const r = state.responses[i];
    return {
      questionId: q.id,
      part: q.part,
      passageId: q.passageId || null,
      difficulty: q.difficulty,
      skill: q.skill,
      focus: q.focus,
      position: i + 1,
      selectedIndex: r.choice,
      correctIndex: q.answer,
      correct: r.choice === q.answer,
      developerSkipped: Boolean(r.skipped),
      seconds: Math.round(r.seconds * 100) / 100
    };
  });
}

function renderDiagnosticInsights(id,sections) {
  const host=$(id);
  host.replaceChildren();
  host.hidden=!!state.developerSkipped;
  if (host.hidden) return;
  const {parts,weak}=ToeicInsights.breakdown(state.responseLog,SCORING.benchmarkSeconds);
  function add(tag,label) {
    const node=document.createElement(tag);
    node.textContent=label;
    host.append(node);
    return node;
  }
  add('h3',weak.length?'次に見直すポイント':'全問正解 · 解答ペースを確認');
  const label=t=>'Part '+t.part+' · '+(FOCUS_LABELS[t.focus] || SKILLS[t.skill] || t.focus);
  for (const t of weak.slice(0,3)) add('p',label(t)+'　'+t.total+'問中'+t.miss+'問ミス');
  if (weak.length) {
    const top=weak[0];
    const btn=add('button','Part '+top.part+' を重点練習 →');
    btn.type='button';
    btn.className='btn';
    btn.onclick=()=>startListeningPractice(top.part,selectListeningPractice(top.part,5,top.focus));
  }
  const outlook=ToeicInsights.forecast(getHistory(),getTargetScore(),localDateKey);
  if (outlook) add('p',outlook);
  const detail=add('details','');
  const summary=document.createElement('summary');
  summary.textContent='正答率・解答ペースと推定点の見方';
  detail.append(summary);
  const line=msg=>{const p=document.createElement('p');p.textContent=msg;detail.append(p);};
  for (const p of parts) {
    const target=SCORING.benchmarkSeconds[p.part];
    line('Part '+p.part+'　'+p.correct+'/'+p.total+'問正解（'+pct(p.correct,p.total)+'%） · 平均'+Math.round(p.seconds/p.total)+'秒'+(target?' ／ 目安'+target+'秒':'（音声込み）'));
    if (p.fast) line('短時間の誤答 '+p.fast+'問。読み飛ばしがないか、空所の前後を確認しましょう。');
    if (p.slow) line('時間をかけた誤答 '+p.slow+'問。時間制限なしで解き直し、知識と時間配分のどちらに課題があるか確認しましょう。');
    if (p.other) line('その他の誤答 '+p.other+'問。'+(target?'語句の意味と正解の根拠を確認しましょう。':'音声とスクリプトを照らし合わせましょう。'));
  }
  line('時間は設問の表示中に計測。セット問題は均等配分です。Part 5の目安の4割未満を短時間、Readingの目安の1.4倍超を長時間としており、誤答の原因は断定できません。');
  for (const [name,section,grade,result] of sections) {
    const {down,up}=ToeicInsights.sensitivity(section,grade,result);
    line(name+' '+section.questions.length+'問 · 1問の正誤で最大 −'+down+'点 ／ ＋'+up+'点');
  }
  line('解答時間を固定し、難易度の重みを含む採点式で1問ずつ正誤を入れ替えた場合の変化です。予想スコア範囲は問題数別の目安で、統計的な信頼区間ではありません。');
}

function finishTest() {
  if (state.finished) return;
  state.finished=true;
  document.dispatchEvent(new Event('study-flush'));
  clearInterval(state.timerId);
  stopSpeech();
  if (state.mode === 'diagnostic') clearActiveSession();
  state.responseLog = buildResponseLog();
  const totalSeconds = (Date.now() - state.startedAt) / 1000;
  if (!state.developerSkipped) {
    recordMissionAnswers(state.questions,state.responses);
    updateWeakRecords(state.questions, state.responses, state.isQuickReview);
    if (state.scheduled) planEvent('review_complete');
    recordStudyActivity();
  }

  if (state.mode === 'weak') {
    const activeSeconds = state.responses.reduce((sum, r) => sum + (r.seconds || 0), 0);
    const result = estimateScore(state.questions, state.responses, activeSeconds);
    saveSelfAnalysisPractice(result.correct);
    renderWeakResults(result, totalSeconds);
    refreshHomeLearning();
    showScreen('weak-results');
    return;
  }

  const listening = pairedSection('listening');
  const reading = pairedSection('reading');

  if (state.assessmentMode === 'reading') {
    const readingSeconds = reading.responses.reduce((sum, r) => sum + r.seconds, 0);
    const wallSeconds = Math.max(readingSeconds, totalSeconds);
    const result = estimateScore(reading.questions, reading.responses, readingSeconds);
    const analysis = analyze(reading.questions, reading.responses, readingSeconds);
    if (!state.developerSkipped) saveDiagnosticHistory(result, analysis, wallSeconds);
    renderResults(result, analysis, readingSeconds, wallSeconds);
    renderDiagnosticInsights('reading-insights',[['Reading',reading,(qs,rs)=>estimateScore(qs,rs,readingSeconds),result]]);
    refreshHomeLearning();
    showScreen('results');
    trackDiagnosticStage('results_view');
    startScoreReveal(result.score);
    return;
  }

  if (state.assessmentMode === 'listening') trackDiagnosticStage('listening_complete');
  const listeningResult = applyQuickScoreRange(estimateListeningScore(listening.questions, listening.responses));
  const listeningAnalysis = analyzeListening(listening.questions, listening.responses);
  let readingResult = null, readingAnalysis = null, readingActiveSeconds = 0;
  if (state.assessmentMode === 'combined') {
    readingActiveSeconds = reading.responses.reduce((sum, r) => sum + r.seconds, 0);
    readingResult = applyQuickScoreRange(estimateScore(reading.questions, reading.responses, readingActiveSeconds));
    readingAnalysis = analyze(reading.questions, reading.responses, readingActiveSeconds);
  }
  const wallSeconds = Math.max(readingActiveSeconds, totalSeconds);
  if (!state.developerSkipped) saveListeningHistory(listeningResult, listeningAnalysis, readingResult, readingAnalysis, wallSeconds);
  renderAudioResults(listeningResult, listeningAnalysis, readingResult, readingAnalysis, wallSeconds, readingActiveSeconds);
  refreshHomeLearning();
  const sections=[['Listening',listening,estimateListeningScore,listeningResult]];
  if (readingResult) sections.push(['Reading',reading,(qs,rs)=>estimateScore(qs,rs,readingActiveSeconds),readingResult]);
  renderDiagnosticInsights('audio-insights',sections);
  showScreen('audio-results');
  trackDiagnosticStage('results_view');
  const combined = !!readingResult;
  startAudioScoreReveal(
    listeningResult.score + (readingResult ? readingResult.score : 0),
    combined ? 990 : 495,
    combined ? '予想TOEIC® 総合スコア' : '予想TOEIC® Listeningスコア'
  );
}

function saveListeningHistory(listeningResult, listeningAnalysis, readingResult, readingAnalysis, totalSeconds) {
  const combined = !!readingResult;
  const parts = {};
  [...listeningAnalysis.parts, ...(readingAnalysis ? readingAnalysis.parts : [])]
    .forEach(p => { parts[p.part] = { correct:p.correct, total:p.total }; });
  const skills = {};
  [...listeningAnalysis.skills, ...(readingAnalysis ? readingAnalysis.skills : [])]
    .forEach(s => { skills[s.key] = { correct:s.correct, total:s.total }; });
  const totalCorrect = listeningResult.correct + (readingResult ? readingResult.correct : 0);
  saveHistoryItem({
    mode: combined ? 'combined' : 'listening',
    quick: state.isQuick,
    score: listeningResult.score + (readingResult ? readingResult.score : 0),
    maxScore: combined ? 990 : 495,
    listeningScore: listeningResult.score,
    readingScore: readingResult ? readingResult.score : null,
    correct: totalCorrect,
    total: state.questions.length,
    seconds: Math.round(totalSeconds),
    parts,
    skills,
    wrongIds: state.questions.filter((q, i) => state.responses[i].choice !== q.answer).map(q => q.id)
  });
}

const LISTENING_ADVICE = {
  photo: '人物の動作を表す現在進行形と、物の位置を表す表現を音で見分ける練習が効果的です。',
  response: '疑問詞と、質問に直接答えない自然な応答パターンをセットで覚えましょう。',
  conversation: '話者の目的・問題・次の行動を意識し、数字や時刻を短くメモする練習がおすすめです。',
  talk: '冒頭で目的をつかみ、変更点・理由・日時などの情報語を追う練習をしましょう。'
};

function renderAudioResults(listeningResult, listeningAnalysis, readingResult, readingAnalysis, totalSeconds, readingActiveSeconds = 0) {
  const combined = !!readingResult;
  $('audio-results').classList.toggle('is-combined', combined);
  const totalScore = listeningResult.score + (readingResult ? readingResult.score : 0);
  const maxScore = combined ? 990 : 495;
  const scoreLow = listeningResult.low + (readingResult ? readingResult.low : 0);
  const scoreHigh = listeningResult.high + (readingResult ? readingResult.high : 0);
  const totalCorrect = listeningResult.correct + (readingResult ? readingResult.correct : 0);
  const scoreRank = getScoreRank(totalScore, maxScore);
  renderPercentile('audio', totalScore, combined ? 'total' : 'listening');
  state.shareResult = {
    title: state.isQuick ? 'クイック総合診断' : (combined ? '総合診断' : 'Listening診断'),
    score: totalScore,
    maxScore,
    low: scoreLow,
    high: scoreHigh,
    correct: totalCorrect,
    total: state.questions.length,
    listeningScore: listeningResult.score,
    readingScore: readingResult ? readingResult.score : null,
    strongest: listeningAnalysis.strongest.name,
    seconds: totalSeconds,
    parts: [...listeningAnalysis.parts, ...(readingAnalysis ? readingAnalysis.parts : [])].map(p => ({...p})),
    focus: [listeningAnalysis.weakest.name, ...(readingAnalysis ? [readingAnalysis.weakest.name] : [])],
    strengths: [listeningAnalysis.strongest.name, ...(readingAnalysis ? [readingAnalysis.strongest.name] : [])],
    rank: scoreRank
  };
  $('audio-score-share-status').textContent = '';
  const audioOwl = $('audio-results-owl');
  if (audioOwl) audioOwl.src = combined ? 'img/owl-amber.png' : 'img/owl-blue.png';
  $('audio-results-title').textContent = state.isQuick ? 'クイック総合診断結果' : (combined ? '総合診断結果' : 'Listening診断結果');
  const readingActiveNote = combined
    ? `（Reading設問表示時間 ${fmtDuration(readingActiveSeconds)} を予測に使用）`
    : '';
  $('audio-results-lede').textContent = state.isQuick
    ? `${totalCorrect}/${state.questions.length}問正解 · 診断全体の経過時間 ${fmtDuration(totalSeconds)}${readingActiveNote}。20問のクイック診断のため、予測範囲は広めに表示しています。`
    : `${totalCorrect}/${state.questions.length}問正解 · 診断全体の経過時間 ${fmtDuration(totalSeconds)}${readingActiveNote}。回答結果から算出した予測値です。`;
  $('audio-total-label').textContent = combined ? '予想TOEIC® 総合スコア' : '予想TOEIC® Listeningスコア';
  setAudioGauge(totalScore, maxScore);
  updateScoreDelta('audio-score-delta', totalScore, combined ? 'combined' : 'listening', maxScore);
  $('audio-total-max').textContent = combined ? '/ 990' : '/ 495';
  $('audio-gauge').setAttribute('aria-label', `${combined ? '予想総合' : '予想Listening'}スコア ${totalScore}`);
  $('audio-score-range').textContent = `${scoreLow}–${scoreHigh}`;
  $('audio-range-note').textContent = state.isQuick
    ? `${state.questions.length}問から算出した目安です。総合40問より広い範囲で表示しています。`
    : `${state.questions.length}問の回答から算出した目安です。`;
  $('audio-pv-listening').textContent = listeningResult.score;
  $('audio-pv-reading-tile').hidden = !combined;
  $('audio-pv-reading').textContent = combined ? readingResult.score : '—';
  $('audio-pv-strong').textContent = listeningAnalysis.strongest.name;
  $('listening-score-value').textContent = `${listeningResult.score} / 495`;
  $('reading-score-tile').hidden = !combined;
  $('reading-score-value').textContent = combined ? `${readingResult.score} / 495` : '—';

  const parts = [...listeningAnalysis.parts, ...(readingAnalysis ? readingAnalysis.parts : [])]
    .sort((a, b) => a.part - b.part);
  $('audio-part-results').innerHTML = parts.map(p => {
    const accuracy = pct(p.correct, p.total);
    return `<div class="part-result"><p class="k">Part ${p.part} · ${PART_NAMES[p.part]}</p><p class="v">${p.correct}/${p.total} · ${accuracy}%</p></div>`;
  }).join('');
  renderRadarBox(
    'audio-radar-box',
    parts.map(p => ({ label: `Part ${p.part}`, pct: pct(p.correct, p.total) })),
    combined ? 'Part 1〜7 正答率バランス' : 'Listening Part 1〜4 バランス'
  );
  updateWeakPartCard('audio', parts);
  goalCoachContexts.audio = {
    score: totalScore,
    maxScore,
    sectionLabel: combined ? '総合' : 'Listening',
    total: state.questions.length,
    parts,
    listeningScore: listeningResult.score,
    readingScore: readingResult ? readingResult.score : null
  };
  updateGoalCoachCard('audio', goalCoachContexts.audio);

  const strong = listeningAnalysis.strongest;
  const weak = listeningAnalysis.weakest;
  $('listen-strong').textContent = strong.name;
  $('listen-strong-d').textContent = `正答率${pct(strong.correct, strong.total)}%（${strong.total}問中${strong.correct}問）。この精度を保ちながら再生速度を少しずつ上げましょう。`;
  $('listen-weak').textContent = weak.name;
  $('listen-weak-d').textContent = `${LISTENING_ADVICE[weak.key] || '聞き取れなかった箇所の音と意味を結び直しましょう。'} 正答率${pct(weak.correct, weak.total)}%です。`;
  if ($('btn-listen-weak-skill')) {
    $('btn-listen-weak-skill').dataset.skillKey = weak.key;
    $('btn-listen-weak-skill').textContent = `「${weak.name}」を集中練習する →`;
  }
  const perfectSection = listeningAnalysis.parts.every(p => p.correct === p.total);
  $('listen-weak').parentElement.querySelector('.k').textContent = perfectSection ? '次の練習' : '優先して対策';
  if (perfectSection) {
    $('listen-weak').textContent = '全問正解';
    $('listen-weak-d').textContent = '別の問題でも同じ精度を保てるか試しましょう。';
    $('btn-listen-weak-skill').textContent = '「' + weak.name + '」をもう一度練習';
  }

  const reviewableCount = buildReviewItems().length;
  if ($('audio-quick-summary')) {
    const qTotal = state.questions.length;
    $('audio-quick-summary').textContent = `${qTotal}問中${totalCorrect}問正解（正答率${pct(totalCorrect, qTotal)}%）` + (totalCorrect === qTotal ? ' · 全問正解' : '');
  }
  configureDiagnosticRetry($('btn-audio-review-retry'));
  $('btn-audio-review').hidden = reviewableCount === 0;
  if (typeof renderDiagnosticChallengeVs === 'function') {
    renderDiagnosticChallengeVs('audio-vs-card', totalScore, maxScore, totalSeconds);
  }

  // 総合診断では、495点換算で低いセクションを教材選定の優先対象にする。
  const selector = $('material-section');
  $('material-choice').hidden = !combined || readingResult.score !== listeningResult.score;
  selector.value = combined && readingResult.score < listeningResult.score ? 'Reading' : 'Listening';
  function selectSection() {
    const isReading = selector.value === 'Reading';
    const result = isReading ? readingResult : listeningResult;
    const analysis = isReading ? readingAnalysis : listeningAnalysis;
    const getMaterial = isReading ? getStudyMaterial : getListeningStudyMaterial;
    renderRecommendationCard(getMaterial(result.score, analysis.weakest.key), result.score, {
      sectionLabel: selector.value,
      entryPrefix: 'audio-mat',
      priorityLabels: isReading ? SKILL_PRIORITY_LABELS : LISTENING_SKILL_PRIORITY_LABELS,
      perfect: analysis.parts.every(p => p.correct === p.total)
    });
  }
  selector.onchange = selectSection;
  selectSection();
  state.materialReturnScreen = 'audio-results';
  const wrong = totalCorrect < state.questions.length;
  $('btn-m-review').hidden = reviewableCount === 0;
  $('btn-m-review').textContent = '誤答・迷った問題を復習（' + reviewableCount + '問）';
  $('m-perfect').hidden = wrong;
}

function renderWeakResults(result, totalSeconds) {
  const total = state.questions.length;
  const remaining = activeWeakRecords().length;
  const known = new Set([...Object.keys(getWeakRecords()), ...state.questions.map(q => q.id)]);
  const diagnosticQuestions = state.retryOrigin?.savedState.questions;
  diagnosticQuestions?.forEach(q => known.add(q.id));
  const related = (state.isQuickReview || diagnosticQuestions) ? state.questions.flatMap(q => focusPool(q.focus || q.skill, q.part))
    .find(q => !known.has(q.id)) : null;
  const relatedButton = $('btn-related-question');
  relatedButton.hidden = !related;
  relatedButton.onclick = related ? () => startListeningPractice(related.part, [related], { selfAnalysisPractice: true, relatedPractice: true }) : null;
  $('weak-back-to-analysis').hidden = !state.selfAnalysisPractice;
  $('weak-correct').innerHTML = `${result.correct} <small>/ ${total}</small>`;
  const weakOwl = document.querySelector('.weak-result-card__owl');
  if (weakOwl) {
    const isOops = total > 0 && (result.correct / total) < 0.5;
    weakOwl.src = isOops ? 'img/owl-pink-oops.png' : 'img/owl-amber.png';
  }
  if (state.isQuickReview) trackReturnReview('complete');
  const nextQuick = state.isQuickReview ? selectQuickReviewMeta(getHistory()[0]) : { questions: [], hasPastFallback: false };
  const nextQuickCount = nextQuick.questions.length;
  const quickAgain = $('btn-quick-review-again');
  quickAgain.hidden = nextQuickCount === 0;
  if (nextQuickCount) {
    quickAgain.textContent = nextQuick.hasPastFallback
      ? `残っている苦手から${nextQuickCount}問を続ける`
      : `前回の間違いから${nextQuickCount}問を続ける`;
  }
  $('weak-result-note').textContent = state.isQuickReview
    ? (nextQuickCount ? '正解した問題は次回の短い復習から外れます。' : '残っている苦手問題の復習が完了しました。')
    : (remaining
      ? `所要時間 ${fmtDuration(totalSeconds)}。復習が必要な問題は残り${remaining}問です。`
      : `所要時間 ${fmtDuration(totalSeconds)}。すべての苦手問題を卒業しました。`);
  $('btn-weak-review').hidden = result.correct === total;
  $('btn-weak-again').hidden = state.isQuickReview || remaining === 0;
}

/* ---------- Circular gauge ----------
   The ring maps the TOEIC Reading scale (5–495) proportionally:
   250 ≈ half, 400 ≈ 80%, 495 = full. Number and ring are always set
   from the same value so they stay in sync. */

const RING_CIRC = 2 * Math.PI * 104;

function setGauge(value) {
  const fraction = clamp((value - SCORING.MIN) / (SCORING.MAX - SCORING.MIN), 0, 1);
  const ring = $('r-ring');
  ring.style.strokeDasharray = RING_CIRC;
  ring.style.strokeDashoffset = RING_CIRC * (1 - fraction);
  $('r-score').textContent = Math.round(value);
}

/* ---------- Score reveal animation ----------
   Phase 1: 0 → (final − slowTail) with a strong ease-out (fast start).
   Phase 2: the last `slowTail` points crawl in over a longer time.
   Then: hold → pulse → reveal range → fade in analysis sections in order. */

/* =====================================================================
   就活スコア参照データ
   ---------------------------------------------------------------------
   情報を3段階に分けて持つ。ここを混ぜないことがこの機能の全てです。
     official : 企業が自社で公表している応募要件。出典URLを自分で開いて
                確認したものだけを入れる。未確認の業界は空配列のままにし、
                画面には「確認できませんでした」と正直に出す。
     survey   : 実施団体などが公表している調査データ（一次情報）。
     common   : 一般に言われている目安。公式基準ではない。必ず幅で持つ。

   ※ common.range は未検証の暫定値です。公開前に自分で2〜3か所の情報源を
      確認し、一致する範囲だけを残してください。確認後に verified: true へ。
   ===================================================================== */

const CAREER_SURVEY = {
  source: 'IIBC「英語活用実態調査【企業・団体／ビジネスパーソン】2022」ほか',
  url: 'https://www.iibc-global.org/toeic/special/job/data.html',
  checkedOn: '2026年9月確認',
  rows: [
    { label: '新入社員に期待するスコアの平均', value: '550' },
    { label: '技術部門の社員に期待するスコア', value: '560' },
    { label: '営業部門の社員に期待するスコア', value: '580' },
    { label: '海外部門の社員に期待するスコア', value: '705' }
  ],
  adoption: '採用時にスコアを要件・参考にしている、または今後その可能性があると回答した企業は73.6%。'
};

const INDUSTRY_REFERENCE = [
  { key: 'trading',   label: '総合商社',         official: [], common: { range: [700, 800], verified: false } },
  { key: 'global',    label: '外資系',           official: [], common: { range: [800, 900], verified: false } },
  { key: 'maker',     label: 'メーカー',         official: [], common: { range: [600, 700], verified: false } },
  { key: 'finance',   label: '金融',             official: [], common: { range: [600, 750], verified: false } },
  { key: 'it',        label: 'IT・通信',         official: [], common: { range: [600, 730], verified: false } },
  { key: 'undecided', label: 'まだ決めていない', official: [], common: null, wide: true }
];

const COMMON_BASIS = '複数の就活情報サイトで共通して挙げられている水準です。公式の基準ではありません。';

/* 足切りの誤解を防ぐ一文。目安を出す画面から外さないこと。 */
const CAREER_SAFETY_NOTE =
  '多くの企業は、新卒採用でスコアによる足切りを設けていません。目安に届いていなくても応募できます。スコアは選考の一要素です。';

let activeScoreReveal = null;

function startScoreReveal(finalScore) {
  animateScoreReveal('results', 'r', $('r-label'), '予想TOEIC® Readingスコア',
    finalScore, Math.max(0, Math.min(30, finalScore - SCORING.MIN)), setGauge);
}

function animateScoreReveal(screen, prefix, label, finalLabel, score, tail, draw) {
  activeScoreReveal?.finish();
  $(screen + '-growth').textContent = state.developerSkipped ? '' : growthSummary(getHistory());
  const gauge = $(prefix + '-gauge');
  const previews = [...$(prefix + '-previews').children];
  const sections = [...$(screen).querySelectorAll('.reveal')];
  let raf;
  function reveal(section) {
    section.style.removeProperty('visibility');
    section.style.removeProperty('opacity');
    section.classList.add('is-in');
  }
  function finish() {
    cancelAnimationFrame(raf);
    draw(score);
    label.textContent = finalLabel;
    label.classList.remove('is-calculating');
    gauge.classList.remove('is-pulse');
    previews.forEach(el => el.classList.remove('is-pending'));
    sections.forEach(reveal);
    activeScoreReveal = null;
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish();
    return;
  }
  activeScoreReveal = { screen, finish };
  gauge.classList.remove('is-pulse');
  label.textContent = 'スコアを算出中...';
  label.classList.add('is-calculating');
  previews.forEach(el => el.classList.add('is-pending'));
  sections.forEach(el => {
    el.classList.remove('is-in');
    el.style.visibility = 'hidden';
    el.style.opacity = '0';
  });
  draw(0);
  const start = performance.now();
  const countMs = 3800, tailMs = 1800, holdMs = 600;
  const pulseAt = countMs + tailMs + holdMs;
  const previewsAt = pulseAt + 450;
  const sectionsAt = previewsAt + previews.length * 130 + 150;
  function frame(now) {
    const elapsed = Math.max(0, now - start);
    if (elapsed < countMs) {
      draw((score - tail) * (1 - (1 - elapsed / countMs) ** 3));
    } else if (elapsed < countMs + tailMs) {
      draw(score - tail * (1 - (elapsed - countMs) / tailMs) ** 2);
    } else {
      draw(score);
      if (elapsed >= pulseAt) {
        gauge.classList.add('is-pulse');
        label.textContent = finalLabel;
        label.classList.remove('is-calculating');
        previews.forEach((el, i) => {
          if (elapsed >= previewsAt + i * 130) el.classList.remove('is-pending');
        });
        sections.forEach((el, i) => {
          if (elapsed >= sectionsAt + i * 240 && !el.classList.contains('is-in')) reveal(el);
        });
      }
    }
    if (elapsed >= sectionsAt + sections.length * 240) finish();
    else raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
}

function setAudioGauge(value, maxScore) {
  const fraction = clamp(value / maxScore, 0, 1);
  const ring = $('audio-ring');
  ring.style.strokeDasharray = RING_CIRC;
  ring.style.strokeDashoffset = RING_CIRC * (1 - fraction);
  $('audio-total-score').textContent = Math.round(value);
}

function startAudioScoreReveal(finalScore, maxScore, finalLabel) {
  animateScoreReveal('audio-results', 'audio', $('audio-total-label'), finalLabel,
    finalScore, Math.min(maxScore === 990 ? 50 : 30, finalScore), value => setAudioGauge(value, maxScore));
}

/* ---------- Results rendering ---------- */

/* Skill ratings and one-line interpretations (presentation only) */
const SKILL_RATING = [
  { min: 0.8, key: 'strong', label: '得意' },
  { min: 0.6, key: 'fair',   label: '標準' },
  { min: 0,   key: 'weak',   label: '要対策' }
];

const SKILL_FEEDBACK = {
  grammar: {
    strong: '時制・品詞・前置詞などを正確に処理できています。',
    fair:   '基本的な文法にはおおむね対応できていますが、取りこぼしがあります。',
    weak:   '時制や品詞など、基本の文法項目の復習が必要です。'
  },
  vocabulary: {
    strong: 'ビジネス語彙とコロケーションが明確な強みになっています。',
    fair:   '語彙力はまずまずですが、職場で使う単語で迷う場面がありました。',
    weak:   '語彙の正答率が課題です。特に形の似た単語に注意しましょう。'
  },
  structure: {
    strong: '節のつながりや接続語の働きを正しく捉えられています。',
    fair:   '文構造は標準的です。接続詞と前置詞の使い分けに注意しましょう。',
    weak:   '接続語や節の構造が弱点です。まずここから対策しましょう。'
  },
  reading: {
    strong: '本文から情報を的確に探し、推測して答えられています。',
    fair:   '読解は標準的ですが、設問によって出来にばらつきがあります。',
    weak:   '言い換えや示唆された情報を読み取る練習が必要です。'
  }
};

const SKILL_ICONS = {
  grammar:    '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h10M4 17h13"/></svg>',
  vocabulary: '<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/></svg>',
  structure:  '<svg viewBox="0 0 24 24"><path d="M8 4H6a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h2M16 4h2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-2"/></svg>',
  reading:    '<svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M8 13h8M8 17h5"/></svg>'
};

function rateSkill(acc) {
  return SKILL_RATING.find(r => acc >= r.min) || SKILL_RATING[SKILL_RATING.length - 1];
}

function skillCard(s) {
  const p = pct(s.correct, s.total);
  const rating = rateSkill(s.acc);
  const note = (SKILL_FEEDBACK[s.key] || {})[rating.key] || '';
  return `<div class="skill ${rating.key === 'weak' ? 'is-weak' : ''}">
    <div class="icon" aria-hidden="true">${SKILL_ICONS[s.key] || ''}</div>
    <div class="body">
      <div class="head"><span class="name">${s.name}</span><span class="badge badge--${rating.key}">${rating.label}</span></div>
      <div class="meta"><span>${s.total}問中${s.correct}問正解</span><span>${p}%</span></div>
      <div class="bar"><i style="width:${p}%"></i></div>
      <p class="note">${note}</p>
    </div>
  </div>`;
}

function renderResults(result, analysis, readingSeconds, wallSeconds = readingSeconds) {
  const totalSeconds = readingSeconds;
  const total = state.questions.length;
  const scoreRank = getScoreRank(result.score, 495);
  renderPercentile('r', result.score, 'reading');

  state.shareResult = {
    title: 'Reading診断',
    score: result.score,
    maxScore: 495,
    low: result.low,
    high: result.high,
    correct: result.correct,
    total,
    listeningScore: null,
    readingScore: result.score,
    strongest: analysis.strongest.name,
    seconds: totalSeconds,
    parts: analysis.parts.map(p => ({...p})),
    focus: [analysis.weakest.name],
    strengths: [analysis.strongest.name],
    rank: scoreRank
  };
  $('score-share-status').textContent = '';

  setGauge(result.score);
  updateScoreDelta('r-score-delta', result.score, 'reading', 495);
  $('r-range').textContent = `${result.low}–${result.high}`;
  [5, 6, 7].forEach(n => {
    const p = analysis.parts.find(x => x.part === n);
    $(`r-pv-p${n}`).textContent = p ? `${pct(p.correct, p.total)}%` : '—';
    $(`r-pv-p${n}c`).textContent = p ? `${p.correct} / ${p.total}` : '—';
  });
  $('r-pv-strong').textContent = analysis.strongest.name;

  $('r-correct').innerHTML = `${result.correct} <small>/ ${total}</small>`;
  $('r-accuracy').textContent = `${pct(result.correct, total)}%`;
  $('r-time').textContent = fmtDuration(totalSeconds);
  $('r-avg').textContent = fmtDuration(totalSeconds / total);

  // Skills (fixed display order)
  const order = ['grammar', 'vocabulary', 'structure', 'reading'];
  const orderedSkills = order
    .map(k => analysis.skills.find(s => s.key === k))
    .filter(Boolean);
  $('r-skills').innerHTML = orderedSkills.map(skillCard).join('');
  renderRadarBox(
    'r-radar-box',
    orderedSkills.map(s => ({ label: s.name, pct: pct(s.correct, s.total) })),
    'Reading 4スキルの正答率バランス'
  );

  // Timing
  const t = analysis.timing;
  const timingPct = [25, 50, 75, 100][t.level];
  $('r-timing').innerHTML = `
    <div class="bar-row ${t.level <= 1 ? 'is-low' : ''}">
      <div class="top"><span>時間配分</span><b>${t.label}</b></div>
      <div class="bar"><i style="width:${timingPct}%"></i></div>
      <p style="margin-top:8px;font-size:14px;color:var(--ink-2)">${t.note}</p>
      <p style="margin-top:6px;font-size:12.5px;color:var(--ink-secondary)">設問を表示していた時間：<b>${fmtDuration(readingSeconds)}</b>（スコア予測・ペース判定に使用） ／ 診断全体の経過時間：<b>${fmtDuration(wallSeconds)}</b></p>
    </div>
    ${analysis.parts.map(p => `
    <div class="bar-row">
      <div class="top"><span>Part ${p.part} 平均<span class="sub">目安 ${p.benchmark}秒</span></span><b>${Math.round(p.avg)}秒</b></div>
      <div class="bar"><i style="width:${clamp((p.benchmark / Math.max(p.avg, 1)) * 100, 5, 100)}%"></i></div>
    </div>`).join('')}
  `;

  // Insights
  $('r-strong').textContent = analysis.strongest.name;
  $('r-strong-d').textContent = `正答率${pct(analysis.strongest.correct, analysis.strongest.total)}%（${analysis.strongest.total}問中${analysis.strongest.correct}問）。時間を計った演習で、この精度を保ちましょう。`;
  $('r-weak').textContent = analysis.weakest.name;
  $('r-weak-d').textContent = `正答率${pct(analysis.weakest.correct, analysis.weakest.total)}%（${analysis.weakest.total}問中${analysis.weakest.correct}問）。ここを伸ばすとスコアが最も上がりやすい分野です。`;
  if ($('btn-r-weak-skill')) {
    $('btn-r-weak-skill').dataset.skillKey = analysis.weakest.key;
    $('btn-r-weak-skill').textContent = `「${analysis.weakest.name}」だけ10問特訓する →`;
  }
  const perfectSection = result.correct === total;
  $('r-weak').parentElement.querySelector('.k').textContent = perfectSection ? '次の練習' : '優先して対策';
  if (perfectSection) {
    $('r-weak').textContent = '全問正解';
    $('r-weak-d').textContent = '別の問題でも同じ精度を保てるか試しましょう。';
    $('btn-r-weak-skill').textContent = '「' + analysis.weakest.name + '」をもう一度練習';
  }

  $('material-choice').hidden = true;
  // Recommendation: recomputed from this session's score and weakest skill.
  renderRecommendationCard(
    getStudyMaterial(result.score, analysis.weakest.key),
    result.score,
    { sectionLabel:'Reading', entryPrefix:'res-mat', priorityLabels:SKILL_PRIORITY_LABELS, perfect: result.correct === total }
  );
  state.materialReturnScreen = 'results';

  // Review entry point: offered when there are wrong OR flagged questions.
  const wrong = result.correct < total;
  $('r-perfect').hidden = wrong;
  if ($('r-quick-summary')) {
    $('r-quick-summary').textContent = `${total}問中${result.correct}問正解（正答率${pct(result.correct, total)}%）` + (!wrong ? ' · 全問正解' : '');
  }
  const reviewableCount = buildReviewItems().length;
  configureDiagnosticRetry($('btn-review-retry'));
  $('btn-review').hidden = reviewableCount === 0;
  $('btn-m-review').hidden = reviewableCount === 0;
  $('btn-m-review').textContent = '誤答・迷った問題を復習（' + reviewableCount + '問）';
  $('m-perfect').hidden = wrong;
  if (typeof renderDiagnosticChallengeVs === 'function') {
    renderDiagnosticChallengeVs('res-vs-card', result.score, 495, totalSeconds);
  }

  $('r-priority').textContent = analysis.priority.title;
  $('r-priority-d').textContent = analysis.priority.detail;
  updateWeakPartCard('res', analysis.parts);
  goalCoachContexts.res = {
    score: result.score,
    maxScore: 495,
    sectionLabel: 'Reading',
    total,
    parts: analysis.parts
  };
  updateGoalCoachCard('res', goalCoachContexts.res);
}

/* =====================================================================
   STUDY MATERIAL RECOMMENDATION — 1. SCORE BAND CONFIG
   ---------------------------------------------------------------------
   Bands are on the Reading scale (5-495) only, never the 990 total.
   Edit the boundaries here; nothing else depends on the numbers.
   ===================================================================== */

const SCORE_BANDS = [
  { key: 'beginner',     min: 5,   max: 295, label: '5–295' },
  { key: 'intermediate', min: 300, max: 395, label: '300–395' },
  { key: 'advanced',     min: 400, max: 445, label: '400–445' },
  { key: 'elite',        min: 450, max: 495, label: '450–495' }
];

/* Which Part(s) the weakest skill mostly shows up in — display only. */
const SKILL_PRIORITY_LABELS = {
  grammar:    'Part 5 / 文法',
  vocabulary: 'Part 5・7 / 語彙',
  structure:  'Part 5 / 文構造',
  reading:    'Part 7 / 読解'
};

const LISTENING_SKILL_PRIORITY_LABELS = {
  photo:        'Part 1 / 写真描写',
  response:     'Part 2 / 応答',
  conversation: 'Part 3 / 会話理解',
  talk:         'Part 4 / 説明文理解'
};

/* =====================================================================
   STUDY MATERIAL RECOMMENDATION — 2. MATERIAL DATA
   ---------------------------------------------------------------------
   A 4 x 4 matrix: scoreBand -> weakestSkill -> material.
   Titles are PLACEHOLDERS. To publish a real book later, edit only this
   object: set title/description, add `image` (cover URL), add `url`, and
   flip `affiliateEnabled` to true. No other code needs to change —
   the card already renders covers, links and the affiliate disclosure.
   ===================================================================== */

const STUDY_MATERIALS = {
  beginner: {
    grammar: {
      category: '文法 · 基礎レベル', title: '基礎文法対策教材',
      description: '時制・品詞・前置詞など、Part 5 で問われる文法項目を基礎から確認できる教材です。',
      reason: 'まずは基本の文法ルールを固めることがReading全体の底上げにつながるため、基礎項目を一通り押さえる教材から取り組む価値があります。',
      image: '', url: '', affiliateEnabled: false
    },
    vocabulary: {
      category: '語彙 · 基礎レベル', title: '基礎語彙教材',
      description: 'TOEIC に頻出する基本語の意味と使い方をまとめた教材です。',
      reason: '語彙の土台が不足していると読解全体に影響するため、まずは基本語を確実に覚える教材から始めるのがおすすめです。',
      image: '', url: '', affiliateEnabled: false
    },
    structure: {
      category: '文構造 · 基礎レベル', title: '英文構造の基礎教材',
      description: '主語・動詞・修飾関係など、英文の組み立て方を基礎から確認できる教材です。',
      reason: '文の構造がつかめると文法問題も読解も安定するため、基礎的な構文把握の練習から取り組むのがおすすめです。',
      image: '', url: '', affiliateEnabled: false
    },
    reading: {
      category: '読解 · 基礎レベル', title: '基礎読解教材',
      description: '短めの英文で、必要な情報を探す読み方を練習できる教材です。',
      reason: 'まとまった英文に慣れることが先決なので、短い文書から情報を探す練習を重ねる教材がおすすめです。',
      image: '', url: '', affiliateEnabled: false
    }
  },
  intermediate: {
    grammar: {
      category: '文法 · 標準レベル', title: 'Part 5 文法強化教材',
      description: 'Part 5 の頻出パターンを演習形式で反復できる教材です。',
      reason: '基本は身についてきているため、出題パターンを反復して判断の速さと精度を上げる学習を優先すると効果的です。',
      image: '', url: '', affiliateEnabled: false
    },
    vocabulary: {
      category: '語彙 · 標準レベル', title: 'TOEIC頻出語彙教材',
      description: 'ビジネス文書で頻出する語彙とコロケーションをまとめた教材です。',
      reason: '職場で使われる頻出語を増やすと Part 5 と Part 7 の両方で効果が出やすいため、優先して取り組むと効果的です。',
      image: '', url: '', affiliateEnabled: false
    },
    structure: {
      category: '文構造 · 標準レベル', title: 'Part 5 文構造対策教材',
      description: '接続詞・前置詞・関係詞の使い分けを演習できる教材です。',
      reason: '前置詞と接続詞の判別など、構造を問う問題を重点的に演習すると得点が安定しやすく、優先すると効果的です。',
      image: '', url: '', affiliateEnabled: false
    },
    reading: {
      category: '読解 · 標準レベル', title: 'Part 7 読解強化教材',
      description: 'メール・告知・記事など、Part 7 形式の文書を扱う教材です。',
      reason: '400点台を目指すうえでは、Part 7 の情報検索と言い換えの処理を優先して対策すると効果的です。',
      image: '', url: '', affiliateEnabled: false
    }
  },
  advanced: {
    grammar: {
      category: '文法 · 上級レベル', title: '高得点向け文法演習教材',
      description: '紛らわしい選択肢を含む文法問題を集中的に演習できる教材です。',
      reason: '高得点帯では取りこぼしが差になるため、判断に迷いやすい項目を集中的に演習する教材と相性があります。',
      image: '', url: '', affiliateEnabled: false
    },
    vocabulary: {
      category: '語彙 · 上級レベル', title: '高得点向け語彙教材',
      description: '言い換え表現や、意味の近い語の使い分けを扱う語彙教材です。',
      reason: '高得点帯では似た意味の語の使い分けや言い換えの理解が差になるため、語彙の精度を高める教材と相性があります。',
      image: '', url: '', affiliateEnabled: false
    },
    structure: {
      category: '文構造 · 上級レベル', title: '高度な文構造・構文対策教材',
      description: '複雑な修飾関係を含む構文を扱う教材です。',
      reason: '高得点帯では長く複雑な文の処理速度が課題になりやすいため、構文を素早く把握する演習と相性があります。',
      image: '', url: '', affiliateEnabled: false
    },
    reading: {
      category: '読解 · 上級レベル', title: 'Part 7 高得点対策教材',
      description: '推論問題や複数文書問題を中心に扱う教材です。',
      reason: '高得点帯では推論問題と複数文書問題が壁になりやすいため、設問タイプ別に演習できる教材と相性があります。',
      image: '', url: '', affiliateEnabled: false
    }
  },
  elite: {
    grammar: {
      category: '文法 · 最上級レベル', title: '満点帯向け文法・難問対策教材',
      description: '難問や例外的な用法を扱う文法教材です。',
      reason: '基礎学習よりも、Part 5 の難問や細かな文法判断の精度を高める学習に取り組む価値があります。',
      image: '', url: '', affiliateEnabled: false
    },
    vocabulary: {
      category: '語彙 · 最上級レベル', title: '上級語彙・表現対策教材',
      description: '出題頻度の低い語や慣用表現まで扱う上級語彙教材です。',
      reason: '基本語はすでに定着しているため、頻度の低い語や表現まで範囲を広げる学習に取り組む価値があります。',
      image: '', url: '', affiliateEnabled: false
    },
    structure: {
      category: '文構造 · 最上級レベル', title: '難問構文対策教材',
      description: '判断が難しい構文や、例外的な語順を扱う教材です。',
      reason: '一般的な構文はすでに処理できているため、判断が割れる難問に絞った演習に取り組む価値があります。',
      image: '', url: '', affiliateEnabled: false
    },
    reading: {
      category: '読解 · 最上級レベル', title: 'Part 7 満点帯・時間短縮対策教材',
      description: '本番より速いペースで解き切る訓練を想定した読解教材です。',
      reason: '正確さは十分なため、読む速度と処理の安定性を高める時間制限つきの演習に取り組む価値があります。',
      image: '', url: '', affiliateEnabled: false
    }
  }
};

/* Listening版もReading版と同じ差し替え形式。
   後から各枠の title / description / image / url を実在教材へ変更し、
   Amazonアソシエイトを使う枠だけ affiliateEnabled を true にする。 */
const LISTENING_STUDY_MATERIALS = {
  beginner: {
    photo: { category:'Part 1 · 基礎レベル', title:'写真描写・基礎対策教材', description:'人物の動作、物の位置、現在進行形を音と写真で結びつける基礎教材です。', reason:'まずは写真で頻出する動作と位置表現を、音を聞いた瞬間にイメージできる状態にすることが効果的です。', image:'', url:'', affiliateEnabled:false },
    response: { category:'Part 2 · 基礎レベル', title:'応答問題・基礎対策教材', description:'疑問詞と基本的な応答パターンを短い音声で反復する教材です。', reason:'質問の最初の語を聞き取り、答えにならない選択肢を外す基礎練習から始めるのがおすすめです。', image:'', url:'', affiliateEnabled:false },
    conversation: { category:'Part 3 · 基礎レベル', title:'会話問題・基礎対策教材', description:'短い会話から目的・場所・次の行動をつかむ教材です。', reason:'一語ずつ訳すより、誰が何のために話しているかを捉える練習を優先すると伸びやすい状態です。', image:'', url:'', affiliateEnabled:false },
    talk: { category:'Part 4 · 基礎レベル', title:'説明文問題・基礎対策教材', description:'案内やアナウンスの定番構成と頻出表現を学べる教材です。', reason:'冒頭の目的と日時・場所などの情報語を拾う基礎練習から取り組むのがおすすめです。', image:'', url:'', affiliateEnabled:false }
  },
  intermediate: {
    photo: { category:'Part 1 · 標準レベル', title:'写真描写・頻出表現教材', description:'紛らわしい動作、状態、位置表現を聞き分ける標準レベルの教材です。', reason:'基本表現は身についてきているため、似た動詞や受け身表現の聞き分けを増やすと得点が安定します。', image:'', url:'', affiliateEnabled:false },
    response: { category:'Part 2 · 標準レベル', title:'応答パターン強化教材', description:'間接応答や提案・依頼への自然な返答を集中的に扱う教材です。', reason:'直接的な返答だけでなく、理由説明や婉曲な応答のパターンを増やす学習が効果的です。', image:'', url:'', affiliateEnabled:false },
    conversation: { category:'Part 3 · 標準レベル', title:'Part 3 会話問題演習教材', description:'設問先読みと、目的・問題・次の行動を追う練習ができる教材です。', reason:'設問のキーワードを先に確認し、必要な情報へ注意を向ける演習を重ねると効果的です。', image:'', url:'', affiliateEnabled:false },
    talk: { category:'Part 4 · 標準レベル', title:'Part 4 説明文演習教材', description:'広告・留守番電話・社内放送などを形式別に演習できる教材です。', reason:'音声の種類ごとの構成を覚え、変更点や理由を意識して聞く練習が効果的です。', image:'', url:'', affiliateEnabled:false }
  },
  advanced: {
    photo: { category:'Part 1 · 上級レベル', title:'写真描写・難問対策教材', description:'細かな位置関係や状態を表す上級表現まで扱う教材です。', reason:'高得点帯では細かな語彙差が失点につながるため、難しい描写表現を集中的に補強すると相性があります。', image:'', url:'', affiliateEnabled:false },
    response: { category:'Part 2 · 上級レベル', title:'Part 2 ひっかけ対策教材', description:'間接応答、否定疑問、紛らわしい音を含む問題を扱う教材です。', reason:'質問文と同じ単語を含む誤答に引っ張られず、会話として自然かを瞬時に判断する演習が必要です。', image:'', url:'', affiliateEnabled:false },
    conversation: { category:'Part 3 · 上級レベル', title:'Part 3 高得点対策教材', description:'意図問題や図表問題を含む会話セットを本番速度で演習する教材です。', reason:'細部だけでなく話者の意図と会話全体の流れを同時に追う上級演習と相性があります。', image:'', url:'', affiliateEnabled:false },
    talk: { category:'Part 4 · 上級レベル', title:'Part 4 高得点対策教材', description:'情報量の多い説明文と意図問題を集中的に扱う教材です。', reason:'複数の情報を保持しながら設問の根拠を拾う、本番形式の反復演習が効果的です。', image:'', url:'', affiliateEnabled:false }
  },
  elite: {
    photo: { category:'Part 1 · 最上級レベル', title:'Part 1 満点維持教材', description:'低頻度表現と細かな状態描写に絞った最上級教材です。', reason:'基本対策よりも、出題頻度の低い表現による取りこぼしをなくす学習が向いています。', image:'', url:'', affiliateEnabled:false },
    response: { category:'Part 2 · 最上級レベル', title:'Part 2 満点・瞬間判断教材', description:'一度だけの再生で難しい間接応答を即決する訓練教材です。', reason:'理解力は十分なため、迷う時間を減らし一度で判断し切る精度を磨く演習が向いています。', image:'', url:'', affiliateEnabled:false },
    conversation: { category:'Part 3 · 最上級レベル', title:'Part 3 満点・先読み教材', description:'高速な先読みと複数設問の情報保持を鍛える最上級教材です。', reason:'得点をさらに安定させるには、選択肢の先読みと根拠位置の予測を自動化する訓練が有効です。', image:'', url:'', affiliateEnabled:false },
    talk: { category:'Part 4 · 最上級レベル', title:'Part 4 満点・情報保持教材', description:'長めの音声を一度で処理する時間制限つきの最上級教材です。', reason:'正確さは高いため、長い音声でも集中を切らさず情報を保持する実戦演習が適しています。', image:'', url:'', affiliateEnabled:false }
  }
};

/* Real-book catalog. Add Amazon Associates URLs only after approval. */
function realMaterial(section, bandKey, skill, fallback) {
  const map = section === 'listening' ? LISTENING_BOOK_MAP : READING_BOOK_MAP;
  const bookId = map[bandKey] && map[bandKey][skill];
  const book = BOOK_CATALOG[bookId];
  if (!book) return fallback;
  return {
    ...fallback,
    bookId,
    category:`${book.focus} · ${book.level}`,
    title:book.title,
    description:book.description,
    reason:`${fallback.reason} ${book.fit}`,
    image:book.image,
    url:book.url,
    affiliateEnabled:book.affiliateEnabled
  };
}

function getScoreBand(score) {
  const band = SCORE_BANDS.find(b => score >= b.min && score <= b.max);
  // Out-of-range scores clamp to the nearest end rather than failing.
  return band || (score < SCORE_BANDS[0].min ? SCORE_BANDS[0] : SCORE_BANDS[SCORE_BANDS.length - 1]);
}

/**
 * Pick the material for this result. `weakestSkill` comes from
 * analysis.weakest (existing tie-breaking: lowest accuracy, then the skill
 * with more questions asked — stable, never random).
 */
function getStudyMaterial(score, weakestSkill) {
  const band = getScoreBand(score);
  const forBand = STUDY_MATERIALS[band.key] || {};
  const fallback = forBand[weakestSkill] || forBand.reading;   // safe fallback
  const material = realMaterial('reading', band.key, weakestSkill, fallback);
  return { band, skill: weakestSkill, material };
}

function getListeningStudyMaterial(score, weakestSkill) {
  const band = getScoreBand(score);
  const forBand = LISTENING_STUDY_MATERIALS[band.key] || {};
  const fallback = forBand[weakestSkill] || forBand.conversation;
  const material = realMaterial('listening', band.key, weakestSkill, fallback);
  return { band, skill: weakestSkill, material };
}

/** Compose the personalised reason from the actual score and weak skill. */
function buildRecommendationReason(score, skill, material, sectionLabel = 'Reading') {
  const skillName = SKILLS[skill] || skill;
  return `予測${sectionLabel}スコアは${score}で、${skillName}分野の正答率が相対的に低い結果でした。${material.reason}`;
}

/* =====================================================================
   STUDY MATERIAL RECOMMENDATION — 4. RENDERING
   ===================================================================== */

function renderRecommendationCard(pick, score, options = {}) {
  const { band, skill, material } = pick;
  const sectionLabel = options.sectionLabel || 'Reading';
  const priorityLabels = options.priorityLabels || SKILL_PRIORITY_LABELS;
  const priorityText = priorityLabels[skill] || SKILLS[skill] || skill;

  $('mat-lede').textContent = `${sectionLabel}の診断結果から選んだ教材`;
  $('rec-score-label').textContent = `予測${sectionLabel}スコア`;
  $('rec-score').textContent = score;
  $('rec-band').textContent = band.label;
  $('rec-priority').textContent = priorityText;

  // Personalize the result-screen entry cards & curating steps with the user's actual diagnosis data
  const entryPrefix = options.entryPrefix || (sectionLabel === 'Listening' ? 'audio-mat' : 'res-mat');
  const tagEl = $(`${entryPrefix}-tag`);
  const titleEl = $(`${entryPrefix}-title`);
  const subEl = $(`${entryPrefix}-sub`);
  if (tagEl) tagEl.textContent = `${sectionLabel} ${score}点 · ${band.label}`;
  if (titleEl) {
    titleEl.textContent = options.perfect
      ? '全問正解のレベルに合う、次の実践教材をピックアップ'
      : `「${priorityText}」を伸ばす1冊をピックアップしました`;
  }
  if (subEl) {
    subEl.textContent = `予測${sectionLabel}スコア（${score}点）と弱点傾向を照合し、今の実力で最も伸びやすい教材を選定しています。`;
  }

  const s1 = $('mat-step-1');
  const s2 = $('mat-step-2');
  const s3 = $('mat-step-3');
  if (s1) s1.textContent = `予測${sectionLabel}スコア（${score}点・${band.label}帯）を照合`;
  if (s2) s2.textContent = `最優先テーマ「${priorityText}」の弱点を分析`;
  if (s3) s3.textContent = `今の実力に最も合う1冊を抽出完了`;

  // Cover: real image when supplied, dimensional miniature book mockup otherwise.
  const coverBadge = escapeHtml((material.category || sectionLabel).split('・')[0].trim());
  $('rec-cover').innerHTML = material.image
    ? `<img src="${escapeHtml(material.image)}" alt="" width="120" height="170" loading="lazy" decoding="async">`
    : `<div class="rec-book-mock" data-section="${sectionLabel === 'Listening' ? 'listening' : 'reading'}"><span class="rec-book-mock__spine"></span><span class="rec-book-mock__badge">${coverBadge}</span><span class="rec-book-mock__icon"><svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H19"/></svg></span><span class="rec-book-mock__band">${escapeHtml(band.label)}</span></div>`;

  $('recommended-book-guide').hidden = !material.bookId;
  $('recommended-book-guide').href = material.bookId ? '/books/#book-' + material.bookId : '/books/';
  $('rec-cat').textContent = material.category;
  $('rec-title').textContent = material.title;
  $('rec-desc').textContent = material.description;
  $('rec-reason').textContent = options.perfect ? sectionLabel + 'は全問正解でした。次は時間を計って、新しい問題でも正確に解けるか試しましょう。' : buildRecommendationReason(score, skill, material, sectionLabel);

  // Link: when a direct URL exists show the Amazon button; otherwise guide to /books/.
  const btn = $('btn-rec');
  const hasUrl = !!material.url;
  btn.disabled = !hasUrl;
  btn.hidden = !hasUrl;
  btn.dataset.url = material.url || '';
  $('rec-note').hidden = hasUrl;

  // Disclosure stays hidden until a displayed material actually uses an
  // affiliate link.
  $('rec-disclosure').hidden = !(hasUrl && material.affiliateEnabled);
}

let matCuratingTimers = [];
function clearMatCuratingTimers() {
  matCuratingTimers.forEach(id => clearTimeout(id));
  matCuratingTimers = [];
}

function openMaterials(returnScreen = currentResultsScreen()) {
  state.materialReturnScreen = returnScreen;
  clearMatCuratingTimers();
  showScreen('materials');

  const curating = $('mat-curating');
  const result = $('rec-result');
  const fill = $('mat-curating-fill');
  const steps = curating ? [...curating.querySelectorAll('.mat-curating__steps li')] : [];
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!curating || !result || reducedMotion) {
    if (curating) curating.hidden = true;
    if (result) {
      result.hidden = false;
      result.classList.add('is-revealed');
    }
    return;
  }

  result.hidden = true;
  result.classList.remove('is-revealed');
  curating.hidden = false;
  curating.classList.remove('is-done');
  steps.forEach(li => li.classList.remove('is-active', 'is-done'));
  if (fill) {
    fill.style.transition = 'none';
    fill.style.width = '8%';
    void fill.offsetWidth;
    fill.style.transition = 'width 1.05s cubic-bezier(0.22, 1, 0.36, 1)';
    fill.style.width = '100%';
  }

  const scheduleStep = (idx, delay) => {
    matCuratingTimers.push(setTimeout(() => {
      if (idx > 0 && steps[idx - 1]) {
        steps[idx - 1].classList.remove('is-active');
        steps[idx - 1].classList.add('is-done');
      }
      if (steps[idx]) steps[idx].classList.add('is-active');
    }, delay));
  };

  scheduleStep(0, 60);
  scheduleStep(1, 380);
  scheduleStep(2, 720);

  matCuratingTimers.push(setTimeout(() => {
    if (steps[2]) {
      steps[2].classList.remove('is-active');
      steps[2].classList.add('is-done');
    }
    curating.classList.add('is-done');
  }, 1020));

  matCuratingTimers.push(setTimeout(() => {
    curating.hidden = true;
    result.hidden = false;
    requestAnimationFrame(() => result.classList.add('is-revealed'));
  }, 1220));
}

/* =====================================================================
   REVIEW: incorrect answers from the completed session
   ---------------------------------------------------------------------
   Reads only from state.questions / state.responses, so the review always
   reflects the exact 20-question form the user just finished. It never
   touches the pool, never re-selects, and never recalculates the score.
   ===================================================================== */

function buildReviewItems() {
  return state.questions
    .map((q, i) => ({
      question: q,
      position: i + 1,
      response: state.responses[i],
      flagged: Boolean(state.flaggedInSession && state.flaggedInSession.has(q.id))
    }))
    .filter(item => item.response.choice !== item.question.answer || item.flagged);
}

function configureDiagnosticRetry(button) {
  const groups = new Map();
  state.questions.forEach((question, index) => {
    const response = state.responses[index];
    if (response.choice == null || response.skipped || response.choice === question.answer) return;
    if (!groups.has(question.part)) groups.set(question.part, []);
    groups.get(question.part).push(question);
  });
  const questions = [...groups.values()].sort((a, b) => b.length - a.length)[0];
  button.hidden = !questions;
  button.onclick = null;
  if (!questions) return;
  button.textContent = `Part ${questions[0].part}の誤答${questions.length}問を解き直す`;
  button.onclick = () => {
    const mode = state.isQuick ? 'quick' : state.assessmentMode;
    const retryDiagnosticMode = state.diagnosticStages && !state.developerSkipped ? mode : null;
    trackDiagnosticStage('review_start');
    trackDiagnosticStage('retry_start');
    const retryOrigin = { savedState: { ...state }, screen: currentResultsScreen(), button };
    beginTest(questions, 'weak', 'weak', { retryDiagnosticMode, retryOrigin });
  };
}

function openReview() {
  state.reviewItems = buildReviewItems();
  if (!state.reviewItems.length) return;
  if (needsDetails(state.reviewItems)) {
    return prepareDetails(state.reviewItems, openReview, {
      label: '解説・和訳データを読み込んでいます…',
      slowLabel: '解説・和訳データを読み込んでいます…（通信環境により数秒かかります）'
    });
  }
  state.reviewIndex = 0;
  renderReviewItem();
  showScreen('review');
  trackDiagnosticStage('review_start');
  trackDiagnosticStage('explanation_open');
}

/* =====================================================================
   REVIEW: Japanese translation panel
   ---------------------------------------------------------------------
   Reads QUESTION_TRANSLATIONS / PASSAGE_TRANSLATIONS only. Rendering is
   kept separate from the data so a single translation can be corrected in
   the maps above without touching this code.
   ===================================================================== */

const TR_MISSING = '日本語訳は準備中です。';

/** Same blank renumbering the English passage uses, applied to the translation. */
function translateBlanks(text, passageId) {
  const map = displayBlankMap(passageId);
  return escapeHtml(text).replace(/\[(\d+)\]/g, (m, num) =>
    `<span class="blank">（${map[num] || num}）＿＿＿＿</span>`);
}

/** Build the translated passage (all sections, original order). */
function passageTranslationHtml(q) {
  const tr = PASSAGE_TRANSLATIONS[q.passageId];
  if (!tr || !tr.sections || !tr.sections.length) return `<p class="tr-missing">${TR_MISSING}</p>`;
  return `<div class="tr-passage">${tr.sections.map(sec => `<div class="sec">` +
    `<div class="hdr">${escapeHtml(sec.header)}</div>` +
    translateBlanks(sec.body, q.passageId) + `</div>`).join('')}</div>`;
}

/** Compose the panel for one reviewed question: passage, question, choices. */
function buildTranslationPanel(q) {
  const tr = QUESTION_TRANSLATIONS[q.id];
  const blocks = ['<h3>日本語訳</h3>'];

  if (questionSection(q) === 'listening') {
    const audio = LISTENING_AUDIO[q.audioId];
    const transcript = audio && audio.jaSegments
      ? audio.jaSegments.map(line => `<p class="tr-text">${escapeHtml(line)}</p>`).join('')
      : `<p class="tr-missing">${TR_MISSING}</p>`;
    blocks.push(`<div class="tr-block"><p class="k">音声内容</p>${transcript}</div>`);
  }

  if (q.passageId) {
    blocks.push(`<div class="tr-block"><p class="k">本文</p>${passageTranslationHtml(q)}</div>`);
  }

  const qText = tr && tr.text
    ? `<p class="tr-text">${escapeHtml(displayedTranslationText(q, tr.text))}</p>`
    : `<p class="tr-missing">${TR_MISSING}</p>`;
  blocks.push(`<div class="tr-block"><p class="k">問題文</p>${qText}</div>`);

  const list = q.choices.map((c, i) => {
    const jp = tr && tr.choices && tr.choices[i];
    return `<div class="tr-choice"><span class="l">${LETTERS[i]}.</span><span>${escapeHtml(jp || TR_MISSING)}</span></div>`;
  }).join('');
  blocks.push(`<div class="tr-block"><p class="k">選択肢</p><div class="tr-choices">${list}</div></div>`);

  const answerLetter = LETTERS[q.answer];
  const answerText = q.choices[q.answer];
  const explanation = QUESTION_EXPLANATIONS[q.id]
    || `${FOCUS_LABELS[q.focus] || q.focus}の知識と文脈から判断します。`;
  blocks.push(`<div class="explain-box"><div class="explain-head"><span class="explain-avatar" aria-hidden="true"><img src="img/owl-violet.png" alt="" width="221" height="320" loading="lazy"></span><div class="explain-head-copy"><p class="k">ポイント解説</p><p class="answer">正解 ${answerLetter}：${escapeHtml(answerText)}</p></div></div>` +
    `<p class="reason">${escapeHtml(explanation)}</p></div>`);

  return blocks.join('');
}

/** Closed by default, and reset to closed whenever a new question is shown. */
function closeTranslation() {
  const btn = $('btn-tr'), panel = $('tr-panel');
  panel.hidden = true;
  panel.classList.remove('is-anim');
  panel.innerHTML = '';
  btn.setAttribute('aria-expanded', 'false');
  btn.textContent = '日本語訳・解説を見る';
}

function toggleTranslation() {
  const btn = $('btn-tr'), panel = $('tr-panel');
  if (btn.getAttribute('aria-expanded') === 'true') { closeTranslation(); return; }
  const item = state.reviewItems[state.reviewIndex];
  if (!item) return;
  panel.innerHTML = buildTranslationPanel(item.question);
  panel.hidden = false;
  const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (!reduceMotion) {
    panel.classList.remove('is-anim');
    void panel.offsetWidth;          // restart the expand animation
    panel.classList.add('is-anim');
  }
  btn.setAttribute('aria-expanded', 'true');
  btn.textContent = '日本語訳・解説を閉じる';
}

function renderReviewItem() {
  const items = state.reviewItems;
  const item = items[state.reviewIndex];
  if (!item) return;
  const q = item.question;
  const chosen = item.response.choice;

  stopSpeech();
  $('rv-count').textContent = `${state.reviewIndex + 1} / ${items.length}問`;
  $('rv-qno').textContent = `Q${item.position}`;
  $('rv-part').innerHTML = `Part ${q.part} <small>· ${PART_NAMES[q.part]}</small>` +
    (item.flagged && chosen === q.answer ? ' <small style="color:var(--ink-amber)">· 迷った正解</small>' : '');
  if (typeof syncReviewFlagButton === 'function') syncReviewFlagButton(q);
  if ($('rv-audio-bar')) $('rv-audio-bar').hidden = questionSection(q) !== 'listening';
  if (typeof renderShadowingGym === 'function') renderShadowingGym('rv-shadow-gym', q);
  $('btn-rv-back').textContent = state.mode === 'weak' ? '← 復習結果' : '← 診断結果';

  renderPassageInto($('rv-passage'), q);
  $('rv-text').innerHTML = escapeHtml(displayedQuestionText(q)).replace(/___/g, '<span class="gap" aria-label="空欄"></span>');

  const box = $('rv-choices');
  box.innerHTML = '';
  q.choices.forEach((c, i) => {
    const isChosen = i === chosen;
    const isAnswer = i === q.answer;
    const row = document.createElement('div');
    row.className = `choice ${isChosen ? 'is-chosen' : ''} ${isAnswer ? 'is-answer' : ''}`;
    let tag = '';
    if (isChosen) tag = '<span class="rv-tag rv-tag--chosen">あなたの回答</span>';
    else if (isAnswer) tag = '<span class="rv-tag rv-tag--answer">正解</span>';
    row.innerHTML = `<span class="key" aria-hidden="true">${LETTERS[i]}</span><span>${escapeHtml(c)}</span>${tag}`;
    box.appendChild(row);
  });

  const focus = FOCUS_LABELS[q.focus] || q.focus;
  $('rv-meta').textContent =
    `スキル: ${SKILLS[q.skill] || q.skill} · 出題ポイント: ${focus} · 回答時間: ${fmtDuration(item.response.seconds)}`;

  closeTranslation();   // each question starts with its translation closed

  const isFirst = state.reviewIndex === 0;
  const isLast = state.reviewIndex === items.length - 1;
  $('btn-rv-prev').disabled = isFirst;
  $('btn-rv-next').textContent = isLast
    ? (state.mode === 'weak' ? '復習結果に戻る' : '診断結果に戻る')
    : '次の問題';
  window.scrollTo(0, 0);
}

function currentResultsScreen() {
  if (state.mode === 'weak') return 'weak-results';
  return state.assessmentMode === 'reading' ? 'results' : 'audio-results';
}

function moveReview(step) {
  const next = state.reviewIndex + step;
  if (next < 0) return;
  if (next >= state.reviewItems.length) {
    showScreen(currentResultsScreen());
    return;
  }
  state.reviewIndex = next;
  renderReviewItem();
}

function returnHome() {
  clearInterval(state.timerId);
  if (typeof clearSprintTimer === 'function') clearSprintTimer();
  stopSpeech();
  refreshHomeLearning();
  showScreen('home');
}

let exitReturnFocus = null;

function abortTestToHome() {
  pauseQuestionActiveClock();
  exitReturnFocus = document.activeElement;
  const canSave = state.mode === 'diagnostic';
  if ($('exit-dialog-title')) $('exit-dialog-title').textContent = '診断を中断しますか？';
  if ($('exit-save-error')) {
    $('exit-save-error').textContent = '';
    $('exit-save-error').hidden = true;
  }
  if ($('btn-exit-retry')) $('btn-exit-retry').hidden = true;
  if ($('btn-exit-save')) $('btn-exit-save').hidden = !canSave;
  if ($('exit-dialog-desc')) {
    $('exit-dialog-desc').textContent = canSave
      ? `現在の選択と「迷った」印も保存します（${formatSessionExpiryDate(Date.now())}）。一時保存してあとで続きから再開するか、破棄してホームへ戻れます。`
      : 'ここまでの回答を破棄してホームに戻ってもよろしいですか？';
  }
  $('exit-dialog').hidden = false;
  syncModalBackdropState();
  $('exit-dialog-card').focus();
}

function closeExitDialog() {
  if ($('exit-save-error')) {
    $('exit-save-error').textContent = '';
    $('exit-save-error').hidden = true;
  }
  if ($('btn-exit-retry')) $('btn-exit-retry').hidden = true;
  if ($('exit-dialog-title')) $('exit-dialog-title').textContent = '診断を中断しますか？';
  $('exit-dialog').hidden = true;
  syncModalBackdropState();
  startQuestionActiveClock();
  if (exitReturnFocus && typeof exitReturnFocus.focus === 'function') exitReturnFocus.focus();
  exitReturnFocus = null;
}

function saveAndExitToHome() {
  const scr = $('section-transition').classList.contains('is-active') ? 'section-transition' : 'test';
  const ok = saveActiveSession(scr);
  if (!ok) {
    if ($('exit-dialog-title')) $('exit-dialog-title').textContent = 'この端末に保存できませんでした';
    if ($('exit-save-error')) {
      $('exit-save-error').textContent = 'この端末に保存できませんでした。ブラウザの保存容量不足やプライベートモード制限の可能性があります。選んだ回答は残っていますので、このまま診断を続けるか、不要なデータを整理してから再試行してください。';
      $('exit-save-error').hidden = false;
    }
    if ($('btn-exit-save')) $('btn-exit-save').hidden = true;
    if ($('btn-exit-retry')) $('btn-exit-retry').hidden = false;
    $('exit-dialog').hidden = false;
    syncModalBackdropState();
    if ($('btn-exit-cancel')) $('btn-exit-cancel').focus();
    return false;
  }
  closeExitDialog();
  clearInterval(state.timerId);
  stopSpeech();
  refreshHomeLearning();
  showScreen('home');
  const latestSaved = getValidSavedSession();
  showSessionSaveToast(`途中まで保存しました（${formatSessionExpiryDate(latestSaved ? latestSaved.savedAt : Date.now())}）`);
  return true;
}

function confirmAbortToHome() {
  closeExitDialog();
  if (state.mode === 'diagnostic') clearActiveSession();
  clearContentRoute();
  clearInterval(state.timerId);
  if (typeof clearSprintTimer === 'function') clearSprintTimer();
  stopSpeech();
  state.questions = [];
  state.responses = [];
  state.selected = null;
  state.index = 0;
  refreshHomeLearning();
  showScreen('home');
}

/* =====================================================================
   就活スコア参照 — 表示ロジック
   ---------------------------------------------------------------------
   直近の診断結果（履歴の先頭）だけを読む。スコアの再計算はしない。
   Reading単独の結果は5〜495のスケールなので、990点満点の水準とは
   直接比較せず、差分を出さない。
   ===================================================================== */

function latestResult() {
  return getHistory()[0] || null;
}

function renderIndustryButtons() {
  const saved = readStored(STORAGE_KEYS.career, null);
  const box = $('career-industries');
  box.innerHTML = '';
  INDUSTRY_REFERENCE.forEach(ind => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `ind-btn ${ind.wide ? 'is-wide' : ''} ${saved === ind.key ? 'is-on' : ''}`;
    b.textContent = ind.label;
    b.addEventListener('click', () => selectIndustry(ind.key));
    box.appendChild(b);
  });
}

/* 業界選択はステップにする。選ぶ前は数値を出さず、選んだら一覧を畳む。 */
function showIndustryPicker() {
  $('career-industries').hidden = false;
  $('career-chosen').hidden = true;
  $('career-panel').hidden = true;
  $('career-step').hidden = true;
  $('career-title').textContent = 'このスコア、就活ではどう？';
  $('career-lede').hidden = false;
}

function selectIndustry(key) {
  const ind = INDUSTRY_REFERENCE.find(i => i.key === key);
  if (!ind) return;
  writeStored(STORAGE_KEYS.career, key);
  cloudSaveLearningState();
  $('career-industries').hidden = true;
  $('career-lede').hidden = true;
  $('career-chosen').hidden = false;
  $('career-chosen-name').textContent = ind.label;
  $('career-step').hidden = false;
  renderCareerPanel(key);
}

/* 業界ごとに変わる部分。ここを先頭に大きく出さないと、選んだ意味が伝わらない。 */
function careerTarget(ind) {
  const r = latestResult();
  if (!ind.common) {
    return {
      k: '目指す水準',
      v: '600 点',
      s: '志望業界が決まっていない段階では、履歴書に書ける水準として600点が一つの目安とされています。'
    };
  }
  const [low, high] = ind.common.range;
  const base = { k: `${ind.label}で語られる目安`, v: `${low} – ${high} 点` };
  if (!r) return Object.assign(base, { s: '診断を受けると、現在地との差が表示されます。' });
  if (r.mode === 'reading' || r.maxScore === 495) {
    return Object.assign(base, {
      s: `今回の結果は Reading のみ（予測 ${r.score} / 495）です。上の水準は TOEIC L&R の総合スコアなので、直接は比較できません。Listening を受けると総合スコアが分かります。`
    });
  }
  const diff = low - r.score;
  return Object.assign(base, {
    s: diff > 0
      ? `予測 総合 ${r.score} 点。目安の下限まで、あと ${diff} 点ほどです。`
      : `予測 総合 ${r.score} 点。目安の範囲に届いています。`
  });
}

function renderCareerPanel(key) {
  const ind = INDUSTRY_REFERENCE.find(i => i.key === key);
  if (!ind) return;
  const t = careerTarget(ind);

  const officialBlock = ind.official.length
    ? ind.official.map(o =>
        `<div class="cr-row"><span class="l">${escapeHtml(o.label)}</span><span class="v">${escapeHtml(o.value)}</span></div>`).join('')
    : '<p class="cr-none">この業界では、応募要件としてスコアを公表している企業を確認できませんでした。</p>';

  const surveyRows = CAREER_SURVEY.rows.map(r =>
    `<div class="cr-row"><span class="l">${escapeHtml(r.label)}</span><span class="v">${escapeHtml(r.value)}</span></div>`).join('');

  const commonBlock = ind.common
    ? `<div class="cr-row"><span class="l">${escapeHtml(ind.label)}志望者について語られる水準</span>` +
      `<span class="v">${ind.common.range[0]} – ${ind.common.range[1]}</span></div>` +
      `<p class="cr-src">${COMMON_BASIS}</p>`
    : `<div class="cr-row"><span class="l">履歴書に書ける水準として語られる目安</span><span class="v">600</span></div>` +
      `<p class="cr-src">${COMMON_BASIS}</p>`;

  $('career-panel').innerHTML = `
    <div class="cr-target">
      <p class="k">${escapeHtml(t.k)}</p>
      <p class="v">${escapeHtml(t.v)}</p>
      <p class="s">${escapeHtml(t.s)}</p>
    </div>
    <div class="cr-card">
      <p class="t is-fact">公表されている応募要件</p>
      ${officialBlock}
    </div>
    <div class="cr-card">
      <p class="t is-fact">調査データ（業界共通）</p>
      ${surveyRows}
      <p class="cr-src">この4つは業界別ではなく、全業種を対象にした調査の数値です。<br>
        ${escapeHtml(CAREER_SURVEY.adoption)}<br>
        出典：${escapeHtml(CAREER_SURVEY.source)}・${escapeHtml(CAREER_SURVEY.checkedOn)}<br>
        <a href="${CAREER_SURVEY.url}" target="_blank" rel="noopener">出典ページを開く</a></p>
    </div>
    <div class="cr-card">
      <p class="t is-common">一般に言われている目安</p>
      ${commonBlock}
    </div>
    <p class="cr-note">${escapeHtml(CAREER_SAFETY_NOTE)}</p>
  `;
  $('career-panel').hidden = false;
}

function openCareer(returnScreen) {
  state.careerReturn = returnScreen || 'results';
  $('btn-career-back').textContent = returnScreen === 'audio-results' ? '← 診断結果に戻る' : '← 診断結果に戻る';
  renderIndustryButtons();
  const saved = readStored(STORAGE_KEYS.career, null);
  if (saved && INDUSTRY_REFERENCE.some(i => i.key === saved)) selectIndustry(saved);
  else showIndustryPicker();
  showScreen('career');
}


/* Qualification UI: local only, no network calls. */
const QUALIFICATION_KEY = 'lexsophia.qualifications.v1';
const QUALIFICATION_TYPES = ['toeic','eiken','ielts'];
let pendingQualificationStart = null;
let diagnosticQualificationProfile = null;
function openQualificationEntry(start) {
  pendingQualificationStart = start;
  diagnosticQualificationProfile = null;
  const saved = readStored(QUALIFICATION_KEY, null);
  const entries = saved && Array.isArray(saved.qualifications) ? saved.qualifications : [];
  const now = new Date();
  const month = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
  QUALIFICATION_TYPES.forEach(type => {
    const entry = entries.find(q => q && q.type === type);
    $('qual-'+type).checked = !!entry;
    $('qual-'+type+'-fields').hidden = !entry;
    ['score','date'].forEach(field => $('qual-'+type+'-'+field).disabled = !entry);
    $('qual-'+type+'-score').value = entry && entry.score != null ? entry.score : '';
    $('qual-'+type+'-date').max = month;
    $('qual-'+type+'-date').value = entry && entry.examMonth || '';
  });
  $('qual-status').textContent = entries.length ? '前回の入力を表示しています。変更してから診断できます。' : '';
  showScreen('qualification-entry');
  $('qualification-title').focus();
}
function finishQualificationEntry(profile) {
  if (!pendingQualificationStart) return;
  diagnosticQualificationProfile = profile;
  const start = pendingQualificationStart;
  pendingQualificationStart = null;
  start();
}
QUALIFICATION_TYPES.forEach(type => {
  $('qual-'+type).addEventListener('change', () => {
    const checked = $('qual-'+type).checked;
    $('qual-'+type+'-fields').hidden = !checked;
    // Inactive fields must not prevent form submission.
    ['score','date'].forEach(field => $('qual-'+type+'-'+field).disabled = !checked);
  });
});
function submitQualificationEntry(event) {
  if (event) event.preventDefault();
  $('qual-status').textContent = '';
  for (const type of QUALIFICATION_TYPES) {
    if (!$('qual-'+type).checked) continue;
    for (const field of ['score','date']) {
      const input = $('qual-'+type+'-'+field);
      if (!input.checkValidity()) {
        const names = {toeic:'TOEIC L&R', eiken:'英検', ielts:'IELTS'};
        const hint = field === 'date' ? '受験年月を今月以前の年月で入力してください。わからない場合は空欄で進めます。' : type === 'toeic' ? 'スコアは10〜990点の5点刻みで入力してください。' : 'スコアは0〜9の0.5刻みで入力してください。';
        $('qual-status').textContent = names[type]+'：'+hint;
        input.focus();
        return;
      }
    }
  }
  const qualifications = QUALIFICATION_TYPES.filter(type => $('qual-'+type).checked).map(type => ({
    type,
    score: $('qual-'+type+'-score').value === '' ? null : type === 'eiken' ? $('qual-'+type+'-score').value : Number($('qual-'+type+'-score').value),
    examMonth: $('qual-'+type+'-date').value || null
  }));
  if (!qualifications.length) { finishQualificationEntry(null); return; }
  const profile = {schemaVersion:1,source:'self-reported',updatedAt:new Date().toISOString(),qualifications};
  if (!writeStored(QUALIFICATION_KEY,profile)) {
    finishQualificationEntry(null);
    const notice = document.createElement('p');
    notice.className = 'qual-note';
    notice.setAttribute('role','status');
    notice.id = 'qual-save-notice';
    notice.textContent = '端末への保存が許可されていないため、資格情報を保存せずに診断を開始しました。';
    document.getElementById('qual-save-notice')?.remove();
    $('test').querySelector('.wrap').prepend(notice);
    return;
  }
  finishQualificationEntry(profile);
}
$('qual-form').addEventListener('submit', submitQualificationEntry);
$('qual-start').addEventListener('click', submitQualificationEntry);
$('qual-skip').addEventListener('click', () => finishQualificationEntry(null));
$('qual-back').addEventListener('click', () => { pendingQualificationStart=null; showScreen('mode-select'); });
$('qual-delete').addEventListener('click', () => {
  try {
    localStorage.removeItem(QUALIFICATION_KEY);
    const history = getHistory().map(item => { const copy={...item}; delete copy.qualificationProfile; return copy; });
    if (!writeStored(STORAGE_KEYS.history,history)) throw new Error('storage unavailable');
    diagnosticQualificationProfile=null;
    $('qual-form').reset();
    QUALIFICATION_TYPES.forEach(type => { $('qual-'+type+'-fields').hidden=true; ['score','date'].forEach(field => $('qual-'+type+'-'+field).disabled=true); });
    $('qual-status').textContent='このブラウザの資格情報を削除しました。診断履歴に添えた資格情報も削除しました。';
  } catch(e) { $('qual-status').textContent='削除を完了できませんでした。ブラウザのサイトデータ設定をご確認ください。'; }
});


/* Part-specific listening practice. Reuses the existing question/audio bank. */
let listeningPracticePart = 1;
let listeningPracticeChecked = false;
let listeningPracticeSize = 1;
const listeningPracticePrevious = {};
function selectListeningPractice(part, requestedCount = 0, preferred = null) {
  const pool = (part <= 4 ? LISTENING_BANK : QUESTION_BANK).filter(q => q.part === part);
  const seen = new Set(listeningPracticePrevious[part] || []);
  // Keep diagnostic forms independent of personalization. Rank whole practice sets only.
  let groups, count;
  if (part < 3 || part === 5) {
    groups=pool.map(q=>[q]);
    count=requestedCount || (part===1 ? 6 : 10);
  } else {
    if (part<=4) groups=buildAudioSets(pool,part);
    else {
      const passages=new Map();
      for (const q of pool) {
        if (!passages.has(q.passageId)) passages.set(q.passageId,[]);
        passages.get(q.passageId).push(q);
      }
      groups=[...passages.values()];
    }
    count=part===6 && requestedCount===4 ? 1 : 2;
    if (part===7 && requestedCount===6) {
      const triples=groups.filter(g=>g.length===3);
      if (triples.length>=2) groups=triples;
    }
  }
  const fresh=groups.filter(group=>!group.some(q=>seen.has(q.id)));
  const candidates=shuffle(fresh.length>=count?fresh:groups);
  const ranked=ToeicInsights.prioritize(candidates,getWeakRecords(),getHistory(),localDateKey(),preferred);
  const questions=ranked.slice(0,count).flat();
  listeningPracticePrevious[part] = questions.map(q => q.id);
  return questions;
}
function startListeningPractice(part, questions, options = {}) {
  listeningPracticePart = part;
  listeningPracticeChecked = false;
  diagnosticQualificationProfile = null;
  beginTest(questions || selectListeningPractice(part), 'part-practice', part <= 4 ? 'listening' : 'reading', options);
}
function renderQuestion() {
  renderDiagnosticQuestion();
  if (state.mode !== 'part-practice') return;
  if (state.questions[state.index].part >= 6) renderReadingPracticeGroup();
  if ($('btn-audio-skip')) $('btn-audio-skip').hidden = true;
  $('part-tag').innerHTML += ' <small>· 練習</small>';
  $('btn-next').textContent = listeningPracticeChecked ? '答え合わせに戻る' : '答え合わせ';
  $('audio-title').textContent = '音声を聞く・聞き直す';
  $('audio-status').textContent = '何度でも再生できます。回答後に解説と和訳を確認できます。';
  if (listeningPracticeChecked) {
    $('btn-next').disabled = false;
    $('hint').textContent = '答え合わせ済みの問題です';
  }
}

function practiceCurrentSet(q) {
  if (q.part < 6) return isListeningSetQuestion(q) ? currentListeningSet(q) : [q];
  const set=[];
  for(let i=state.index;i<state.questions.length;i++) {
    const item=state.questions[i];
    if(item.part!==q.part || item.passageId!==q.passageId)break;
    set.push(item);
  }
  return set;
}
function practiceReadingPassageHtml(q) {
  if (!q.passageId) return '';
  const box=document.createElement('div');
  renderPassageInto(box,q);
  return `<details><summary>問題の英文を見る</summary><div class="passage">${box.innerHTML}</div></details>`;
}
function renderReadingPracticeGroup() {
  const set=practiceCurrentSet(state.questions[state.index]);
  $('q-count').textContent=`${state.index+1}–${state.index+set.length} / ${state.questions.length}問`;
  $('q-text').lang='ja';
  $('q-text').textContent='同じ文章の問題です。すべて回答してから答え合わせしましょう。';
  const box=$('choices');box.innerHTML='';box.classList.add('is-listening-group');
  set.forEach((q,offset)=>{
    const i=state.index+offset;
    const article=document.createElement('article');article.className='listening-group-question';
    article.innerHTML=`<p class="listening-group-number">Question ${i+1}</p><p class="listening-group-stem">${escapeHtml(displayedQuestionText(q))}</p>`;
    const choices=document.createElement('div');choices.className='listening-group-options';
    q.choices.forEach((text,j)=>{
      const button=document.createElement('button');button.type='button';button.className='choice';
      button.setAttribute('aria-pressed',String(state.responses[i]?.choice===j));
      button.innerHTML=`<span class="key">${LETTERS[j]}</span><span>${escapeHtml(text)}</span>`;
      button.addEventListener('click',()=>{
        if(listeningPracticeChecked)return;
        state.responses[i]={choice:j,seconds:0};
        choices.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
        const left=set.filter((_,o)=>state.responses[state.index+o]?.choice==null).length;
        $('btn-next').disabled=left>0;$('hint').textContent=left?`残り${left}問に回答してください`:'答え合わせできます';
      });choices.appendChild(button);
    });article.appendChild(choices);box.appendChild(article);
  });
  $('btn-next').disabled=!set.every((_,o)=>state.responses[state.index+o]?.choice!=null);
  $('hint').textContent='すべての問題に回答してください';
}

function practiceReviewHtml(q, index) {
  const choice = state.responses[index]?.choice;
  const correct = choice === q.answer;
  const audio = LISTENING_AUDIO[q.audioId];
  const script = audio ? audio.segments.map(segment => segment.text).join('\n\n') : '';
  return `<article class="lp-review"><h2>${index+1}問目 · ${correct ? '正解' : '不正解'}</h2>`+
    `<p>${escapeHtml(displayedQuestionText(q))}</p><p>あなたの回答：${choice == null ? '未回答' : LETTERS[choice]+' · '+escapeHtml(q.choices[choice])}</p>`+
    `<p><strong>正解：${LETTERS[q.answer]} · ${escapeHtml(q.choices[q.answer])}</strong></p>`+
    (q.part <= 4 ? `<details><summary>音声の英文を見る</summary><p class="lp-script">${escapeHtml(script)}</p></details>` : practiceReadingPassageHtml(q)) +
    buildTranslationPanel(q)+'</article>';
}
function checkListeningPractice() {
  const q = state.questions[state.index];
  const set = practiceCurrentSet(q);
  if (!listeningPracticeChecked) {
    const grouped = isListeningSetQuestion(q) || q.part >= 6;
    if (grouped ? !set.every((_,o)=>state.responses[state.index+o]?.choice != null) : state.selected === null) return;
    const seconds = consumeQuestionActiveSeconds() / set.length;
    set.forEach((item,offset) => {
      const i=state.index+offset;
      state.responses[i]={choice:grouped ? state.responses[i].choice : state.selected,seconds};
    });
    // Backtracking after seeing an explanation is not a second graded attempt.
    if (!state.gradedPracticeSets.has(state.index)) {
      const answers=state.responses.slice(state.index,state.index+set.length);
      recordMissionAnswers(set,answers);
      updateWeakRecords(set,answers,false,true);
      state.gradedPracticeSets.add(state.index);
    }
    listeningPracticeChecked=true;
    listeningPracticeSize=set.length;
  }
  $('lp-relisten').hidden = q.part > 4;
  if ($('lp-speed-bar')) $('lp-speed-bar').hidden = q.part > 4;
  const fbOwl = $('lp-feedback-owl');
  if (fbOwl) {
    const hasMiss = set.some((item, offset) => state.responses[state.index + offset]?.choice !== item.answer);
    fbOwl.src = q.part <= 4 ? 'img/owl-blue.png' : (hasMiss ? 'img/owl-pink-oops.png' : 'img/owl-pink.png');
  }
  stopSpeech();
  $('lp-feedback-body').innerHTML = set.map((item,offset)=>practiceReviewHtml(item,state.index+offset)).join('');
  if (typeof renderShadowingGym === 'function') renderShadowingGym('lp-shadow-gym', q);
  $('lp-continue').textContent = state.index+listeningPracticeSize >= state.questions.length ? '練習結果を見る →' : '次の問題へ →';
  showScreen('lp-feedback');
  $('lp-feedback-title').focus();
}
function advanceListeningPractice() {
  if (!listeningPracticeChecked) return;
  state.index += listeningPracticeSize;
  listeningPracticeChecked=false;
  if (state.index < state.questions.length) {renderQuestion();showScreen('test');focusQuestionLandmark();return;}
  clearInterval(state.timerId);
  stopSpeech();
  if (state.planFocus) planEvent('focus_complete');
  recordStudyActivity();
  const correct=state.questions.filter((q,i)=>q.answer===state.responses[i].choice).length;
  saveSelfAnalysisPractice(correct);
  $('lp-back-to-analysis').hidden = !state.selfAnalysisPractice;
  $('lp-score').textContent=`${correct} / ${state.questions.length}問正解 · ${Math.round(correct/state.questions.length*100)}%`;
  $('lp-retry-wrong').hidden=correct===state.questions.length;
  $('lp-all-review').innerHTML=state.questions.map((q,i)=>`<details class="lp-review"><summary>${i+1}問目 · ${q.answer===state.responses[i].choice?'正解':'要復習'}</summary>${practiceReviewHtml(q,i)}</details>`).join('');
  showScreen('lp-results');$('lp-results-title').focus();
}
for (const id of ['lp-back-to-analysis', 'weak-back-to-analysis']) {
  $(id).addEventListener('click', () => {
    openHistory('home');
    $('btn-sa-rx').focus();
  });
}
document.querySelectorAll('[data-listening-practice]').forEach(button=>button.addEventListener('click',()=>startListeningPractice(Number(button.dataset.listeningPractice))));
$('lp-continue').addEventListener('click',advanceListeningPractice);
$('lp-relisten').addEventListener('click',()=>{showScreen('test');state.playedListeningPassages.delete(state.questions[state.index].audioId);speakCurrentAudio();$('btn-next').disabled=false;$('btn-next').textContent='答え合わせに戻る';});
$('lp-new').addEventListener('click',()=>startListeningPractice(listeningPracticePart, null, { selfAnalysisPractice: state.selfAnalysisPractice }));
$('lp-retry-wrong').addEventListener('click',()=>{
  const wrong=state.questions.filter((q,i)=>q.answer!==state.responses[i].choice);
  const audioIds=new Set(wrong.map(q=>q.audioId));
  const passageIds=new Set(wrong.map(q=>q.passageId));
  const retry=listeningPracticePart>=6 ? state.questions.filter(q=>passageIds.has(q.passageId)) : [3,4].includes(listeningPracticePart) ? state.questions.filter(q=>audioIds.has(q.audioId)) : wrong;
  if(retry.length)startListeningPractice(listeningPracticePart,retry,{ selfAnalysisPractice: state.selfAnalysisPractice });
});
document.querySelectorAll('.lp-home').forEach(button=>button.addEventListener('click',()=>{stopSpeech();clearInterval(state.timerId);if(typeof clearSprintTimer==='function')clearSprintTimer();listeningPracticeChecked=false;clearContentRoute();refreshHomeLearning();showScreen('home');window.scrollTo(0,0);}));
document.querySelectorAll('.lp-to-select').forEach(button=>button.addEventListener('click',()=>{stopSpeech();clearInterval(state.timerId);if(typeof clearSprintTimer==='function')clearSprintTimer();listeningPracticeChecked=false;refreshHomeLearning();openPracticeSelect();}));
if ($('btn-open-practice-select')) $('btn-open-practice-select').addEventListener('click', () => openPracticeSelect());
if ($('btn-practice-select-back')) $('btn-practice-select-back').addEventListener('click', () => { clearContentRoute(); showScreen('home'); });

/* ---------- Wiring ---------- */

$('btn-start').addEventListener('click', () => showScreen('mode-select'));
function startDiagnosticDirect(startFn) {
  const saved = readStored(QUALIFICATION_KEY, null);
  diagnosticQualificationProfile = (saved && Array.isArray(saved.qualifications) && saved.qualifications.length) ? saved : null;
  startFn();
}

$('btn-mode-back').addEventListener('click', () => showScreen('home'));
$('btn-mode-quick').addEventListener('click', () => startDiagnosticDirect(startQuickCombinedDiagnostic));
$('btn-mode-reading').addEventListener('click', () => startDiagnosticDirect(startReadingDiagnostic));
$('btn-mode-listening').addEventListener('click', () => startDiagnosticDirect(startListeningDiagnostic));
$('btn-mode-combined').addEventListener('click', () => startDiagnosticDirect(startCombinedDiagnostic));
$('btn-audio').addEventListener('click', speakCurrentAudio);
if ($('btn-audio-restart')) {
  $('btn-audio-restart').addEventListener('click', () => {
    if (state.mode === 'diagnostic') return;
    const q = state.questions[state.index];
    if (!q || questionSection(q) !== 'listening') return;
    stopSpeech();
    speakCurrentAudio();
  });
}
function ensureDeveloperSkipButton() {
  if (!developerSkipEnabled()) return null;
  let btn = $('btn-audio-skip');
  if (btn) return btn;
  const panel = $('audio-panel');
  const warning = $('audio-warning');
  if (!panel) return null;
  btn = document.createElement('button');
  btn.className = 'audio-skip';
  btn.id = 'btn-audio-skip';
  btn.type = 'button';
  btn.hidden = true;
  btn.innerHTML = 'この問題をスキップ <span>開発用</span>';
  btn.addEventListener('click', skipCurrentQuestionForDevelopment);
  panel.insertBefore(btn, warning || null);
  return btn;
}
ensureDeveloperSkipButton();
$('btn-start-reading-section').addEventListener('click', () => {
  saveActiveSession('test');
  showScreen('test');
  renderQuestion();
});
$('btn-test-home').addEventListener('click', () => {
  const origin = state.retryOrigin;
  if (state.mode !== 'weak' || !origin) return abortTestToHome();
  clearInterval(state.timerId);
  stopSpeech();
  showScreen(origin.screen);
  Object.assign(state, origin.savedState, { retryOrigin: null });
  origin.button.focus();
});
$('btn-section-home').addEventListener('click', abortTestToHome);
$('btn-exit-cancel').addEventListener('click', closeExitDialog);
$('btn-exit-confirm').addEventListener('click', confirmAbortToHome);
if ($('btn-exit-save')) $('btn-exit-save').addEventListener('click', saveAndExitToHome);
if ($('btn-exit-retry')) $('btn-exit-retry').addEventListener('click', saveAndExitToHome);
$('exit-dialog').addEventListener('click', e => {
  if (e.target === $('exit-dialog')) closeExitDialog();
});
if ($('btn-prev')) $('btn-prev').addEventListener('click', prevQuestion);
$('btn-next').addEventListener('click', nextQuestion);
$('btn-weak-home').addEventListener('click', startWeakPractice);
$('btn-quick-review-home').addEventListener('click', startQuickReview);
$('btn-quick-review-again').addEventListener('click', startQuickReview);
$('btn-history-home').addEventListener('click', openHistory);
$('btn-book-guide').addEventListener('click', () => openBookGuide('home'));
$('link-home-articles').addEventListener('click', event => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  openArticles();
});
$('btn-book-back').addEventListener('click', () => {
  clearContentRoute();
  showScreen(bookGuideReturnScreen === 'materials' ? 'materials' : 'home');
});
$('btn-articles-back').addEventListener('click', () => {
  clearContentRoute();
  showScreen('home');
  $('link-home-articles').focus();
});
$('btn-article-back').addEventListener('click', () => { setRoute('#articles'); openArticles(false); });
$('btn-article-home').addEventListener('click', () => { clearContentRoute(); showScreen('home'); });
$('btn-share-article').addEventListener('click', shareCurrentArticle);
$('hero-open-today-btn')?.addEventListener('click', () => openTodayMenu());
$('btn-today-back')?.addEventListener('click', () => {
  clearContentRoute();
  showScreen('home');
  window.scrollTo(0, 0);
});
$('btn-history-back').addEventListener('click', () => {
  const back = state.historyReturn || 'home';
  if (back === 'home') {
    clearContentRoute();
    refreshHomeLearning();
  }
  showScreen(back);
});
if ($('btn-sa-start-diag')) {
  $('btn-sa-start-diag').addEventListener('click', () => startDiagnosticDirect(startQuickCombinedDiagnostic));
}
if ($('btn-sa-export-card')) {
  $('btn-sa-export-card').addEventListener('click', exportSelfAnalysisCardPng);
}
if ($('btn-sa-print-weak')) {
  $('btn-sa-print-weak').addEventListener('click', printWeakStudySheet);
}
document.querySelectorAll('[data-weekly-target]').forEach(btn => {
  btn.addEventListener('click', () => {
    const val = Number(btn.dataset.weeklyTarget);
    if (!Number.isFinite(val)) return;
    writeStored('lexsophia.weeklygoal.v1', val);
    refreshWeeklyGoal(getHistory());
  });
});
if ($('btn-return-weak')) {
  $('btn-return-weak').addEventListener('click', () => {
    openHistory('home');
    const weakCard = $('sa-weak-card');
    if (weakCard) {
      weakCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
      weakCard.focus({ preventScroll: true });
    }
  });
}
if ($('btn-return-history')) {
  $('btn-return-history').addEventListener('click', () => openHistory('home'));
}
if ($('btn-sa-rx')) {
  $('btn-sa-rx').addEventListener('click', () => {
    const btn = $('btn-sa-rx');
    const options = { selfAnalysisPractice: true };
    if (btn.dataset.rxType === 'practice-review') {
      const practice = readStored(STORAGE_KEYS.selfAnalysisPractice, null);
      const questions = Array.isArray(practice?.topMisses)
        ? practice.topMisses.map(id => ALL_QUESTION_BANK.find(q => q.id === id)).filter(Boolean)
        : [];
      if (questions.length) beginTest(questions, 'weak', 'weak', options);
    } else if (btn.dataset.rxType === 'focus') {
      launchFocusDrill(btn.dataset.focus, Number(btn.dataset.rxPart), 3);
    } else if (btn.dataset.rxType === 'weak') {
      startWeakPractice(options);
    } else if (btn.dataset.rxType === 'diagnostic') {
      startDiagnosticDirect(startQuickCombinedDiagnostic);
    } else if (btn.dataset.rxPart) {
      startListeningPractice(Number(btn.dataset.rxPart), null, options);
    }
  });
}
$('btn-weak-home-back').addEventListener('click', () => { refreshHomeLearning(); showScreen('home'); });
$('btn-weak-finish').addEventListener('click', () => { refreshHomeLearning(); showScreen('home'); });
$('btn-weak-again').addEventListener('click', startWeakPractice);
$('btn-weak-review').addEventListener('click', openReview);
$('btn-rec').addEventListener('click', () => {
  const url = $('btn-rec').dataset.url;
  if (url) window.open(url, '_blank', 'noopener');   // inert while url is ''
});

$('btn-history-results').addEventListener('click', () => openHistory('results'));
$('btn-history-audio').addEventListener('click', () => openHistory('audio-results'));
$('btn-career').addEventListener('click', () => openCareer('results'));
$('btn-audio-career').addEventListener('click', () => openCareer('audio-results'));
$('btn-career-back').addEventListener('click', () => showScreen(state.careerReturn || 'results'));
$('btn-career-change').addEventListener('click', showIndustryPicker);
$('btn-materials').addEventListener('click', () => openMaterials('results'));
$('btn-audio-materials').addEventListener('click', () => openMaterials('audio-results'));
$('r-percentile-share').addEventListener('click', () => shareScoreResult('r-percentile-status', 'r-percentile-share'));
function shareOnX() {
  const result = state.shareResult;
  if (!result) return;
  const text = 'LexSophiaで予想TOEICスコア ' + result.score + '/' + result.maxScore + '\n' + shareTopLabel(result) + '\n' + result.title + '｜同じモードで比べてみよう！\n#LexSophia #TOEIC';
  const url = 'https://mylexsophia.com/toeic-score-predictor/';
  window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url), '_blank', 'noopener,width=600,height=540');
}
$('r-x-share').addEventListener('click', shareOnX);
$('audio-x-share').addEventListener('click', shareOnX);
$('btn-share-score').addEventListener('click', () => shareScoreResult('score-share-status', 'btn-share-score'));
$('audio-percentile-share').addEventListener('click', () => shareScoreResult('audio-percentile-status', 'audio-percentile-share'));
$('btn-audio-share-score').addEventListener('click', () => shareScoreResult('audio-score-share-status', 'btn-audio-share-score'));
$('btn-mat-back').addEventListener('click', () => showScreen(state.materialReturnScreen || currentResultsScreen()));
$('btn-all-books').addEventListener('click', () => openBookGuide('materials'));
$('btn-m-review').addEventListener('click', openReview);

$('btn-review').addEventListener('click', openReview);
$('btn-tr').addEventListener('click', toggleTranslation);
$('btn-rv-prev').addEventListener('click', () => moveReview(-1));
$('btn-rv-next').addEventListener('click', () => moveReview(1));
$('btn-rv-back').addEventListener('click', () => showScreen(currentResultsScreen()));
$('btn-audio-review').addEventListener('click', openReview);
$('btn-audio-home').addEventListener('click', returnHome);

function isKeyboardTypingTarget(el) {
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
}

// Review screen shortcuts: ← / → move between questions, T toggles translation
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || isKeyboardTypingTarget(e.target)) return;
  if ($('auth-modal') && !$('auth-modal').hidden) return;
  if (!$('review').classList.contains('is-active')) return;
  if (e.key === 'ArrowLeft') { e.preventDefault(); moveReview(-1); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); moveReview(1); }
  else if (e.key === 't' || e.key === 'T') { e.preventDefault(); toggleTranslation(); }
  else if (e.key === 'r' || e.key === 'R') {
    if ($('rv-audio-bar') && !$('rv-audio-bar').hidden) {
      e.preventDefault();
      playReviewAudio();
    }
  } else if (e.key === 'f' || e.key === 'F') {
    if ($('btn-rv-flag')) { e.preventDefault(); $('btn-rv-flag').click(); }
  }
});

$('btn-m-retake').addEventListener('click', () => $('btn-retake').click());

$('btn-retake').addEventListener('click', () => {
  returnHome();
});

// Test screen shortcuts: A–D or 1–4 to select, Enter to continue, R to play audio
document.addEventListener('keydown', e => {
  if (!$('exit-dialog').hidden && e.key === 'Escape') {
    closeExitDialog();
    return;
  }
  if (e.metaKey || e.ctrlKey || e.altKey || isKeyboardTypingTarget(e.target)) return;
  if ($('auth-modal') && !$('auth-modal').hidden) return;
  if (!$('exit-dialog').hidden) return;
  if (!$('test').classList.contains('is-active')) return;

  const upper = e.key.toUpperCase();
  const letterIdx = LETTERS.indexOf(upper);
  const digitIdx = ['1', '2', '3', '4'].indexOf(e.key);
  const choiceIdx = letterIdx > -1 ? letterIdx : digitIdx;

  if (choiceIdx > -1 && choiceIdx < 4) {
    const box = $('choices');
    if (box.classList.contains('is-listening-group')) {
      const groups = Array.from(box.querySelectorAll('.listening-group-question'));
      const targetGroup = groups.find(g => !g.querySelector('.choice[aria-pressed="true"]')) || groups[groups.length - 1];
      const btn = targetGroup && targetGroup.querySelectorAll('.choice')[choiceIdx];
      if (btn && !btn.disabled) {
        e.preventDefault();
        btn.click();
      }
    } else {
      const btn = box.querySelectorAll('.choice')[choiceIdx];
      if (btn && !btn.disabled) {
        e.preventDefault();
        btn.click();
      }
    }
  } else if (e.key === 'Enter') {
    const nextBtn = $('btn-next');
    if (nextBtn && !nextBtn.disabled) {
      e.preventDefault();
      nextBtn.click();
    }
  } else if (upper === 'R') {
    const audioPanel = $('audio-panel');
    const audioBtn = $('btn-audio');
    if (audioPanel && !audioPanel.hidden && audioBtn && !audioBtn.disabled) {
      e.preventDefault();
      audioBtn.click();
    }
  } else if (upper === 'F') {
    if ($('btn-flag-q')) { e.preventDefault(); $('btn-flag-q').click(); }
  }
});

// Growth Dashboard & Weak-Part CTA & PWA wiring
if ($('btn-home-goal-toggle')) {
  $('btn-home-goal-toggle').addEventListener('click', () => {
    const chips = $('home-goal-chips');
    if (!chips) return;
    chips.hidden = !chips.hidden;
    $('btn-home-goal-toggle').setAttribute('aria-expanded', String(!chips.hidden));
  });
}
document.querySelectorAll('.goal-chip[data-goal-score]').forEach(btn => {
  btn.addEventListener('click', () => {
    setTargetScore(Number(btn.dataset.goalScore));
    if ($('home-goal-chips')) $('home-goal-chips').hidden = true;
    if ($('btn-home-goal-toggle')) $('btn-home-goal-toggle').setAttribute('aria-expanded', 'false');
  });
});
document.querySelectorAll('.trend-tab[data-trend-scale]').forEach(btn => {
  btn.addEventListener('click', () => {
    trendScaleSelected = btn.dataset.trendScale;
    renderTrendChart(getHistory());
  });
});
if ($('btn-res-weak-part')) {
  $('btn-res-weak-part').addEventListener('click', () => launchWeakPartFromResults($('btn-res-weak-part').dataset.part));
}
if ($('btn-audio-weak-part')) {
  $('btn-audio-weak-part').addEventListener('click', () => launchWeakPartFromResults($('btn-audio-weak-part').dataset.part));
}
if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
    const warmListening = () => loadListeningDetails().catch(() => {});
    window.addEventListener('appinstalled', warmListening);
    if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) {
      warmListening();
    } else {
      const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      const slowOrSave = conn && (conn.saveData || /(^|-)2g$/.test(String(conn.effectiveType || '')));
      if (!slowOrSave) {
        const schedule = typeof requestIdleCallback === 'function'
          ? fn => requestIdleCallback(fn, { timeout: 2500 })
          : fn => setTimeout(fn, 1500);
        schedule(() => {
          const home = $('home');
          if (home && home.classList.contains('is-active')) warmDiagnosticDetails();
        });
      }
    }
  });
}
// Warm diagnostic payloads as soon as the user signals intent on hero/mode buttons.
['#hero-launch-btn', '.hero-chip[data-hero-mode]', '#btn-mode-quick', '#btn-mode-listening', '#btn-mode-combined'].forEach(sel => {
  document.querySelectorAll(sel).forEach(el => {
    ['pointerenter', 'touchstart', 'focus'].forEach(ev => {
      el.addEventListener(ev, () => warmDiagnosticDetails(), { once: true, passive: true });
    });
  });
});

/* ---------- 1. Active Diagnostic Session Auto-Save & Resume ---------- */

const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
let sessionSaveToastTimer = null;

function formatSessionExpiryDate(savedAtMs) {
  const base = Number.isFinite(Number(savedAtMs)) ? Number(savedAtMs) : Date.now();
  const exp = new Date(base + SESSION_MAX_AGE_MS);
  return `${exp.getMonth() + 1}月${exp.getDate()}日まで再開できます`;
}

function showSessionSaveToast(msg) {
  const el = $('session-save-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-show');
  clearTimeout(sessionSaveToastTimer);
  sessionSaveToastTimer = setTimeout(() => el.classList.remove('is-show'), 4500);
}

function saveActiveSession(screenId = 'test') {
  if (state.finished || state.developerSkipped || state.mode !== 'diagnostic' || !state.questions || !state.questions.length) return false;
  if (!Number.isInteger(state.index) || state.index < 0 || state.index >= state.questions.length) return false;
  const curQ = state.questions[state.index];
  if (curQ && !isListeningSetQuestion(curQ) && state.selected !== null) {
    const prev = state.responses[state.index] || { choice: null, seconds: 0 };
    state.responses[state.index] = { ...prev, choice: state.selected };
  }
  const serializedResponses = state.responses.map((r, idx) => {
    const copy = { ...(r || { choice: null, seconds: 0 }) };
    if (screenId === 'test' && idx === state.index) {
      copy.partialSeconds = Math.round(peekQuestionActiveSeconds() * 1000) / 1000;
    }
    return copy;
  });
  const saveToken = Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 9);
  const payload = {
    v: 1,
    savedAt: Date.now(),
    saveToken,
    assessmentMode: state.assessmentMode,
    isQuick: Boolean(state.isQuick),
    diagnosticStages: state.diagnosticStages ? [...state.diagnosticStages] : null,
    screenId,
    questionIds: state.questions.map(q => q.id),
    responses: serializedResponses,
    flaggedIds: Array.from(state.flaggedInSession || []),
    index: state.index,
    elapsedSeconds: Math.max(0, Math.round((Date.now() - state.startedAt) / 1000)),
    playedAudioIds: Array.from(state.playedAudioItems || []),
    playedPassageIds: Array.from(state.playedListeningPassages || []),
    qualificationProfile: diagnosticQualificationProfile || null
  };
  if (!writeStored(STORAGE_KEYS.session, payload)) return false;
  const verified = getValidSavedSession();
  return Boolean(verified && verified.saveToken === saveToken);
}

function clearActiveSession() {
  try { localStorage.removeItem(STORAGE_KEYS.session); } catch (e) {}
}

function getValidSavedSession() {
  const s = readStored(STORAGE_KEYS.session, null);
  if (!s || s.v !== 1 || !Array.isArray(s.questionIds) || !Array.isArray(s.responses)) return null;
  if (!Number.isFinite(s.savedAt) || (Date.now() - s.savedAt) > SESSION_MAX_AGE_MS) {
    clearActiveSession();
    return null;
  }
  if (!Number.isInteger(s.index) || s.index < 0 || s.index >= s.questionIds.length) {
    clearActiveSession();
    return null;
  }
  const byId = new Map(ALL_QUESTION_BANK.map(q => [q.id, q]));
  const questions = s.questionIds.map(id => byId.get(id)).filter(Boolean);
  if (!Number.isFinite(s.elapsedSeconds) || s.elapsedSeconds<0 ||
      new Set(s.questionIds).size!==questions.length ||
      questions.length !== s.questionIds.length || s.responses.length!==questions.length ||
      s.responses.some((r,i)=>!r || !Number.isFinite(r.seconds) || r.seconds<0 ||
        (r.partialSeconds!=null && (!Number.isFinite(r.partialSeconds) || r.partialSeconds<0)) ||
        (r.choice!=null && (!Number.isInteger(r.choice) || r.choice<0 || r.choice>=(questions[i].choices?.length ?? questions[i].choiceCount))))) {
    clearActiveSession();
    return null;
  }
  return { ...s, questions };
}

function refreshResumeBanner() {
  const banner = $('resume-banner');
  if (!banner) return;
  const saved = getValidSavedSession();
  const resumeBtn = $('btn-resume-test');
  const kicker = banner.querySelector('.resume-banner__kicker');
  if (saved) {
    const label = assessmentModeLabel(saved.assessmentMode, saved.isQuick);
    if (kicker) kicker.textContent = 'AUTO-SAVED · 途中保存あり';
    $('resume-banner-title').textContent = `中断中の「${label}診断」があります（${saved.index + 1} / ${saved.questions.length}問目から再開）`;
    $('resume-banner-sub').textContent = `${formatSessionExpiryDate(saved.savedAt)}（経過 ${fmtDuration(saved.elapsedSeconds || 0)} · 回答データを保持しています）`;
    if (resumeBtn) resumeBtn.textContent = '続きから再開する →';
    banner.dataset.resumeKind = 'spa';
    banner.dataset.resumeHref = '';
    banner.hidden = false;
    syncTopBannersWrap();
    return;
  }
  const last = getLastActivity();
  if (last && last.path) {
    if (kicker) kicker.textContent = last.kind === 'static-draft' ? 'AUTO-SAVED · 演習の途中保存' : 'CONTINUE · 前回の続きから';
    $('resume-banner-title').textContent = last.title || '前回の演習から再開できます';
    $('resume-banner-sub').textContent = last.detail || '前回の続きからすぐに再開できます';
    if (resumeBtn) resumeBtn.textContent = last.buttonLabel || '前回の続きから再開 →';
    banner.dataset.resumeKind = 'link';
    banner.dataset.resumeHref = last.path;
    banner.hidden = false;
    syncTopBannersWrap();
    return;
  }
  banner.hidden = true;
  syncTopBannersWrap();
}

function resumeSavedSession() {
  const saved = getValidSavedSession();
  if (!saved) {
    refreshResumeBanner();
    return;
  }
  if (needsDetails(saved.questions)) return prepareDetails(saved.questions, resumeSavedSession);
  stopSpeech();
  state.questions = saved.questions;
  state.mode = 'diagnostic';
  state.assessmentMode = saved.assessmentMode || 'combined';
  state.isQuick = Boolean(saved.isQuick);
  state.isQuickReview = false;
  state.selfAnalysisPractice = false;
  state.diagnosticStages = Array.isArray(saved.diagnosticStages) ? new Set(saved.diagnosticStages) : null;
  state.flaggedInSession = new Set(saved.flaggedIds || []);
  state.awaitingResumeAnswer = true;
  state.responses = saved.responses.slice(0, saved.questions.length);
  state.index = saved.index;
  state.selected = null;
  state.finished=false;
  state.developerSkipped = false;
  state.scheduled=false;
  state.playedAudioItems = new Set(saved.playedAudioIds || []);
  state.playedListeningPassages = new Set(saved.playedPassageIds || []);
  trackDiagnosticStage('resume');
  diagnosticQualificationProfile = saved.qualificationProfile || null;
  state.startedAt = Date.now() - ((saved.elapsedSeconds || 0) * 1000);
  $('progress').setAttribute('aria-valuemax', state.questions.length);
  clearInterval(state.timerId);
  state.timerId = setInterval(updateTimer, 1000);
  updateTimer();
  if (saved.screenId === 'section-transition') {
    showScreen('section-transition');
  } else {
    showScreen('test');
    renderQuestion();
  }
}

if ($('btn-resume-test')) {
  $('btn-resume-test').addEventListener('click', () => {
    const banner = $('resume-banner');
    if (banner && banner.dataset.resumeKind === 'link' && banner.dataset.resumeHref) {
      window.location.href = banner.dataset.resumeHref;
      return;
    }
    resumeSavedSession();
  });
}
if ($('btn-discard-resume')) {
  $('btn-discard-resume').addEventListener('click', () => {
    const banner = $('resume-banner');
    if (banner && banner.dataset.resumeKind === 'link') {
      try { localStorage.removeItem('lexsophia.lastActivity.v1'); } catch (e) {}
    } else {
      clearActiveSession();
    }
    refreshResumeBanner();
  });
}
if ($('btn-empty-gate-start')) {
  $('btn-empty-gate-start').addEventListener('click', () => startDiagnosticDirect(startQuickCombinedDiagnostic));
}
if ($('btn-empty-gate-expand')) {
  $('btn-empty-gate-expand').addEventListener('click', () => {
    homeEmptyGateExpanded = !homeEmptyGateExpanded;
    const body = $('home-learning-body');
    const btn = $('btn-empty-gate-expand');
    if (body) body.hidden = !homeEmptyGateExpanded;
    if (btn) {
      btn.setAttribute('aria-expanded', String(homeEmptyGateExpanded));
      btn.textContent = homeEmptyGateExpanded ? '学習ダッシュボードを折りたたむ ▴' : '学習ダッシュボードを先に表示 ▾';
    }
  });
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    pauseQuestionActiveClock();
    if (state.mode === 'diagnostic') {
      if ($('test').classList.contains('is-active')) saveActiveSession('test');
      else if ($('section-transition').classList.contains('is-active')) saveActiveSession('section-transition');
    }
  } else if (document.visibilityState === 'visible') {
    startQuestionActiveClock();
  }
});

/* ---------- 2. Review Audio Replay & Speed Control (0.85x / 1.0x / 1.2x) ---------- */

state.audioRate = 1.0;

function setAudioPlaybackRate(rate) {
  const r = Number(rate);
  if (![0.75, 0.85, 1, 1.2, 1.5].includes(r)) return;
  state.audioRate = r;
  document.querySelectorAll('.speed-chip[data-audio-rate]').forEach(btn => {
    const active = Number(btn.dataset.audioRate) === r;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  if (state.activeAudio && !($('test') && $('test').classList.contains('is-active') && state.mode === 'diagnostic')) {
    state.activeAudio.playbackRate = r;
  }
}

document.querySelectorAll('.speed-chip[data-audio-rate]').forEach(btn => {
  btn.addEventListener('click', () => setAudioPlaybackRate(btn.dataset.audioRate));
});

function playReviewAudio() {
  const item = state.reviewItems && state.reviewItems[state.reviewIndex];
  if (!item || questionSection(item.question) !== 'listening') return;
  if (state.speaking) {
    stopSpeech();
    return;
  }
  const q = item.question;
  stopSpeech();
  state.speaking = true;
  const run = state.speechRun;
  const btn = $('btn-rv-audio');
  if (btn) {
    btn.classList.add('is-playing');
    btn.textContent = '■ 停止する（再生中…）';
  }

  const hq = HQ_LISTENING_AUDIO[q.id];
  const clips = hq ? [...(hq.passage || []), ...(hq.question || [])] : [];

  const finishReviewPlay = () => {
    if (run !== state.speechRun) return;
    state.speaking = false;
    state.activeAudio = null;
    if (btn) {
      btn.classList.remove('is-playing');
      btn.textContent = '▶ 問題の音声を聞き直す';
    }
  };

  const fallbackReviewSpeech = () => {
    if (!speechSupported()) { finishReviewPlay(); return; }
    const audioObj = LISTENING_AUDIO[q.audioId];
    const segs = audioObj ? audioObj.segments.map(s => s.text) : [];
    if ([3, 4].includes(q.part)) segs.push(`${q.text} ${q.choices.map((c, i) => `${LETTERS[i]}. ${c}`).join(' ')}`);
    let idx = 0;
    const speakNext = () => {
      if (run !== state.speechRun) return;
      if (idx >= segs.length) { finishReviewPlay(); return; }
      const u = new SpeechSynthesisUtterance(segs[idx++]);
      u.lang = 'en-US';
      u.rate = 0.92 * (state.audioRate || 1.0);
      u.onend = () => { if (run === state.speechRun) setTimeout(speakNext, 220); };
      u.onerror = finishReviewPlay;
      window.speechSynthesis.speak(u);
    };
    speakNext();
  };

  if (!clips.length) {
    fallbackReviewSpeech();
    return;
  }

  let clipIdx = 0;
  const player = new Audio();
  state.activeAudio = player;
  const playNextClip = () => {
    if (run !== state.speechRun) return;
    if (clipIdx >= clips.length) { finishReviewPlay(); return; }
    const src = clips[clipIdx++];
    player.src = EMBEDDED_AUDIO[src] || src;
    player.defaultPlaybackRate = state.audioRate || 1.0;
    player.playbackRate = state.audioRate || 1.0;
    player.onended = () => {
      if (run !== state.speechRun) return;
      state.audioGapTimer = setTimeout(playNextClip, 420);
    };
    player.onerror = fallbackReviewSpeech;
    const p = player.play();
    if (p && typeof p.catch === 'function') p.catch(fallbackReviewSpeech);
  };
  playNextClip();
}

if ($('btn-rv-audio')) $('btn-rv-audio').addEventListener('click', playReviewAudio);

/* ---------- 3. Previous Score Delta Badge & SVG Skill Radar ---------- */

function updateScoreDelta(elId, currentScore, modeKey, maxScore) {
  const el = $(elId);
  if (!el) return;
  const all = getHistory();
  const past = (state.developerSkipped ? all : all.slice(1))
    .filter(item => item && item.mode === modeKey && (item.maxScore || 495) === maxScore && Number.isFinite(Number(item.score)));
  if (!past.length) {
    el.hidden = true;
    return;
  }
  const prevScore = Number(past[0].score);
  const prevBest = Math.max(...past.map(x => Number(x.score)));
  const diff = currentScore - prevScore;
  el.classList.remove('is-up', 'is-best');
  if (currentScore > prevBest) {
    el.classList.add('is-best');
    el.textContent = `自己ベスト更新！（前回比 ${diff >= 0 ? '+' + diff : diff}点）`;
  } else if (diff > 0) {
    el.classList.add('is-up');
    el.textContent = `↑ 前回より +${diff}点アップ（前回 ${prevScore}点）`;
  } else if (diff === 0) {
    el.textContent = `→ 前回と同スコア（${prevScore}点）`;
  } else {
    el.textContent = `前回 ${prevScore}点（今回 ${diff}点）· 弱点復習で伸ばそう`;
  }
  el.hidden = false;
}

function renderRadarBox(boxId, axes, caption) {
  const box = $(boxId);
  if (!box) return;
  const valid = (axes || []).filter(a => a && Number.isFinite(a.pct));
  if (valid.length < 3) {
    box.hidden = true;
    return;
  }
  const W = 290, H = 250, cx = 145, cy = 126, R = 76;
  const N = valid.length;
  const angleAt = i => (-Math.PI / 2) + (i * 2 * Math.PI / N);
  const ptAt = (i, ratio) => {
    const a = angleAt(i);
    return [cx + R * ratio * Math.cos(a), cy + R * ratio * Math.sin(a)];
  };

  const rings = [0.25, 0.5, 0.75, 1.0].map(r => {
    const pts = valid.map((_, i) => ptAt(i, r).map(v => v.toFixed(1)).join(',')).join(' ');
    return `<polygon points="${pts}" fill="none" stroke="#e6ebf0" stroke-width="1"/>`;
  }).join('');

  const spokes = valid.map((_, i) => {
    const [x, y] = ptAt(i, 1.0);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#e6ebf0" stroke-width="1"/>`;
  }).join('');

  const dataPts = valid.map((item, i) => ptAt(i, clamp(item.pct / 100, 0.08, 1.0)));
  const polyStr = dataPts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');
  const dots = dataPts.map(([x, y]) =>
    `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#5f22d9" stroke="#ffffff" stroke-width="1.8"/>`
  ).join('');

  const labels = valid.map((item, i) => {
    const [lx, ly] = ptAt(i, 1.27);
    const cos = Math.cos(angleAt(i));
    const anchor = cos > 0.25 ? 'start' : cos < -0.25 ? 'end' : 'middle';
    return `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="${anchor}" fill="#24292f" font-size="11" font-weight="700">${escapeHtml(item.label)} ${item.pct}%</text>`;
  }).join('');

  box.innerHTML =
    `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(caption)}">` +
    rings + spokes +
    `<polygon points="${polyStr}" fill="rgba(95, 34, 217, 0.18)" stroke="#5f22d9" stroke-width="2.4" stroke-linejoin="round"/>` +
    dots + labels +
    `</svg>` +
    `<p class="radar-caption">${escapeHtml(caption)}</p>`;
  box.hidden = false;
}

/* ---------- 4. Lexicon 100 TOEIC Vocabulary Speed Flashcards ---------- */

function initVocabTrainer() {
  if (!$('vocab-card') || typeof LEXICON_VOCAB === 'undefined' || !Array.isArray(LEXICON_VOCAB) || !LEXICON_VOCAB.length) return;

  let currentBand = 'all';
  let cursor = 0;
  let flipped = false;

  function readVocabMap() {
    const raw = readStored(STORAGE_KEYS.vocab, {});
    return (raw && typeof raw === 'object' && !Array.isArray(raw)) ? raw : {};
  }

  function filteredPool() {
    const map = readVocabMap();
    if (currentBand === 'review') {
      const rev = LEXICON_VOCAB.filter(v => map[v.id] === 'review');
      return rev.length ? rev : LEXICON_VOCAB;
    }
    if (currentBand === 'all') return LEXICON_VOCAB;
    return LEXICON_VOCAB.filter(v => String(v.band) === String(currentBand));
  }

  function updateStats() {
    const map = readVocabMap();
    const mastered = LEXICON_VOCAB.filter(v => map[v.id] === 'mastered').length;
    const reviewCnt = LEXICON_VOCAB.filter(v => map[v.id] === 'review').length;
    $('vocab-stat-text').textContent = `習得 ${mastered} / ${LEXICON_VOCAB.length}語` + (reviewCnt ? ` · 要復習 ${reviewCnt}` : '');
    if ($('vocab-band-review')) {
      $('vocab-band-review').textContent = reviewCnt ? `要復習 (${reviewCnt})` : '要復習';
    }
  }

  function setFlipped(next) {
    flipped = next;
    $('vocab-stage').classList.toggle('is-flipped', flipped);
    $('vocab-meaning').hidden = !flipped;
    $('vocab-flip-hint').textContent = flipped ? 'もう一度タップで英語に戻す' : 'タップして日本語訳を確認';
  }

  function renderCard() {
    const pool = filteredPool();
    if (!pool.length) return;
    cursor = ((cursor % pool.length) + pool.length) % pool.length;
    const item = pool[cursor];
    const map = readVocabMap();
    const statusTag = map[item.id] === 'mastered' ? ' · 習得済' : map[item.id] === 'review' ? ' · 要復習' : '';
    $('vocab-card-meta').textContent = `${item.band}点帯 · ${cursor + 1} / ${pool.length}${statusTag}`;
    $('vocab-word').textContent = item.word;
    $('vocab-pos').textContent = `（${item.pos}）`;
    $('vocab-phrase').textContent = item.phrase;
    $('vocab-meaning-main').textContent = item.meaning;
    $('vocab-phrase-ja').textContent = item.phraseJa;
    setFlipped(false);
    updateStats();
  }

  function markCurrent(status) {
    const pool = filteredPool();
    if (!pool.length) return;
    const item = pool[cursor % pool.length];
    const map = readVocabMap();
    map[item.id] = status;
    writeStored(STORAGE_KEYS.vocab, map);
    recordStudyActivity();
    refreshHomeLearning();
    cursor = (cursor + 1) % filteredPool().length;
    renderCard();
  }

  $('vocab-stage').addEventListener('click', () => setFlipped(!flipped));
  $('vocab-stage').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setFlipped(!flipped);
    }
  });

  $('btn-vocab-speak').addEventListener('click', e => {
    e.stopPropagation();
    const pool = filteredPool();
    if (!pool.length || !speechSupported()) return;
    const item = pool[cursor % pool.length];
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(`${item.word}. ${item.phrase}`);
    u.lang = 'en-US';
    u.rate = 0.94;
    window.speechSynthesis.speak(u);
  });

  $('btn-vocab-review').addEventListener('click', () => markCurrent('review'));
  $('btn-vocab-master').addEventListener('click', () => markCurrent('mastered'));

  document.querySelectorAll('.vocab-band-btn[data-vocab-band]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentBand = btn.dataset.vocabBand;
      cursor = 0;
      document.querySelectorAll('.vocab-band-btn[data-vocab-band]').forEach(b => b.classList.toggle('is-active', b === btn));
      renderCard();
    });
  });

  // Start on first unmastered word so returning learners continue seamlessly
  const initialMap = readVocabMap();
  const firstUnmastered = LEXICON_VOCAB.findIndex(v => initialMap[v.id] !== 'mastered');
  cursor = firstUnmastered >= 0 ? firstUnmastered : 0;
  renderCard();
}

/* ---------- 5. Deep-Link Launch (?mode=quick|sprint|dictation, ?practice=5, ?drill=pos, ?view=vocab|paraphrase, ?challenge=...) ---------- */

function handleInitialDeepLink() {
  let params;
  try { params = new URLSearchParams(window.location.search); } catch (e) { return false; }
  const mode = params.get('mode');
  const prac = params.get('practice');
  const pracCount = Number(params.get('count')) || 0;
  const fromSa = params.get('sa') === '1';
  const drill = params.get('drill');
  const view = params.get('view');
  const challenge = params.get('challenge');
  if (!mode && !prac && !drill && !view && !params.has('challenge')) return false;

  try {
    const cleanParams = new URLSearchParams(window.location.search);
    ['mode', 'practice', 'count', 'sa', 'drill', 'view', 'challenge'].forEach(k => cleanParams.delete(k));
    const qs = cleanParams.toString();
    history.replaceState(null, '', window.location.pathname + (qs ? `?${qs}` : '') + window.location.hash);
    if (params.has('challenge')) loadAnalyticsTag();
  } catch (e) {}

  if (challenge && typeof launchFriendChallenge === 'function' && launchFriendChallenge(challenge)) {
    return true;
  }
  if (drill && PINPOINT_TOPICS[drill]) {
    startPinpointDrill(drill);
    return true;
  }
  if (prac && /^[1-7]$/.test(prac)) {
    const pNum = Number(prac);
    startListeningPractice(pNum, selectListeningPractice(pNum, pracCount), { selfAnalysisPractice: fromSa });
    return true;
  }
  if (mode === 'dictation' && typeof startDictationGym === 'function') { startDictationGym(); return true; }
  if (mode === 'sprint') { startPart5Sprint(); return true; }
  if (mode === 'resume' && getValidSavedSession()) { resumeSavedSession(); return true; }
  if (mode === 'quick-review') { startQuickReview(); return true; }
  if (mode === 'weak') { startWeakPractice(); return true; }
  if (mode === 'quick') { startDiagnosticDirect(startQuickCombinedDiagnostic); return true; }
  if (mode === 'reading') { startDiagnosticDirect(startReadingDiagnostic); return true; }
  if (mode === 'listening') { startDiagnosticDirect(startListeningDiagnostic); return true; }
  if (mode === 'combined') { startDiagnosticDirect(startCombinedDiagnostic); return true; }
  if (view === 'paraphrase') {
    window.location.href = '/toeic-paraphrase/#pp-drill';
    return true;
  }
  return launchPlannerView(view);
}

function launchPlannerView(view) {
  function focusCard(id) {
    if (!$('home').classList.contains('is-active')) {
      setRoute('');
      document.title=DEFAULT_PAGE_TITLE;
      showScreen('home');
    }
    requestAnimationFrame(()=>{
      const target=$(id);
      target.scrollIntoView({behavior:'instant',block:'center'});
      target.focus({preventScroll:true});
    });
  }
  if (view === 'planner-review') {
    const due = selectWeakQuestions(5, reviewQueue(getWeakRecords(), localDateKey()));
    if (due.length) beginTest(due, 'weak', 'weak', { scheduled: true });
    else if (activeWeakRecords().length) startWeakPractice();
    else focusCard('daily-quiz-stem');
    return true;
  }
  if (view === 'vocab') {
    focusCard('vocab-stage');
    return true;
  }
  return false;
}

/* ---------- 6. Smart PWA Add-to-Home-Screen Card ---------- */

function initPwaInstallCard() {
  const card = $('pwa-install-card');
  const installBtn = $('btn-pwa-install');
  const dismissBtn = $('btn-pwa-dismiss');
  const subEl = $('pwa-install-sub');
  if (!card || !installBtn || !dismissBtn) return;

  const isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  if (isStandalone || readStored(STORAGE_KEYS.pwaDismissed, false)) return;

  let deferredPrompt = null;
  const isIosSafari = /iphone|ipad|ipod/i.test(navigator.userAgent) && /safari/i.test(navigator.userAgent) && !/crios|fxios|edgios/i.test(navigator.userAgent);

  if (isIosSafari) {
    installBtn.textContent = 'やり方を見る';
    card.hidden = false;
  }

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    if (readStored(STORAGE_KEYS.pwaDismissed, false)) return;
    deferredPrompt = e;
    installBtn.textContent = '追加する';
    card.hidden = false;
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    card.hidden = true;
  });

  installBtn.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try { await deferredPrompt.userChoice; } catch (e) {}
      deferredPrompt = null;
      card.hidden = true;
    } else if (isIosSafari && subEl) {
      subEl.innerHTML = 'Safari下部の <strong>共有ボタン［↑］</strong> → <strong>「ホーム画面に追加」</strong> をタップするとアプリとして追加されます。';
      installBtn.hidden = true;
    }
  });

  dismissBtn.addEventListener('click', () => {
    writeStored(STORAGE_KEYS.pwaDismissed, true);
    card.hidden = true;
  });
}

/* ---------- 7. Exam Countdown Coach & Study Calendar (.ics) Export ---------- */

function getSavedExamDate() {
  const raw = readStored(STORAGE_KEYS.examDate, '');
  return (typeof raw === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw)) ? raw : '';
}

function daysUntilDateKey(dateKey) {
  if (!dateKey) return null;
  const [y, m, d] = dateKey.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}

function refreshExamCountdown() {
  renderStudyPlan(getHistory(), getTargetScore());
  refreshDailyProgress();
  const badge = $('home-exam-badge');
  const advice = $('home-exam-advice');
  const calBtn = $('btn-exam-cal');
  const toggleBtn = $('btn-exam-toggle');
  const input = $('exam-date-input');
  if (!badge || !advice || !toggleBtn) return;

  const dateKey = getSavedExamDate();
  if (input) input.value = dateKey || '';
  badge.classList.remove('is-set', 'is-soon');

  if (!dateKey) {
    badge.textContent = '次の受験日：未設定';
    toggleBtn.textContent = '受験日を設定';
    advice.hidden = true;
    if (calBtn) calBtn.hidden = true;
    return;
  }

  const diff = daysUntilDateKey(dateKey);
  toggleBtn.textContent = '日程変更';
  if (calBtn) calBtn.hidden = diff < 0;

  if (diff < 0) {
    badge.textContent = `受験日（${dateKey}）経過`;
    advice.textContent = '受験おつかれさまでした！次の目標試験日を設定すると逆算プランが切り替わります。';
    advice.hidden = false;
  } else if (diff === 0) {
    badge.classList.add('is-soon');
    badge.textContent = '本日がTOEIC受験日です！';
    advice.textContent = '新しいことは詰め込まず、Part 6終了＝残り55分の時計ルールだけ意識して力を出し切りましょう！';
    advice.hidden = false;
  } else if (diff <= 7) {
    badge.classList.add('is-soon');
    badge.textContent = `試験日まで あと ${diff}日（${dateKey}）`;
    advice.textContent = '直前仕上げ期：新規教材は増やさず「苦手問題の卒業」と「Part 5 20秒タイムアタック」で取りこぼしをゼロにしましょう。';
    advice.hidden = false;
  } else if (diff <= 30) {
    badge.classList.add('is-set');
    badge.textContent = `試験日まで あと ${diff}日（${dateKey}）`;
    advice.textContent = '弱点集中期：診断で出た最弱点テーマの「ピンポイント10問特訓」を回し、週1回クイック診断で伸びを確認しましょう。';
    advice.hidden = false;
  } else {
    badge.classList.add('is-set');
    badge.textContent = `試験日まで あと ${diff}日（${dateKey}）`;
    advice.textContent = '基礎養成期：毎日の「今日の5問」＋「スピード単語帳10語」で連続学習ストリークを伸ばすのが最短ルートです。';
    advice.hidden = false;
  }
}

function downloadExamStudyIcs() {
  const dateKey = getSavedExamDate();
  if (!dateKey) return;
  const compactExam = dateKey.replace(/-/g, '');
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const startDateCompact = `${tomorrow.getFullYear()}${String(tomorrow.getMonth() + 1).padStart(2, '0')}${String(tomorrow.getDate()).padStart(2, '0')}`;
  const goal = getTargetScore();
  const goalLabel = goal ? `（目標 ${goal}点）` : '';

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LexSophia//TOEIC Study Planner//JA',
    'BEGIN:VEVENT',
    `DTSTART;VALUE=DATE:${compactExam}`,
    `SUMMARY:TOEIC受験日${goalLabel} - LexSophia`,
    'DESCRIPTION:受験票・証明写真・本人確認書類・HB鉛筆・アナログ腕時計を確認！ https://mylexsophia.com/',
    'END:VEVENT',
    'BEGIN:VEVENT',
    `DTSTART:${startDateCompact}T200000`,
    `DTEND:${startDateCompact}T201000`,
    `RRULE:FREQ=DAILY;UNTIL=${compactExam}T235959`,
    `SUMMARY:LexSophia 毎日10分TOEIC演習${goalLabel}`,
    'DESCRIPTION:今日の5問＆スピード単語帳で連続学習をキープ！ https://mylexsophia.com/',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `LexSophia_TOEIC_Plan_${compactExam}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function initExamCountdown() {
  const toggleBtn = $('btn-exam-toggle');
  const picker = $('home-exam-picker');
  const input = $('exam-date-input');
  const clearBtn = $('btn-exam-clear');
  const calBtn = $('btn-exam-cal');
  if (!toggleBtn || !picker || !input) return;

  input.min = localDateKey(new Date()) || '';

  toggleBtn.addEventListener('click', () => {
    picker.hidden = !picker.hidden;
  });

  input.addEventListener('change', () => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(input.value)) {
      writeStored(STORAGE_KEYS.examDate, input.value);
      syncLinkedPlan();
      picker.hidden = true;
      refreshExamCountdown();
    }
  });

  document.querySelectorAll('[data-exam-offset]').forEach(btn => {
    btn.addEventListener('click', () => {
      const days = Number(btn.dataset.examOffset) || 30;
      const d = new Date();
      d.setDate(d.getDate() + days);
      const key = localDateKey(d);
      if (key) {
        writeStored(STORAGE_KEYS.examDate, key);
        syncLinkedPlan();
        picker.hidden = true;
        refreshExamCountdown();
      }
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      try { localStorage.removeItem(STORAGE_KEYS.examDate); } catch (e) {}
      syncLinkedPlan();
      picker.hidden = true;
      refreshExamCountdown();
    });
  }

  if (calBtn) calBtn.addEventListener('click', downloadExamStudyIcs);
  refreshExamCountdown();
}

/* ---------- 8. Weak-Topic Pinpoint Drills & History Wrong-Item Retry ---------- */

const PINPOINT_TOPICS = {
  pos: {
    part: 5,
    label: '品詞問題',
    filter: q => q.part === 5 && ['parts of speech', 'word forms', 'adverbs', 'adjective modifier', 'adverb modifier'].includes(q.focus)
  },
  tense: {
    part: 5,
    label: '動詞・時制・態',
    filter: q => q.part === 5 && ['verb tense', 'subject-verb agreement', 'passive voice', 'transitive verbs', 'time clause tense', 'past counterfactual', 'verb form'].includes(q.focus)
  },
  connectors: {
    part: 5,
    label: '接続詞・前置詞・文構造',
    filter: q => q.part === 5 && (q.skill === 'structure' || ['prepositions', 'conjunctions', 'relative pronouns', 'sentence structure', 'conjunction vs preposition', 'conditions', 'contrast', 'gerund after preposition', 'relative possessives', 'time conjunctions', 'inversion'].includes(q.focus))
  },
  vocab: {
    part: 5,
    label: '語彙・コロケーション',
    filter: q => q.part === 5 && (q.skill === 'vocabulary' || ['vocabulary', 'collocations', 'word choice', 'business collocations'].includes(q.focus))
  },
  p2indirect: {
    part: 2,
    label: 'Part 2 間接・変化球応答',
    filter: q => q.part === 2 && q.focus !== 'wh-question'
  },
  p7multi: {
    part: 7,
    label: 'Part 7 複数文書照合',
    isPassageSet: true,
    filter: q => q.part === 7 && PASSAGES[q.passageId] && Array.isArray(PASSAGES[q.passageId].sections)
  }
};
const pinpointPrevIds = {};

function startPinpointDrill(topicKey) {
  const cfg = PINPOINT_TOPICS[topicKey];
  if (!cfg) return;
  stopSpeech();

  const sourceBank = cfg.part <= 4 ? LISTENING_BANK : QUESTION_BANK;
  const pool = sourceBank.filter(cfg.filter);
  const seen = new Set(pinpointPrevIds[topicKey] || []);
  let qs = [];
  if (cfg.isPassageSet) {
    const groups = new Map();
    pool.forEach(q => {
      if (!groups.has(q.passageId)) groups.set(q.passageId, []);
      groups.get(q.passageId).push(q);
    });
    qs = pickPassageSets([...groups.values()], 2, seen).flat();
  } else {
    qs = pickFreshQuestions(pool, Math.min(10, pool.length), seen);
  }
  if (!qs.length) return;
  pinpointPrevIds[topicKey] = qs.map(q => q.id);
  startListeningPractice(cfg.part, qs);
}

function launchSkillDrillFromResult(skillKey) {
  const map = {
    grammar: 'pos',
    structure: 'connectors',
    vocabulary: 'vocab',
    reading: 'p7multi',
    response: 'p2indirect'
  };
  if (map[skillKey]) {
    startPinpointDrill(map[skillKey]);
    return;
  }
  const partMap = { photo: 1, conversation: 3, talk: 4 };
  if (partMap[skillKey]) {
    launchWeakPartFromResults(partMap[skillKey]);
  }
}

function startHistoryWrongDrill(wrongIds) {
  if (!Array.isArray(wrongIds) || !wrongIds.length) return;
  const byId = new Map(ALL_QUESTION_BANK.map(q => [q.id, q]));
  const used = new Set();
  const selected = [];
  for (const id of wrongIds) {
    const q = byId.get(id);
    if (!q || used.has(q.id)) continue;
    const group = q.part === 6
      ? QUESTION_BANK.filter(x => x.part === 6 && x.passageId === q.passageId)
      : ([3, 4].includes(q.part)
        ? LISTENING_BANK.filter(x => x.part === q.part && x.audioId === q.audioId)
        : [q]);
    group.forEach(x => {
      if (!used.has(x.id)) {
        used.add(x.id);
        selected.push(x);
      }
    });
  }
  if (!selected.length) return;
  beginTest(selected, 'weak', 'weak');
}

document.querySelectorAll('[data-pinpoint]').forEach(btn => {
  btn.addEventListener('click', () => startPinpointDrill(btn.dataset.pinpoint));
});
if ($('btn-r-weak-skill')) {
  $('btn-r-weak-skill').addEventListener('click', () => launchSkillDrillFromResult($('btn-r-weak-skill').dataset.skillKey));
}
if ($('btn-listen-weak-skill')) {
  $('btn-listen-weak-skill').addEventListener('click', () => launchSkillDrillFromResult($('btn-listen-weak-skill').dataset.skillKey));
}

/* ---------- 9. Part 5 "20-Second Sprint (Time Attack 10Q)" Mode ---------- */

const SPRINT_LIMIT_SEC = 20;
let sprintIntervalId = null;
let sprintPrevIds = [];
let lastSprintShareSummary = null;

function clearSprintTimer() {
  if (sprintIntervalId) {
    clearInterval(sprintIntervalId);
    sprintIntervalId = null;
  }
}

function startSprintQuestionClock() {
  clearSprintTimer();
  const barWrap = $('sprint-bar-wrap');
  const secEl = $('sprint-sec-left');
  const fillEl = $('sprint-bar-fill');
  if (!barWrap || !secEl || !fillEl) return;
  barWrap.hidden = false;
  fillEl.style.width = '100%';
  fillEl.classList.remove('is-warn', 'is-danger');
  secEl.textContent = '20.0s';

  sprintIntervalId = setInterval(() => {
    if (state.mode !== 'sprint' || !$('test').classList.contains('is-active')) {
      clearSprintTimer();
      return;
    }
    const elapsed = (Date.now() - state.questionShownAt) / 1000;
    const rem = Math.max(0, SPRINT_LIMIT_SEC - elapsed);
    secEl.textContent = `${rem.toFixed(1)}s`;
    fillEl.style.width = `${(rem / SPRINT_LIMIT_SEC) * 100}%`;
    fillEl.classList.toggle('is-warn', rem <= 8 && rem > 4);
    fillEl.classList.toggle('is-danger', rem <= 4);
    if (rem <= 0) {
      advanceSprintQuestion(true);
    }
  }, 100);
}

function renderSprintCurrentQuestion() {
  renderDiagnosticQuestion();
  $('part-tag').innerHTML = 'Part 5 タイムアタック <small>· 1問20秒制限</small>';
  startSprintQuestionClock();
}

function startPart5Sprint(customQuestions = null, challengeInfo = null) {
  const pool = QUESTION_BANK.filter(q => q.part === 5);
  const qs = Array.isArray(customQuestions) && customQuestions.length
    ? customQuestions
    : pickFreshQuestions(pool, 10, new Set(sprintPrevIds));
  sprintPrevIds = qs.map(q => q.id);
  diagnosticQualificationProfile = null;
  beginTest(qs, 'sprint', 'reading', { challenge: challengeInfo || null });
  renderSprintCurrentQuestion();
}

function advanceSprintQuestion(timedOut = false) {
  if (state.mode !== 'sprint') return;
  if (!timedOut && state.selected === null) return;
  clearSprintTimer();
  const rawSec = (Date.now() - state.questionShownAt) / 1000;
  const sec = timedOut && state.selected === null ? SPRINT_LIMIT_SEC : clamp(rawSec, 0.2, SPRINT_LIMIT_SEC);
  const chosen = state.selected !== null ? state.selected : -1;
  state.responses[state.index] = { choice: chosen, seconds: sec, timedOut: Boolean(timedOut && state.selected === null) };

  if (state.index + 1 < state.questions.length) {
    state.index += 1;
    renderSprintCurrentQuestion();
    window.scrollTo(0, 0);
  } else {
    finishSprint();
  }
}

function finishSprint() {
  clearSprintTimer();
  clearInterval(state.timerId);
  stopSpeech();
  updateWeakRecords(state.questions, state.responses);
  recordStudyActivity();

  const total = state.questions.length;
  const correct = state.questions.filter((q, i) => state.responses[i].choice === q.answer).length;
  const timeouts = state.responses.filter(r => r.timedOut).length;
  const totalSec = state.responses.reduce((s, r) => s + (r.seconds || 0), 0);
  const avgSec = totalSec / Math.max(total, 1);

  let rank = 'C';
  let comment = 'まずは品詞・動詞の形を「全文和訳せず空欄前後で即決」する型を身につけましょう！';
  let owl = 'img/owl-pink-oops.png';
  if (correct >= 9 && avgSec <= 14) {
    rank = 'S';
    comment = '圧巻のSランク！本番860点超ペースのスピード＆精度です！';
    owl = 'img/owl-amber.png';
  } else if (correct >= 8 && avgSec <= 18) {
    rank = 'A';
    comment = 'ナイスAランク！本番の「Part 5＝10分通過」が十分狙える実力です！';
    owl = 'img/owl-amber.png';
  } else if (correct >= 6) {
    rank = 'B';
    comment = 'Bランク！基礎は取れています。迷った問題の解説を確認してあと2問＆3秒短縮を狙いましょう。';
    owl = 'img/owl-pink.png';
  }

  if (typeof recordBadgeProgress === 'function') {
    recordBadgeProgress({ sprintCompleted: true, sprintRank: rank });
  }
  refreshHomeLearning();

  const badge = $('sprint-rank-badge');
  badge.textContent = rank;
  badge.classList.toggle('is-s', rank === 'S');
  $('sprint-rank-comment').textContent = comment;
  $('sprint-res-owl').src = owl;
  $('sprint-stat-score').textContent = `${correct} / ${total}`;
  $('sprint-stat-avg').textContent = `${avgSec.toFixed(1)}秒`;
  $('sprint-stat-timeout').textContent = `${timeouts}問`;
  if ($('sprint-challenge-status')) $('sprint-challenge-status').textContent = '';
  lastSprintShareSummary = { rank, correct, total, avgSec: avgSec.toFixed(1), totalSec: Math.round(totalSec) };

  if (typeof renderSprintChallengeVs === 'function') {
    renderSprintChallengeVs(correct, total, avgSec);
  }

  $('sprint-all-review').innerHTML = state.questions.map((q, i) => {
    const r = state.responses[i];
    const ok = r.choice === q.answer;
    const statusLabel = r.timedOut ? '時間切れ' : (ok ? '正解' : '不正解');
    return `<details class="lp-review"><summary>${i + 1}問目 · ${statusLabel}（${r.seconds.toFixed(1)}秒）</summary>` +
      practiceReviewHtml(q, i) + `</details>`;
  }).join('');

  showScreen('sprint-results');
  $('sprint-res-title').focus();
}

function shareSprintOnX() {
  if (!lastSprintShareSummary) return;
  const s = lastSprintShareSummary;
  const txt = `LexSophia「Part 5 1問20秒タイムアタック」で【${s.rank}ランク】獲得！\n正解 ${s.correct}/${s.total}問 · 平均 ${s.avgSec}秒/問\n#LexSophia #TOEIC`;
  const url = 'https://mylexsophia.com/?mode=sprint';
  window.open('https://twitter.com/intent/tweet?text=' + encodeURIComponent(txt) + '&url=' + encodeURIComponent(url), '_blank', 'noopener,width=600,height=540');
}

if ($('btn-start-sprint')) $('btn-start-sprint').addEventListener('click', () => startPart5Sprint());
if ($('btn-sprint-again')) $('btn-sprint-again').addEventListener('click', () => startPart5Sprint());
if ($('btn-sprint-x')) $('btn-sprint-x').addEventListener('click', shareSprintOnX);

/* ---------- 10. Listening Shadowing & 1-Sentence Loop Gym ---------- */

let activeShadowKey = null;
let shadowLoopActive = false;
let shadowLoopTimer = null;

function resetShadowingLoopState() {
  shadowLoopActive = false;
  activeShadowKey = null;
  clearTimeout(shadowLoopTimer);
  shadowLoopTimer = null;
  document.querySelectorAll('.sg-btn.is-active').forEach(b => {
    b.classList.remove('is-active');
    if (b.dataset.sgKind === 'loop') b.textContent = 'ループ';
    else b.textContent = '▶ 再生';
  });
}

function playShadowLine(clipSrc, fallbackText, shouldLoop, btnEl, lineKey) {
  const togglingSame = activeShadowKey === lineKey && (state.speaking || shadowLoopActive);
  stopSpeech();
  if (togglingSame) return;

  activeShadowKey = lineKey;
  shadowLoopActive = shouldLoop;
  state.speaking = true;
  const run = state.speechRun;

  if (btnEl) {
    btnEl.classList.add('is-active');
    btnEl.textContent = shouldLoop ? '■ ループ停止' : '■ 停止';
  }

  const triggerNextOrEnd = () => {
    if (run !== state.speechRun) return;
    if (shadowLoopActive) {
      shadowLoopTimer = setTimeout(runOnce, 650);
    } else {
      state.speaking = false;
      resetShadowingLoopState();
    }
  };

  const speakFallback = () => {
    if (!speechSupported() || !fallbackText) {
      state.speaking = false;
      resetShadowingLoopState();
      return;
    }
    const u = new SpeechSynthesisUtterance(fallbackText);
    u.lang = 'en-US';
    u.rate = 0.92 * (state.audioRate || 1.0);
    u.onend = triggerNextOrEnd;
    u.onerror = () => { state.speaking = false; resetShadowingLoopState(); };
    window.speechSynthesis.speak(u);
  };

  function runOnce() {
    if (run !== state.speechRun) return;
    if (clipSrc) {
      const audio = new Audio(EMBEDDED_AUDIO[clipSrc] || clipSrc);
      state.activeAudio = audio;
      audio.defaultPlaybackRate = state.audioRate || 1.0;
      audio.playbackRate = state.audioRate || 1.0;
      audio.onended = triggerNextOrEnd;
      audio.onerror = speakFallback;
      const p = audio.play();
      if (p && typeof p.catch === 'function') p.catch(speakFallback);
    } else {
      speakFallback();
    }
  }
  runOnce();
}

function renderShadowingGym(containerId, q) {
  const box = $(containerId);
  if (!box) return;
  if (!q || questionSection(q) !== 'listening') {
    box.hidden = true;
    box.innerHTML = '';
    return;
  }
  const audioData = LISTENING_AUDIO[q.audioId];
  const segments = (audioData && Array.isArray(audioData.segments) && audioData.segments.length)
    ? audioData.segments.map(s => s.text)
    : (q.part === 1
      ? [`Look at the picture. ${q.choices.map((c, i) => `${LETTERS[i]}. ${c}`).join(' ')}`]
      : []);
  const jaSegs = (audioData && Array.isArray(audioData.jaSegments)) ? audioData.jaSegments : [];
  if (!segments.length) {
    box.hidden = true;
    box.innerHTML = '';
    return;
  }

  const hq = HQ_LISTENING_AUDIO[q.id] || {};
  const passageClips = hq.passage || [];
  const questionClips = hq.question || [];

  const rowsHtml = segments.map((enText, idx) => {
    let clipSrc = '';
    if (passageClips.length === segments.length) {
      clipSrc = passageClips[idx];
    } else if (segments.length === 1 && questionClips.length === 1) {
      clipSrc = questionClips[0];
    } else if (q.part === 2 && idx === 0 && questionClips.length >= 1) {
      clipSrc = questionClips[0];
    }
    const jaText = jaSegs[idx] || '';
    return `<div class="shadow-line">` +
      `<div class="shadow-line__text">` +
      `<p class="shadow-line__en">${escapeHtml(enText)}</p>` +
      (jaText ? `<p class="shadow-line__ja">${escapeHtml(jaText)}</p>` : '') +
      `</div>` +
      `<div class="shadow-line__btns">` +
      `<button type="button" class="sg-btn" data-sg-kind="once" data-sg-idx="${idx}" data-sg-clip="${escapeHtml(clipSrc)}">▶ 再生</button>` +
      `<button type="button" class="sg-btn" data-sg-kind="loop" data-sg-idx="${idx}" data-sg-clip="${escapeHtml(clipSrc)}">ループ</button>` +
      `</div></div>`;
  }).join('');

  box.innerHTML =
    `<div class="shadow-gym" data-mask="both">` +
    `<div class="shadow-gym__head">` +
    `<span class="shadow-gym__title">1文リピート・シャドーイング練習</span>` +
    `<div class="shadow-masks" role="group" aria-label="字幕表示切替">` +
    `<button type="button" class="shadow-mask-btn is-active" data-sg-mask="both">英文＋和訳</button>` +
    `<button type="button" class="shadow-mask-btn" data-sg-mask="en">英文のみ</button>` +
    `<button type="button" class="shadow-mask-btn" data-sg-mask="ja">和訳のみ</button>` +
    `<button type="button" class="shadow-mask-btn" data-sg-mask="blind">字幕なし</button>` +
    `</div></div>` +
    `<div class="shadow-lines">${rowsHtml}</div>` +
    `</div>`;
  box.hidden = false;

  const gymEl = box.querySelector('.shadow-gym');
  box.querySelectorAll('[data-sg-mask]').forEach(mBtn => {
    mBtn.addEventListener('click', () => {
      gymEl.dataset.mask = mBtn.dataset.sgMask;
      box.querySelectorAll('[data-sg-mask]').forEach(b => b.classList.toggle('is-active', b === mBtn));
    });
  });

  box.querySelectorAll('.sg-btn').forEach(sBtn => {
    sBtn.addEventListener('click', () => {
      const idx = Number(sBtn.dataset.sgIdx);
      const clip = sBtn.dataset.sgClip || '';
      const loop = sBtn.dataset.sgKind === 'loop';
      playShadowLine(clip, segments[idx], loop, sBtn, `${containerId}-${q.id}-${idx}-${sBtn.dataset.sgKind}`);
    });
  });
}

/* ---------- 11. Print / Save A4 PDF Study Report ---------- */

function printCurrentDiagnosticReport() {
  document.querySelectorAll('.screen.is-active .reveal').forEach(el => el.classList.add('is-in'));
  document.querySelectorAll('.screen.is-active .pv.is-pending').forEach(el => el.classList.remove('is-pending'));
  document.querySelectorAll('.screen.is-active .steps').forEach(el => el.classList.add('is-collapsed'));
  window.print();
}

if ($('btn-r-print')) $('btn-r-print').addEventListener('click', printCurrentDiagnosticReport);
if ($('btn-audio-print')) $('btn-audio-print').addEventListener('click', printCurrentDiagnosticReport);

/* ---------- 12. Question Flagging (迷った・保存) & Saved Bookmarks ---------- */

const VALID_QUESTION_IDS = new Set(ALL_QUESTION_BANK.map(q => q.id));
const ALL_Q_INDEX_BY_ID = new Map(ALL_QUESTION_BANK.map((q, idx) => [q.id, idx]));

function getBookmarkIds() {
  const raw = readStored(STORAGE_KEYS.bookmarks, []);
  if (!Array.isArray(raw)) return [];
  return Array.from(new Set(raw.filter(id => typeof id === 'string' && VALID_QUESTION_IDS.has(id))));
}

function saveBookmarkIds(ids) {
  const clean = Array.from(new Set((ids || []).filter(id => typeof id === 'string' && VALID_QUESTION_IDS.has(id))));
  writeStored(STORAGE_KEYS.bookmarks, clean);
  return clean;
}

function currentTestFlagTargets(fallbackQ) {
  const q = state.questions[state.index] || fallbackQ;
  if (!q) return [];
  if (state.mode === 'part-practice') return practiceCurrentSet(q);
  if (isListeningSetQuestion(q)) return currentListeningSet(q);
  return [q];
}

function syncTestFlagButton(q) {
  const btn = $('btn-flag-q');
  if (!btn) return;
  const targets = currentTestFlagTargets(q);
  const savedSet = new Set(getBookmarkIds());
  const flagged = targets.some(item =>
    (state.flaggedInSession && state.flaggedInSession.has(item.id)) || savedSet.has(item.id)
  );
  btn.setAttribute('aria-pressed', String(flagged));
  btn.textContent = flagged ? '迷った保存済み' : '迷ったので保存';
}

function toggleTestQuestionFlag() {
  const targets = currentTestFlagTargets();
  if (!targets.length) return;
  if (!state.flaggedInSession) state.flaggedInSession = new Set();
  const savedSet = new Set(getBookmarkIds());
  const currentlySaved = targets.every(item => savedSet.has(item.id));
  targets.forEach(item => {
    if (currentlySaved) {
      savedSet.delete(item.id);
      state.flaggedInSession.delete(item.id);
    } else {
      savedSet.add(item.id);
      state.flaggedInSession.add(item.id);
    }
  });
  saveBookmarkIds([...savedSet]);
  syncTestFlagButton(targets[0]);
  refreshHomeLearning();
}

function syncReviewFlagButton(q) {
  const btn = $('btn-rv-flag');
  if (!btn || !q) return;
  const saved = new Set(getBookmarkIds()).has(q.id);
  btn.setAttribute('aria-pressed', String(saved));
  btn.textContent = saved ? '迷った保存済み' : '迷ったので保存';
}

function toggleReviewQuestionFlag() {
  const item = state.reviewItems && state.reviewItems[state.reviewIndex];
  if (!item || !item.question) return;
  const q = item.question;
  const savedSet = new Set(getBookmarkIds());
  if (savedSet.has(q.id)) savedSet.delete(q.id);
  else savedSet.add(q.id);
  saveBookmarkIds([...savedSet]);
  syncReviewFlagButton(q);
  refreshHomeLearning();
}

function refreshBookmarksCard() {
  const btn = $('btn-bookmarks-home');
  const note = $('home-bookmarks-count');
  if (!btn || !note) return;
  const ids = getBookmarkIds();
  btn.disabled = ids.length === 0;
  note.textContent = ids.length > 0
    ? `${ids.length}問保存中 · タップして演習`
    : '問題画面で「迷ったので保存」した問題がたまります';
}

function startBookmarksPractice() {
  const ids = getBookmarkIds();
  if (!ids.length) return;
  const byId = new Map(ALL_QUESTION_BANK.map(q => [q.id, q]));
  const used = new Set();
  const selected = [];
  for (const id of ids) {
    const q = byId.get(id);
    if (!q || used.has(q.id)) continue;
    const group = q.part === 6
      ? QUESTION_BANK.filter(x => x.part === 6 && x.passageId === q.passageId)
      : ([3, 4].includes(q.part)
        ? LISTENING_BANK.filter(x => x.part === q.part && x.audioId === q.audioId)
        : [q]);
    if (selected.length && selected.length + group.length > 20) continue;
    group.forEach(x => {
      if (!used.has(x.id)) {
        used.add(x.id);
        selected.push(x);
      }
    });
    if (selected.length >= 20) break;
  }
  if (!selected.length) return;
  const order = new Map(ALL_QUESTION_BANK.map((q, i) => [q.id, i]));
  selected.sort((a, b) => a.part - b.part || order.get(a.id) - order.get(b.id));
  beginTest(selected, 'weak', 'weak');
}

if ($('btn-flag-q')) $('btn-flag-q').addEventListener('click', toggleTestQuestionFlag);
if ($('btn-rv-flag')) $('btn-rv-flag').addEventListener('click', toggleReviewQuestionFlag);
if ($('btn-bookmarks-home')) $('btn-bookmarks-home').addEventListener('click', startBookmarksPractice);

/* ---------- 13. Stateless Friend Challenge Link (/?challenge=...) & VS Card ---------- */

function encodeChallengeToken(payload) {
  if (!payload || !Array.isArray(payload.qIds) || !payload.qIds.length) return '';
  const indices = payload.qIds.map(id => ALL_Q_INDEX_BY_ID.get(id)).filter(n => Number.isInteger(n));
  if (indices.length !== payload.qIds.length) return '';
  const raw = [
    'v1',
    payload.kind,
    indices.join(','),
    Math.round(Number(payload.score) || 0),
    Math.round(Number(payload.maxScore) || 0),
    Math.max(1, Math.round(Number(payload.sec) || 1))
  ].join('|');
  try {
    return btoa(raw).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  } catch (e) {
    return '';
  }
}

function decodeChallengeToken(token) {
  if (typeof token !== 'string' || token.length < 6 || token.length > 400) return null;
  try {
    const b64 = token.replace(/-/g, '+').replace(/_/g, '/');
    const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
    const raw = atob(padded);
    const parts = raw.split('|');
    if (parts.length !== 6 || parts[0] !== 'v1') return null;
    const kind = parts[1];
    if (!['sprint', 'reading', 'listening', 'combined', 'quick'].includes(kind)) return null;
    const indices = parts[2].split(',').map(s => Number(s));
    if (indices.length < 5 || indices.length > 45) return null;
    const questions = [];
    for (const idx of indices) {
      if (!Number.isInteger(idx) || idx < 0 || idx >= ALL_QUESTION_BANK.length) return null;
      questions.push(ALL_QUESTION_BANK[idx]);
    }
    const score = clamp(Math.round(Number(parts[3]) || 0), 0, 990);
    const maxScore = clamp(Math.round(Number(parts[4]) || 10), 1, 990);
    const sec = clamp(Math.round(Number(parts[5]) || 60), 1, 7200);
    return { kind, questions, score, maxScore, sec };
  } catch (e) {
    return null;
  }
}

async function copyTextSafe(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) {}
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    return true;
  } catch (e) {
    return false;
  }
}

async function shareFriendChallenge(source) {
  let kind = 'quick';
  let score = 0;
  let maxScore = 990;
  let sec = 60;
  let statusId = 'r-percentile-status';
  let label = 'TOEIC診断';

  if (source === 'sprint') {
    if (!lastSprintShareSummary || !state.questions.length) return;
    kind = 'sprint';
    score = lastSprintShareSummary.correct;
    maxScore = lastSprintShareSummary.total;
    sec = lastSprintShareSummary.totalSec || Math.round(Number(lastSprintShareSummary.avgSec) * maxScore);
    statusId = 'sprint-challenge-status';
    label = `Part 5 タイムアタック10問（記録: ${score}/${maxScore}問 · 平均${lastSprintShareSummary.avgSec}秒）`;
  } else {
    if (!state.shareResult || !state.questions.length) return;
    kind = state.isQuick ? 'quick' : (state.assessmentMode || 'reading');
    score = state.shareResult.score;
    maxScore = state.shareResult.maxScore;
    sec = Math.round(state.shareResult.seconds || 60);
    statusId = source === 'audio' ? 'audio-percentile-status' : 'r-percentile-status';
    label = `${state.shareResult.title}（記録: 予想${score}/${maxScore}点）`;
  }

  const token = encodeChallengeToken({
    kind,
    qIds: state.questions.map(q => q.id),
    score,
    maxScore,
    sec
  });
  if (!token) return;

  const url = `https://mylexsophia.com/?challenge=${token}`;
  recordBadgeProgress({ challengeShared: true });
  refreshHomeLearning();

  const copied = await copyTextSafe(url);
  const statusEl = $(statusId);
  if (statusEl) {
    statusEl.textContent = copied
      ? '対戦URLをコピーしました！LINEやXで友達に送ると同じ問題セットで対決できます'
      : `対戦URL: ${url}`;
  }
  if (navigator.share && window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
    try {
      await navigator.share({
        title: 'LexSophia フレンド対戦状',
        text: `まったく同じ問題セットで勝負しよう！ ${label}`,
        url
      });
    } catch (e) {}
  }
}

function renderSprintChallengeVs(myCorrect, total, myAvgSec) {
  const card = $('sprint-vs-card');
  if (!card) return;
  const ch = state.activeChallenge;
  if (!ch || ch.kind !== 'sprint') {
    card.hidden = true;
    card.innerHTML = '';
    return;
  }
  const chAvg = ch.sec / Math.max(1, ch.questions.length);
  let resClass = 'is-draw';
  let resText = 'DRAW · 完全同点！';
  if (myCorrect > ch.score || (myCorrect === ch.score && myAvgSec < chAvg - 0.05)) {
    resClass = 'is-win';
    resText = 'YOU WIN! · 挑戦者に勝利！';
  } else if (myCorrect < ch.score || (myCorrect === ch.score && myAvgSec > chAvg + 0.05)) {
    resClass = 'is-lose';
    resText = 'CHALLENGER WINS · あと一歩！';
  }
  card.innerHTML =
    `<div class="vs-card__head">` +
    `<span class="vs-card__kicker">FRIEND CHALLENGE VS</span>` +
    `<span class="vs-card__res ${resClass}">${resText}</span>` +
    `</div>` +
    `<div class="vs-grid">` +
    `<div class="vs-side"><p class="who">あなた</p><p class="val">${myCorrect} / ${total}</p><p class="sub">平均 ${myAvgSec.toFixed(1)}秒/問</p></div>` +
    `<span class="vs-sep">VS</span>` +
    `<div class="vs-side"><p class="who">友達（挑戦者）</p><p class="val">${ch.score} / ${ch.maxScore}</p><p class="sub">平均 ${chAvg.toFixed(1)}秒/問</p></div>` +
    `</div>`;
  card.hidden = false;
}

function renderDiagnosticChallengeVs(cardId, myScore, maxScore, myTotalSec) {
  const card = $(cardId);
  if (!card) return;
  const ch = state.activeChallenge;
  if (!ch || ch.kind === 'sprint') {
    card.hidden = true;
    card.innerHTML = '';
    return;
  }
  let resClass = 'is-draw';
  let resText = 'DRAW · 同スコア！';
  if (myScore > ch.score || (myScore === ch.score && myTotalSec < ch.sec - 2)) {
    resClass = 'is-win';
    resText = 'YOU WIN! · 挑戦者に勝利！';
  } else if (myScore < ch.score || (myScore === ch.score && myTotalSec > ch.sec + 2)) {
    resClass = 'is-lose';
    resText = 'CHALLENGER WINS · 再挑戦しよう！';
  }
  card.innerHTML =
    `<div class="vs-card__head">` +
    `<span class="vs-card__kicker">FRIEND CHALLENGE VS</span>` +
    `<span class="vs-card__res ${resClass}">${resText}</span>` +
    `</div>` +
    `<div class="vs-grid">` +
    `<div class="vs-side"><p class="who">あなた</p><p class="val">${myScore}<small style="font-size:13px"> / ${maxScore}</small></p><p class="sub">${escapeHtml(fmtDuration(myTotalSec))}</p></div>` +
    `<span class="vs-sep">VS</span>` +
    `<div class="vs-side"><p class="who">友達（挑戦者）</p><p class="val">${ch.score}<small style="font-size:13px"> / ${ch.maxScore}</small></p><p class="sub">${escapeHtml(fmtDuration(ch.sec))}</p></div>` +
    `</div>`;
  card.hidden = false;
}

function launchFriendChallenge(token) {
  const ch = decodeChallengeToken(token);
  if (!ch) return false;
  diagnosticQualificationProfile = null;
  if (ch.kind === 'sprint') {
    startPart5Sprint(ch.questions, ch);
    return true;
  }
  const assessmentMode = ch.kind === 'quick' ? 'combined' : ch.kind;
  beginTest(ch.questions, 'diagnostic', assessmentMode, { quick: ch.kind === 'quick', challenge: ch });
  return true;
}

if ($('btn-sprint-challenge')) $('btn-sprint-challenge').addEventListener('click', () => shareFriendChallenge('sprint'));
if ($('btn-r-challenge')) $('btn-r-challenge').addEventListener('click', () => shareFriendChallenge('r'));
if ($('btn-audio-challenge')) $('btn-audio-challenge').addEventListener('click', () => shareFriendChallenge('audio'));

/* ---------- 14. Paraphrase Progress Reader (Drill hosted on /toeic-paraphrase/) ---------- */

function getClearedParaphraseIds() {
  const raw = readStored(STORAGE_KEYS.paraphrase, []);
  return Array.isArray(raw) ? raw : [];
}

/* ---------- 15. Listening Cloze Dictation Gym (10Q Studio MP3) ---------- */

let dictSet = [];
let dictIndex = 0;
let dictCorrect = 0;
let dictAnswered = false;

function normalizeDictText(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[.,!?;:'"’]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function playDictationAudio() {
  const item = dictSet[dictIndex];
  if (!item) return;
  const btn = $('btn-dict-audio');
  if (state.speaking) {
    stopSpeech();
    return;
  }
  stopSpeech();
  state.speaking = true;
  const run = state.speechRun;
  if (btn) {
    btn.classList.add('is-playing');
    btn.textContent = '■ 停止する（再生中…）';
  }

  const finishPlay = () => {
    if (run !== state.speechRun) return;
    state.speaking = false;
    state.activeAudio = null;
    if (btn) {
      btn.classList.remove('is-playing');
      btn.textContent = '▶ もう一度音声を聞く';
    }
  };

  const fullSentence = `${item.before ? item.before + ' ' : ''}${item.answer}${item.after ? ' ' + item.after : ''}`;
  const speakFallback = () => {
    if (!speechSupported()) { finishPlay(); return; }
    const u = new SpeechSynthesisUtterance(fullSentence);
    u.lang = 'en-US';
    u.rate = 0.92 * (state.audioRate || 1.0);
    u.onend = finishPlay;
    u.onerror = finishPlay;
    window.speechSynthesis.speak(u);
  };

  if (item.clip) {
    const player = new Audio(EMBEDDED_AUDIO[item.clip] || item.clip);
    state.activeAudio = player;
    player.defaultPlaybackRate = state.audioRate || 1.0;
    player.playbackRate = state.audioRate || 1.0;
    player.onended = finishPlay;
    player.onerror = speakFallback;
    const p = player.play();
    if (p && typeof p.catch === 'function') p.catch(speakFallback);
  } else {
    speakFallback();
  }
}

function renderDictationItem() {
  const item = dictSet[dictIndex];
  if (!item) return;
  dictAnswered = false;
  $('dict-count').textContent = `${dictIndex + 1} / ${dictSet.length}問`;
  $('dict-play-stage').hidden = false;
  $('dict-done-stage').hidden = true;
  $('dict-fb').hidden = true;
  $('dict-input').value = '';
  $('dict-input').disabled = false;

  const beforeHtml = item.before ? `${escapeHtml(item.before)} ` : '';
  const afterHtml = item.after ? ` ${escapeHtml(item.after)}` : '';
  $('dict-sentence').innerHTML = `${beforeHtml}<span class="dict-blank" id="dict-blank-slot">______</span>${afterHtml}`;

  const chips = shuffle([item.answer, ...(item.distractors || [])]);
  const chipBox = $('dict-chips');
  chipBox.innerHTML = '';
  chips.forEach(text => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'dict-chip';
    b.textContent = text;
    b.addEventListener('click', () => submitDictationAnswer(text, b));
    chipBox.appendChild(b);
  });

  playDictationAudio();
}

function submitDictationAnswer(rawAnswer, clickedChip = null) {
  if (dictAnswered) return;
  const item = dictSet[dictIndex];
  if (!item) return;
  const cleaned = normalizeDictText(rawAnswer);
  if (!cleaned) return;

  dictAnswered = true;
  const ok = cleaned === normalizeDictText(item.answer);
  if (ok) dictCorrect += 1;

  const slot = $('dict-blank-slot');
  if (slot) {
    slot.textContent = item.answer;
    slot.classList.toggle('is-wrong', !ok);
  }

  $('dict-input').disabled = true;
  document.querySelectorAll('#dict-chips .dict-chip').forEach(btn => {
    btn.disabled = true;
    if (normalizeDictText(btn.textContent) === normalizeDictText(item.answer)) {
      btn.classList.add('is-correct');
    } else if (btn === clickedChip && !ok) {
      btn.classList.add('is-wrong');
    }
  });

  $('dict-fb-head').innerHTML = ok
    ? `<span style="color:var(--ink-mint)">正解！ 「${escapeHtml(item.answer)}」を正確に聞き取れました</span>`
    : `<span style="color:#b42318">正解は「${escapeHtml(item.answer)}」</span>`;
  $('dict-fb-ja').textContent = `和訳：${item.ja}`;
  $('dict-fb-tip').textContent = `聞き取りのコツ：${item.tip}`;
  $('btn-dict-next').textContent = dictIndex + 1 >= dictSet.length ? '結果を見る →' : '次の問題へ →';
  $('dict-fb').hidden = false;
}

function startDictationGym() {
  if (typeof LEXSOPHIA_DICTATIONS === 'undefined' || !Array.isArray(LEXSOPHIA_DICTATIONS) || !LEXSOPHIA_DICTATIONS.length) return;
  stopSpeech();
  clearInterval(state.timerId);
  if (typeof clearSprintTimer === 'function') clearSprintTimer();
  dictSet = shuffle(LEXSOPHIA_DICTATIONS.slice()).slice(0, 10);
  dictIndex = 0;
  dictCorrect = 0;
  showScreen('dictation');
  renderDictationItem();
  window.scrollTo(0, 0);
}

function initDictationGym() {
  if ($('btn-start-dictation')) $('btn-start-dictation').addEventListener('click', startDictationGym);
  if ($('btn-dict-retry')) $('btn-dict-retry').addEventListener('click', startDictationGym);
  if ($('btn-dict-audio')) $('btn-dict-audio').addEventListener('click', playDictationAudio);
  if ($('dict-form')) {
    $('dict-form').addEventListener('submit', e => {
      e.preventDefault();
      submitDictationAnswer($('dict-input').value, null);
    });
  }
  if ($('btn-dict-next')) {
    $('btn-dict-next').addEventListener('click', () => {
      stopSpeech();
      if (dictIndex + 1 < dictSet.length) {
        dictIndex += 1;
        renderDictationItem();
      } else {
        $('dict-play-stage').hidden = true;
        $('dict-done-stage').hidden = false;
        $('dict-done-score').textContent = `${dictCorrect} / ${dictSet.length}問 クリア！`;
        $('dict-owl').src = dictCorrect >= 8 ? 'img/owl-amber.png' : 'img/owl-blue.png';
        recordBadgeProgress({ dictationCompleted: true });
        recordStudyActivity();
        refreshHomeLearning();
      }
    });
  }
}

/* ---------- 16. 28-Day Study Heatmap & 12 Owl Achievement Badges ---------- */

function getBadgeProgress() {
  const raw = readStored(STORAGE_KEYS.badges, {});
  return (raw && typeof raw === 'object' && !Array.isArray(raw)) ? raw : {};
}

function recordBadgeProgress(patch) {
  const cur = getBadgeProgress();
  const rankOrder = { C: 1, B: 2, A: 3, S: 4 };
  const next = Object.assign({}, cur);
  if (patch.sprintCompleted) next.sprintCompleted = true;
  if (patch.sprintRank && (rankOrder[patch.sprintRank] || 0) > (rankOrder[cur.sprintBestRank] || 0)) {
    next.sprintBestRank = patch.sprintRank;
  }
  if (patch.dictationCompleted) next.dictationCompleted = true;
  if (patch.challengeShared) next.challengeShared = true;
  writeStored(STORAGE_KEYS.badges, next);
}

function renderStudyHeatmap() {
  const host = $('home-heatmap-grid');
  const countEl = $('home-heatmap-count');
  const rangeEl = $('home-heatmap-range');
  if (!host || !countEl) return;

  const records = getStudyRecords();
  const studiedSet = records.days;
  const streak = getStreakStats(records);
  const history = getHistory();

  // Count per-day diagnostic sessions & questions for intensity level
  const dayStats = {};
  history.forEach(item => {
    const k = item && item.takenAt ? localDateKey(item.takenAt) : null;
    if (!k) return;
    if (!dayStats[k]) dayStats[k] = { sessions: 0, questions: 0 };
    dayStats[k].sessions += 1;
    dayStats[k].questions += Number(item.total) || 20;
  });
  try {
    const unified = JSON.parse(localStorage.getItem('lexsophia_progress_v1') || 'null');
    if (unified && Array.isArray(unified.sessions)) {
      unified.sessions.forEach(s => {
        const k = s && s.createdAt ? localDateKey(s.createdAt) : null;
        if (!k) return;
        if (!dayStats[k]) dayStats[k] = { sessions: 0, questions: 0 };
        dayStats[k].sessions += 1;
        dayStats[k].questions += Number(s.total) || 1;
      });
    }
  } catch (_) {}

  // Compute best streak across all recorded study days
  let bestStreak = 0;
  const sortedDays = Array.from(studiedSet).sort();
  let run = 0;
  let prevMs = null;
  sortedDays.forEach(iso => {
    const parts = iso.split('-').map(Number);
    if (parts.length !== 3) return;
    const ms = new Date(parts[0], parts[1] - 1, parts[2]).getTime();
    if (prevMs !== null && Math.round((ms - prevMs) / 86400000) === 1) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > bestStreak) bestStreak = run;
    prevMs = ms;
  });

  // Build 4 Monday-aligned calendar weeks ending with the current week
  const now = new Date();
  const todayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const todayKey = localDateKey(todayDate);
  const dowMon0 = (todayDate.getDay() + 6) % 7; // Mon=0 .. Sun=6
  const thisMonday = new Date(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate() - dowMon0);
  const startDate = new Date(thisMonday.getFullYear(), thisMonday.getMonth(), thisMonday.getDate() - 21);

  const dayNames = ['月', '火', '水', '木', '金', '土', '日'];
  const weeks = [];
  let studiedInWindow = 0;
  const dayMetaMap = {};

  for (let w = 0; w < 4; w++) {
    const row = [];
    for (let d = 0; d < 7; d++) {
      const dt = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + w * 7 + d);
      const key = localDateKey(dt);
      const isFuture = dt.getTime() > todayDate.getTime();
      const isToday = key === todayKey;
      const isStudied = !isFuture && Boolean(key && studiedSet.has(key));
      if (isStudied) studiedInWindow += 1;
      const st = dayStats[key] || null;
      const isHeavy = isStudied && st && (st.sessions >= 2 || st.questions >= 20);

      const prevDt = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() - 1);
      const nextDt = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + 1);
      const prevStudied = studiedSet.has(localDateKey(prevDt));
      const nextStudied = nextDt.getTime() <= todayDate.getTime() && studiedSet.has(localDateKey(nextDt));

      const dateText = `${dt.getMonth() + 1}/${dt.getDate()}（${dayNames[d]}）`;
      let statusText = isFuture ? '予定日' : (isStudied ? '学習済み' : '未学習');
      if (isStudied && st && st.sessions > 0) {
        statusText = `学習済み · 演習${st.sessions}回（${st.questions}問）`;
      }
      dayMetaMap[key] = { dateText, statusText, isStudied, isToday, isFuture };

      row.push({
        dt, key, dayNum: dt.getDate(), isFuture, isToday, isStudied, isHeavy,
        linkLeft: isStudied && prevStudied && d > 0,
        linkRight: isStudied && nextStudied && d < 6,
        wrapLeft: isStudied && prevStudied && d === 0,
        wrapRight: isStudied && nextStudied && d === 6
      });
    }
    weeks.push(row);
  }

  const endDate = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + 27);
  if (rangeEl) {
    rangeEl.textContent = startDate.getMonth() === endDate.getMonth()
      ? `${startDate.getMonth() + 1}月`
      : `${startDate.getMonth() + 1}月 – ${endDate.getMonth() + 1}月`;
  }
  countEl.textContent = `${studiedInWindow} / 28日 学習`;

  const weeksHtml = weeks.map(row => {
    const slots = row.map(c => {
      const slotCls = ['sc-slot'];
      if (c.isStudied) slotCls.push('is-studied');
      if (c.linkLeft) slotCls.push('is-link-left');
      if (c.linkRight) slotCls.push('is-link-right');
      if (c.wrapLeft) slotCls.push('is-wrap-left');
      if (c.wrapRight) slotCls.push('is-wrap-right');

      const btnCls = ['sc-day'];
      if (c.isStudied) btnCls.push('is-studied');
      if (c.isHeavy) btnCls.push('is-lv2');
      if (c.isToday) btnCls.push('is-today', 'is-selected');
      if (c.isFuture) btnCls.push('is-future');

      const meta = dayMetaMap[c.key];
      const aria = `${meta.dateText}：${meta.statusText}`;
      return `<div class="${slotCls.join(' ')}">` +
        `<button type="button" class="${btnCls.join(' ')}" data-sc-key="${c.key}" aria-label="${escapeHtml(aria)}"${c.isFuture ? ' disabled' : ''}>${c.dayNum}</button>` +
      `</div>`;
    }).join('');
    return `<div class="sc-week">${slots}</div>`;
  }).join('');

  const nextStreak = streak.studiedToday ? streak.streak + 1 : (streak.streak > 0 ? streak.streak + 1 : 1);
  const nudgeHtml = streak.studiedToday
    ? `<div class="streak-nudge is-done">` +
        `<p class="streak-nudge__text">今日の学習クリア。明日も続けると <strong>${nextStreak}日連続</strong>！</p>` +
      `</div>`
    : `<div class="streak-nudge">` +
        `<p class="streak-nudge__text">${streak.streak > 0 ? `今日1問解くと <strong>${nextStreak}日連続</strong> をキープできます` : 'まずは30秒の1問から連続記録をスタート'}</p>` +
        `<button type="button" class="streak-nudge__btn" id="btn-streak-daily-go">今日の5問を解く →</button>` +
      `</div>`;

  const todayMeta = dayMetaMap[todayKey] || { dateText: '今日', statusText: '未学習', isStudied: false };

  host.innerHTML =
    `<div class="streak-cal-panel">` +
      `<div class="sc-weekdays" aria-hidden="true">${dayNames.map(n => `<span>${n}</span>`).join('')}</div>` +
      `<div class="sc-weeks">${weeksHtml}</div>` +
      `<div class="sc-cal-foot">` +
        `<div class="sc-legend">` +
          `<span class="sc-legend-item"><i class="sc-dot sc-dot--lv1"></i>学習</span>` +
          `<span class="sc-legend-item"><i class="sc-dot sc-dot--lv2"></i>20問+</span>` +
          `<span class="sc-legend-item"><i class="sc-dot sc-dot--today"></i>今日</span>` +
        `</div>` +
        `<span>丸をタップで詳細</span>` +
      `</div>` +
    `</div>` +
    `<div class="streak-side">` +
      `<div class="streak-metrics">` +
        `<div class="streak-stat${streak.streak > 0 ? ' is-accent' : ''}">` +
          `<span class="streak-stat__k">現在の連続</span>` +
          `<strong class="streak-stat__v">${streak.streak}<small>日</small></strong>` +
        `</div>` +
        `<div class="streak-stat">` +
          `<span class="streak-stat__k">最長記録</span>` +
          `<strong class="streak-stat__v">${bestStreak}<small>日</small></strong>` +
        `</div>` +
      `</div>` +
      nudgeHtml +
      `<div class="streak-detail" id="streak-detail-bar" role="status">` +
        `<span class="streak-detail__date" id="streak-detail-date">${escapeHtml(todayMeta.dateText)}</span>` +
        `<span class="streak-detail__status${todayMeta.isStudied ? ' is-ok' : ''}" id="streak-detail-status">${escapeHtml(todayMeta.statusText)}</span>` +
      `</div>` +
    `</div>`;

  host.querySelectorAll('.sc-day[data-sc-key]:not(:disabled)').forEach(btn => {
    const showMeta = () => {
      const m = dayMetaMap[btn.dataset.scKey];
      if (!m) return;
      host.querySelectorAll('.sc-day.is-selected').forEach(b => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      const dEl = $('streak-detail-date');
      const sEl = $('streak-detail-status');
      if (dEl) dEl.textContent = m.dateText;
      if (sEl) {
        sEl.textContent = m.statusText;
        sEl.classList.toggle('is-ok', m.isStudied);
      }
    };
    btn.addEventListener('click', showMeta);
    btn.addEventListener('mouseenter', showMeta);
  });

  const goDaily = $('btn-streak-daily-go');
  if (goDaily) {
    goDaily.addEventListener('click', () => {
      const card = $('daily-quiz-card');
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
}

function renderAchievementBadges() {
  const grid = $('ach-badges-grid');
  const countEl = $('ach-count-text');
  if (!grid || !countEl) return;

  const history = getHistory();
  const streak = getStreakStats();
  const vocabMap = readStored(STORAGE_KEYS.vocab, {}) || {};
  const vocabMastered = (typeof LEXICON_VOCAB !== 'undefined' && Array.isArray(LEXICON_VOCAB))
    ? LEXICON_VOCAB.filter(v => vocabMap[v.id] === 'mastered').length
    : 0;
  const ppDone = getClearedParaphraseIds().length;
  const bookmarkCnt = getBookmarkIds().length;
  const weakMap = getWeakRecords();
  const graduatedCnt = Object.values(weakMap).filter(r => r && r.attempts > 0 && r.active === false).length;
  const bp = getBadgeProgress();

  const hasScoreAtLeast = (combinedTarget, singleTarget) => history.some(item => {
    if (!item) return false;
    const sc = Number(item.score) || 0;
    return (item.maxScore === 990 || item.mode === 'combined') ? sc >= combinedTarget : sc >= singleTarget;
  });

  const BADGES = [
    { id: 'first_diag', owl: 'img/owl-amber.png', name: '初陣のフクロウ', cond: '診断を1回クリア', unlocked: history.length >= 1 },
    { id: 'streak_3', owl: 'img/owl-pink.png', name: '3日連続の灯火', cond: '3日連続または累計3日学習', unlocked: streak.streak >= 3 || streak.totalDays >= 3 },
    { id: 'streak_7', owl: 'img/owl-amber.png', name: '7日継続の知恵', cond: '7日連続または累計7日学習', unlocked: streak.streak >= 7 || streak.totalDays >= 7 },
    { id: 'vocab_30', owl: 'img/owl-blue.png', name: '語彙ハンター30', cond: '単語帳30語を習得', unlocked: vocabMastered >= 30 },
    { id: 'vocab_100', owl: 'img/owl-violet.png', name: 'Lexicon制覇', cond: '単語帳100語すべて習得', unlocked: vocabMastered >= 100 },
    { id: 'pp_20', owl: 'img/owl-pink.png', name: '継続チャレンジャー', cond: '診断3回または対戦リンク発行', unlocked: history.length >= 3 || Boolean(bp.challengeShared) || ppDone >= 20 },
    { id: 'sprint_play', owl: 'img/owl-blue.png', name: '20秒スプリンター', cond: 'Part 5タイムアタック完走', unlocked: Boolean(bp.sprintCompleted) },
    { id: 'sprint_sa', owl: 'img/owl-amber.png', name: '電光石火 A/S', cond: 'タイムアタックA・S獲得', unlocked: bp.sprintBestRank === 'A' || bp.sprintBestRank === 'S' },
    { id: 'dict_clear', owl: 'img/owl-blue.png', name: '音の解明者', cond: 'ディクテーション10問完走', unlocked: Boolean(bp.dictationCompleted) },
    { id: 'bookmark_use', owl: 'img/owl-violet.png', name: '弱点コレクター', cond: '問題保存または苦手を卒業', unlocked: bookmarkCnt >= 1 || graduatedCnt >= 1 },
    { id: 'score_700', owl: 'img/owl-pink.png', name: '700点ブレイカー', cond: '総合700+ / 単科350+達成', unlocked: hasScoreAtLeast(700, 350) },
    { id: 'score_860', owl: 'img/owl-violet.png', name: 'Sophia Aランク', cond: '総合860+ / 単科430+達成', unlocked: hasScoreAtLeast(860, 430) }
  ];

  const unlockedCount = BADGES.filter(b => b.unlocked).length;
  countEl.textContent = `${unlockedCount} / ${BADGES.length} 獲得`;

  grid.innerHTML = BADGES.map(b =>
    `<div class="ach-badge${b.unlocked ? ' is-unlocked' : ''}">` +
    `<img src="${b.owl}" alt="" width="72" height="72" loading="lazy" decoding="async">` +
    `<span class="ach-badge__name">${escapeHtml(b.name)}</span>` +
    `<span class="ach-badge__cond">${b.unlocked ? '獲得済み' : escapeHtml(b.cond)}</span>` +
    `</div>`
  ).join('');
}

window.addEventListener('popstate', routeFromHash);
takeGuideGoal();
initDailyQuiz();
initVocabTrainer();
initDictationGym();
initExamCountdown();
initPwaInstallCard();
refreshHomeLearning();
if (!handleInitialDeepLink()) {
  routeFromHash();
}
document.dispatchEvent(new Event('lex-diagnostics-ready'));
initCloud();
