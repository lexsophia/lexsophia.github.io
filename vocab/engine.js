'use strict';
const VocabEngine = ((bank) => {
  const version = 'v2';
  const instructions = {
    meaning: 'この単語の意味は？',
    synonym: '最も意味が近い英単語は？',
    context: '文中の[ ]の意味は？',
    polysemy: 'この文での[ ]の意味は？',
    collocation: '空欄に入る最も自然な語は？'
  };
  const skills = Object.keys(instructions);
  const levels = [1, 2, 3, 4, 5];
  const length = 30;
  const thresholds = Object.freeze({F:0,E:10,D:20,C:35,B:50,A:65,S:80,SS:90,SSS:95});
  const rankFor = score => Object.keys(thresholds).filter(key => thresholds[key] <= score).at(-1);

  // Same seed and version must produce the same fixed challenge across browsers.
  function shuffled(items, seed) {
    let state = 2166136261;
    for (const char of seed) state = Math.imul(state ^ char.codePointAt(0), 16777619);
    const out = items.slice();
    for (let i = out.length - 1; i > 0; i--) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      const j = Math.floor(state / 4294967296 * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  // Provisional difficulty scale. Estimate mastery across the five equal-sized
  // bands, not an English word count or a population percentile.
  const grid = Array.from({ length: 101 }, (_, i) => {
    const ability = i / 10 - 2;
    const mastery = levels.map(level => 1 / (1 + Math.exp(1.5 * (level - ability))));
    return { ability, mastery, score: mastery.reduce((a, b) => a + b) * 20 };
  });

  // Use the same uniform ability prior as the adaptive model for a synthetic
  // reference until representative national scores are available.
  const priorMean = grid.reduce((sum, g) => sum + g.score, 0) / grid.length;
  const priorSD = Math.sqrt(grid.reduce((sum, g) =>
    sum + (g.score - priorMean) ** 2, 0) / grid.length);

  function deviation(score, mean, sd) {
    return Math.round((50 + 10 * (score - mean) / sd) * 10) / 10;
  }

  function validateNorm(norm, mode) {
    if (norm === null) return null;
    const { mean, sd, sampleSize, source, population, asOf } = norm;
    if (norm.version !== version || norm.mode !== mode || norm.metric !== 'score' ||
        norm.representativeJapan !== true ||
        !Number.isFinite(mean) || mean <= 0 || mean >= 100 ||
        !Number.isFinite(sd) || sd < 0.01 || sd > Math.sqrt(mean * (100 - mean)) ||
        !Number.isSafeInteger(sampleSize) || sampleSize < 2 ||
        ![source, population, asOf].every(v => typeof v === 'string' && v.trim()))
      throw new TypeError('Invalid national reference for this assessment');
    return { mean, sd, sampleSize, source, population, asOf };
  }

  // Joint posterior over ability and the probability of guessing an unknown
  // word instead of skipping it. Integrate out guessing before reporting size.
  function estimateVocabulary(probes) {
    if (!probes.some(r => r.correct)) return null;
    const counts = levels.map(l => summarize(probes.filter(r => r.item.level === l)));
    const likelihood = grid.map(({ mastery }) => {
      let total = 0;
      for (let g = 0; g <= 20; g++) {
        const guess = g / 20;
        let weight = 1;
        for (let i = 0; i < counts.length; i++) {
          const { correct, wrong, unknown } = counts[i];
          const miss = 1 - mastery[i];
          weight *= (mastery[i] + miss * guess / 4) ** correct
            * (miss * guess * 0.75) ** wrong * (miss * (1 - guess)) ** unknown;
        }
        total += weight;
      }
      return total;
    });
    const sum = likelihood.reduce((a, b) => a + b);
    const words = value => Math.round(value / 5) * 500;
    function quantile(p) {
      let cumulative = 0;
      const index = likelihood.findIndex(w => (cumulative += w) >= p * sum);
      return words(grid[index].score);
    }
    const estimate = words(likelihood.reduce((a, w, i) => a + w * grid[i].score, 0) / sum);
    return {
      label: '推定語彙数（試算）', model: 'frequency-v2', estimate, byBand: counts,
      range: [quantile(0.05), quantile(0.95)],
      limit: estimate === 10000 ? 'upper' : estimate === 0 ? 'lower' : null,
      note: '頻度別の語義20問から試算した1万語内の目安です。実測データによる校正前です。'
    };
  }

  function estimates(score, probes, correct, norm) {
    const vocabulary = estimateVocabulary(probes);
    return {
      vocabulary,
      referenceDeviation: correct === 0 ? null : {
        label: '参考偏差値（仮想集団）', value: deviation(score, priorMean, priorSD)
      },
      nationalDeviation: norm && correct > 0 ? {
        label: '全国偏差値', value: deviation(score, norm.mean, norm.sd), ...norm
      } : null,
      estimateStatus: !vocabulary ? 'insufficient-evidence' : norm ? 'national-reference' : 'model-only'
    };
  }

  function summarize(rows) {
    const correct = rows.filter(r => r.correct).length;
    const unknown = rows.filter(r => r.choice === null).length;
    return { total: rows.length, correct, unknown, wrong: rows.length - correct - unknown };
  }

  function create({ seed = String(Math.random()), mode = 'adaptive', nationalNorm = null } = {}) {
    if (!['adaptive', 'challenge'].includes(mode) || typeof seed !== 'string' || !seed.length)
      throw new TypeError('Invalid mode or seed');
    const norm = validateNorm(nationalNorm, mode);
    const salt = version + ':' + seed;
    const order = shuffled(skills, salt);
    const pool = shuffled(bank, salt + ':bank');
    const rows = [];
    const used = new Set();
    const usedGroups = new Set();
    const unusedBands = new Set(levels);
    let weights = grid.map(() => 1 / grid.length);
    let pending;
    const mean = key => weights.reduce((sum, w, i) => sum + w * grid[i][key], 0);
    function quantile(p) {
      let sum = 0;
      const i = weights.findIndex(w => (sum += w) >= p);
      return Math.round(grid[i].score);
    }

    function next() {
      const n = rows.length;
      if (n === length) return null;
      if (!pending) {
        const round = Math.floor(n / 5);
        const position = n % 5;
        // Four five-item breadth blocks, each spanning all frequency bands.
        // Two intervening depth blocks rotate through all five skills.
        const breadth = round % 3 !== 2;
        const skill = breadth ? 'meaning' : order[position];
        const fixed = levels[(position + round) % 5];
        const ability = mean('ability');
        const candidates = breadth ? [...unusedBands] : levels;
        const target = mode === 'challenge' ? fixed : candidates.reduce((a, b) =>
          Math.abs(a - ability) <= Math.abs(b - ability) ? a : b);
        const item = pool.find(q => q.skill === skill && q.level === target &&
          Boolean(q.optionGroup) === breadth && !used.has(q.word) && !usedGroups.has(q.optionGroup));
        if (!item) throw new Error('Insufficient vocabulary bank coverage');
        const options = shuffled([item.key, ...item.others], salt + ':' + item.id);
        pending = { item, options };
      }
      const { item, options } = pending;
      // IDs in the bank can contain the answer, so use an opaque turn number.
      return { turn: n + 1, skill: item.skill, instruction: instructions[item.skill],
        prompt: item.prompt, choices: options.slice() };
    }

    function answer(turn, choice, elapsedMs = null) {
      if (!pending || turn !== rows.length + 1) throw new Error('Unexpected turn');
      if (choice !== null && (!Number.isInteger(choice) || choice < 0 || choice > 3))
        throw new RangeError('Expected choice 0–3 or null');
      if (elapsedMs !== null && (!Number.isSafeInteger(elapsedMs) || elapsedMs < 0))
        throw new RangeError('Invalid elapsed time');
      const { item, options } = pending;
      const correct = options[choice] === item.key;
      // Four options. A skip supplies the same evidence as an incorrect guess.
      const likelihood = weights.map((w, i) => {
        const p = 0.25 + 0.75 * grid[i].mastery[item.level - 1];
        return w * (correct ? p : 1 - p);
      });
      const sum = likelihood.reduce((a, b) => a + b);
      weights = likelihood.map(w => w / sum);
      rows.push({ item, correct, choice: choice === null ? null : options[choice], elapsedMs });
      used.add(item.word);
      if (item.optionGroup) {
        usedGroups.add(item.optionGroup);
        unusedBands.delete(item.level);
        if (!unusedBands.size) levels.forEach(level => unusedBands.add(level));
      }
      pending = null;
      return rows.length === length;
    }

    function result() {
      if (rows.length !== length) return null;
      const score = Math.round(mean('score'));
      const bySkill = Object.fromEntries(skills.map(s =>
        [s, summarize(rows.filter(r => r.item.skill === s))]));
      const byLevel = levels.map(l => summarize(rows.filter(r => r.item.level === l)));
      const elapsedMs = rows.every(r => r.elapsedMs !== null)
        ? rows.reduce((sum, r) => sum + r.elapsedMs, 0) : null;
      const review = rows.filter(r => !r.correct).map(({ item, choice }) => ({
        id: item.id, word: item.word, prompt: item.prompt, skill: item.skill,
        level: item.level, selected: choice, answer: item.key
      }));
      const modelRange90 = [quantile(0.05), quantile(0.95)];
      const summary = summarize(rows);
      return { version, seed, mode, ...summary, elapsedMs, bySkill, byLevel, review,
        score, modelRange90, ...estimates(score, rows.filter(r => r.item.optionGroup), summary.correct, norm),
        rank: rankFor(score) };
    }
    return Object.freeze({ next, answer, result });
  }

  // Short practice runs deliberately do not estimate vocabulary or update ranks.
  function practice({day, ids}) {
    const seed = day ? 'daily:' + version + ':' + day : String(Math.random());
    const items = [];
    if (day) {
      const pool = shuffled(bank, seed);
      for (const skill of skills) {
        const level = items.length + 1;
        const item = pool.find(q => q.level === level && q.skill === skill && !items.some(x => x.word === q.word));
        items.push(item);
      }
      for (const level of levels) {
        items.push(pool.find(q => q.level === level && q.optionGroup && !items.some(x => x.word === q.word)));
      }
    } else {
      const wanted = new Set(ids);
      items.push(...bank.filter(q => wanted.has(q.id)));
    }
    const queue = shuffled(items, seed + ':order');
    let index = 0;
    const review = [];
    function next() {
      const q = queue[index];
      if (!q) return null;
      return {turn:index+1, skill:q.skill, instruction:instructions[q.skill], prompt:q.prompt,
        choices:shuffled([q.key, ...q.others], seed + ':' + q.id)};
    }
    function answer(turn, choice) {
      const current = next();
      if (!current || current.turn !== turn) throw new Error('Unexpected turn');
      const item = queue[index++];
      const selected = current.choices[choice] ?? null;
      if (item.key !== selected) review.push({id:item.id, word:item.word, prompt:item.prompt, selected, answer:item.key});
      return index === queue.length;
    }
    function result() {
      if (index !== queue.length) return null;
      return {mode:day ? 'daily' : 'review', day, total:index, correct:index-review.length, unknown:review.filter(r=>r.selected===null).length, review, ids:queue.map(q=>q.id)};
    }
    return {next, answer, result, length:queue.length};
  }

  function compare(a, b) {
    if (!a || !b || a.mode !== 'challenge' || b.mode !== 'challenge' ||
        a.version !== version || b.version !== version || a.seed !== b.seed)
      throw new Error('Different challenges');
    if (a.correct !== b.correct) return Math.sign(a.correct - b.correct);
    if (a.elapsedMs === null || b.elapsedMs === null) return 0;
    return Math.abs(b.elapsedMs - a.elapsedMs) < 1000 ? 0 : Math.sign(b.elapsedMs - a.elapsedMs);
  }
  return Object.freeze({ version, length, create, practice, compare, thresholds, rankFor });
})(typeof module !== 'undefined' ? require('./bank.js') : VocabBank);
if (typeof module !== 'undefined') module.exports = VocabEngine;
