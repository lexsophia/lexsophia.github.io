/* LexSophia Eiken Speaking (Secondary Interview) Mock Engine
   Grade Pre-1 (4-panel narration + Q1–Q4) & Grade 2 (Passage reading + 3-panel + Q&A)
   API-free, browser-local: Interviewer TTS/MP3, Prep/Speak timers, MediaRecorder, Illustrated Story Card. */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var ICONS = {
    library: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
    noise: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    divider: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
    office: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6M9 13h6M9 17h4"/></svg>',
    focus: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    bike: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h3"/></svg>',
    station: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="16" rx="2"/><path d="M4 11h16M12 3v8M8 19l-2 3M16 19l2 3"/></svg>',
    food: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11h18M5 11a7 7 0 0 0 14 0"/><path d="M12 4v3"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    eco: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>'
  };

  var currentPromptAudio = null;
  var speakSession = 0;

  function stopPromptAudio() {
    speakSession++;
    if (currentPromptAudio) {
      try { currentPromptAudio.pause(); } catch (_) {}
      currentPromptAudio = null;
    }
  }

  function speakWithTTS(text, done) {
    if (!('speechSynthesis' in window)) { done(); return; }
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.95;
    u.onend = function () { done(); };
    u.onerror = function () { done(); };
    window.speechSynthesis.speak(u);
  }

  function speakPrompts(prompts, audios, onEnd) {
    if (typeof audios === 'function') { onEnd = audios; audios = null; }
    try { window.speechSynthesis.cancel(); } catch (_) {}
    var session = ++speakSession;
    var idx = 0;
    function next() {
      if (session !== speakSession) return;
      if (idx >= prompts.length) { if (onEnd) onEnd(); return; }
      var advance = function () { idx++; setTimeout(next, 450); };
      var src = audios && audios[idx];
      if (src) {
        var a = new Audio(src);
        currentPromptAudio = a;
        a.onended = function () { if (currentPromptAudio === a) currentPromptAudio = null; advance(); };
        a.onerror = function () { if (currentPromptAudio === a) currentPromptAudio = null; if (session === speakSession) speakWithTTS(prompts[idx], advance); };
        var pr = a.play();
        if (pr && pr.catch) pr.catch(function () { if (currentPromptAudio === a) { currentPromptAudio = null; if (session === speakSession) speakWithTTS(prompts[idx], advance); } });
      } else {
        speakWithTTS(prompts[idx], advance);
      }
    }
    next();
  }

  function renderStoryCard(card, hideHints) {
    if (!card) return '';
    var cols = card.panels.length === 4 ? 'ek-panels--4' : 'ek-panels--3';
    return [
      '<div class="lx-passage-card ek-story-card">',
      '  <div class="ek-story-head">',
      '    <p class="lx-q-inst" style="margin:0">' + esc(card.heading) + '</p>',
      '    <button type="button" class="lx-tool-pill" id="btn-es-hints">' + (hideHints ? '日本語の場面説明を表示' : '本番モード（日本語を隠す）') + '</button>',
      '  </div>',
      '  <p class="ek-story-note">' + esc(card.note) + '</p>',
      '  <p class="ek-story-starter"><strong>書き出し文：</strong>' + esc(card.starter) + '</p>',
      '  <div class="ek-panels ' + cols + '">',
      card.panels.map(function (pn) {
        return '<div class="ek-panel">' +
          '<div class="ek-panel__top">' +
            '<span class="ek-panel__num">' + pn.num + '</span>' +
            '<span class="ek-panel__time">' + esc(pn.time) + '</span>' +
          '</div>' +
          '<div class="ek-panel__visual">' +
            '<span class="ek-panel__ic">' + (ICONS[pn.icon] || ICONS.office) + '</span>' +
            '<span class="ek-panel__scene">' + esc(pn.scene) + '</span>' +
          '</div>' +
          '<p class="ek-panel__bubble">' + esc(pn.bubble) + '</p>' +
          (hideHints ? '' : '<p class="ek-panel__cap">' + esc(pn.caption) + '</p>') +
        '</div>';
      }).join(''),
      '  </div>',
      '</div>'
    ].join('\n');
  }

  function initApp() {
    var root = document.getElementById('eiken-speaking-app');
    var bank = window.EIKEN_SPEAKING_BANK || [];
    if (!root || !bank.length) return;

    var state = {
      view: 'launcher', // launcher | runner | result
      gradeFilter: 'all', // all | pre1 | 2
      set: null,
      partIdx: 0,
      speaking: false,
      timerPhase: 'idle', // idle | prep | speak
      remainSec: 0,
      timerId: null,
      recording: false,
      micPending: false,
      micError: '',
      recorder: null,
      stream: null,
      audioUrls: {},
      showModel: {},
      hideHints: false,
      checks: {}
    };

    function stopTimer() {
      if (state.timerId) { clearInterval(state.timerId); state.timerId = null; }
      state.timerPhase = 'idle';
    }

    function stopSpeech() {
      state.speaking = false;
      stopPromptAudio();
      if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (_) {} }
    }

    function stopRecording() {
      if (state.recorder && state.recorder.state !== 'inactive') {
        try { state.recorder.stop(); } catch (_) {}
      }
      if (state.stream) {
        state.stream.getTracks().forEach(function (tr) { tr.stop(); });
        state.stream = null;
      }
      state.recording = false;
    }

    function startCountdown(phase, sec) {
      stopTimer();
      state.timerPhase = phase;
      state.remainSec = sec;
      render();
      state.timerId = setInterval(function () {
        state.remainSec--;
        var el = root.querySelector('#es-timer');
        var stEl = root.querySelector('#es-voice-status');
        if (state.remainSec <= 0) {
          stopTimer();
          if (el) el.textContent = (phase === 'prep' ? '準備終了' : '時間終了');
          render();
        } else {
          if (el) {
            el.textContent = (phase === 'prep' ? '準備 ' : '発話 ') + state.remainSec + '秒';
            el.classList.toggle('is-warn', state.remainSec <= 10);
          }
          if (stEl) stEl.textContent = computeEsVoiceStatus();
        }
      }, 1000);
    }

    function computeEsVoiceStatus() {
      if (state.speaking) return '質問を再生中';
      if (state.micPending) return 'マイクの許可待ち';
      if (state.recording) {
        return state.timerPhase === 'speak' ? ('録音中・残り' + state.remainSec + '秒') : '録音中';
      }
      if (state.timerPhase === 'prep') return '準備中・残り' + state.remainSec + '秒';
      if (state.micError) return state.micError;
      if (state.audioUrls[state.partIdx]) return '録音完了';
      return '準備ができたら質問を再生、または録音を開始してください';
    }

    function toggleRecording() {
      if (state.recording) {
        stopRecording();
        render();
        return;
      }
      if (state.micPending) return;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        state.micError = 'このブラウザではマイク録音がサポートされていません。タイマーを使って練習できます。';
        render();
        return;
      }
      const recordingPart = state.partIdx;
      const recordings = state.audioUrls;
      state.micPending = true;
      state.micError = '';
      render();
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        state.micPending = false;
        if (recordings !== state.audioUrls || recordingPart !== state.partIdx || state.view !== 'runner') {
          stream.getTracks().forEach(track => track.stop());
          return;
        }
        state.stream = stream;
        var chunks = [];
        var rec = new MediaRecorder(stream);
        rec.ondataavailable = function (e) { if (e.data && e.data.size > 0) chunks.push(e.data); };
        rec.onstop = function () {
          var blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
          if (recordings !== state.audioUrls) return;
          if (recordings[recordingPart]) URL.revokeObjectURL(recordings[recordingPart]);
          recordings[recordingPart] = URL.createObjectURL(blob);
          render();
        };
        state.recorder = rec;
        state.recording = true;
        rec.start();
        render();
      }).catch(function () {
        state.micPending = false;
        state.micError = 'マイクへのアクセスが許可されませんでした。録音なしで練習できます。';
        render();
      });
    }

    function startSet(setId) {
      stopTimer(); stopSpeech(); stopRecording();
      state.set = bank.find(function (s) { return s.setId === setId; }) || bank[0];
      state.partIdx = 0;
      state.audioUrls = {};
      state.showModel = {};
      state.hideHints = false;
      state.checks = {};
      state.view = 'runner';
      window.scrollTo(0, 0);
      render();
    }

    function renderLauncher() {
      document.body.classList.remove('lx-focus-mode');
      var filtered = bank.filter(function (s) {
        return state.gradeFilter === 'all' || s.grade === state.gradeFilter;
      });
      root.innerHTML = [
        '<div class="teap-launcher">',
        '  <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap">',
        '    <div>',
        '      <h2 style="margin:0 0 6px;font-size:20px">英検 二次面接セットを選択（準1級・2級）</h2>',
        '      <p style="margin:0;font-size:13.5px;color:#475569">面接官の英語音声・準備/発話カウントダウンタイマー・ブラウザ録音聴き返し・模範解答つきで本番同様に練習できます。</p>',
        '    </div>',
        '    <div class="lx-drill-tabs" role="tablist" aria-label="級フィルター">',
        '      <button type="button" class="lx-drill-tab' + (state.gradeFilter === 'all' ? ' is-active' : '') + '" data-es-filter="all">すべて (4)</button>',
        '      <button type="button" class="lx-drill-tab' + (state.gradeFilter === 'pre1' ? ' is-active' : '') + '" data-es-filter="pre1">準1級 (2)</button>',
        '      <button type="button" class="lx-drill-tab' + (state.gradeFilter === '2' ? ' is-active' : '') + '" data-es-filter="2">2級 (2)</button>',
        '    </div>',
        '  </div>',
        '  <div class="teap-skill-grid" style="margin:0">',
        filtered.map(function (s) {
          var pillCls = s.grade === 'pre1' ? 'is-amber' : 'is-mint';
          return '<article class="teap-skill-card" style="padding:20px">' +
            '<div>' +
              '<div class="teap-skill-card__head"><span class="teap-pill ' + pillCls + '">' + esc(s.gradeName) + ' · ' + esc(s.badge) + '</span><span class="teap-part-meta">約' + s.minutes + '分</span></div>' +
              '<h3 style="margin-top:8px;font-size:16.5px">' + esc(s.title) + '</h3>' +
              '<p style="margin-top:6px">' + esc(s.summary) + '</p>' +
            '</div>' +
            '<div class="teap-card-actions"><button type="button" class="btn" data-es-start="' + s.setId + '">模擬面接を始める →</button></div>' +
          '</article>';
        }).join(''),
        '  </div>',
        '</div>'
      ].join('\n');

      root.querySelectorAll('[data-es-filter]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.gradeFilter = b.getAttribute('data-es-filter');
          render();
        });
      });
      root.querySelectorAll('[data-es-start]').forEach(function (b) {
        b.addEventListener('click', function () { startSet(b.getAttribute('data-es-start')); });
      });
    }

    function renderRunner() {
      document.body.classList.add('lx-focus-mode');
      var p = state.set.parts[state.partIdx];
      var total = state.set.parts.length;
      var pct = Math.round(((state.partIdx + 1) / total) * 100);
      var isLast = state.partIdx === total - 1;
      var audioUrl = state.audioUrls[state.partIdx];
      var modelOpen = !!state.showModel[state.partIdx];

      var playIcon = state.speaking
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

      root.innerHTML = [
        '<div class="lx-test-head">',
        '  <div class="lx-test-meta">',
        '    <button type="button" class="lx-test-back" id="btn-es-home">← 一覧へ</button>',
        '    <span class="lx-test-count">' + esc(state.set.gradeName) + ' · ' + esc(p.part) + '（' + (state.partIdx + 1) + '/' + total + '）</span>',
        '    <span class="lx-test-timer' + (state.timerPhase !== 'idle' && state.remainSec <= 10 ? ' is-warn' : '') + '" id="es-timer">' + (state.timerPhase === 'prep' ? '準備 ' + state.remainSec + '秒' : (state.timerPhase === 'speak' ? '発話 ' + state.remainSec + '秒' : esc(p.badge))) + '</span>',
        '  </div>',
        '  <div class="lx-test-progress" aria-hidden="true"><i style="width:' + pct + '%"></i></div>',
        '</div>',
        '<div class="lx-flag-row">',
        '  <span class="lx-part-tag">' + esc(p.name) + '</span>',
        '  <span class="lx-flag-btn" style="cursor:default">' + esc(p.badge) + '</span>',
        '</div>',
        '<div class="lx-audio-card">',
        '  <div class="lx-audio-row">',
        '    <button type="button" class="lx-audio-play' + (state.speaking ? ' is-playing' : '') + '" id="btn-es-play" aria-label="面接官の質問を再生">' + playIcon + '</button>',
        '    <div class="lx-audio-copy">',
        '      <p class="k">' + (state.speaking ? '面接官が質問を読み上げ中...' : '面接官の指示・質問を聞く') + '</p>',
        '      <p class="d">' + esc(p.instruction) + '</p>',
        '    </div>',
        '  </div>',
        '  <div class="lx-audio-tools">',
        '    <div class="lx-speed-chips">',
        p.prepSec > 0 ? '      <button type="button" class="lx-tool-pill" id="btn-es-prep">準備タイマー (' + p.prepSec + '秒)</button>' : '',
        '      <button type="button" class="lx-tool-pill" id="btn-es-speak">発話タイマー (' + p.speakSec + '秒)</button>',
        '    </div>',
        '    <button type="button" class="lx-tool-pill' + (state.recording ? ' is-rec' : '') + '" id="btn-es-rec"' + (state.micPending ? ' disabled' : '') + '>' + (state.micPending ? 'マイクの許可待ち…' : (state.recording ? '■ 録音を停止' : '● 自分の回答を録音')) + '</button>',
        '  </div>',
        '  <p id="es-voice-status" role="status" aria-live="polite" style="margin:10px 0 0;font-size:13px;font-weight:700;color:' + (state.recording ? '#b91c1c' : '#334155') + '">' + esc(computeEsVoiceStatus()) + '</p>',
        audioUrl ? '  <div class="lx-rec-player"><span style="font-size:12px;font-weight:700;color:#424a53">録音した自分の回答：</span><audio controls src="' + audioUrl + '" style="height:34px;flex:1"></audio></div>' : '',
        '</div>',
        p.showPassageCard && state.set.passageCard ? [
          '<div class="lx-passage-card">',
          '  <p class="lx-q-inst" style="margin-top:0">PASSAGE CARD（2級 音読＆No.1用）</p>',
          '  <h3 class="teap-stim-title" style="margin-top:6px">' + esc(state.set.passageCard.title) + '</h3>',
          '  <p class="teap-stim-body" style="margin-top:8px">' + esc(state.set.passageCard.body) + '</p>',
          '</div>'
        ].join('\n') : '',
        p.showStoryCard && state.set.storyCard ? renderStoryCard(state.set.storyCard, state.hideHints) : '',
        '<div class="lx-passage-card">',
        '  <p class="lx-q-inst" style="margin-top:0">EXAMINER PROMPTS（面接官のセリフ）</p>',
        '  <ol style="margin:8px 0 0;padding-left:20px;display:grid;gap:8px;font-size:15.5px;font-weight:600;color:#24292f">' + p.prompts.map(function (pr) { return '<li>' + esc(pr) + '</li>'; }).join('') + '</ol>',
        '</div>',
        '<div class="lx-res-card">',
        '  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">',
        '    <h2 style="margin:0">自己チェック＆模範解答</h2>',
        '    <button type="button" class="lx-tool-pill" id="btn-es-model">' + (modelOpen ? '模範解答を隠す' : '模範解答・フレーズを見る') + '</button>',
        '  </div>',
        '  <div class="lx-checklist" style="margin-top:14px">',
        p.checklist.map(function (c, i) {
          var key = state.partIdx + '-' + i;
          return '<label class="lx-check-row"><input type="checkbox" data-es-chk="' + key + '"' + (state.checks[key] ? ' checked' : '') + '><span>' + esc(c) + '</span></label>';
        }).join(''),
        '  </div>',
        modelOpen ? [
          '  <div class="lx-compare-box is-model" style="margin-top:14px">',
          '    <h3>合格ライン モデル回答</h3>',
          '    <p>' + esc(p.modelResponse) + '</p>',
          '    <p style="margin-top:8px;font-size:13px;color:#424a53"><b>和訳：</b>' + esc(p.modelJa) + '</p>',
          '    <p style="margin-top:8px;font-size:13px;color:#007a5a"><b>使えるフレーズ：</b><br>' + p.phrases.map(function (ph) { return '・' + esc(ph); }).join('<br>') + '</p>',
          '  </div>'
        ].join('\n') : '',
        '</div>',
        '<div class="lx-test-foot">',
        '  <div class="lx-test-foot__inner">',
        '    <div class="lx-test-foot__row">',
        state.partIdx > 0 ? '      <button type="button" class="lx-foot-prev" id="btn-es-prev">← 前のパート</button>' : '',
        isLast
          ? '      <button type="button" class="lx-foot-next" id="btn-es-finish">模擬面接を完了して結果を見る</button>'
          : '      <button type="button" class="lx-foot-next" id="btn-es-next">次の質問へ →</button>',
        '    </div>',
        '  </div>',
        '</div>'
      ].join('\n');

      root.querySelector('#btn-es-home').addEventListener('click', function () {
        stopTimer(); stopSpeech(); stopRecording();
        state.view = 'launcher';
        window.scrollTo(0, 0);
        render();
      });
      root.querySelector('#btn-es-play').addEventListener('click', function () {
        if (state.speaking) { stopSpeech(); render(); }
        else {
          state.speaking = true; render();
          speakPrompts(p.prompts, p.promptAudio, function () { state.speaking = false; render(); });
        }
      });
      var prepBtn = root.querySelector('#btn-es-prep');
      if (prepBtn) prepBtn.addEventListener('click', function () { startCountdown('prep', p.prepSec); });
      root.querySelector('#btn-es-speak').addEventListener('click', function () { startCountdown('speak', p.speakSec); });
      root.querySelector('#btn-es-rec').addEventListener('click', toggleRecording);
      var hintBtn = root.querySelector('#btn-es-hints');
      if (hintBtn) hintBtn.addEventListener('click', function () { state.hideHints = !state.hideHints; render(); });
      root.querySelector('#btn-es-model').addEventListener('click', function () {
        state.showModel[state.partIdx] = !state.showModel[state.partIdx];
        render();
      });
      root.querySelectorAll('[data-es-chk]').forEach(function (cb) {
        cb.addEventListener('change', function () { state.checks[cb.getAttribute('data-es-chk')] = cb.checked; });
      });
      var prevBtn = root.querySelector('#btn-es-prev');
      if (prevBtn) prevBtn.addEventListener('click', function () {
        stopTimer(); stopSpeech(); stopRecording(); state.partIdx--; window.scrollTo(0, 0); render();
      });
      var nextBtn = root.querySelector('#btn-es-next');
      if (nextBtn) nextBtn.addEventListener('click', function () {
        stopTimer(); stopSpeech(); stopRecording(); state.partIdx++; window.scrollTo(0, 0); render();
      });
      function finishSet() {
        stopTimer(); stopSpeech(); stopRecording();
        var total = 0;
        var done = 0;
        state.set.parts.forEach(function (p, pi) {
          p.checklist.forEach(function (_, ci) {
            total++;
            if (state.checks[pi + '-' + ci]) done++;
          });
        });
        var pct = total ? Math.round((done / total) * 100) : 0;
        if (window.LexSophiaProgress) {
          window.LexSophiaProgress.recordSession({
            exam: 'eiken',
            skill: 'speaking',
            mode: state.set.setId,
            title: state.set.title,
            correct: done,
            total: total,
            acc: pct
          });
        }
        state.view = 'result'; window.scrollTo(0, 0); render();
      }
      var finBtn = root.querySelector('#btn-es-finish');
      if (finBtn) finBtn.addEventListener('click', finishSet);
    }

    function renderResult() {
      document.body.classList.add('lx-focus-mode');
      var total = 0;
      var done = 0;
      state.set.parts.forEach(function (p, pi) {
        p.checklist.forEach(function (_, ci) {
          total++;
          if (state.checks[pi + '-' + ci]) done++;
        });
      });
      var pct = total ? Math.round((done / total) * 100) : 0;
      var circum = 603.2;
      var offset = (circum * (1 - pct / 100)).toFixed(1);
      var zone = pct >= 80 ? '二次合格圏（A目安）' : (pct >= 55 ? 'あと一歩（B目安）' : '基礎固め（C目安）');

      root.innerHTML = [
        '<div class="lx-test-head">',
        '  <div class="lx-test-meta">',
        '    <button type="button" class="lx-test-back" id="btn-es-res-home">← 英検ホーム</button>',
        '    <span class="lx-test-count">二次面接 完了</span>',
        '    <span class="lx-test-timer">' + esc(state.set.gradeName) + '</span>',
        '  </div>',
        '</div>',
        '<div class="lx-res-head">',
        '  <div class="lx-res-head__copy">',
        '    <h1>' + esc(state.set.gradeName) + ' 二次面接 振り返り</h1>',
        '    <p>' + esc(state.set.title) + ' — 判定目安：<strong>' + zone + '</strong></p>',
        '  </div>',
        '  <img class="lx-res-head__owl" src="/img/owl-amber.png" alt="" width="236" height="320" decoding="async">',
        '</div>',
        '<div class="lx-score-card">',
        '  <p class="lx-score-card__label">セルフチェック達成度</p>',
        '  <div class="lx-gauge" role="img" aria-label="達成度 ' + pct + '%">',
        '    <svg viewBox="0 0 240 240" aria-hidden="true">',
        '      <circle class="lx-gauge__track" cx="120" cy="120" r="96"></circle>',
        '      <circle class="lx-gauge__fill" cx="120" cy="120" r="96" stroke-dasharray="' + circum + '" stroke-dashoffset="' + offset + '"></circle>',
        '    </svg>',
        '    <div class="lx-gauge__center">',
        '      <p class="lx-gauge__val">' + pct + '<small>%</small></p>',
        '      <p class="lx-gauge__sub">' + done + ' / ' + total + ' 項目達成</p>',
        '    </div>',
        '  </div>',
        '</div>',
        '<div class="lx-res-actions is-two">',
        '  <button type="button" class="lx-foot-next" id="btn-es-again">別の模擬面接セットを試す</button>',
        '  <button type="button" class="lx-foot-prev" id="btn-es-back-home">英検ホームへ戻る</button>',
        '</div>'
      ].join('\n');

      root.querySelector('#btn-es-res-home').addEventListener('click', function () { window.location.href = '/eiken/'; });
      root.querySelector('#btn-es-back-home').addEventListener('click', function () { window.location.href = '/eiken/'; });
      root.querySelector('#btn-es-again').addEventListener('click', function () { state.view = 'launcher'; window.scrollTo(0, 0); render(); });
      if (window.LexBooks) {
        const books = window.LexBooks;
        books.render(root, books.EIKEN_BOOK_MAP.speaking[state.set.grade], books.EIKEN_BOOK_CATALOG);
      }
    }

    function render() {
      if (state.view === 'launcher') renderLauncher();
      else if (state.view === 'runner') renderRunner();
      else renderResult();
    }

    var params = new URLSearchParams(window.location.search);
    var qSet = params.get('set');
    var qGrade = params.get('grade');
    if (qSet) {
      startSet(qSet);
    } else {
      if (qGrade === 'pre1' || qGrade === '2') state.gradeFilter = qGrade;
      render();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
  else initApp();
})();
