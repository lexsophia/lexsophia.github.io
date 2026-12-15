/* LexSophia TEAP Speaking Mock Interview Engine
   Features: Focus Mode, Interviewer TTS audio, Prep/Speak countdown timers,
   Local MediaRecorder voice recording & playback, Model responses, Self-check. */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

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
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.96;
    u.onend = function () { done(); };
    u.onerror = function () { done(); };
    window.speechSynthesis.speak(u);
  }

  function speakPrompts(prompts, audios, onEnd) {
    if (typeof audios === 'function') { onEnd = audios; audios = null; }
    try { window.speechSynthesis.cancel(); } catch (_) {}
    const session = ++speakSession;
    let idx = 0;
    function next() {
      if (session !== speakSession) return;
      if (idx >= prompts.length) { if (onEnd) onEnd(); return; }
      const advance = function () { idx++; setTimeout(next, 450); };
      const src = audios && audios[idx];
      if (src) {
        const a = new Audio(src);
        currentPromptAudio = a;
        a.onended = function () { if (currentPromptAudio === a) currentPromptAudio = null; advance(); };
        a.onerror = function () {
          if (currentPromptAudio !== a || session !== speakSession) return;
          currentPromptAudio = null;
          speakWithTTS(prompts[idx], advance);
        };
        const pr = a.play();
        if (pr && pr.catch) pr.catch(a.onerror);
      } else {
        speakWithTTS(prompts[idx], advance);
      }
    }
    next();
  }

  function initApp() {
    const root = document.getElementById('teap-speaking-app');
    const bank = window.TEAP_SPEAKING_BANK || [];
    if (!root || !bank.length) return;

    const state = {
      view: 'launcher', // launcher | runner | result
      set: null,
      partIdx: 0,
      speaking: false,
      timerPhase: 'idle', // idle | prep | speak
      remainSec: 0,
      timerId: null,
      auto: false,
      flowing: false,
      visited: new Set(),
      pending: null,
      active: null,
      micDenied: false,
      micError: '',
      takes: {},
      showModel: {},
      checks: {} // { "partIdx-itemIdx": bool }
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

    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const canRecord = Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);

    function metrics(take) {
      const seconds = take?.seconds;
      const words = take?.final.match(/[a-z0-9]+(?:['’-][a-z0-9]+)*/gi) || [];
      const measured = seconds != null && words.length > 0;
      const values = [
        ['録音時間', seconds != null ? seconds.toFixed(1) + '秒' : '—'],
        ['語数', measured ? words.length + '語' : '—'],
        ['WPM（無音を含む）', measured && seconds > 0 ? Math.round(words.length * 60 / seconds) : '—'],
        ['フィラー', measured ? (take.final.match(/\b(?:um|uh|er|erm)\b/gi) || []).length + '回' : '—']
      ];
      return '<dl style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">' +
        values.map(([label, value]) => '<div><dt>' + label + '</dt><dd style="margin:0">' + value + '</dd></div>').join('') + '</dl>' +
        (seconds != null && !measured ? '<p>確定した文字起こしがないため、語数・WPM・フィラーは表示できません。</p>' : '');
    }

    function computeTsVoiceStatus() {
      const take = state.takes[state.partIdx];
      if (state.speaking) return '質問を再生中';
      if (state.pending) return 'マイクの許可待ち';
      if (state.active) {
        const base = state.timerPhase === 'speak' ? ('録音中・残り' + state.remainSec + '秒') : '録音中';
        return state.active.notice ? (base + '（録音は続いています）') : base;
      }
      if (state.timerPhase === 'prep') return '準備中・残り' + state.remainSec + '秒';
      if (!canRecord || state.micError) return state.micError || 'このブラウザでは録音できません。タイマーは利用できます。';
      if (take && take.url) return '録音完了';
      return '準備ができたら質問を再生、または録音を開始してください';
    }

    function updateText(part, take) {
      if (state.takes[part] !== take) return;
      if (take.final.trim()) window.trackLearning?.('teap_first_answer', {skill:'speaking',mode:state.auto?'auto':'manual'});
      if (state.view === 'runner' && part === state.partIdx) {
        const final = root.querySelector('#ts-final');
        const interim = root.querySelector('#ts-interim');
        if (final) final.textContent = take.final;
        if (interim) interim.textContent = take.interim;
        const notice = root.querySelector('#ts-transcript-status');
        if (notice) notice.textContent = take.notice;
        const voiceStatus = root.querySelector('#ts-voice-status');
        if (voiceStatus) voiceStatus.textContent = computeTsVoiceStatus();
      }
      const panel = root.querySelector('[data-ts-metrics="' + part + '"]');
      if (panel && take.seconds != null) panel.innerHTML = metrics(take);
    }

    function transcribe(part, take) {
      if (!Recognition) return;
      const before = take.final;
      let recognition;
      let retry = true;
      try {
        recognition = new Recognition();
        take.recognition = recognition;
        recognition.lang = 'en-US';
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.onresult = event => {
          const final = [before];
          const interim = [];
          for (const result of Array.from(event.results)) {
            (result.isFinal ? final : interim).push(result[0].transcript.trim());
          }
          take.final = final.filter(Boolean).join(' ');
          take.interim = interim.join(' ');
          updateText(part, take);
        };
        recognition.onerror = event => {
          retry = event.error === 'no-speech';
          if (!retry && event.error !== 'aborted') take.notice = '文字起こしを利用できません。録音は続けられます。';
          updateText(part, take);
        };
        recognition.onend = () => {
          take.recognition = null;
          take.interim = '';
          updateText(part, take);
          if (retry && state.active === take) {
            setTimeout(() => { if (state.active === take) transcribe(part, take); }, 250);
          }
        };
        // Browsers supporting an audioTrack reuse the recording input; older APIs ignore it.
        recognition.start(take.recorder.stream.getAudioTracks()[0]);
      } catch (_) {
        take.recognition = null;
        take.notice = '文字起こしを開始できません。録音は続けられます。';
        updateText(part, take);
      }
    }

    function stopRecording() {
      state.pending = null;
      const take = state.active;
      if (!take) return;
      state.active = null;
      take.seconds = (performance.now() - take.started) / 1000;
      try { take.recognition?.stop(); } catch (_) {}
      if (take.recorder.state !== 'inactive') take.recorder.stop();
      take.recorder.stream.getTracks().forEach(track => track.stop());
    }

    // A cancelled permission request may still deliver a stream after navigation.
    async function startRecording() {
      if (!canRecord || state.micDenied || state.active || state.pending) return;
      const request = {};
      const part = state.partIdx;
      state.pending = request;
      state.micError = '';
      render();
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (state.pending !== request) {
          stream.getTracks().forEach(track => track.stop());
          return;
        }
        const recorder = new MediaRecorder(stream);
        const take = { recorder, final: '', interim: '', notice: '', seconds: null, url: null };
        const chunks = [];
        recorder.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
        recorder.onstop = () => {
          if (state.active === take) stopRecording();
          if (state.takes[part] !== take) return;
          take.url = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || 'audio/webm' }));
          if (state.view === 'runner' && state.partIdx === part) render();
        };
        recorder.start();
        take.started = performance.now();
        if (state.takes[part]?.url) URL.revokeObjectURL(state.takes[part].url);
        state.takes[part] = take;
        state.active = take;
        transcribe(part, take);
      } catch (error) {
        stream?.getTracks().forEach(track => track.stop());
        if (state.pending !== request) return;
        state.micDenied = error.name === 'NotAllowedError' || error.name === 'SecurityError';
        state.micError = state.micDenied ? 'マイクの使用が許可されていません。録音なしで練習できます。' :
          '録音を開始できません。マイクの接続とブラウザの設定を確認してください。';
      } finally {
        if (state.pending === request) { state.pending = null; render(); }
      }
    }

    function startCountdown(phase, sec, onEnd) {
      stopTimer();
      state.timerPhase = phase;
      state.remainSec = sec;
      const end = performance.now() + sec * 1000;
      render();
      state.timerId = setInterval(function () {
        state.remainSec = Math.max(0, Math.ceil((end - performance.now()) / 1000));
        const el = root.querySelector('#ts-timer');
        const stEl = root.querySelector('#ts-voice-status');
        if (!state.remainSec) {
          stopTimer();
          if (phase === 'speak' && state.flowing) stopRecording();
          if (onEnd) onEnd();
          else render();
        } else {
          if (el) el.textContent = (phase === 'prep' ? '準備 ' : '発話 ') + state.remainSec + '秒';
          if (stEl) stEl.textContent = computeTsVoiceStatus();
        }
      }, 200);
    }

    let flowId = 0;
    function interrupt() {
      flowId++;
      state.flowing = false;
      stopTimer(); stopSpeech(); stopRecording();
    }

    window.addEventListener('pagehide', interrupt);
    window.addEventListener('pageshow', event => { if (event.persisted) render(); });

    function enterPart(index) {
      interrupt();
      state.partIdx = index;
      window.scrollTo(0, 0);
      if (!state.auto || state.visited.has(index)) { render(); return; }
      state.visited.add(index);
      state.flowing = true;
      state.speaking = true;
      render();
      const id = flowId;
      const part = state.set.parts[index];
      async function speak() {
        await startRecording();
        if (id !== flowId) return;
        startCountdown('speak', part.speakSec, () => { state.flowing = false; render(); });
      }
      speakPrompts(part.prompts, part.promptAudio, () => {
        if (id !== flowId) return;
        state.speaking = false;
        if (part.prepSec) startCountdown('prep', part.prepSec, speak);
        else speak();
      });
    }

    function startSet(setId, auto = false) {
      interrupt();
      state.set = bank.find(function (s) { return s.setId === setId; }) || bank[0];
      Object.values(state.takes).forEach(take => { if (take.url) URL.revokeObjectURL(take.url); });
      state.takes = {};
      state.auto = auto;
      state.spoken = false;
      window.trackLearning?.('teap_start', {skill:'speaking', mode:state.auto ? 'auto' : 'manual'});
      state.visited.clear();
      state.micError = '';
      state.showModel = {};
      state.checks = {};
      state.view = 'runner';
      enterPart(0);
    }

    function renderLauncher() {
      document.body.classList.remove('lx-focus-mode');
      const isAuto = !!state.launcherAuto;
      root.innerHTML = [
        '<div class="teap-launcher">',
        '  <div>',
        '    <h2 style="margin:0 0 8px;font-size:19px">1. 進め方を選ぶ</h2>',
        '    <div class="lx-drill-tabs" role="radiogroup" aria-label="模擬面接の進め方" style="margin-bottom:8px">',
        '      <button type="button" class="lx-drill-tab' + (!isAuto ? ' is-active' : '') + '" data-ts-mode="free" role="radio" aria-checked="' + String(!isAuto) + '">自由練習（自分で操作）</button>',
        '      <button type="button" class="lx-drill-tab' + (isAuto ? ' is-active' : '') + '" data-ts-mode="auto" role="radio" aria-checked="' + String(isAuto) + '">模擬試験（自動進行）</button>',
        '    </div>',
        '    <p style="margin:0;font-size:13px;color:#475569">' + (isAuto ? '模擬試験：質問の読み上げ・準備/発話タイマー・録音が本番ペースで自動で進みます。' : '自由練習：音声再生・タイマー・録音を自分のタイミングで操作しながら練習できます。') + '</p>',
        '  </div>',
        '  <div>',
        '    <h2 style="margin:0 0 10px;font-size:19px">2. セットを選ぶ（Part 1〜4）</h2>',
        '    <div class="teap-skill-grid" style="margin:0">',
        bank.map(function (s, idx) {
          var setNum = idx + 1;
          return '<article class="teap-skill-card" style="padding:20px">' +
            '<div>' +
              '<div class="teap-skill-card__head"><span class="teap-pill is-mint">全4パート</span><span class="teap-part-meta">約10分</span></div>' +
              '<h3 style="margin-top:8px;font-size:16.5px">' + esc(s.title) + '</h3>' +
              '<p style="margin-top:6px">Part 1 インタビュー / Part 2 ロールプレイ / Part 3 スピーチ / Part 4 Q&amp;A</p>' +
            '</div>' +
            '<div class="teap-card-actions"><button type="button" class="btn" data-ts-start="' + s.setId + '">' + (isAuto ? ('Set ' + setNum + 'で模擬試験 →') : ('Set ' + setNum + 'で自由練習 →')) + '</button></div>' +
          '</article>';
        }).join(''),
        '    </div>',
        '  </div>',
        '</div>'
      ].join('\n');

      root.querySelectorAll('[data-ts-mode]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.launcherAuto = btn.getAttribute('data-ts-mode') === 'auto';
          renderLauncher();
        });
      });
      root.querySelectorAll('[data-ts-start]').forEach(function (b) {
        b.addEventListener('click', function () { startSet(b.getAttribute('data-ts-start'), !!state.launcherAuto); });
      });
    }

    function renderRunner() {
      document.body.classList.add('lx-focus-mode');
      const p = state.set.parts[state.partIdx];
      const total = state.set.parts.length;
      const pct = Math.round(((state.partIdx + 1) / total) * 100);
      const isLast = state.partIdx === total - 1;
      const take = state.takes[state.partIdx];
      const audioUrl = take?.url;
      const modelOpen = !!state.showModel[state.partIdx];

      const playIcon = state.speaking
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

      root.innerHTML = [
        '<div class="lx-test-head">',
        '  <div class="lx-test-meta">',
        '    <button type="button" class="lx-test-back" id="btn-ts-home">← ホーム</button>',
        '    <span class="lx-test-count">' + esc(p.part) + ' / ' + total + '</span>',
        '    <span class="lx-test-timer' + (state.timerPhase !== 'idle' && state.remainSec <= 10 ? ' is-warn' : '') + '" id="ts-timer">' + (state.timerPhase === 'prep' ? '準備 ' + state.remainSec + '秒' : (state.timerPhase === 'speak' ? '発話 ' + state.remainSec + '秒' : esc(p.badge))) + '</span>',
        '  </div>',
        '  <div class="lx-test-progress" aria-hidden="true"><i style="width:' + pct + '%"></i></div>',
        '</div>',
        '<div class="lx-flag-row">',
        '  <span class="lx-part-tag">' + esc(p.name) + '</span>',
        '  <span class="lx-flag-btn" style="cursor:default">' + esc(p.badge) + '</span>',
        '</div>',
        '<div class="lx-audio-card">',
        '  <div class="lx-audio-row">',
        '    <button type="button" class="lx-audio-play' + (state.speaking ? ' is-playing' : '') + '" id="btn-ts-play" aria-label="面接官の質問を再生">' + playIcon + '</button>',
        '    <div class="lx-audio-copy">',
        '      <p class="k">' + (state.speaking ? '面接官が質問を読み上げ中...' : '面接官の質問を聞く') + '</p>',
        '      <p class="d">' + esc(p.instruction) + '</p>',
        '    </div>',
        '  </div>',
        '  <div class="lx-audio-tools">',
        '    <div class="lx-speed-chips">',
        p.prepSec > 0 ? '      <button type="button" class="lx-tool-pill" id="btn-ts-prep">準備タイマー (' + p.prepSec + '秒)</button>' : '',
        '      <button type="button" class="lx-tool-pill" id="btn-ts-speak">発話タイマー (' + p.speakSec + '秒)</button>',
        '    </div>',
        '    <button type="button" class="lx-tool-pill' + (state.active ? ' is-rec' : '') + '" id="btn-ts-rec">' + (state.active ? '■ 録音を停止' : '● 自分の回答を録音') + '</button>',
        '  </div>',
        '  <p id="ts-voice-status" role="status" aria-live="polite" style="margin:10px 0 0;font-size:13px;font-weight:700;color:' + (state.active ? '#b91c1c' : '#334155') + '">' + esc(computeTsVoiceStatus()) + '</p>',
        qSet && !state.auto && !state.takes[0] && !state.pending && !state.speaking && state.partIdx === 0 && state.timerPhase === 'idle'
          ? '<button type="button" class="lx-tool-pill" id="btn-ts-auto-start">このセットを模擬試験モードで開始（自動録音）</button>' : '',
        audioUrl ? '  <div class="lx-rec-player"><span style="font-size:12px;font-weight:700;color:#424a53">録音した自分の回答：</span><audio controls src="' + audioUrl + '" style="height:34px;flex:1;min-width:0;max-width:100%"></audio></div>' : '',
        state.flowing ? '<button type="button" id="btn-ts-interrupt" class="lx-tool-pill">自動進行を停止</button>' : '',
        (!canRecord || state.micError) ? '<p role="status">' + esc(state.micError || 'このブラウザでは録音できません。タイマーは利用できます。') + '</p>' : '',
        Recognition ? '<section style="overflow-wrap:anywhere"><h3>ライブ文字起こし</h3>' +
          '<p style="font-size:13px">録音中、ブラウザの音声認識サービスが音声を処理します。</p>' +
          '<p lang="en"><span id="ts-final">' + esc(take?.final) + '</span> <span id="ts-interim" style="color:#64748b">' + esc(take?.interim) + '</span></p>' +
          '<p role="status" id="ts-transcript-status">' + esc(take?.notice) + '</p></section>' :
          '<p>このブラウザでは文字起こしに未対応です（録音とタイマーは使えます）</p>',
        '<div data-ts-metrics="' + state.partIdx + '">' + (take?.seconds != null ? metrics(take) : '') + '</div>',
        '</div>',
        '<div class="lx-passage-card">',
        p.topic ? '  <p class="lx-q-inst" style="margin-top:0">TOPIC CARD</p><p class="lx-q-stem" style="margin-top:6px">' + esc(p.topic) + '</p>' : '',
        p.cardPoints ? '  <p class="lx-q-inst" style="margin-top:0">ROLE-PLAY CARD（伝えるべき3点）</p><ul style="margin:8px 0 0;padding-left:20px;display:grid;gap:6px;font-size:14.5px">' + p.cardPoints.map(function (pt) { return '<li>' + esc(pt) + '</li>'; }).join('') + '</ul>' : '',
        '  <p class="lx-q-inst" style="margin-top:' + (p.topic || p.cardPoints ? '14px' : '0') + '">INTERVIEWER PROMPTS</p>',
        '  <ol style="margin:8px 0 0;padding-left:20px;display:grid;gap:8px;font-size:15.5px;font-weight:600;color:#24292f">' + p.prompts.map(function (pr) { return '<li>' + esc(pr) + '</li>'; }).join('') + '</ol>',
        '</div>',
        '<div class="lx-res-card">',
        '  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">',
        '    <h2 style="margin:0">自己チェック＆模範解答</h2>',
        '    <button type="button" class="lx-tool-pill" id="btn-ts-model">' + (modelOpen ? '模範解答を隠す' : '模範解答・フレーズを見る') + '</button>',
        '  </div>',
        '  <div class="lx-checklist" style="margin-top:14px">',
        '<label class="lx-check-row"><input type="checkbox" id="ts-spoken"' + (state.spoken ? ' checked' : '') + '><span>今回、声に出して回答しました（文字起こしがない場合の学習記録用）</span></label>',
        p.checklist.map(function (c, i) {
          const key = state.partIdx + '-' + i;
          return '<label class="lx-check-row"><input type="checkbox" data-ts-chk="' + key + '"' + (state.checks[key] ? ' checked' : '') + '><span>' + esc(c) + '</span></label>';
        }).join(''),
        '  </div>',
        modelOpen ? [
          '  <div class="lx-compare-box is-model" style="margin-top:14px">',
          '    <h3>高得点モデル回答</h3>',
          '    <p>' + esc(p.modelResponse) + '</p>',
          '    <p style="margin-top:8px;font-size:13px;color:#424a53"><b>和訳：</b>' + esc(p.modelJa) + '</p>',
          '    <p style="margin-top:8px;font-size:13px;color:#007a5a"><b>使えるフレーズ：</b><br>' + p.phrases.map(function (ph) { return '・' + esc(ph); }).join('<br>') + '</p>',
          '  </div>'
        ].join('\n') : '',
        '</div>',
        '<div class="lx-test-foot">',
        '  <div class="lx-test-foot__inner">',
        '    <div class="lx-test-foot__row">',
        state.partIdx > 0 ? '      <button type="button" class="lx-foot-prev" id="btn-ts-prev">← 前のパート</button>' : '',
        isLast
          ? '      <button type="button" class="lx-foot-next" id="btn-ts-finish">模擬面接を完了して結果を見る</button>'
          : '      <button type="button" class="lx-foot-next" id="btn-ts-next">次のパートへ</button>',
        '    </div>',
        '  </div>',
        '</div>'
      ].join('\n');

      root.querySelector('#ts-spoken').onchange = e => {
        state.spoken = e.target.checked;
        if (state.spoken) window.trackLearning?.('teap_first_answer', {skill:'speaking',mode:state.auto?'auto':'manual'});
      };
      root.querySelector('#btn-ts-home').addEventListener('click', function () {
        interrupt(); window.location.href = '/teap/';
      });
      root.querySelector('#btn-ts-play').addEventListener('click', function () {
        if (state.speaking) { stopSpeech(); render(); }
        else {
          state.speaking = true; render();
          speakPrompts(p.prompts, p.promptAudio, function () { state.speaking = false; render(); });
        }
      });
      const prepBtn = root.querySelector('#btn-ts-prep');
      if (prepBtn) prepBtn.addEventListener('click', function () { startCountdown('prep', p.prepSec); });
      root.querySelector('#btn-ts-speak').addEventListener('click', function () { startCountdown('speak', p.speakSec); });
      const autoStart = root.querySelector('#btn-ts-auto-start');
      if (autoStart) autoStart.onclick = () => { state.auto = true; enterPart(0); };
      const recordButton = root.querySelector('#btn-ts-rec');
      recordButton.disabled = !canRecord || state.micDenied || Boolean(state.pending) || state.flowing;
      if (state.pending) recordButton.textContent = 'マイクの許可を待っています…';
      recordButton.onclick = () => {
        if (state.active) { stopRecording(); render(); }
        else startRecording();
      };
      if (state.flowing) {
        for (const button of root.querySelectorAll('#btn-ts-play, #btn-ts-prep, #btn-ts-speak')) button.disabled = true;
        root.querySelector('#btn-ts-interrupt').onclick = () => { interrupt(); render(); };
      }
      root.querySelector('#btn-ts-model').addEventListener('click', function () {
        state.showModel[state.partIdx] = !state.showModel[state.partIdx];
        render();
      });
      root.querySelectorAll('[data-ts-chk]').forEach(function (cb) {
        cb.addEventListener('change', function () { state.checks[cb.getAttribute('data-ts-chk')] = cb.checked; });
      });
      const prevBtn = root.querySelector('#btn-ts-prev');
      if (prevBtn) prevBtn.addEventListener('click', function () {
        enterPart(state.partIdx - 1);
      });
      const nextBtn = root.querySelector('#btn-ts-next');
      if (nextBtn) nextBtn.addEventListener('click', function () {
        enterPart(state.partIdx + 1);
      });
      function finishSet() {
        interrupt();
        const practiced = state.spoken || Object.values(state.takes).some(take => take.final.trim());
        const fields = {skill:'speaking', mode:state.auto ? 'auto' : 'manual'};
        window.trackLearning?.('teap_result', fields);
        if (practiced) window.trackLearning?.('teap_complete', fields);
        let total = 0;
        let done = 0;
        state.set.parts.forEach(function (p, pi) {
          p.checklist.forEach(function (_, ci) {
            total++;
            if (state.checks[pi + '-' + ci]) done++;
          });
        });
        const pct = total ? Math.round((done / total) * 100) : 0;
        if (practiced && window.LexSophiaProgress) {
          window.LexSophiaProgress.recordSession({
            exam: 'teap',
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
      const finBtn = root.querySelector('#btn-ts-finish');
      if (finBtn) finBtn.addEventListener('click', finishSet);
    }

    function renderResult() {
      document.body.classList.add('lx-focus-mode');
      let total = 0;
      let done = 0;
      state.set.parts.forEach(function (p, pi) {
        p.checklist.forEach(function (_, ci) {
          total++;
          if (state.checks[pi + '-' + ci]) done++;
        });
      });
      const pct = total ? Math.round((done / total) * 100) : 0;
      const circum = 603.2;
      const offset = (circum * (1 - pct / 100)).toFixed(1);

      root.innerHTML = [
        '<div class="lx-test-head">',
        '  <div class="lx-test-meta">',
        '    <button type="button" class="lx-test-back" id="btn-ts-home">← ホーム</button>',
        '    <span class="lx-test-count">Speaking 完了</span>',
        '    <span class="lx-test-timer">Part 1–4</span>',
        '  </div>',
        '</div>',
        '<div class="lx-res-head">',
        '  <div class="lx-res-head__copy">',
        '    <h1>Speaking 振り返り</h1>',
        '    <p>' + esc(state.set.title) + 'のセルフチェック結果です。</p>',
        '  </div>',
        '  <img class="lx-res-head__owl" src="/img/owl-blue.png" alt="" width="236" height="320" decoding="async">',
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
        '<section class="lx-res-card"><h2>パート別の発話メトリクス</h2>',
        state.set.parts.map((p, i) => '<h3>' + esc(p.name) + '</h3><div data-ts-metrics="' + i + '">' + metrics(state.takes[i]) + '</div>').join(''),
        '</section>',
        '<div class="lx-res-actions is-two">',
        '  <button type="button" class="lx-foot-next" id="btn-ts-again">別の模擬面接セットを試す</button>',
        '  <button type="button" class="lx-foot-prev" id="btn-ts-back-home">TEAPホームへ戻る</button>',
        '</div>'
      ].join('\n');

      root.querySelector('#btn-ts-home').addEventListener('click', function () { window.location.href = '/teap/'; });
      root.querySelector('#btn-ts-back-home').addEventListener('click', function () { window.location.href = '/teap/'; });
      root.querySelector('#btn-ts-again').addEventListener('click', function () { state.view = 'launcher'; window.scrollTo(0, 0); render(); });
      if (window.LexBooks) {
        const books = window.LexBooks;
        books.render(root, books.TEAP_BOOK_MAP.speaking[done >= total * 0.6 && total > 0 ? 'high' : 'low'], books.TEAP_BOOK_CATALOG);
      }
    }

    function render() {
      if (state.view === 'launcher') renderLauncher();
      else if (state.view === 'runner') renderRunner();
      else renderResult();
    }

    const params = new URLSearchParams(window.location.search);
    const qSet = params.get('set');
    if (qSet) startSet(qSet);
    else render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
  else initApp();
})();
