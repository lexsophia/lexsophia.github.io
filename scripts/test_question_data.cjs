#!/usr/bin/env node
/**
 * C2 Candidate 2: Comprehensive integrity check for all published question banks.
 * Checks: duplicate IDs, answer index out of bounds, choice count mismatches,
 * missing explanations/translations, missing/broken audio & photo references,
 * and answer-position skew.
 * Strictly read-only on all data files.
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const issues = [];
const warnings = [];
const summaries = [];

function loadBank(rel, expr) {
  const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const w = {};
  const ctx = vm.createContext({ window: w, globalThis: w, self: w, console, module: { exports: {} } });
  return vm.runInContext(code + ';\n(' + expr + ')', ctx);
}

function addIssue(bank, category, id, detail) {
  issues.push({ bank, category, id, detail });
}

function addWarning(bank, category, id, detail) {
  warnings.push({ bank, category, id, detail });
}

function fileExists(relOrAbs) {
  if (!relOrAbs || typeof relOrAbs !== 'string') return false;
  if (/^(https?:|data:|blob:)/i.test(relOrAbs)) return true;
  const clean = relOrAbs.split(/[?#]/)[0].replace(/^\/+/, '');
  return fs.statSync(path.join(ROOT, clean), { throwIfNoEntry: false })?.isFile() === true;
}

function checkAudioRef(bank, id, ref, seenAudio) {
  if (!ref || typeof ref !== 'string') {
    addIssue(bank, 'broken_audio_ref', id, `Invalid audio ref: ${JSON.stringify(ref)}`);
    return;
  }
  const clean = ref.split(/[?#]/)[0].replace(/^\/+/, '');
  seenAudio.add(clean);
  if (!fileExists(clean)) {
    addIssue(bank, 'broken_audio_ref', id, `Missing audio file: ${ref}`);
  }
}

function collectAudioStrings(obj, out = []) {
  if (!obj) return out;
  if (typeof obj === 'string') {
    if (/\.(mp3|wav|m4a|ogg)(\?.*)?$/i.test(obj)) out.push(obj);
    return out;
  }
  if (Array.isArray(obj)) {
    for (const v of obj) collectAudioStrings(v, out);
  } else if (typeof obj === 'object') {
    for (const v of Object.values(obj)) collectAudioStrings(v, out);
  }
  return out;
}

function nonEmpty(s) {
  return typeof s === 'string' && s.trim().length > 0;
}

function formatDist(counts) {
  return Object.entries(counts).sort(([a], [b]) => Number(a) - Number(b)).map(([k, v]) => `${k}:${v}`).join(' ');
}

function checkSkew(bank, label, counts) {
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  if (total < 40) return;
  for (const [k, v] of Object.entries(counts)) {
    const share = v / total;
    if (share > 0.45) {
      addWarning(bank, 'answer_skew', label, `Option index ${k} accounts for ${v}/${total} (${(share * 100).toFixed(1)}%) — dist=[${formatDist(counts)}]`);
    }
  }
}

const allReferencedAudio = new Set();

function recordBankSummary(name, count, startIssues, startWarnings, extra = '') {
  summaries.push({
    name,
    count,
    errCount: issues.length - startIssues,
    warnCount: warnings.length - startWarnings,
    extra,
  });
}

// ============================================================
// 1. TOEIC Main Bank & Split Home Bank (merged with details JSON)
// ============================================================
function validateToeicData(data, label) {
  const start = issues.length;
  const startW = warnings.length;
  const seenIds = new Set();
  for (const q of [...data.R, ...data.L]) {
    if (!nonEmpty(q.id)) addIssue(label, 'missing_id', q.id, 'Missing TOEIC question ID');
  }
  const rDist = {};
  const lDist = {};
  const partChoiceExpect = { 1: 4, 2: 3, 3: 4, 4: 4, 5: 4, 6: 4, 7: 4 };
  let audioRefs = 0;
  let photoRefs = 0;

  for (const q of data.R) {
    if (seenIds.has(q.id)) addIssue(label, 'duplicate_id', q.id, 'Duplicate Reading ID');
    seenIds.add(q.id);
    const expC = partChoiceExpect[q.part] || 4;
    if (!Array.isArray(q.choices) || q.choices.length !== expC) {
      addIssue(label, 'choices_count', q.id, `Part ${q.part}: expected ${expC} choices, got ${Array.isArray(q.choices) ? q.choices.length : 'non-array'}`);
    }
    if (!Number.isInteger(q.answer) || !Array.isArray(q.choices) || q.answer < 0 || q.answer >= q.choices.length) {
      addIssue(label, 'answer_range', q.id, `answer=${JSON.stringify(q.answer)}`);
    } else {
      rDist[q.answer] = (rDist[q.answer] || 0) + 1;
    }
    if (q.passageId && !data.P[q.passageId]) addIssue(label, 'missing_passage', q.id, `Missing PASSAGES[${q.passageId}]`);
    if (q.passageId && !data.PT[q.passageId]) addIssue(label, 'missing_translation', q.id, `Missing PASSAGE_TRANSLATIONS[${q.passageId}]`);
    const qt = data.QT[q.id];
    if (!qt || !nonEmpty(qt.text)) {
      addIssue(label, 'missing_translation', q.id, 'Missing QUESTION_TRANSLATIONS text');
    } else if (!Array.isArray(qt.choices) || qt.choices.length !== (q.choices || []).length) {
      addIssue(label, 'choices_count', q.id, `Translation choices mismatch: ${Array.isArray(qt.choices) ? qt.choices.length : 'none'} vs ${(q.choices || []).length}`);
    }
    if (Array.isArray(qt?.choices) && !qt.choices.every(nonEmpty)) {
      addIssue(label, 'missing_translation', q.id, 'Blank translated choice');
    }
    const exp = nonEmpty(data.QE[q.id]) ? data.QE[q.id] : (qt && qt.explanation);
    if (!nonEmpty(exp)) addIssue(label, 'missing_explanation', q.id, 'Missing Reading explanation');
  }

  for (const q of data.L) {
    if (seenIds.has(q.id)) addIssue(label, 'duplicate_id', q.id, 'Duplicate Listening/Cross-bank ID');
    seenIds.add(q.id);
    const expC = partChoiceExpect[q.part] || 4;
    if (!Array.isArray(q.choices) || q.choices.length !== expC) {
      addIssue(label, 'choices_count', q.id, `Part ${q.part}: expected ${expC} choices, got ${Array.isArray(q.choices) ? q.choices.length : 'non-array'}`);
    }
    if (!Number.isInteger(q.answer) || !Array.isArray(q.choices) || q.answer < 0 || q.answer >= q.choices.length) {
      addIssue(label, 'answer_range', q.id, `answer=${JSON.stringify(q.answer)}`);
    } else {
      lDist[q.answer] = (lDist[q.answer] || 0) + 1;
    }
    const lt = data.LT[q.id];
    if (!lt || !nonEmpty(lt.text)) {
      addIssue(label, 'missing_translation', q.id, 'Missing LISTENING_TRANSLATIONS text');
    } else if (!Array.isArray(lt.choices) || lt.choices.length !== (q.choices || []).length) {
      addIssue(label, 'choices_count', q.id, `Listening translation choices mismatch: ${Array.isArray(lt.choices) ? lt.choices.length : 'none'} vs ${(q.choices || []).length}`);
    }
    if (Array.isArray(lt?.choices) && !lt.choices.every(nonEmpty)) {
      addIssue(label, 'missing_translation', q.id, 'Blank translated choice');
    }
    const exp = nonEmpty(data.LE[q.id]) ? data.LE[q.id] : (lt && lt.explanation);
    if (!nonEmpty(exp)) addIssue(label, 'missing_explanation', q.id, 'Missing Listening explanation');
    if (q.audioId && !data.LA[q.audioId]) addIssue(label, 'missing_audio_entry', q.id, `Missing LISTENING_AUDIO[${q.audioId}]`);
    const hq = data.HQA[q.id];
    if (!hq) {
      addIssue(label, 'broken_audio_ref', q.id, `Missing HQ_LISTENING_AUDIO[${q.id}]`);
    } else {
      const files = collectAudioStrings(hq);
      if (!files.length) addIssue(label, 'broken_audio_ref', q.id, `HQ_LISTENING_AUDIO[${q.id}] has no audio files`);
      for (const f of files) { audioRefs++; checkAudioRef(label, q.id, f, allReferencedAudio); }
    }
    if (q.part === 1 && !q.photo) addIssue(label, 'photo_missing', q.id, 'Part 1 needs a photo');
    if (q.photo) {
      photoRefs++;
      if (!fileExists(q.photo)) addIssue(label, 'photo_missing', q.id, `Missing photo: ${q.photo}`);
    }
  }

  for (const [aid, entry] of Object.entries(data.LA)) {
    for (const f of collectAudioStrings(entry)) { audioRefs++; checkAudioRef(label, `LA:${aid}`, f, allReferencedAudio); }
  }

  // Include unused audio-map entries and reject references outside the local media trees.
  for (const [id, entry] of Object.entries(data.HQA)) {
    for (const f of collectAudioStrings(entry)) {
      if (!seenIds.has(id)) checkAudioRef(label, id, f, allReferencedAudio);
    }
  }
  for (const [dir, refs] of [
    ['audio', collectAudioStrings([data.HQA, data.LA])],
    ['img', data.L.map(q => q.photo).filter(Boolean)],
  ]) {
    for (const ref of new Set(refs)) {
      const clean = String(ref).split(/[?#]/)[0].replace(/^\/+/, '');
      if (!path.normalize(clean).startsWith(dir + path.sep)) {
        addIssue(label, 'media_path', ref, 'Expected a local file under ' + dir);
      }
    }
  }
  checkSkew(label, 'Reading', rDist);
  checkSkew(label, 'Listening', lDist);
  recordBankSummary(
    label,
    data.R.length + data.L.length,
    start,
    startW,
    `uniqueIDs=${seenIds.size}, R=${data.R.length} [${formatDist(rDist)}], L=${data.L.length} [${formatDist(lDist)}], audioRefs=${audioRefs}, photoRefs=${photoRefs}`,
  );
}

const mainToeic = loadBank('assets/lexsophia-data.js', '{P:PASSAGES, R:QUESTION_BANK, L:LISTENING_BANK, QT:QUESTION_TRANSLATIONS, PT:PASSAGE_TRANSLATIONS, QE:QUESTION_EXPLANATIONS, LT:LISTENING_TRANSLATIONS, LE:LISTENING_EXPLANATIONS, LA:LISTENING_AUDIO, HQA:HQ_LISTENING_AUDIO}');
validateToeicData(mainToeic, 'TOEIC (lexsophia-data.js)');

// Merge home-bank.js + reading-details.json + listening-details.json just like runtime does
{
  const h = loadBank('assets/home-bank.js', '{P:PASSAGES, R:QUESTION_BANK, L:LISTENING_BANK, QT:QUESTION_TRANSLATIONS, PT:PASSAGE_TRANSLATIONS, QE:QUESTION_EXPLANATIONS, LT:LISTENING_TRANSLATIONS, LE:LISTENING_EXPLANATIONS, LA:LISTENING_AUDIO, HQA:HQ_LISTENING_AUDIO}');
  const rDet = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/reading-details.json'), 'utf8'));
  const lDet = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/listening-details.json'), 'utf8'));
  const merged = {
    P: h.P,
    R: h.R,
    L: h.L.map(q => ({ ...q, ...(lDet.prompts[q.id] || {}) })),
    PT: { ...h.PT, ...rDet.PASSAGE_TRANSLATIONS },
    QT: { ...h.QT, ...rDet.QUESTION_TRANSLATIONS },
    QE: { ...h.QE, ...rDet.QUESTION_EXPLANATIONS },
    LT: { ...h.LT, ...lDet.LISTENING_TRANSLATIONS },
    LE: { ...h.LE, ...lDet.LISTENING_EXPLANATIONS },
    LA: { ...h.LA, ...lDet.LISTENING_AUDIO },
    HQA: { ...h.HQA, ...lDet.HQ_LISTENING_AUDIO },
  };
  validateToeicData(merged, 'TOEIC (home-bank.js + details JSON)');
  for (const key of ['L', 'R']) {
    const primary = new Set(mainToeic[key].map(q => q.id));
    const home = new Set(merged[key].map(q => q.id));
    const missing = [...primary].filter(id => !home.has(id)).length;
    const extra = [...home].filter(id => !primary.has(id)).length;
    console.log('Home vs main ' + key + ': missing=' + missing + ', extra=' + extra);
  }
}

// ============================================================
// 2. Practice Clips & English Check Data
// ============================================================
{
  const start = issues.length, startW = warnings.length;
  const clips = loadBank('assets/practice-clips.js', 'practiceClips');
  for (let i = 0; i < clips.length; i++) {
    const c = clips[i];
    checkAudioRef('practice-clips.js', `clip#${i}`, c.clip, allReferencedAudio);
    for (const k of ['answer', 'ja', 'tip']) {
      if (!nonEmpty(c[k])) addIssue('practice-clips.js', 'missing_field', `clip#${i}`, `Empty ${k}`);
    }
  }
  recordBankSummary('practice-clips.js', clips.length, start, startW, `audioRefs=${clips.length}`);
}

{
  const start = issues.length, startW = warnings.length;
  const clips = loadBank('assets/practice-clips.js', 'practiceClips');
  const ec = loadBank('assets/english-check-data.js', 'englishChecks');
  let count = 0;
  for (const q of ec.listening) {
    count++;
    if (!Array.isArray(q.choices) || q.choices.length < 2) addIssue('english-check-data.js', 'choices_count', `listening#${count}`, 'Bad choices');
    if (!q.choices.includes(q.answer)) addIssue('english-check-data.js', 'answer_range', `listening#${count}`, `answer not in choices: ${q.answer}`);
    if (!nonEmpty(q.tip)) addIssue('english-check-data.js', 'missing_explanation', `listening#${count}`, 'Empty tip');
    if (!Number.isInteger(q.clip) || !clips[q.clip]) addIssue('english-check-data.js', 'broken_audio_ref', `listening#${count}`, `Invalid clip index ${q.clip}`);
  }
  for (const q of ec.grammar) {
    count++;
    if (!Array.isArray(q.choices) || q.choices.length < 2) addIssue('english-check-data.js', 'choices_count', `grammar#${count}`, 'Bad choices');
    if (!q.choices.includes(q.answer)) addIssue('english-check-data.js', 'answer_range', `grammar#${count}`, `answer not in choices: ${q.answer}`);
    if (!nonEmpty(q.tip)) addIssue('english-check-data.js', 'missing_explanation', `grammar#${count}`, 'Empty tip');
  }
  for (const [pi, p] of ec.reading.entries()) {
    if (!nonEmpty(p.text)) addIssue('english-check-data.js', 'missing_passage', `reading#${pi}`, 'Empty passage');
    for (const [qi, q] of p.questions.entries()) {
      count++;
      if (!Array.isArray(q.choices) || q.choices.length < 2) addIssue('english-check-data.js', 'choices_count', `reading#${pi}.q${qi}`, 'Bad choices');
      if (!q.choices.includes(q.answer)) addIssue('english-check-data.js', 'answer_range', `reading#${pi}.q${qi}`, `answer not in choices: ${q.answer}`);
      if (!nonEmpty(q.tip)) addIssue('english-check-data.js', 'missing_explanation', `reading#${pi}.q${qi}`, 'Empty tip');
    }
  }
  recordBankSummary('english-check-data.js', count, start, startW, `L=${ec.listening.length}, G=${ec.grammar.length}, R_passages=${ec.reading.length}`);
}

// ============================================================
// 3. Eiken Banks (Reading, Listening, Speaking, Writing)
// ============================================================
{
  const start = issues.length, startW = warnings.length;
  const er = loadBank('eiken/data/eiken-reading-bank.js', 'window.EIKEN_READING_BANK');
  const seen = new Set();
  let total = 0;
  const distByGrade = {};
  for (const [grade, block] of Object.entries(er)) {
    const stims = block.stimuli || {};
    const dist = {};
    for (const q of block.questions) {
      total++;
      if (seen.has(q.id)) addIssue('eiken-reading-bank.js', 'duplicate_id', q.id, `Duplicate ID in grade ${grade}`);
      seen.add(q.id);
      if (!Array.isArray(q.options) || q.options.length !== 4) addIssue('eiken-reading-bank.js', 'choices_count', q.id, `Expected 4 options, got ${(q.options || []).length}`);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= (q.options || []).length) {
        addIssue('eiken-reading-bank.js', 'answer_range', q.id, `answer=${JSON.stringify(q.answer)}`);
      } else dist[q.answer] = (dist[q.answer] || 0) + 1;
      if (!nonEmpty(q.ja)) addIssue('eiken-reading-bank.js', 'missing_translation', q.id, 'Missing ja');
      if (!nonEmpty(q.explanation)) addIssue('eiken-reading-bank.js', 'missing_explanation', q.id, 'Missing explanation');
      if (q.stimulusId && !(Array.isArray(stims) ? stims.some(s => s.id === q.stimulusId) : stims[q.stimulusId])) {
        addIssue('eiken-reading-bank.js', 'missing_passage', q.id, `Missing stimulusId ${q.stimulusId}`);
      }
    }
    checkSkew('eiken-reading-bank.js', grade, dist);
    distByGrade[grade] = formatDist(dist);
  }
  recordBankSummary('eiken-reading-bank.js', total, start, startW, JSON.stringify(distByGrade));
}

{
  const start = issues.length, startW = warnings.length;
  const el = loadBank('eiken/data/eiken-listening-bank.js', 'window.EIKEN_LISTENING_BANK');
  const seen = new Set();
  let total = 0;
  let audioRefs = 0;
  let ttsFallbackCount = 0;
  const distByGrade = {};
  for (const [grade, block] of Object.entries(el)) {
    const dist = {};
    for (const q of block.questions) {
      total++;
      if (seen.has(q.id)) addIssue('eiken-listening-bank.js', 'duplicate_id', q.id, `Duplicate ID in grade ${grade}`);
      seen.add(q.id);
      if (!Array.isArray(q.options) || q.options.length !== 4) addIssue('eiken-listening-bank.js', 'choices_count', q.id, `Expected 4 options, got ${(q.options || []).length}`);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= (q.options || []).length) {
        addIssue('eiken-listening-bank.js', 'answer_range', q.id, `answer=${JSON.stringify(q.answer)}`);
      } else dist[q.answer] = (dist[q.answer] || 0) + 1;
      if (!nonEmpty(q.jaScript)) addIssue('eiken-listening-bank.js', 'missing_translation', q.id, 'Missing jaScript');
      if (!nonEmpty(q.explanation)) addIssue('eiken-listening-bank.js', 'missing_explanation', q.id, 'Missing explanation');
      const audios = [];
      for (const t of (q.turns || [])) if (t.audio) audios.push(t.audio);
      if (q.questionAudio) audios.push(q.questionAudio);
      if (!audios.length) {
        ttsFallbackCount++;
        addWarning('eiken-listening-bank.js', 'tts_fallback_no_mp3', q.id, `No MP3 audio fields (set=${q.set || 1}; engine uses Web Speech TTS fallback)`);
      } else {
        for (const a of audios) { audioRefs++; checkAudioRef('eiken-listening-bank.js', q.id, a, allReferencedAudio); }
      }
    }
    checkSkew('eiken-listening-bank.js', grade, dist);
    distByGrade[grade] = formatDist(dist);
  }
  recordBankSummary('eiken-listening-bank.js', total, start, startW, `audioRefs=${audioRefs}, ttsFallback=${ttsFallbackCount}, dist=${JSON.stringify(distByGrade)}`);
}

{
  const start = issues.length, startW = warnings.length;
  const es = loadBank('eiken/data/eiken-speaking-bank.js', 'window.EIKEN_SPEAKING_BANK');
  const seen = new Set();
  for (const s of es) {
    if (seen.has(s.setId)) addIssue('eiken-speaking-bank.js', 'duplicate_id', s.setId, 'Duplicate setId');
    seen.add(s.setId);
    for (const a of collectAudioStrings(s)) checkAudioRef('eiken-speaking-bank.js', s.setId, a, allReferencedAudio);
  }
  recordBankSummary('eiken-speaking-bank.js', es.length, start, startW);
}

{
  const start = issues.length, startW = warnings.length;
  const ew = loadBank('eiken/data/eiken-writing-bank.js', 'window.EIKEN_WRITING_BANK');
  const seen = new Set();
  for (const w of ew) {
    if (seen.has(w.id)) addIssue('eiken-writing-bank.js', 'duplicate_id', w.id, 'Duplicate id');
    seen.add(w.id);
    if (!nonEmpty(w.instruction)) addIssue('eiken-writing-bank.js', 'missing_field', w.id, 'Missing instruction');
  }
  recordBankSummary('eiken-writing-bank.js', ew.length, start, startW);
}

// ============================================================
// 4. TEAP Banks
// ============================================================
{
  const start = issues.length, startW = warnings.length;
  const tr = loadBank('teap/data/teap-reading-bank.js', '{B:TEAP_READING_BANK, S:TEAP_READING_STIMULI}');
  const seen = new Set();
  const dist = {};
  for (const q of tr.B) {
    if (seen.has(q.id)) addIssue('teap-reading-bank.js', 'duplicate_id', q.id, 'Duplicate ID');
    seen.add(q.id);
    if (!Array.isArray(q.options) || q.options.length !== 4) addIssue('teap-reading-bank.js', 'choices_count', q.id, `Expected 4 options, got ${(q.options || []).length}`);
    if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= (q.options || []).length) {
      addIssue('teap-reading-bank.js', 'answer_range', q.id, `correctIndex=${JSON.stringify(q.correctIndex)}`);
    } else dist[q.correctIndex] = (dist[q.correctIndex] || 0) + 1;
    if (!nonEmpty(q.translationJa)) addIssue('teap-reading-bank.js', 'missing_translation', q.id, 'Missing translationJa');
    if (!nonEmpty(q.explanationJa)) addIssue('teap-reading-bank.js', 'missing_explanation', q.id, 'Missing explanationJa');
    if (q.stimulusId && !(Array.isArray(tr.S) ? tr.S.some(s => s.id === q.stimulusId) : tr.S[q.stimulusId])) {
      addIssue('teap-reading-bank.js', 'missing_passage', q.id, `Missing stimulusId ${q.stimulusId}`);
    }
  }
  checkSkew('teap-reading-bank.js', 'all', dist);
  recordBankSummary('teap-reading-bank.js', tr.B.length, start, startW, `dist=[${formatDist(dist)}]`);
}

function checkTeapListeningSet(label, p1, p2) {
  const start = issues.length, startW = warnings.length;
  const seen = new Set();
  let total = 0;
  let audioRefs = 0;
  const dist = {};
  for (const q of (p1 || [])) {
    total++;
    if (seen.has(q.id)) addIssue(label, 'duplicate_id', q.id, 'Duplicate P1 ID');
    seen.add(q.id);
    if (!Array.isArray(q.options) || q.options.length !== 4) addIssue(label, 'choices_count', q.id, `P1 expected 4 options, got ${(q.options || []).length}`);
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= (q.options || []).length) {
      addIssue(label, 'answer_range', q.id, `P1 answer=${JSON.stringify(q.answer)}`);
    } else dist[q.answer] = (dist[q.answer] || 0) + 1;
    if (!nonEmpty(q.jaScript)) addIssue(label, 'missing_translation', q.id, 'Missing P1 jaScript');
    if (!nonEmpty(q.explanation)) addIssue(label, 'missing_explanation', q.id, 'Missing P1 explanation');
    const audios = [...(q.turns || []).map(t => t.audio).filter(Boolean)];
    if (q.audioQuestion) audios.push(q.audioQuestion);
    if (!audios.length) addIssue(label, 'broken_audio_ref', q.id, 'No P1 audio refs');
    for (const a of audios) { audioRefs++; checkAudioRef(label, q.id, a, allReferencedAudio); }
  }
  for (const s of (p2 || [])) {
    if (seen.has(s.setId)) addIssue(label, 'duplicate_id', s.setId, 'Duplicate P2 setId');
    seen.add(s.setId);
    if (!nonEmpty(s.jaScript)) addIssue(label, 'missing_translation', s.setId, 'Missing P2 jaScript');
    for (const t of (s.turns || [])) {
      if (t.audio) { audioRefs++; checkAudioRef(label, s.setId, t.audio, allReferencedAudio); }
    }
    for (const q of (s.questions || [])) {
      total++;
      if (seen.has(q.id)) addIssue(label, 'duplicate_id', q.id, 'Duplicate P2 question ID');
      seen.add(q.id);
      if (!Array.isArray(q.options) || q.options.length !== 4) addIssue(label, 'choices_count', q.id, `P2 expected 4 options, got ${(q.options || []).length}`);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= (q.options || []).length) {
        addIssue(label, 'answer_range', q.id, `P2 answer=${JSON.stringify(q.answer)}`);
      } else dist[q.answer] = (dist[q.answer] || 0) + 1;
      if (!nonEmpty(q.explanation)) addIssue(label, 'missing_explanation', q.id, 'Missing P2 explanation');
      if (q.audioQuestion) { audioRefs++; checkAudioRef(label, q.id, q.audioQuestion, allReferencedAudio); }
      if (q.questionAudio) { audioRefs++; checkAudioRef(label, q.id, q.questionAudio, allReferencedAudio); }
    }
  }
  checkSkew(label, 'all', dist);
  recordBankSummary(label, total, start, startW, `audioRefs=${audioRefs}, dist=[${formatDist(dist)}]`);
}

checkTeapListeningSet(
  'teap-listening-set1 (part1+part2)',
  loadBank('teap/data/teap-listening-part1.js', 'window.TEAP_LISTENING_P1'),
  loadBank('teap/data/teap-listening-part2.js', 'window.TEAP_LISTENING_P2'),
);
for (const n of [2, 3, 4, 5]) {
  const sets = loadBank(`teap/data/teap-listening-set${n}.js`, 'window.TEAP_LISTENING_SETS');
  const s = sets[String(n)];
  checkTeapListeningSet(`teap-listening-set${n}`, s && s.p1, s && s.p2);
}

{
  const start = issues.length, startW = warnings.length;
  const ts = loadBank('teap/data/teap-speaking-bank.js', 'window.TEAP_SPEAKING_BANK');
  const seen = new Set();
  for (const s of ts) {
    if (seen.has(s.setId)) addIssue('teap-speaking-bank.js', 'duplicate_id', s.setId, 'Duplicate setId');
    seen.add(s.setId);
  }
  recordBankSummary('teap-speaking-bank.js', ts.length, start, startW);
}

{
  const start = issues.length, startW = warnings.length;
  const tw = loadBank('teap/data/teap-writing-bank.js', 'window.TEAP_WRITING_BANK');
  const seen = new Set();
  for (const w of tw) {
    if (seen.has(w.id)) addIssue('teap-writing-bank.js', 'duplicate_id', w.id, 'Duplicate id');
    seen.add(w.id);
    if (!nonEmpty(w.instruction)) addIssue('teap-writing-bank.js', 'missing_field', w.id, 'Missing instruction');
  }
  recordBankSummary('teap-writing-bank.js', tw.length, start, startW);
}

// ============================================================
// 5. Vocab, Junior, Student Banks
// ============================================================
{
  const start = issues.length, startW = warnings.length;
  const vb = loadBank('vocab/bank.js', 'VocabBank');
  const seen = new Set();
  for (const item of vb) {
    if (seen.has(item.id)) addIssue('vocab/bank.js', 'duplicate_id', item.id, 'Duplicate ID');
    seen.add(item.id);
    if (!nonEmpty(item.key)) addIssue('vocab/bank.js', 'missing_translation', item.id, 'Missing key');
    if (!Array.isArray(item.others) || item.others.length !== 3) {
      addIssue('vocab/bank.js', 'choices_count', item.id, `Expected 3 distractors, got ${(item.others || []).length}`);
    } else if (item.others.includes(item.key) || new Set(item.others).size !== 3) {
      addIssue('vocab/bank.js', 'duplicate_choice', item.id, `Duplicate/colliding choices: key=${item.key}, others=${JSON.stringify(item.others)}`);
    }
  }
  recordBankSummary('vocab/bank.js', vb.length, start, startW);
}

{
  const start = issues.length, startW = warnings.length;
  const jb = loadBank('junior/bank.js', 'juniorUnits');
  let count = 0;
  for (const [ui, [, , rows]] of jb.entries()) {
    for (const [ri, row] of rows.entries()) {
      count++;
      const parts = row.split('|');
      if (parts.length !== 5) { addIssue('junior/bank.js', 'choices_count', `u${ui}#${ri}`, `Expected 5 pipe fields, got ${parts.length}`); continue; }
      const [prompt, ans, d1, d2, tip] = parts;
      if (!nonEmpty(prompt) || !nonEmpty(ans) || !nonEmpty(d1) || !nonEmpty(d2)) addIssue('junior/bank.js', 'missing_field', `u${ui}#${ri}`, 'Empty prompt or choice');
      if (!nonEmpty(tip)) addIssue('junior/bank.js', 'missing_explanation', `u${ui}#${ri}`, 'Empty tip');
      if (new Set([ans, d1, d2]).size !== 3) addIssue('junior/bank.js', 'duplicate_choice', `u${ui}#${ri}`, `Duplicate choice in ${row}`);
    }
  }
  recordBankSummary('junior/bank.js', count, start, startW);
}

{
  const start = issues.length, startW = warnings.length;
  const sb = loadBank('tools/student-bank.js', 'studentBank');
  for (const [i, row] of sb.order.entries()) {
    if (!Array.isArray(row) || row.length !== 3 || !row.every(nonEmpty)) addIssue('tools/student-bank.js', 'missing_field', `order#${i}`, 'Invalid order tuple');
  }
  for (const [i, row] of sb.parts.entries()) {
    if (!Array.isArray(row) || row.length !== 3 || !row.every(nonEmpty)) addIssue('tools/student-bank.js', 'missing_field', `parts#${i}`, 'Invalid parts tuple');
  }
  recordBankSummary('tools/student-bank.js', sb.order.length + sb.parts.length, start, startW);
}

// ============================================================
// 6. HTML/JS audio references outside main banks
// ============================================================
{
  const start = issues.length, startW = warnings.length;
  const refs = new Set();
  function walk(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (ent.name === '.git' || ent.name === 'scripts' || ent.name === 'tests') continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(full);
      else if (/\.(html|js|json)$/i.test(ent.name) && ent.name !== 'lexsophia-data.js' && ent.name !== 'listening-details.json') {
        const txt = fs.readFileSync(full, 'utf8');
        const re = /(?:^|["'(\/])((?:eiken\/|teap\/)?audio\/[\w.\-]+\.(?:mp3|wav|m4a|ogg))/g;
        let m;
        while ((m = re.exec(txt)) !== null) {
          refs.add(`${path.relative(ROOT, full)}::${m[1].replace(/^\/+/, '')}`);
        }
      }
    }
  }
  walk(ROOT);
  for (const item of refs) {
    const [src, ref] = item.split('::');
    checkAudioRef('HTML/JS audio scan', src, ref, allReferencedAudio);
  }
  recordBankSummary('HTML/JS audio refs (non-main)', refs.size, start, startW);
}

// ============================================================
// 7. Report Unreferenced Disk Audio & Summary
// ============================================================
function listAudio(dir) {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full).filter(f => /\.(mp3|wav|m4a|ogg)$/i.test(f)).map(f => `${dir}/${f}`);
}
const diskAudio = [...listAudio('audio'), ...listAudio('eiken/audio'), ...listAudio('teap/audio')];
const unreferenced = diskAudio.filter(f => !allReferencedAudio.has(f));

console.log('=== Question Bank Integrity Summary ===');
let totalItems = 0;
for (const s of summaries) {
  totalItems += s.count;
  const tag = s.errCount > 0 ? 'FAIL' : (s.warnCount > 0 ? 'WARN' : 'PASS');
  console.log(`${tag} [${s.count} items, ${s.errCount} errors, ${s.warnCount} warnings] ${s.name}${s.extra ? ' | ' + s.extra : ''}`);
}
console.log(`TOTAL CHECKED ENTRIES: ${totalItems}, ERRORS: ${issues.length}, WARNINGS: ${warnings.length}`);
console.log(`Audio on disk: ${diskAudio.length}, referenced: ${allReferencedAudio.size}, unreferenced: ${unreferenced.length}`);
if (unreferenced.length) {
  console.log('Unreferenced audio files:');
  for (const f of unreferenced) console.log(`  - ${f}`);
}

if (warnings.length > 0) {
  console.log('\n=== Warnings (TTS Fallback / Answer Skew) ===');
  const wGroups = {};
  for (const w of warnings) {
    const key = `${w.bank} :: ${w.category}`;
    if (!wGroups[key]) wGroups[key] = [];
    wGroups[key].push(w);
  }
  for (const [k, arr] of Object.entries(wGroups)) {
    console.log(`\n- ${k} (${arr.length})`);
    for (const w of arr) console.log(`  * ${w.id}: ${w.detail}`);
  }
}

if (issues.length > 0) {
  console.log('\n=== Errors ===');
  for (const it of issues.slice(0, 50)) {
    console.log(`- [${it.bank}] ${it.category} | ${it.id}: ${it.detail}`);
  }
  if (issues.length > 50) console.log(`... and ${issues.length - 50} more`);
  process.exit(1);
}
