/* LexSophia Eiken Writing Engine (Grade Pre-1 & Grade 2 — 2024+ New Format Summary & Opinion)
   Unified Focus Mode + Live Word/Copy-Rate Metrics + Draft Auto-Save + AI Prompt Copy */
(function () {
  'use strict';

  const CONNECTORS = ['however', 'although', 'therefore', 'consequently', 'furthermore', 'moreover', 'in addition', 'in contrast', 'in conclusion', 'for these reasons', 'first', 'second', 'finally'];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function tokenize(text) {
    return (text || '').toLowerCase().replace(/[^a-z0-9'\s-]/g, ' ').split(/\s+/).filter(Boolean);
  }
  function countWords(text) {
    return (text || '').trim() ? (text.trim().match(/\S+/g) || []).length : 0;
  }
  function countParagraphs(text) {
    return (text || '').trim() ? text.trim().split(/\n\s*\n/).filter(Boolean).length : 0;
  }
  function countConnectors(text) {
    const low = ' ' + (text || '').toLowerCase().replace(/[^a-z\s]/g, ' ') + ' ';
    return CONNECTORS.filter(function (c) { return low.indexOf(' ' + c + ' ') !== -1; }).length;
  }
  function calcCopyRate(draft, sources) {
    const d = tokenize(draft);
    if (d.length < 6) return 0;
    const s = tokenize(sources.map(function (x) { return x.body || ''; }).join(' '));
    const tris = new Set();
    for (let i = 0; i <= s.length - 3; i++) tris.add(s[i] + ' ' + s[i + 1] + ' ' + s[i + 2]);
    let hit = 0;
    const total = d.length - 2;
    for (let i = 0; i < total; i++) if (tris.has(d[i] + ' ' + d[i + 1] + ' ' + d[i + 2])) hit++;
    return Math.round((hit / Math.max(1, total)) * 100);
  }
  function fmtTime(sec) {
    return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
  }

  function initApp() {
    const root = document.getElementById('eiken-writing-app');
    const bank = window.EIKEN_WRITING_BANK || [];
    if (!root || !bank.length) return;

    const state = { view: 'launcher', gradeFilter: 'all', mobileView: 'passage', task: null, draft: '', remainSec: 0, timerId: null, checks: {}, copied: false };

    function stopTimer() { if (state.timerId) { clearInterval(state.timerId); state.timerId = null; } }

    function startTask(taskId) {
      const t = bank.find(function (x) { return x.id === taskId; }) || bank[0];
      stopTimer();
      state.task = t;
      state.mobileView = 'passage';
      state.draft = window.LexSophiaProgress ? window.LexSophiaProgress.loadDraft('eiken:writing:' + t.id) : '';
      state.remainSec = t.minutes * 60;
      state.checks = {};
      state.copied = false;
      state.view = 'editor';
      state.timerId = setInterval(function () {
        if (state.remainSec > 0) {
          state.remainSec--;
          const el = root.querySelector('#ew-timer');
          if (el) el.textContent = fmtTime(state.remainSec);
        }
      }, 1000);
      window.scrollTo(0, 0);
      render();
    }

    function renderLauncher() {
      document.body.classList.remove('lx-focus-mode');
      root.classList.remove('is-wide-stim');
      const filtered = bank.filter(function (t) {
        return state.gradeFilter === 'all' || t.grade === state.gradeFilter;
      });
      root.innerHTML = [
        '<div class="teap-launcher">',
        '  <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap">',
        '    <div>',
        '      <h2 style="margin:0 0 6px;font-size:20px">英検ライティング課題を選択（新形式対応・全' + bank.length + '課題）</h2>',
        '      <p style="margin:0;font-size:13.5px;color:#475569">2024年度以降の「英文要約」と「意見論述」を、リアルタイム語数・丸写し率・モデル解答比較つきで演習できます。</p>',
        '    </div>',
        '    <div class="lx-drill-tabs" role="tablist" aria-label="級フィルター">',
        '      <button type="button" class="lx-drill-tab' + (state.gradeFilter === 'all' ? ' is-active' : '') + '" data-ew-filter="all">すべて (' + bank.length + ')</button>',
        '      <button type="button" class="lx-drill-tab' + (state.gradeFilter === 'pre1' ? ' is-active' : '') + '" data-ew-filter="pre1">準1級 (' + bank.filter(function (x) { return x.grade === 'pre1'; }).length + ')</button>',
        '      <button type="button" class="lx-drill-tab' + (state.gradeFilter === '2' ? ' is-active' : '') + '" data-ew-filter="2">2級 (' + bank.filter(function (x) { return x.grade === '2'; }).length + ')</button>',
        '    </div>',
        '  </div>',
        '  <div class="teap-skill-grid" style="margin:0">',
        filtered.map(function (t) {
          return '<article class="teap-skill-card" style="padding:20px">' +
            '<div>' +
              '<div class="teap-skill-card__head"><span class="teap-pill ' + (t.grade === 'pre1' ? 'is-amber' : 'is-mint') + '">' + esc(t.gradeName) + ' · ' + esc(t.task) + '</span><span class="teap-part-meta">' + esc(t.targetLabel) + '</span></div>' +
              '<h3 style="margin-top:8px;font-size:16.5px">' + esc(t.title) + '</h3>' +
            '</div>' +
            '<div class="teap-card-actions"><button type="button" class="btn" data-ew-start="' + t.id + '">この課題を書く →</button></div>' +
          '</article>';
        }).join(''),
        '  </div>',
        '</div>'
      ].join('\n');

      root.querySelectorAll('[data-ew-filter]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.gradeFilter = b.getAttribute('data-ew-filter');
          render();
        });
      });
      root.querySelectorAll('[data-ew-start]').forEach(function (b) {
        b.addEventListener('click', function () { startTask(b.getAttribute('data-ew-start')); });
      });
    }

    function updateMetrics() {
      const t = state.task;
      const wc = countWords(state.draft);
      const pc = countParagraphs(state.draft);
      const cc = countConnectors(state.draft);
      const cr = calcCopyRate(state.draft, t.sources);
      const wEl = root.querySelector('#ew-m-words');
      const pEl = root.querySelector('#ew-m-paras');
      const cEl = root.querySelector('#ew-m-conn');
      const rEl = root.querySelector('#ew-m-copy');
      if (wEl) {
        wEl.textContent = wc + ' 語';
        wEl.className = 'lx-metric-pill' + (wc >= t.minWords && wc <= t.maxWords ? ' is-ok' : (wc > t.maxWords ? ' is-warn' : ''));
      }
      if (pEl) pEl.textContent = pc + ' 段落';
      if (cEl) cEl.textContent = '接続語 ' + cc;
      if (rEl) {
        rEl.textContent = '丸写し率 ' + cr + '%';
        rEl.className = 'lx-metric-pill' + (cr >= 35 ? ' is-warn' : (wc >= 20 ? ' is-ok' : ''));
      }
    }

    function renderEditor() {
      const t = state.task;
      document.body.classList.add('lx-focus-mode');
      root.classList.add('is-wide-stim');
      root.innerHTML = [
        '<div class="lx-test-head">',
        '  <div class="lx-test-meta">',
        '    <button type="button" class="lx-test-back" id="btn-ew-home">← ホーム</button>',
        '    <span class="lx-test-count">' + esc(t.gradeName) + ' · ' + esc(t.task) + '</span>',
        '    <span class="lx-test-timer" id="ew-timer">' + fmtTime(state.remainSec) + '</span>',
        '  </div>',
        '</div>',
        '<div class="lx-flag-row">',
        '  <span class="lx-part-tag">' + esc(t.title) + '</span>',
        '  <span class="lx-flag-btn" style="cursor:default">目安：' + esc(t.targetLabel) + '</span>',
        '</div>',
        '<div class="teap-mobile-tabs" role="tablist" aria-label="課題と答案入力の切替">',
        '  <button type="button" class="teap-mobile-tab' + (state.mobileView === 'passage' ? ' is-active' : '') + '" data-w-tab="passage" role="tab" aria-selected="' + (state.mobileView === 'passage') + '">課題・資料を見る</button>',
        '  <button type="button" class="teap-mobile-tab' + (state.mobileView === 'question' ? ' is-active' : '') + '" data-w-tab="question" role="tab" aria-selected="' + (state.mobileView === 'question') + '">答案を書く</button>',
        '</div>',
        '<div class="teap-workspace has-stim" style="margin-top:14px" data-mobile-view="' + esc(state.mobileView) + '">',
        '  <div class="lx-sources-pane">',
        '    <div class="lx-situation-note" style="margin-top:0"><strong>Directions:</strong> ' + esc(t.instruction) + '</div>',
        t.sources.map(function (s) {
          return '<div class="lx-passage-card" style="margin-top:12px"><h3 class="teap-stim-title">' + esc(s.heading) + '</h3><p class="teap-stim-body">' + esc(s.body) + '</p></div>';
        }).join(''),
        '  </div>',
        '  <div class="lx-editor-card">',
        '    <div class="lx-metric-bar">',
        '      <span class="lx-metric-pill" id="ew-m-words">0 語</span>',
        '      <span class="lx-metric-pill" id="ew-m-paras">0 段落</span>',
        '      <span class="lx-metric-pill" id="ew-m-conn">接続語 0</span>',
        '      <span class="lx-metric-pill" id="ew-m-copy">丸写し率 0%</span>',
        '    </div>',
        '    <textarea lang="en" id="ew-textarea" class="lx-textarea" placeholder="ここに英語で答案を入力してください...">' + esc(state.draft) + '</textarea>',
        '    <p style="margin:8px 0 0;font-size:12px;color:#636c76">※ 下書きはブラウザ内に自動保存されます。</p>',
        '  </div>',
        '</div>',
        '<div class="lx-test-foot">',
        '  <div class="lx-test-foot__inner"><div class="lx-test-foot__row">',
        '    <button type="button" class="lx-foot-next" id="btn-ew-finish">書き終えて模範解答と比較する</button>',
        '  </div></div>',
        '</div>'
      ].join('\n');

      root.querySelectorAll('[data-w-tab]').forEach(function (tab) {
        tab.addEventListener('click', function () {
          state.mobileView = tab.getAttribute('data-w-tab');
          const ws = root.querySelector('.teap-workspace');
          if (ws) ws.setAttribute('data-mobile-view', state.mobileView);
          root.querySelectorAll('[data-w-tab]').forEach(function (b) {
            const act = b.getAttribute('data-w-tab') === state.mobileView;
            b.classList.toggle('is-active', act);
            b.setAttribute('aria-selected', String(act));
          });
        });
      });

      const ta = root.querySelector('#ew-textarea');
      ta.addEventListener('input', function () {
        state.draft = ta.value;
        if (window.LexSophiaProgress) window.LexSophiaProgress.saveDraft('eiken:writing:' + t.id, state.draft);
        updateMetrics();
      });
      updateMetrics();

      root.querySelector('#btn-ew-home').addEventListener('click', function () {
        const goHome = function () { stopTimer(); window.location.href = '/eiken/'; };
        if (state.draft.trim().length > 0 && window.LexSophiaShell && window.LexSophiaShell.confirmExit) {
          window.LexSophiaShell.confirmExit(goHome);
        } else goHome();
      });
      root.querySelector('#btn-ew-finish').addEventListener('click', function () {
        stopTimer();
        if (window.LexSophiaProgress) {
          window.LexSophiaProgress.saveDraft('eiken:writing:' + t.id, state.draft);
          recordEssay();
        }
        state.view = 'review'; window.scrollTo(0, 0); render();
      });
    }

    function recordEssay() {
      const t = state.task;
      const words = countWords(state.draft);
      if (!words || !window.LexSophiaProgress) return;
      window.LexSophiaProgress.recordSession({
        id: 'eiken:writing:' + t.id, exam: 'eiken', skill: 'writing',
        mode: t.grade, title: t.title, words: words,
        checked: Object.values(state.checks).filter(Boolean).length, criteria: t.rubric.length
      });
    }

    function renderReview() {
      const t = state.task;
      document.body.classList.add('lx-focus-mode');
      root.classList.remove('is-wide-stim');
      const wc = countWords(state.draft);
      const checked = t.rubric.filter(function (_, i) { return !!state.checks[i]; }).length;
      const pct = Math.round((checked / t.rubric.length) * 100);
      const circum = 603.2;
      const offset = (circum * (1 - pct / 100)).toFixed(1);

      root.innerHTML = [
        '<div class="lx-test-head"><div class="lx-test-meta"><button type="button" class="lx-test-back" id="btn-ew-home">← ホーム</button><span class="lx-test-count">Writing 振り返り</span><span class="lx-test-timer">' + wc + '語</span></div></div>',
        '<div class="lx-res-head"><div class="lx-res-head__copy"><h1>' + esc(t.gradeName) + ' ' + esc(t.task) + '</h1><p>下の4観点チェックとモデル解答で仕上げましょう。</p></div><img class="lx-res-head__owl" src="/img/owl-violet.png" alt="" width="221" height="320" decoding="async"></div>',
        '<div class="lx-score-card"><p class="lx-score-card__label">セルフチェック達成度</p><div class="lx-gauge"><svg viewBox="0 0 240 240" aria-hidden="true"><circle class="lx-gauge__track" cx="120" cy="120" r="96"></circle><circle class="lx-gauge__fill" cx="120" cy="120" r="96" stroke-dasharray="' + circum + '" stroke-dashoffset="' + offset + '"></circle></svg><div class="lx-gauge__center"><p class="lx-gauge__val">' + pct + '<small>%</small></p><p class="lx-gauge__sub">' + checked + ' / ' + t.rubric.length + ' 項目</p></div></div></div>',
        '<div class="lx-res-card"><h2>4観点セルフチェック</h2><div class="lx-checklist">' + t.rubric.map(function (r, i) { return '<label class="lx-check-row"><input type="checkbox" data-ew-chk="' + i + '"' + (state.checks[i] ? ' checked' : '') + '><span>' + esc(r) + '</span></label>'; }).join('') + '</div></div>',
        '<div class="lx-res-card"><h2>あなたの答案 vs 高得点モデル解答</h2><div class="lx-compare-grid"><div class="lx-compare-box"><h3>あなたの答案（' + wc + '語）</h3><p lang="en" style="white-space:pre-line">' + esc(state.draft || '（未入力）') + '</p></div><div class="lx-compare-box is-model"><h3>高得点モデル解答</h3><p lang="en" style="white-space:pre-line">' + esc(t.modelEssay) + '</p></div></div><details style="margin-top:12px"><summary style="cursor:pointer;font-size:13.5px;font-weight:700">和訳・言い換え表現を見る</summary><div class="lx-review-body"><p><b>和訳：</b>' + esc(t.modelJa) + '</p><p><b>要点：</b><br>' + t.keyPoints.map(function (k) { return '・' + esc(k); }).join('<br>') + '</p><p><b>言い換え：</b><br>' + t.paraphrases.map(function (p) { return '・' + esc(p); }).join('<br>') + '</p></div></details></div>',
        '<div class="lx-res-actions is-two"><button type="button" class="lx-foot-next" id="btn-ew-copy">' + (state.copied ? '✓ AI添削プロンプトをコピーしました！' : 'AI添削用プロンプトをコピー') + '</button><button type="button" class="lx-foot-prev" id="btn-ew-edit">書き直す</button></div>'
      ].join('\n');

      function syncGauge() {
        const cnt = t.rubric.filter(function (_, i) { return !!state.checks[i]; }).length;
        const nextPct = Math.round((cnt / t.rubric.length) * 100);
        const nextOffset = (circum * (1 - nextPct / 100)).toFixed(1);
        const gauge = root.querySelector('.lx-gauge');
        const fill = root.querySelector('.lx-gauge__fill');
        const valEl = root.querySelector('.lx-gauge__val');
        const subEl = root.querySelector('.lx-gauge__sub');
        if (gauge) gauge.setAttribute('aria-label', '達成度 ' + nextPct + '%');
        if (fill) fill.setAttribute('stroke-dashoffset', nextOffset);
        if (valEl) valEl.innerHTML = nextPct + '<small>%</small>';
        if (subEl) subEl.textContent = cnt + ' / ' + t.rubric.length + ' 項目';
      }

      root.querySelectorAll('[data-ew-chk]').forEach(function (cb) {
        cb.addEventListener('change', function () {
          state.checks[cb.getAttribute('data-ew-chk')] = cb.checked;
          recordEssay();
          syncGauge();
        });
      });
      const copyBtn = root.querySelector('#btn-ew-copy');
      copyBtn.addEventListener('click', function () {
        const prompt = '英検' + t.gradeName + 'の' + t.task + '（目安:' + t.targetLabel + '）を内容・構成・語彙・文法の4観点で厳密に日本語添削し、高得点リライト版も示してください。\n\n【課題】\n' + t.instruction + '\n' + t.sources.map(function (s) { return s.body; }).join('\n') + '\n\n【受験者の答案（' + wc + '語）】\n' + (state.draft || '（未入力）');
        const markCopied = function () {
          state.copied = true;
          copyBtn.textContent = '✓ AI添削プロンプトをコピーしました！';
        };
        function manualCopy() {
          let field = root.querySelector('[data-copy-text]');
          if (!field) {
            field = document.createElement('textarea');
            field.dataset.copyText = 'true';
            field.setAttribute('aria-label', '添削用の文章');
            copyBtn.after(field);
          }
          field.value = prompt;
          field.focus();
          field.select();
          copyBtn.textContent = '文章を選択しました。手動でコピーしてください';
        }
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(prompt).then(markCopied, manualCopy);
        else manualCopy();
      });
      root.querySelector('#btn-ew-edit').addEventListener('click', function () { state.view = 'editor'; window.scrollTo(0, 0); render(); });
      root.querySelector('#btn-ew-home').addEventListener('click', function () { window.location.href = '/eiken/'; });
    }

    function render() {
      if (state.view === 'launcher') renderLauncher();
      else if (state.view === 'editor') renderEditor();
      else renderReview();
    }

    const qTask = new URLSearchParams(window.location.search).get('task');
    if (qTask) startTask(qTask);
    else render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
  else initApp();
})();
