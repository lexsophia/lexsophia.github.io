/* LexSophia Eiken Reading Engine (Grade Pre-1 & Grade 2)
   Unified Calm Test UI (Focus Mode) + Pass-Zone Gauge + Weak Review + LexSophiaProgress */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function formatBody(body) {
    return esc(body).replace(/\(\s*(\d+)\s*\)/g, '<span class="teap-blank-mark">( $1 )</span>');
  }

  function initApp() {
    const root = document.getElementById('eiken-reading-app');
    const bank = window.EIKEN_READING_BANK;
    if (!root || !bank) return;

    const state = {
      view: 'launcher', // launcher | running | results
      grade: 'pre1',
      mode: 'quick', // quick | study | part | weak
      partFilter: null,
      questions: [],
      stimuli: {},
      idx: 0,
      showPalette: false,
      mobileView: 'passage',
      lastStimId: null,
      answers: {},
      flags: {},
      remainSec: 0,
      elapsedSec: 0,
      timerId: null
    };

    const draftPrefix = 'lexsophia_eiken_reading_v1/';
    const byId = new Map(Object.values(bank).flatMap(g => g.questions.map(q => [q.id, q])));

    function readDraft(key) {
      try {
        const d = JSON.parse(localStorage.getItem(key));
        if (!d || !Object.hasOwn(bank, d.grade) || !Array.isArray(d.ids) || !d.ids.length ||
            !d.ids.every(id => byId.has(id)) || !Number.isInteger(d.idx) || !d.ids[d.idx] ||
            !d.answers || !d.flags || !d.recorded || !Number.isFinite(d.elapsedSec) ||
            !Number.isFinite(d.remainSec) || typeof d.sessionId !== 'string') return null;
        return d;
      } catch (_) { return null; }
    }

    function saveDraft() {
      if (state.view !== 'running') return;
      const { grade, mode, partFilter, answers, flags, idx, remainSec, elapsedSec, sessionId, recorded, label } = state;
      try {
        localStorage.setItem(state.draftKey, JSON.stringify({
          grade, mode, partFilter, answers, flags, idx, remainSec, elapsedSec, sessionId, recorded, label,
          extended: state.extended, ids: state.questions.map(q => q.id), updatedAt: Date.now()
        }));
      } catch (_) { return false; }
      return true;
    }

    function listDrafts() {
      try {
        return Object.keys(localStorage).filter(key => key.startsWith(draftPrefix))
          .map(key => [key, readDraft(key)]).filter(([, d]) => d)
          .sort((a, b) => b[1].updatedAt - a[1].updatedAt);
      } catch (_) { return []; }
    }

    window.addEventListener('pagehide', saveDraft);
    document.addEventListener('visibilitychange', () => { if (document.hidden) saveDraft(); });

    function stopTimer() {
      if (state.timerId) { clearInterval(state.timerId); state.timerId = null; }
    }

    function startSession(gradeId, mode, partFilter, customQs, setFilter, resumeState) {
      const g = bank[gradeId] || bank.pre1;
      stopTimer();
      state.grade = g.gradeId;
      state.mode = mode || 'quick';
      state.partFilter = partFilter || null;
      state.stimuli = state.mode === 'weak' || Array.isArray(customQs)
        ? Object.assign({}, (bank['2'] && bank['2'].stimuli) || {}, (bank.pre1 && bank.pre1.stimuli) || {})
        : (g.stimuli || {});

      let qs = Array.isArray(customQs) && customQs.length
        ? customQs.slice()
        : g.questions.slice();

      if (!customQs && partFilter) {
        qs = qs.filter(function (q) { return q.part === partFilter; });
      } else if (!customQs && setFilter && setFilter !== 'all') {
        const targetSet = Number(setFilter);
        qs = qs.filter(function (q) { return (q.set || 1) === targetSet; });
      }
      if (!qs.length) { renderLauncher(); return; }
      state.questions = qs;
      state.idx = 0;
      state.showPalette = false;
      state.mobileView = 'passage';
      state.lastStimId = null;
      state.answers = {};
      state.flags = {};
      state.elapsedSec = 0;
      const mins = qs.length > 20 ? g.minutes * 2 : g.minutes;
      state.remainSec = (mode === 'quick' ? mins : 0) * 60;
      state.draftKey = draftPrefix + [state.grade, state.mode, state.partFilter || '', ...qs.map(q => q.id)].join('/');
      const draft = resumeState || readDraft(state.draftKey);
      const sets = [...new Set(qs.map(q => q.set || 1))];
      state.label = g.gradeName + ' · ' + (state.partFilter || (state.mode === 'weak' ? '苦手復習' :
        sets.length === 1 ? 'Set ' + sets[0] : 'Reading ' + qs.length + '問'));
      state.sessionId = draft?.sessionId || 'eiken-reading-' + Date.now() + '-' + Math.random().toString(36).slice(2);
      state.recorded = draft?.recorded || {};
      state.extended = Boolean(draft?.extended);
      if (draft) {
        state.idx = draft.idx;
        state.answers = draft.answers;
        state.flags = draft.flags;
        state.elapsedSec = draft.elapsedSec;
        state.remainSec = draft.remainSec;
      }
      state.view = 'running';

      state.timerId = setInterval(function () {
        if (document.hidden || awaitingExtension()) return;
        state.elapsedSec++;
        if (state.mode === 'quick' && state.remainSec > 0) {
          state.remainSec--;
          const el = root.querySelector('#ek-timer');
          if (el) {
            el.textContent = fmtTime(state.remainSec);
            el.classList.toggle('is-warn', state.remainSec <= 180);
          }
        }
        if (awaitingExtension()) render();
        if (state.elapsedSec % 10 === 0) saveDraft();
      }, 1000);
      window.scrollTo(0, 0);
      render();
    }

    function renderLauncher() {
      document.body.classList.remove('lx-focus-mode');
      root.classList.remove('is-wide-stim');
      state.view = 'launcher';
      const drafts = listDrafts();
      root.innerHTML = [
        ...drafts.map(([, d], i) => '<button class="btn alt" type="button" data-ek-resume="' + i + '">' +
          esc(d.label) + ' · ' + (d.idx + 1) + '問目から再開（回答済み ' +
          Object.keys(d.answers).length + '/' + d.ids.length + '問）</button>'),
        '<div class="teap-launcher">',
        '  <div>',
        '    <h2 style="margin:0 0 6px;font-size:20px">級と演習セットを選択</h2>',
        '    <p style="margin:0;font-size:13.5px;color:#475569">英検 準1級・2級のオリジナル問題（大問1 語彙・大問2 長文空所・大問3 内容一致）を無料で演習できます。</p>',
        '  </div>',
        '  <div class="teap-skill-grid" style="margin:0">',
        ['pre1', '2'].map(function (gid) {
          const g = bank[gid];
          const sets = new Map();
          g.questions.forEach(function (q) {
            const n = q.set || 1;
            if (!sets.has(n)) sets.set(n, []);
            sets.get(n).push(q);
          });
          return '<article class="teap-skill-card" style="padding:22px">' +
            '<div>' +
              '<div class="teap-skill-card__head"><span class="teap-pill ' + (gid === 'pre1' ? 'is-amber' : 'is-mint') + '">' + esc(g.gradeName) + '</span><span class="teap-part-meta">計' + g.questions.length + '問（' + sets.size + 'セット）</span></div>' +
              '<h3 style="margin-top:8px;font-size:18px">' + esc(g.gradeName) + ' レベル診断＆演習</h3>' +
              '<p style="margin-top:6px">セットを選んで診断するか、全問を即時解説つきで練習できます。</p>' +
            '</div>' +
            '<div class="teap-card-actions">' +
              Array.from(sets, function ([n, questions]) {
                return '<button type="button" class="btn alt" data-ek-go="' + gid + ':quick:' + n + '">Set ' + n + '（' + questions.length + '問診断）</button>';
              }).join('') +
              '<button type="button" class="btn alt" data-ek-go="' + gid + ':study:all">全' + g.questions.length + '問 即時解説</button>' +
            '</div>' +
          '</article>';
        }).join(''),
        '  </div>',
        '</div>'
      ].join('\n');

      root.querySelectorAll('[data-ek-resume]').forEach(button => {
        button.onclick = () => {
          const d = drafts[Number(button.dataset.ekResume)][1];
          startSession(d.grade, d.mode, d.partFilter, d.ids.map(id => byId.get(id)));
        };
      });
      root.querySelectorAll('[data-ek-go]').forEach(function (b) {
        b.addEventListener('click', function () {
          const parts = b.getAttribute('data-ek-go').split(':');
          startSession(parts[0], parts[1], null, null, parts[2] || '1');
        });
      });
    }

    function finishSession() {
      stopTimer();
      const { correct, wrongQs, correctQs, unanswered, total, acc, weakestPart } = gradeSession();
      const changed = q => state.answers[q.id] !== state.recorded[q.id];
      if (window.LexSophiaProgress && correctQs.length + wrongQs.length > 0) {
        window.LexSophiaProgress.recordSession({
          id: state.sessionId, exam: 'eiken', skill: 'reading', mode: state.grade + '-' + state.mode,
          title: state.label + (state.extended ? '（延長あり）' : '') + (unanswered ? '（未回答' + unanswered + '問）' : ''),
          correct, total, acc, weakestPart,
          wrongIds: wrongQs.filter(changed).map(q => q.id),
          correctIds: correctQs.filter(changed).map(q => q.id)
        });
        state.recorded = { ...state.answers };
      }
      if (unanswered) {
        state.idx = state.questions.findIndex(q => state.answers[q.id] === undefined);
        saveDraft();
      } else {
        try { localStorage.removeItem(state.draftKey); } catch (_) {}
      }
      state.view = 'results';
      window.scrollTo(0, 0);
      render();
    }

    let confirmReturnFocus = null;
    function focusEkLandmark() {
      const el = root.querySelector('.lx-test-count');
      if (el && typeof el.focus === 'function') el.focus({ preventScroll: true });
    }
    function closeSubmitConfirm() {
      const modal = root.querySelector('#ek-confirm-modal');
      if (modal) modal.hidden = true;
      if (confirmReturnFocus && typeof confirmReturnFocus.focus === 'function') confirmReturnFocus.focus();
      confirmReturnFocus = null;
    }

    function openSubmitConfirm() {
      const answered = Object.keys(state.answers).length;
      const unanswered = state.questions.length - answered;
      const flagged = Object.values(state.flags).filter(Boolean).length;
      const modal = root.querySelector('#ek-confirm-modal');
      const msg = root.querySelector('#ek-modal-msg');
      if (!modal || !msg) { finishSession(); return; }
      confirmReturnFocus = document.activeElement;
      msg.textContent = '回答済み：' + answered + ' / ' + state.questions.length + '問' +
        (unanswered > 0 ? '（未回答 ' + unanswered + '問あり）' : '（全問回答済み）') +
        (flagged > 0 ? ' · 保存済み ' + flagged + '問' : '') + (unanswered ? '。未回答は後から続けられます。' : '。このまま採点しますか？');
      modal.hidden = false;
      const cancelBtn = root.querySelector('#btn-ek-modal-cancel');
      if (cancelBtn) cancelBtn.focus();
    }

    function renderRunning() {
      document.body.classList.add('lx-focus-mode');
      const g = bank[state.grade];
      const q = state.questions[state.idx];
      const stim = q.stimulusId ? state.stimuli[q.stimulusId] : null;
      const hasStim = !!stim;
      const curStimId = stim ? q.stimulusId : null;
      const prevPane = root.querySelector('.teap-stim-pane');
      const savedScroll = (prevPane && curStimId && state.lastStimId === curStimId) ? prevPane.scrollTop : 0;
      state.lastStimId = curStimId;
      const chosen = state.answers[q.id];
      const isStudyRevealed = (state.mode === 'study' || state.mode === 'weak') && chosen !== undefined;
      const pct = Math.round(((state.idx + 1) / state.questions.length) * 100);
      const isFlagged = !!state.flags[q.id];
      const answeredCount = Object.keys(state.answers).length;
      const isLast = state.idx === state.questions.length - 1;

      root.classList.toggle('is-wide-stim', hasStim);

      const stimHtml = hasStim
        ? '<div class="teap-stim-pane lx-passage-card" style="margin-top:0"><h3 lang="en" class="teap-stim-title">' + esc(stim.title) + '</h3><p lang="en" class="teap-stim-body">' + formatBody(stim.body) + '</p></div>'
        : '';

      const optsHtml = q.options.map(function (opt, i) {
        let cls = 'lx-choice';
        if (isStudyRevealed) {
          if (i === q.answer) cls += ' is-correct';
          else if (i === chosen) cls += ' is-wrong';
        } else if (chosen === i) {
          cls += ' is-selected';
        }
        return '<button type="button" class="' + cls + '" data-ek-opt="' + i + '" aria-pressed="' + String(chosen === i) + '"' + (isStudyRevealed ? ' disabled' : '') + '>' +
          '<span class="lx-key">' + (i + 1) + '</span><span lang="en">' + esc(opt) + '</span></button>';
      }).join('');

      const fbHtml = isStudyRevealed ? [
        '<div class="teap-fb" style="background:#fff;border:0;box-shadow:0 8px 20px rgba(24,24,27,0.06),0 0 1px rgba(24,24,27,0.18);border-radius:20px">',
        '  <div><b>' + (chosen === q.answer ? '◎ 正解！' : '✕ 不正解（正解：' + (q.answer + 1) + '）') + '</b></div>',
        '  <div><b>解説：</b>' + esc(q.explanation) + '</div>',
        '  <div><b>和訳：</b>' + esc(q.ja) + '</div>',
        '</div>'
      ].join('\n') : '';

      const paletteHtml = state.showPalette
        ? '<div class="teap-palette" id="ek-palette" style="background:#fff;border:0;box-shadow:0 8px 20px rgba(24,24,27,0.06),0 0 1px rgba(24,24,27,0.18);border-radius:20px">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px;font-weight:700;color:#475569;flex-wrap:wrap;gap:8px;">' +
              '<span>問題一覧（回答済 ' + answeredCount + ' / ' + state.questions.length + ' · 未回答 ' + (state.questions.length - answeredCount) + '）</span>' +
              '<button type="button" class="lx-tool-pill" id="btn-ek-submit">採点して提出</button>' +
            '</div>' +
            '<div class="teap-palette__grid">' +
              state.questions.map(function (item, i) {
                let c = 'teap-pal-btn';
                if (i === state.idx) c += ' is-current';
                if (state.flags[item.id]) c += ' is-flagged';
                else if (state.answers[item.id] !== undefined) c += ' is-answered';
                return '<button type="button" class="' + c + '" data-ek-jump="' + i + '" aria-label="第' + (i + 1) + '問">' + (i + 1) + '</button>';
              }).join('') +
            '</div>' +
          '</div>'
        : '';

      const mobileTabsHtml = hasStim
        ? '<div class="teap-mobile-tabs" role="tablist" aria-label="本文と設問の切替">' +
            '<button type="button" class="teap-mobile-tab' + (state.mobileView === 'passage' ? ' is-active' : '') + '" data-ek-mview="passage" role="tab" aria-selected="' + (state.mobileView === 'passage') + '">本文を読む</button>' +
            '<button type="button" class="teap-mobile-tab' + (state.mobileView === 'question' ? ' is-active' : '') + '" data-ek-mview="question" role="tab" aria-selected="' + (state.mobileView === 'question') + '">設問を解く</button>' +
          '</div>'
        : '';

      const weakSortHtml = state.mode === 'weak'
        ? '<div class="lx-drill-tabs" role="group" aria-label="苦手問題の並び順" style="margin-bottom:10px">' +
            '<button type="button" class="lx-drill-tab' + (state.weakSort !== 'frequent' ? ' is-active' : '') + '" data-ek-wsort="recent">最近間違えた順</button>' +
            '<button type="button" class="lx-drill-tab' + (state.weakSort === 'frequent' ? ' is-active' : '') + '" data-ek-wsort="frequent">繰り返し間違えた順</button>' +
          '</div>'
        : '';

      root.innerHTML = [
        '<div class="lx-test-head">',
        '  <div class="lx-test-meta">',
        '    <button type="button" class="lx-test-back" id="btn-ek-home">中断して戻る</button>',
        '    <span class="lx-test-count" tabindex="-1">第' + (state.idx + 1) + '問 / 全' + state.questions.length + '問</span>',
        '    <span class="lx-test-timer" id="ek-timer">' + (state.mode === 'quick' ? (state.extended ? '延長中' : fmtTime(state.remainSec)) : '回答済 ' + answeredCount + '/' + state.questions.length) + '</span>',
        '  </div>',
        '  <div class="lx-test-progress" aria-hidden="true"><i style="width:' + pct + '%"></i></div>',
        '</div>',
        weakSortHtml,
        '<div class="lx-flag-row">',
        '  <span class="lx-part-tag">' + esc(g.gradeName) + ' · ' + esc(q.part) + '（' + esc(q.partLabel) + '）</span>',
        '  <div class="lx-flag-actions">',
        '    <button type="button" class="lx-flag-btn" id="btn-ek-palette">問題一覧（回答済み' + answeredCount + '問）</button>',
        '    <button type="button" class="lx-flag-btn' + (isFlagged ? ' is-flagged' : '') + '" id="btn-ek-flag" aria-pressed="' + String(isFlagged) + '">' + (isFlagged ? '迷った保存済み' : '迷ったので保存') + '</button>',
        '  </div>',
        '</div>',
        paletteHtml,
        mobileTabsHtml,
        '<div class="teap-workspace' + (hasStim ? ' has-stim' : '') + '" style="margin-top:16px" data-mobile-view="' + esc(state.mobileView) + '">',
        stimHtml,
        '  <div class="teap-q-pane">',
        '    <p class="lx-q-stem" lang="en" style="margin-top:0">' + esc(q.question) + '</p>',
        '    <div class="lx-choices">' + optsHtml + '</div>',
        fbHtml,
        '  </div>',
        '</div>',
        '<div class="lx-test-foot">',
        '  <div class="lx-test-foot__inner">',
        '    <div class="lx-test-foot__row">',
        state.idx > 0 ? '      <button type="button" class="lx-foot-prev" id="btn-ek-prev">← 前へ</button>' : '',
        '      <button type="button" class="lx-foot-next" id="btn-ek-next">' + (isLast ? '採点結果を見る' : '次へ') + '</button>',
        '    </div>',
        '    <p class="lx-kbd-hint" aria-hidden="true"><kbd>1</kbd>–<kbd>4</kbd> 選択 · <kbd>Enter</kbd> 次へ · <kbd>F</kbd> 保存</p>',
        '  </div>',
        '</div>',
        '<div class="teap-modal-backdrop" id="ek-confirm-modal" hidden role="dialog" aria-modal="true" aria-labelledby="ek-modal-title">',
        '  <div class="teap-modal">',
        '    <h3 id="ek-modal-title">解答を提出して採点しますか？</h3>',
        '    <p id="ek-modal-msg"></p>',
        '    <div class="teap-modal__acts">',
        '      <button type="button" class="teap-ctrl-btn" id="btn-ek-modal-cancel">見直す</button>',
        '      <button type="button" class="teap-ctrl-btn is-primary" id="btn-ek-modal-ok">提出して採点する</button>',
        '    </div>',
        '  </div>',
        '</div>'
      ].join('\n');

      if (savedScroll > 0) {
        const nextPane = root.querySelector('.teap-stim-pane');
        if (nextPane) nextPane.scrollTop = savedScroll;
      }

      root.querySelectorAll('[data-ek-opt]').forEach(function (b) {
        b.addEventListener('click', function () {
          const idx = parseInt(b.getAttribute('data-ek-opt'), 10);
          state.answers[q.id] = idx;
          render();
          const chosenBtn = root.querySelector('[data-ek-opt="' + idx + '"]');
          const nextEl = (chosenBtn && !chosenBtn.disabled) ? chosenBtn : root.querySelector('#btn-ek-next');
          if (nextEl && typeof nextEl.focus === 'function') nextEl.focus({ preventScroll: true });
        });
      });
      root.querySelectorAll('[data-ek-mview]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.mobileView = b.getAttribute('data-ek-mview');
          const ws = root.querySelector('.teap-workspace');
          if (ws) ws.setAttribute('data-mobile-view', state.mobileView);
          root.querySelectorAll('[data-ek-mview]').forEach(function (btn) {
            const act = btn.getAttribute('data-ek-mview') === state.mobileView;
            btn.classList.toggle('is-active', act);
            btn.setAttribute('aria-selected', String(act));
          });
        });
      });
      root.querySelectorAll('[data-ek-jump]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.idx = parseInt(b.getAttribute('data-ek-jump'), 10);
          state.showPalette = false;
          window.scrollTo(0, 0);
          render();
          focusEkLandmark();
        });
      });
      root.querySelectorAll('[data-ek-wsort]').forEach(function (b) {
        b.addEventListener('click', function () {
          const nextSort = b.getAttribute('data-ek-wsort') === 'frequent' ? 'frequent' : 'recent';
          if (nextSort === (state.weakSort || 'recent') || !window.LexSophiaProgress) return;
          state.weakSort = nextSort;
          const orderedIds = window.LexSophiaProgress.getWeakIds('eiken', 'reading', nextSort);
          const all = bank.pre1.questions.concat(bank['2'].questions);
          const byId = new Map(all.map(function (item) { return [item.id, item]; }));
          const weakQs = orderedIds.map(function (id) { return byId.get(id); }).filter(Boolean);
          if (weakQs.length) startSession(weakQs[0].id.indexOf('P1') !== -1 ? 'pre1' : '2', 'weak', null, weakQs);
        });
      });
      root.querySelector('#btn-ek-palette').addEventListener('click', function () {
        state.showPalette = !state.showPalette;
        render();
      });
      const subBtn = root.querySelector('#btn-ek-submit');
      if (subBtn) subBtn.addEventListener('click', openSubmitConfirm);
      root.querySelector('#btn-ek-flag').addEventListener('click', function () {
        state.flags[q.id] = !state.flags[q.id];
        render();
      });
      const prevBtn = root.querySelector('#btn-ek-prev');
      if (prevBtn) prevBtn.addEventListener('click', function () { state.idx--; window.scrollTo(0, 0); render(); focusEkLandmark(); });
      root.querySelector('#btn-ek-next').addEventListener('click', function () {
        if (!isLast) { state.idx++; window.scrollTo(0, 0); render(); focusEkLandmark(); }
        else openSubmitConfirm();
      });
      root.querySelector('#btn-ek-home').addEventListener('click', function () {
        if (!saveDraft() && !window.confirm('この端末に進捗を保存できません。演習を終了しますか？')) return;
        stopTimer();
        window.location.href = '/eiken/practice/';
      });
      const modalEl = root.querySelector('#ek-confirm-modal');
      root.querySelector('#btn-ek-modal-cancel').addEventListener('click', closeSubmitConfirm);
      if (modalEl) {
        modalEl.addEventListener('click', function (e) {
          if (e.target === modalEl) closeSubmitConfirm();
        });
      }
      root.querySelector('#btn-ek-modal-ok').addEventListener('click', finishSession);
    }

    function gradeSession() {
      const correctQs = [];
      const wrongQs = [];
      const partStats = {};
      for (const q of state.questions) {
        const choice = state.answers[q.id];
        if (choice === undefined) continue;
        const part = partStats[q.part] ||= { label: q.partLabel, correct: 0, total: 0 };
        part.total++;
        if (choice === q.answer) { part.correct++; correctQs.push(q); }
        else wrongQs.push(q);
      }
      const correct = correctQs.length;
      const answered = correct + wrongQs.length;
      const unanswered = state.questions.length - answered;
      const total = state.mode === 'quick' ? state.questions.length : answered;
      const acc = total ? Math.round(correct / total * 100) : 0;
      const partRate = part => partStats[part].correct / partStats[part].total;
      const ranked = Object.keys(partStats).sort((a, b) => partRate(a) - partRate(b));
      const weakestPart = wrongQs.length && ranked.length > 1 &&
        partRate(ranked[0]) < partRate(ranked[1])
        ? ranked[0] : null;
      return { correct, wrongQs, correctQs, unanswered, total, acc, weakestPart, partStats };
    }

    function renderResults() {
      document.body.classList.add('lx-focus-mode');
      root.classList.remove('is-wide-stim');
      const g = bank[state.grade];
      const { correct, wrongQs, unanswered, total, acc, weakestPart, partStats } = gradeSession();
      const passTarget = state.grade === 'pre1' ? 70 : 65;
      const judge = unanswered ? '途中採点' : acc >= passTarget + 10 ? '目標達成' : acc >= passTarget ? '目標付近' : '復習推奨';

      const circum = 603.2;
      const offset = (circum * (1 - acc / 100)).toFixed(1);

      root.innerHTML = [
        '<div class="lx-test-head">',
        '  <div class="lx-test-meta">',
        '    <button type="button" class="lx-test-back" id="btn-ek-res-home">← ホーム</button>',
        '    <span class="lx-test-count">採点結果</span>',
        '    <span class="lx-test-timer">' + fmtTime(state.elapsedSec) + (state.extended ? '（延長あり）' : '') + '</span>',
        '  </div>',
        '</div>',
        '<div class="lx-res-head">',
        '  <div class="lx-res-head__copy">',
        '    <h1>' + esc(g.gradeName) + ' 診断結果</h1>',
        '    <p>このReadingセットの達成度：<strong>' + esc(judge) + '</strong> · ' + (state.mode === 'quick' ? '診断の正答率は未回答を含む全問で計算します。' : '学習の正答率は回答した問題で計算します。') + '</p>',
        '  </div>',
        '  <img class="lx-res-head__owl" src="/img/owl-amber.png" alt="" width="236" height="320" decoding="async">',
        '</div>',
        '<div class="lx-score-card">',
        '  <p class="lx-score-card__label">' + esc(g.gradeName) + ' 正答率</p>',
        '  <div class="lx-gauge" role="img" aria-label="正答率 ' + acc + '%">',
        '    <svg viewBox="0 0 240 240" aria-hidden="true">',
        '      <circle class="lx-gauge__track" cx="120" cy="120" r="96"></circle>',
        '      <circle class="lx-gauge__fill" cx="120" cy="120" r="96" stroke-dasharray="' + circum + '" stroke-dashoffset="' + offset + '"></circle>',
        '    </svg>',
        '    <div class="lx-gauge__center">',
        '      <p class="lx-gauge__val">' + (total ? acc : '—') + '<small>%</small></p>',
        '      <p class="lx-gauge__sub">' + correct + ' / ' + total + ' 問正解</p>',
        '    </div>',
        '  </div>',
        '  <div class="lx-stat-grid">',
        '    <div class="lx-stat-tile"><p class="k">回答の内訳</p><p>正解 ' + correct + '問 · 誤答 ' + wrongQs.length + '問 · 未回答 ' + unanswered + '問</p></div>',
        '    <div class="lx-stat-tile"><p class="k">セット達成度</p><p class="v">' + esc(judge.split('（')[0]) + '</p></div>',
        '    <div class="lx-stat-tile"><p class="k">最優先大問</p><p class="v">' + (weakestPart ? esc(weakestPart) : '—') + '</p></div>',
        '    <div class="lx-stat-tile"><p class="k">所要時間</p><p class="v">' + fmtTime(state.elapsedSec) + '</p></div>',
        '  </div>',
        '</div>',
        '<div class="lx-res-card">',
        '  <h2>大問別正答率</h2>',
        '  <div class="teap-res-parts" style="margin:0">',
        Object.keys(partStats).map(function (p) {
          const st = partStats[p];
          const pct = Math.round((st.correct / st.total) * 100);
          return '<div class="teap-res-part-row">' +
            '<div class="teap-res-part-top"><span>' + esc(p) + '（' + esc(st.label) + '）</span><span>' + st.correct + ' / ' + st.total + '問（' + pct + '%）</span></div>' +
            '<div class="teap-res-bar"><i style="width:' + pct + '%"></i></div>' +
          '</div>';
        }).join(''),
        '  </div>',
        '</div>',
        '<div class="lx-res-actions' + (wrongQs.length ? ' is-two' : '') + '">',
        unanswered ? '<button class="lx-foot-next" id="btn-ek-continue">未回答 ' + unanswered + '問の続きから解く</button>' : '',
        wrongQs.length ? '  <button type="button" class="lx-foot-next" id="btn-ek-retry-wrong">間違えた ' + wrongQs.length + '問 を復習する</button>' : '',
        '  <button type="button" class="' + (wrongQs.length ? 'lx-foot-prev' : 'lx-foot-next') + '" id="btn-ek-again">英検ホームへ戻る</button>',
        '</div>',
        '<h2 style="font-size:17px;margin:28px 0 12px">回答した問題の解答・和訳・解説</h2>',
        '<div style="display:grid;gap:10px">',
        state.questions.map(function (q, i) {
          const ch = state.answers[q.id];
          if (ch === undefined) return '';
          const ok = ch === q.answer;
          return '<details class="lx-review-card">' +
            '<summary><span class="teap-pill ' + (ok ? 'is-mint' : 'is-amber') + '">' + (ok ? '正解' : '復習') + '</span> <span><strong>Q' + (i + 1) + '</strong> [' + esc(q.part) + '] ' + esc(q.question.slice(0, 62)) + '…</span></summary>' +
            '<div class="lx-review-body">' +
              '<p><b>正解：</b>(' + (q.answer + 1) + ') ' + esc(q.options[q.answer]) + (ch !== undefined && !ok ? ' ／ <b>あなた：</b>(' + (ch + 1) + ') ' + esc(q.options[ch]) : '') + '</p>' +
              '<p><b>解説：</b>' + esc(q.explanation) + '</p>' +
              '<p><b>和訳：</b>' + esc(q.ja) + '</p>' +
            '</div>' +
          '</details>';
        }).join(''),
        '</div>'
      ].join('\n');

      const resume = root.querySelector('#btn-ek-continue');
      if (resume) resume.onclick = () => startSession(state.grade, state.mode, state.partFilter, state.questions, null, { ...state });
      const rw = root.querySelector('#btn-ek-retry-wrong');
      if (rw) rw.addEventListener('click', function () { startSession(state.grade, 'study', null, wrongQs); });
      root.querySelector('#btn-ek-res-home').addEventListener('click', function () { window.location.href = '/eiken/'; });
      root.querySelector('#btn-ek-again').addEventListener('click', function () { window.location.href = '/eiken/'; });
      if (window.LexBooks) {
        const books = window.LexBooks;
        books.render(root, books.EIKEN_BOOK_MAP.reading[state.grade], books.EIKEN_BOOK_CATALOG);
      }
    }

    function awaitingExtension() {
      return state.mode === 'quick' && state.remainSec === 0 && !state.extended;
    }

    function render() {
      if (state.view === 'launcher') renderLauncher();
      else if (state.view === 'running') {
        saveDraft();
        if (awaitingExtension()) {
          root.innerHTML = '<h2 tabindex="-1">制限時間に達しました</h2><button type="button" id="ek-submit-now">ここまでを採点</button> <button type="button" id="ek-extend">延長して続ける</button>';
          root.querySelector('h2').focus();
          root.querySelector('#ek-submit-now').onclick = finishSession;
          root.querySelector('#ek-extend').onclick = () => { state.extended = true; render(); };
        } else renderRunning();
      }
      else renderResults();
    }

    document.addEventListener('keydown', function (e) {
      if (state.view !== 'running') return;
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (/^[1-4]$/.test(e.key)) {
        const b = root.querySelector('[data-ek-opt="' + (Number(e.key) - 1) + '"]');
        if (b && !b.disabled) { e.preventDefault(); b.click(); }
      } else if (e.key === 'Enter') {
        const nb = root.querySelector('#btn-ek-next');
        if (nb) { e.preventDefault(); nb.click(); }
      } else if (e.key === 'f' || e.key === 'F') {
        const fb = root.querySelector('#btn-ek-flag');
        if (fb) { e.preventDefault(); fb.click(); }
      }
    });

    const params = new URLSearchParams(window.location.search);
    const qGrade = params.get('grade');
    const qMode = params.get('mode');
    const qPart = params.get('part');
    const qSet = params.get('set');
    const qSort = params.get('sort') === 'frequent' ? 'frequent' : 'recent';
    if (qMode === 'resume') {
      const draft = listDrafts()[0]?.[1];
      if (draft) startSession(draft.grade, draft.mode, draft.partFilter, draft.ids.map(id => byId.get(id)));
      else renderLauncher();
    } else if (qMode === 'weak' && window.LexSophiaProgress) {
      state.weakSort = qSort;
      const orderedIds = window.LexSophiaProgress.getWeakIds('eiken', 'reading', qSort);
      const all = bank.pre1.questions.concat(bank['2'].questions);
      const byId = new Map(all.map(function (q) { return [q.id, q]; }));
      const weakQs = orderedIds.map(function (id) { return byId.get(id); }).filter(Boolean);
      if (weakQs.length) startSession(weakQs[0].id.indexOf('P1') !== -1 ? 'pre1' : '2', 'weak', null, weakQs);
      else render();
    } else if (qGrade && (qMode || qPart || qSet)) {
      startSession(qGrade, qMode || 'study', qPart, null, qPart ? 'all' : (qSet || (qMode === 'quick' ? '1' : 'all')));
    } else {
      render();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
  else initApp();
})();
