/* ============================================================
   LexSophia Unified Multi-Exam Local Progress Module (v1)
   Schema designed for TOEIC / TEAP / Eiken / IELTS and future
   Supabase cloud sync without breaking changes.
   ============================================================ */
(function () {
  'use strict';

  const STORAGE_KEY = 'lexsophia_progress_v1';
  const MAX_SESSIONS = 120;
  const MAX_WEAK_ITEMS = 500;

  function todayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function yesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function defaultState() {
    return {
      version: 1,
      updatedAt: null,
      streak: { count: 0, lastDate: null },
      sessions: [],
      drafts: {},
      weakItems: {},
      weakMeta: {}
    };
  }

  function load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return defaultState();
      return Object.assign(defaultState(), parsed, {
        streak: Object.assign({ count: 0, lastDate: null }, parsed.streak || {}),
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
        drafts: parsed.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {},
        weakItems: parsed.weakItems && typeof parsed.weakItems === 'object' ? parsed.weakItems : {},
        weakMeta: parsed.weakMeta && typeof parsed.weakMeta === 'object' ? parsed.weakMeta : {}
      });
    } catch (_) {
      return defaultState();
    }
  }

  function save(data) {
    data.updatedAt = new Date().toISOString();
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_) {}
    return data;
  }

  function bumpStreak(data) {
    const today = todayKey();
    const yest = yesterdayKey();
    if (data.streak.lastDate === today) return;
    if (data.streak.lastDate === yest) {
      data.streak.count = (data.streak.count || 0) + 1;
    } else {
      data.streak.count = 1;
    }
    data.streak.lastDate = today;
  }

  function normalizeWeakMetaMap(data, weakKey) {
    const prevIds = Array.isArray(data.weakItems[weakKey]) ? data.weakItems[weakKey] : [];
    const rawMeta = (data.weakMeta[weakKey] && typeof data.weakMeta[weakKey] === 'object')
      ? data.weakMeta[weakKey]
      : {};
    const map = {};
    // Preserve legacy weakItems entries if missing from weakMeta
    prevIds.forEach(function (rawId, idx) {
      if (!rawId) return;
      const id = String(rawId);
      const existing = rawMeta[id];
      if (existing && typeof existing === 'object') {
        map[id] = {
          id: id,
          missCount: Math.max(1, Number(existing.missCount) || 1),
          lastMissedAt: typeof existing.lastMissedAt === 'string' && existing.lastMissedAt
            ? existing.lastMissedAt
            : ('1970-01-01T00:00:' + String(Math.max(0, 59 - (idx % 60))).padStart(2, '0') + '.000Z'),
          seq: typeof existing.seq === 'number' ? existing.seq : idx
        };
      } else {
        map[id] = {
          id: id,
          missCount: 1,
          lastMissedAt: '1970-01-01T00:00:' + String(Math.max(0, 59 - (idx % 60))).padStart(2, '0') + '.000Z',
          seq: idx
        };
      }
    });
    Object.keys(rawMeta).forEach(function (id) {
      if (!map[id] && rawMeta[id] && typeof rawMeta[id] === 'object') {
        map[id] = {
          id: String(id),
          missCount: Math.max(1, Number(rawMeta[id].missCount) || 1),
          lastMissedAt: typeof rawMeta[id].lastMissedAt === 'string' ? rawMeta[id].lastMissedAt : '',
          seq: typeof rawMeta[id].seq === 'number' ? rawMeta[id].seq : 0
        };
      }
    });
    return map;
  }

  function sortWeakList(entries, sortBy) {
    const mode = sortBy === 'frequent' ? 'frequent' : 'recent';
    return entries.slice().sort(function (a, b) {
      if (mode === 'frequent') {
        if (b.missCount !== a.missCount) return b.missCount - a.missCount;
        const cmp = String(b.lastMissedAt || '').localeCompare(String(a.lastMissedAt || ''));
        if (cmp !== 0) return cmp;
        return (b.seq || 0) - (a.seq || 0);
      }
      const cmp = String(b.lastMissedAt || '').localeCompare(String(a.lastMissedAt || ''));
      if (cmp !== 0) return cmp;
      if (b.missCount !== a.missCount) return b.missCount - a.missCount;
      return (b.seq || 0) - (a.seq || 0);
    });
  }

  function recordSession(entry) {
    if (!entry || !entry.exam || !entry.skill) return null;
    const data = load();
    const now = new Date().toISOString();
    const rec = {
      id: entry.id || (entry.exam + '-' + entry.skill + '-' + Date.now()),
      exam: String(entry.exam),
      skill: String(entry.skill),
      part: entry.part != null ? entry.part : null,
      path: entry.path ? String(entry.path) : (window.location ? window.location.pathname : ''),
      mode: entry.mode ? String(entry.mode) : 'practice',
      title: entry.title ? String(entry.title) : '',
      correct: typeof entry.correct === 'number' ? entry.correct : 0,
      total: typeof entry.total === 'number' ? entry.total : 0,
      acc: typeof entry.acc === 'number' ? entry.acc : 0,
      answered: typeof entry.answered === 'number' ? entry.answered : null,
      wrongIds: Array.isArray(entry.wrongIds) ? entry.wrongIds.slice(0, 20) : null,
      weakestPart: entry.weakestPart || null,
      createdAt: entry.createdAt || now
    };
    if (entry.skill === 'writing') {
      rec.words = entry.words;
      rec.checked = entry.checked || 0;
      rec.criteria = entry.criteria;
      delete rec.acc;
      delete rec.correct;
      delete rec.total;
    }
    if (entry.id) data.sessions = data.sessions.filter(s => s.id !== rec.id);
    data.sessions.unshift(rec);
    if (data.sessions.length > MAX_SESSIONS) {
      data.sessions = data.sessions.slice(0, MAX_SESSIONS);
    }

    // Update weak items with per-question lastMissedAt & missCount (never silently dropping 121st item)
    const weakKey = rec.exam + ':' + rec.skill;
    const metaMap = normalizeWeakMetaMap(data, weakKey);
    let maxSeq = Object.values(metaMap).reduce(function (m, x) { return Math.max(m, x.seq || 0); }, 0);
    if (Array.isArray(entry.wrongIds)) {
      entry.wrongIds.forEach(function (rawId) {
        if (!rawId) return;
        const id = String(rawId);
        const prev = metaMap[id];
        maxSeq += 1;
        metaMap[id] = {
          id: id,
          missCount: (prev ? (prev.missCount || 0) : 0) + 1,
          lastMissedAt: rec.createdAt,
          seq: maxSeq
        };
      });
    }
    if (Array.isArray(entry.correctIds)) {
      entry.correctIds.forEach(function (rawId) {
        if (rawId) delete metaMap[String(rawId)];
      });
    }
    const sortedRecent = sortWeakList(Object.values(metaMap), 'recent').slice(0, MAX_WEAK_ITEMS);
    const nextMeta = {};
    sortedRecent.forEach(function (item) { nextMeta[item.id] = item; });
    data.weakMeta[weakKey] = nextMeta;
    data.weakItems[weakKey] = sortedRecent.map(function (item) { return item.id; });

    bumpStreak(data);
    save(data);
    return rec;
  }

  function saveDraft(key, text, meta) {
    if (!key) return;
    const data = load();
    if (!text || !String(text).trim()) {
      delete data.drafts[key];
    } else {
      const prev = (data.drafts[key] && typeof data.drafts[key] === 'object') ? data.drafts[key] : {};
      const m = Object.assign({}, prev, meta && typeof meta === 'object' ? meta : {});
      const next = {
        text: String(text),
        updatedAt: new Date().toISOString()
      };
      if (m.checks && typeof m.checks === 'object') next.checks = m.checks;
      if (typeof m.checkedText === 'string') next.checkedText = m.checkedText;
      if (typeof m.remainSec === 'number' && Number.isFinite(m.remainSec)) {
        next.remainSec = Math.max(0, Math.round(m.remainSec));
      }
      if (typeof m.timerMode === 'string') next.timerMode = m.timerMode;
      data.drafts[key] = next;
    }
    save(data);
  }

  function loadDraft(key) {
    if (!key) return '';
    const data = load();
    return data.drafts[key] && typeof data.drafts[key].text === 'string'
      ? data.drafts[key].text
      : '';
  }

  function loadDraftEntry(key) {
    if (!key) return null;
    const data = load();
    const d = data.drafts[key];
    if (!d || typeof d.text !== 'string') return null;
    return {
      text: d.text,
      checks: (d.checks && typeof d.checks === 'object') ? Object.assign({}, d.checks) : {},
      checkedText: typeof d.checkedText === 'string' ? d.checkedText : null,
      remainSec: (typeof d.remainSec === 'number' && Number.isFinite(d.remainSec)) ? d.remainSec : null,
      timerMode: typeof d.timerMode === 'string' ? d.timerMode : null,
      updatedAt: d.updatedAt || null
    };
  }

  function clearDraft(key) {
    if (!key) return;
    const data = load();
    delete data.drafts[key];
    save(data);
  }

  function getExamSummary(exam) {
    const data = load();
    const list = data.sessions.filter(function (s) { return s && s.exam === exam; });
    const latest = list[0] || null;
    const bySkill = {};
    list.forEach(function (s) {
      if (!bySkill[s.skill]) bySkill[s.skill] = s;
    });
    const weakCount = Object.keys(data.weakItems)
      .filter(function (k) { return k.indexOf(exam + ':') === 0; })
      .reduce(function (acc, k) { return acc + (data.weakItems[k] ? data.weakItems[k].length : 0); }, 0);

    // Check if streak is still alive (today or yesterday)
    const alive = data.streak.lastDate === todayKey() || data.streak.lastDate === yesterdayKey();
    return {
      streak: alive ? (data.streak.count || 0) : 0,
      totalSessions: list.length,
      latest: latest,
      bySkill: bySkill,
      weakCount: weakCount,
      draftCount: Object.keys(data.drafts).filter(function (k) { return k.indexOf(exam + ':') === 0; }).length
    };
  }

  function getWeakEntries(exam, skill, sortBy) {
    const data = load();
    const key = exam + ':' + skill;
    const metaMap = normalizeWeakMetaMap(data, key);
    return sortWeakList(Object.values(metaMap), sortBy || 'recent').map(function (x) {
      return {
        id: x.id,
        missCount: x.missCount,
        lastMissedAt: x.lastMissedAt
      };
    });
  }

  function getWeakIds(exam, skill, sortBy) {
    return getWeakEntries(exam, skill, sortBy || 'recent').map(function (x) { return x.id; });
  }

  function sessionResult(session) {
    if (session.skill === 'writing') {
      if (!Number.isInteger(session.words)) return '答案を作成';
      return session.words + '語 · 自己チェック ' + session.checked + '/' + session.criteria + '項目';
    }
    if (session.skill === 'speaking') return '自己チェック ' + session.correct + '/' + session.total + '項目';
    if (typeof session.answered === 'number' && session.total > 0 && session.answered < session.total) {
      return '途中採点 · ' + session.answered + '/' + session.total + '問回答 · 正解' + session.correct + '問';
    }
    return session.correct + '/' + session.total + '問（' + session.acc + '%）';
  }

  function exportPayload() {
    return load();
  }

  function renderHubSummary() {
    const mount = document.querySelector('[data-lx-progress-banner]');
    if (!mount) return;
    const exam = mount.getAttribute('data-lx-progress-banner') || 'teap';
    const sum = getExamSummary(exam);
    if (!sum.totalSessions && !sum.draftCount) {
      mount.hidden = true;
      return;
    }

    const skillNames = { reading: 'Reading', listening: 'Listening', writing: 'Writing', speaking: 'Speaking' };
    const latestLabel = sum.latest
      ? (skillNames[sum.latest.skill] || sum.latest.skill) + ' ' + sessionResult(sum.latest)
      : (sum.draftCount ? 'Writing 下書き保存中' : '—');

    const weakR = getWeakIds(exam, 'reading').length;
    const weakL = getWeakIds(exam, 'listening').length;
    let weakBtnHtml = '';
    if (exam === 'teap' && (weakR > 0 || weakL > 0)) {
      const targetHref = weakR >= weakL ? '/teap/reading/?mode=weak' : '/teap/listening/?mode=weak';
      const targetLabel = weakR >= weakL ? ('Reading 苦手' + weakR + '問を復習 →') : ('Listening 苦手' + weakL + '問を復習 →');
      weakBtnHtml = '<a class="lx-progress-strip__cta" href="' + targetHref + '">' + targetLabel + '</a>';
    } else if (exam === 'eiken' && weakR > 0) {
      weakBtnHtml = '<a class="lx-progress-strip__cta" href="/eiken/practice/?mode=weak">Reading 苦手' + weakR + '問を復習 →</a>';
    }

    if (exam === 'eiken' && weakL > 0) {
      weakBtnHtml += '<a class="lx-progress-strip__cta" href="/eiken/listening/?mode=weak">Listening 苦手' + weakL + '問を復習 →</a>';
    }
    mount.hidden = false;
    mount.innerHTML = [
      '<div class="lx-progress-strip">',
      '  <div class="lx-progress-strip__head">',
      '    <span class="lx-progress-strip__title">あなたの学習記録（ブラウザ自動保存）</span>',
      '    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' + (weakBtnHtml || '') + '<a class="lx-tool-pill" href="/dashboard/" style="text-decoration:none">ダッシュボード →</a></div>',
      '  </div>',
      '  <div class="lx-progress-strip__kpis">',
      '    <div class="lx-progress-kpi"><span class="k">連続学習</span><strong class="v">' + sum.streak + '日</strong></div>',
      '    <div class="lx-progress-kpi"><span class="k">累計演習</span><strong class="v">' + sum.totalSessions + '回</strong></div>',
      '    <div class="lx-progress-kpi"><span class="k">直近の記録</span><strong class="v">' + latestLabel + '</strong></div>',
      '    <div class="lx-progress-kpi"><span class="k">要復習</span><strong class="v">' + sum.weakCount + '問</strong></div>',
      '  </div>',
      '</div>'
    ].join('\n');
  }

  function formatLocalDay(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function toLocalDayKey(val) {
    if (!val) return null;
    if (typeof val === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(val)) return val;
    const d = new Date(val);
    if (isNaN(d.getTime())) return null;
    return formatLocalDay(d);
  }

  function computeUnifiedStreak(extraDateInputs, nowOverride) {
    const data = load();
    const days = new Set();

    // 1. All sessions in lexsophia_progress_v1
    (data.sessions || []).forEach(function (s) {
      const k = toLocalDayKey(s && s.createdAt);
      if (k) days.add(k);
    });

    // 2. Stored streak metadata in lexsophia_progress_v1 (covers aged-out sessions)
    if (data.streak && typeof data.streak.lastDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data.streak.lastDate) && data.streak.count > 0) {
      const parts = data.streak.lastDate.split('-').map(Number);
      for (let i = 0; i < data.streak.count; i++) {
        days.add(formatLocalDay(new Date(parts[0], parts[1] - 1, parts[2] - i)));
      }
    }

    // 3. External study dates (e.g. TOEIC lexsophia.streak.v1 array & lexsophia.history.v1 timestamps)
    if (Array.isArray(extraDateInputs)) {
      extraDateInputs.forEach(function (item) {
        const k = toLocalDayKey(item);
        if (k) days.add(k);
      });
    }

    const base = nowOverride ? new Date(nowOverride) : new Date();
    const today = new Date(base.getFullYear(), base.getMonth(), base.getDate());
    const yest = new Date(base.getFullYear(), base.getMonth(), base.getDate() - 1);
    let cursor = days.has(formatLocalDay(today))
      ? today
      : (days.has(formatLocalDay(yest)) ? yest : null);
    let streak = 0;
    while (cursor && days.has(formatLocalDay(cursor))) {
      streak++;
      cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() - 1);
    }
    return streak;
  }

  function mergeSessions(externalSessions) {
    if (!Array.isArray(externalSessions) || !externalSessions.length) return load();
    const data = load();
    const byId = new Map();
    data.sessions.concat(externalSessions).forEach(function (session) {
      if (!session || !session.exam || !session.skill) return;
      const key = session.id || [session.exam, session.skill, session.createdAt].join('|');
      const previous = byId.get(key);
      if (!previous || String(session.createdAt) > String(previous.createdAt)) byId.set(key, session);
    });
    data.sessions = Array.from(byId.values());
    data.sessions.sort(function (a, b) {
      return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
    });
    data.sessions = data.sessions.slice(0, MAX_SESSIONS);
    return save(data);
  }

  window.LexSophiaProgress = {
    sessionResult: sessionResult,
    recordSession: recordSession,
    mergeSessions: mergeSessions,
    saveDraft: saveDraft,
    loadDraft: loadDraft,
    loadDraftEntry: loadDraftEntry,
    clearDraft: clearDraft,
    getWeakIds: getWeakIds,
    getWeakEntries: getWeakEntries,
    getExamSummary: getExamSummary,
    computeUnifiedStreak: computeUnifiedStreak,
    exportPayload: exportPayload
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderHubSummary);
  } else {
    renderHubSummary();
  }
})();
