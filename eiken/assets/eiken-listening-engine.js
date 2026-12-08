/* LexSophia Eiken Listening Engine (Grade Pre-1 & Grade 2)
   Unified Calm Test UI + Web Speech API Multi-Voice + Weak Review + LexSophiaProgress */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  const Player = {
    supported: typeof window !== 'undefined' && 'speechSynthesis' in window,
    playing: false,
    timer: null,
    rate: 1.0,
    currentAudio: null,
    activeBackend: null,
    run: 0,
    stop: function () {
      this.run++;
      this.playing = false;
      this.activeBackend = null;
      if (this.timer) { clearTimeout(this.timer); this.timer = null; }
      if (this.currentAudio) { try { this.currentAudio.pause(); } catch (_) {} this.currentAudio = null; }
      if (this.supported) { try { window.speechSynthesis.cancel(); } catch (_) {} }
    },
    setRate: function (r) {
      this.rate = r;
      if (this.playing && this.currentAudio) {
        try {
          this.currentAudio.defaultPlaybackRate = r;
          this.currentAudio.playbackRate = r;
          return 'applied';
        } catch (_) {}
      }
      if (this.playing && this.activeBackend === 'tts') {
        return 'next-tts';
      }
      return this.playing ? 'applied' : 'idle';
    },
    play: function (turns, questionText, onDone, questionAudio) {
      const self = this;
      self.stop();
      const run = self.run;
      const segs = turns.map(function (t) { return { speaker: t.speaker, text: t.text, audio: t.audio || null }; })
        .concat([{ speaker: 'M', text: 'Question. ' + questionText, audio: questionAudio || null }]);
      const anyAudio = segs.some(function (s) { return !!s.audio; });
      if (!self.supported && !anyAudio) { if (onDone) onDone(false); return; }
      self.playing = true;
      let i = 0;
      function advance() {
        if (run !== self.run) return;
        self.activeBackend = null;
        i++;
        self.timer = setTimeout(next, 340);
      }
      function speakSeg(s) {
        if (!self.supported) { self.playing = false; self.activeBackend = null; onDone(false); return; }
        self.activeBackend = 'tts';
        const u = new SpeechSynthesisUtterance(s.text);
        u.lang = 'en-US';
        u.rate = self.rate;
        u.pitch = s.speaker === 'W' ? 1.08 : 0.94;
        u.onend = advance;
        u.onerror = function () { if (run !== self.run) return; self.playing = false; self.activeBackend = null; if (onDone) onDone(false); };
        window.speechSynthesis.speak(u);
      }
      function next() {
        if (!self.playing) return;
        if (i >= segs.length) { self.playing = false; self.activeBackend = null; if (onDone) onDone(true); return; }
        const s = segs[i];
        if (s.audio) {
          const a = new Audio(s.audio);
          self.currentAudio = a;
          self.activeBackend = 'audio';
          try {
            a.defaultPlaybackRate = self.rate;
            a.playbackRate = self.rate;
          } catch (_) {}
          a.onended = function () { if (self.currentAudio === a) self.currentAudio = null; advance(); };
          function fallback() {
            if (run !== self.run || self.currentAudio !== a) return;
            self.currentAudio = null;
            speakSeg(s);
          }
          a.onerror = fallback;
          const started = a.play();
          if (started) started.catch(fallback);
        } else {
          speakSeg(s);
        }
      }
      next();
    }
  };

  function initApp() {
    const root = document.getElementById('eiken-listening-app');
    const bank = window.EIKEN_LISTENING_BANK;
    if (!root || !bank) return;

    const state = {
      view: 'launcher',
      grade: 'pre1',
      mode: 'study',
      questions: [],
      idx: 0,
      answers: {},
      rate: 1.0,
      rateNotice: '',
      weakSort: 'recent',
      showScript: {},
      playedMap: {}
    };

    function startSession(gradeId, mode, customQs, setFilter) {
      const g = bank[gradeId] || bank.pre1;
      Player.stop();
      state.grade = g.gradeId;
      state.mode = mode || 'study';
      let qs = Array.isArray(customQs) && customQs.length ? customQs.slice() : g.questions.slice();
      if (!customQs && setFilter && setFilter !== 'all') {
        const targetSet = Number(setFilter);
        qs = qs.filter(function (q) { return (q.set || 1) === targetSet; });
      }
      if (!qs.length) { renderLauncher(); return; }
      state.questions = qs;
      state.idx = 0;
      state.answers = {};
      state.showScript = {};
      state.playedMap = {};
      state.audioError = null;
      state.rateNotice = '';
      state.view = 'running';
      window.scrollTo(0, 0);
      render();
    }

    function renderLauncher() {
      document.body.classList.remove('lx-focus-mode');
      root.innerHTML = [
        '<div class="teap-launcher">',
        '  <div>',
        '    <h2 style="margin:0 0 6px;font-size:20px">英検リスニング級・セットを選択</h2>',
        '    <p style="margin:0;font-size:13.5px;color:#475569">準1級・2級のPart 1（会話）＆Part 2（パッセージ）を、音声再生・速度調整・和訳スクリプトつきで演習できます。</p>',
        '    <button type="button" class="btn alt" id="el-audio-check">合成音声を試聴</button><span id="el-check-status" role="status"></span>',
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
              '<h3 style="margin-top:8px;font-size:18px">' + esc(g.gradeName) + ' リスニング</h3>' +
              '<p style="margin-top:6px">録音音声または端末の合成音声で練習できます。全問に和訳があります。</p>' +
            '</div>' +
            '<div class="teap-card-actions">' +
              Array.from(sets, function ([n, questions]) {
                return '<button type="button" class="btn alt" data-el-go="' + gid + ':study:' + n + '">Set ' + n + '（' + questions.length + '問 · ' + (questions.every(q => q.questionAudio) ? '録音MP3' : '端末の合成音声') + '）</button>';
              }).join('') +
              '<button type="button" class="btn alt" data-el-go="' + gid + ':exam:all">全' + g.questions.length + '問 本番1回再生</button>' +
            '</div>' +
          '</article>';
        }).join(''),
        '  </div>',
        '</div>'
      ].join('\n');

      root.querySelector('#el-audio-check').onclick = function () {
        const status = root.querySelector('#el-check-status');
        status.textContent = '試聴中…';
        Player.play([], 'Can you hear this message?', ok => {
          status.textContent = ok ? '試聴が終わりました。' : '合成音声を再生できません。録音MP3のセットも選べます。';
        });
      };
      root.querySelectorAll('[data-el-go]').forEach(function (b) {
        b.addEventListener('click', function () {
          const p = b.getAttribute('data-el-go').split(':');
          startSession(p[0], p[1], null, p[2] || '1');
        });
      });
    }

    function finishSession() {
      Player.stop();
      const g = state.mode === 'weak' ? { gradeName: '英検・苦手復習' } : bank[state.grade];
      let correct = 0;
      const wrongIds = [];
      const correctIds = [];
      state.questions.forEach(function (q) {
        if (state.answers[q.id] === q.answer) { correct++; correctIds.push(q.id); }
        else if (state.answers[q.id] !== undefined) wrongIds.push(q.id);
      });
      const answered = Object.keys(state.answers).length;
      const total = state.mode === 'exam' ? state.questions.length : answered;
      const acc = total ? Math.round((correct / total) * 100) : 0;

      if (answered && window.LexSophiaProgress) {
        window.LexSophiaProgress.recordSession({
          exam: 'eiken',
          skill: 'listening',
          mode: state.grade + '-' + state.mode,
          title: g.gradeName + ' Listening',
          correct: correct,
          total: total,
          acc: acc,
          wrongIds: wrongIds,
          correctIds: correctIds
        });
      }

      state.view = 'results';
      window.scrollTo(0, 0);
      render();
    }

    function renderRunning() {
      document.body.classList.add('lx-focus-mode');
      const g = state.mode === 'weak' ? { gradeName: '英検・苦手復習' } : bank[state.grade];
      const q = state.questions[state.idx];
      const chosen = state.answers[q.id];
      const showFb = (state.mode === 'study' || state.mode === 'weak') && chosen !== undefined;
      const pct = Math.round(((state.idx + 1) / state.questions.length) * 100);
      const isLast = state.idx === state.questions.length - 1;
      const scriptOn = !!state.showScript[q.id];
      const examLocked = state.mode === 'exam' && !!state.playedMap[q.id] && !Player.playing;

      const playIcon = Player.playing
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

      const playTitle = Player.playing
        ? (state.mode === 'exam' ? '音声を停止（再生は1回のみ）' : '音声を停止')
        : (examLocked ? (state.playedMap[q.id] === 'stopped' ? '本番モード：停止済み' : '本番モード：再生済み（1回のみ）') : state.audioError === q.id ? '音声を再試行' : '音声を再生');
      const playSub = state.audioError === q.id
        ? '再生できませんでした。通信・音声設定を確認して再試行してください。'
        : state.rateNotice
          ? state.rateNotice
          : examLocked
            ? '本番同様に音声は各問1回のみ再生できます'
            : (state.mode === 'exam' ? '本番モードは各問1回のみ再生できます' : '会話・パッセージと質問が続けて読み上げられます');

      const weakSortBar = state.mode === 'weak' ? [
        '  <div class="lx-drill-tabs" role="group" aria-label="苦手問題の並び順" style="margin-bottom:10px">',
        '    <button type="button" class="lx-drill-tab' + (state.weakSort === 'recent' ? ' is-active' : '') + '" data-el-wsort="recent">最近間違えた順</button>',
        '    <button type="button" class="lx-drill-tab' + (state.weakSort === 'frequent' ? ' is-active' : '') + '" data-el-wsort="frequent">繰り返し間違えた順</button>',
        '  </div>'
      ].join('\n') : '';

      root.innerHTML = [
        '<div class="lx-test-head">',
        '  <div class="lx-test-meta">',
        '    <button type="button" class="lx-test-back" id="btn-el-home">← ホーム</button>',
        '    <span class="lx-test-count">' + (state.idx + 1) + ' / ' + state.questions.length + '問</span>',
        '    <span class="lx-test-timer">' + esc(g.gradeName) + '</span>',
        '  </div>',
        '  <div class="lx-test-progress" aria-hidden="true"><i style="width:' + pct + '%"></i></div>',
        '</div>',
        weakSortBar,
        '<div class="lx-audio-card">',
        '  <div class="lx-audio-row">',
        '    <button type="button" class="lx-audio-play' + (Player.playing ? ' is-playing' : '') + '" id="btn-el-play" aria-label="' + esc(playTitle) + '"' + (examLocked ? ' disabled' : '') + '>' + playIcon + '</button>',
        '    <div class="lx-audio-copy">',
        '      <p class="k">' + esc(playTitle) + '</p>',
        '      <p class="d" id="el-play-sub" role="status" aria-live="polite">' + esc((q.questionAudio ? '録音MP3' : '端末の合成音声') + ' · ' + playSub) + '</p>',
        '    </div>',
        '  </div>',
        state.mode !== 'exam' ? [
          '  <div class="lx-audio-tools">',
          '    <div class="lx-speed-chips"><span class="lx-speed-chips__label">速度:</span>',
          [0.85, 1.0, 1.15].map(function (r) {
            return '<button type="button" class="lx-speed-chip' + (state.rate === r ? ' is-active' : '') + '" data-el-rate="' + r + '">' + r.toFixed(r === 1 ? 1 : 2) + '×</button>';
          }).join(''),
          '    </div>',
          '    <button type="button" class="lx-tool-pill" id="btn-el-script">' + (scriptOn ? 'スクリプトを隠す' : '英文スクリプト') + '</button>',
          '  </div>'
        ].join('\n') : '',
        scriptOn ? '<div class="tl-script-box">' + q.turns.map(function (t) { return '<p><strong>' + (t.speaker === 'W' ? 'Woman' : 'Man') + ':</strong> ' + esc(t.text) + '</p>'; }).join('') + '</div>' : '',
        '</div>',
        '<div class="lx-flag-row">',
        '  <span class="lx-part-tag">' + esc(q.part) + ' · ' + esc(q.partLabel) + '</span>',
        '  <span class="lx-flag-btn" style="cursor:default">' + (state.mode === 'exam' ? '本番モード' : '学習モード') + '</span>',
        '</div>',
        '<p class="lx-q-stem" tabindex="-1" lang="en">' + esc(q.question) + '</p>',
        '<div class="lx-choices">',
        q.options.map(function (opt, i) {
          let cls = 'lx-choice';
          if (showFb) {
            if (i === q.answer) cls += ' is-correct';
            else if (i === chosen) cls += ' is-wrong';
          } else if (chosen === i) {
            cls += ' is-selected';
          }
          return '<button type="button" lang="en" aria-pressed="' + (chosen === i) + '" class="' + cls + '" data-el-opt="' + i + '"' + (showFb ? ' disabled' : '') + '>' +
            '<span class="lx-key">' + (i + 1) + '</span><span lang="en">' + esc(opt) + '</span></button>';
        }).join(''),
        '</div>',
        showFb ? [
          '<div class="teap-fb" style="background:#fff;border:0;box-shadow:0 8px 20px rgba(24,24,27,0.06),0 0 1px rgba(24,24,27,0.18);border-radius:20px">',
          '  <div><b>' + (chosen === q.answer ? '◎ 正解！' : '✕ 不正解（正解：' + (q.answer + 1) + '）') + '</b></div>',
          '  <div><b>解説：</b>' + esc(q.explanation) + '</div>',
          '  <details style="margin-top:4px"><summary style="cursor:pointer;font-weight:700">和訳スクリプトを見る</summary><p style="white-space:pre-line;margin:8px 0 0">' + esc(q.jaScript) + '</p></details>',
          '</div>'
        ].join('\n') : '',
        '<div class="lx-test-foot">',
        '  <div class="lx-test-foot__inner">',
        '    <div class="lx-test-foot__row">',
        state.idx > 0 ? '      <button type="button" class="lx-foot-prev" id="btn-el-prev">← 前へ</button>' : '',
        '      <button type="button" class="lx-foot-next" id="btn-el-next">' + (chosen === undefined ? (isLast ? '未回答のまま結果を見る' : 'あとで解く') : (isLast ? '採点結果を見る' : '次へ')) + '</button>',
        '    </div>',
        '    <p class="lx-kbd-hint" aria-hidden="true"><kbd>1</kbd>–<kbd>4</kbd> 選択 · <kbd>Enter</kbd> 次へ · <kbd>R</kbd> 音声</p>',
        '  </div>',
        '</div>'
      ].join('\n');

      root.querySelector('#btn-el-play').addEventListener('click', function () {
        if (Player.playing) {
          if (state.mode === 'exam') state.playedMap[q.id] = 'stopped';
          state.rateNotice = '';
          Player.stop();
          render();
        } else {
          if (state.mode === 'exam' && state.playedMap[q.id]) return;
          state.rateNotice = '';
          Player.rate = state.rate;
          Player.play(q.turns, q.question, function (completed) {
            state.audioError = completed ? null : q.id;
            state.rateNotice = '';
            if (completed && state.mode === 'exam') state.playedMap[q.id] = true;
            render();
          }, q.questionAudio);
          render();
        }
      });
      const scBtn = root.querySelector('#btn-el-script');
      if (scBtn) scBtn.addEventListener('click', function () { state.showScript[q.id] = !state.showScript[q.id]; render(); });
      root.querySelectorAll('[data-el-rate]').forEach(function (b) {
        b.addEventListener('click', function () {
          const nextRate = parseFloat(b.getAttribute('data-el-rate')) || 1.0;
          state.rate = nextRate;
          const result = Player.setRate(nextRate);
          const rateLabel = nextRate.toFixed(nextRate === 1 ? 1 : 2) + '倍';
          if (result === 'next-tts') {
            state.rateNotice = '次の再生から' + rateLabel + 'で読み上げます（端末音声は次の発話から適用）';
          } else if (result === 'applied') {
            state.rateNotice = '再生速度を' + rateLabel + 'に切り替えました';
          } else {
            state.rateNotice = '';
          }
          render();
        });
      });
      root.querySelectorAll('[data-el-wsort]').forEach(function (b) {
        b.addEventListener('click', function () {
          const nextSort = b.getAttribute('data-el-wsort') === 'frequent' ? 'frequent' : 'recent';
          if (nextSort === state.weakSort || !window.LexSophiaProgress) return;
          state.weakSort = nextSort;
          const orderedIds = window.LexSophiaProgress.getWeakIds('eiken', 'listening', nextSort);
          const byId = new Map(Object.values(bank).flatMap(function (g) { return g.questions; }).map(function (item) { return [item.id, item]; }));
          const qs = orderedIds.map(function (id) { return byId.get(id); }).filter(Boolean);
          if (qs.length) startSession(bank.pre1.questions.includes(qs[0]) ? 'pre1' : '2', 'weak', qs);
        });
      });
      root.querySelectorAll('[data-el-opt]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.answers[q.id] = parseInt(b.getAttribute('data-el-opt'), 10);
          render();
          const chosen = root.querySelector('[data-el-opt="' + state.answers[q.id] + '"]');
          (chosen.disabled ? root.querySelector('#btn-el-next') : chosen).focus();
        });
      });
      const prevBtn = root.querySelector('#btn-el-prev');
      if (prevBtn) prevBtn.addEventListener('click', function () { state.rateNotice = ''; Player.stop(); state.idx--; window.scrollTo(0, 0); render(); root.querySelector('.lx-q-stem').focus(); });
      root.querySelector('#btn-el-next').addEventListener('click', function () {
        if (!isLast) { state.rateNotice = ''; Player.stop(); state.idx++; window.scrollTo(0, 0); render(); root.querySelector('.lx-q-stem').focus(); }
        else {
          const remaining = state.questions.filter(item => state.answers[item.id] === undefined);
          if (remaining.length && !window.confirm('未回答が' + remaining.length + '問あります。採点して終了しますか？ キャンセルで最初の未回答に戻ります。')) {
            state.idx = state.questions.indexOf(remaining[0]);
            render();
          } else finishSession();
        }
      });
      root.querySelector('#btn-el-home').addEventListener('click', function () {
        const goHome = function () { Player.stop(); window.location.href = '/eiken/'; };
        if (Object.keys(state.answers).length > 0 && window.LexSophiaShell && window.LexSophiaShell.confirmExit) {
          window.LexSophiaShell.confirmExit(goHome);
        } else {
          goHome();
        }
      });
    }

    function renderResults() {
      document.body.classList.add('lx-focus-mode');
      const g = state.mode === 'weak' ? { gradeName: '英検・苦手復習' } : bank[state.grade];
      let correct = 0;
      const wrongQs = [];
      state.questions.forEach(function (q) {
        if (state.answers[q.id] === q.answer) correct++;
        else if (state.answers[q.id] !== undefined) wrongQs.push(q);
      });
      const answered = Object.keys(state.answers).length;
      const total = state.mode === 'exam' ? state.questions.length : answered;
      const acc = total ? Math.round((correct / total) * 100) : 0;

      const skipped = state.questions.filter(q => state.answers[q.id] === undefined);
      const circum = 603.2;
      const offset = (circum * (1 - acc / 100)).toFixed(1);

      root.innerHTML = [
        '<div class="lx-test-head">',
        '  <div class="lx-test-meta">',
        '    <button type="button" class="lx-test-back" id="btn-el-res-home">← ホーム</button>',
        '    <span class="lx-test-count">採点結果</span>',
        '    <span class="lx-test-timer">' + esc(g.gradeName) + '</span>',
        '  </div>',
        '</div>',
        '<div class="lx-res-head">',
        '  <div class="lx-res-head__copy">',
        '    <h1>' + esc(g.gradeName) + ' Listening 結果</h1>',
        '    <p>間違えた問題はスクリプトと和訳を確認して復習しましょう。</p>',
        '  </div>',
        '  <img class="lx-res-head__owl" src="/img/owl-blue.png" alt="" width="236" height="320" decoding="async">',
        '</div>',
        '<div class="lx-score-card">',
        '  <p class="lx-score-card__label">' + esc(g.gradeName) + ' Listening 正答率（' + (state.mode === 'exam' ? '全問' : '回答済み') + '）</p>',
        '  <div class="lx-gauge" role="img" aria-label="正答率 ' + acc + '%">',
        '    <svg viewBox="0 0 240 240" aria-hidden="true">',
        '      <circle class="lx-gauge__track" cx="120" cy="120" r="96"></circle>',
        '      <circle class="lx-gauge__fill" cx="120" cy="120" r="96" stroke-dasharray="' + circum + '" stroke-dashoffset="' + offset + '"></circle>',
        '    </svg>',
        '    <div class="lx-gauge__center">',
        '      <p class="lx-gauge__val">' + (total ? acc + '<small>%</small>' : '—') + '</p>',
        '      <p class="lx-gauge__sub">' + correct + ' / ' + total + ' 問正解 · 誤答 ' + wrongQs.length + '問 · 未回答 ' + skipped.length + '問</p>',
        '    </div>',
        '  </div>',
        '</div>',
        '<div class="lx-res-actions' + (wrongQs.length ? ' is-two' : '') + '">',
        skipped.length ? '<button type="button" class="lx-foot-prev" id="btn-el-skipped">未回答 ' + skipped.length + '問を解く</button>' : '',
        wrongQs.length ? '  <button type="button" class="lx-foot-next" id="btn-el-retry">間違えた ' + wrongQs.length + '問 を復習する</button>' : '',
        '  <button type="button" class="' + (wrongQs.length ? 'lx-foot-prev' : 'lx-foot-next') + '" id="btn-el-again">英検ホームへ戻る</button>',
        '</div>',
        '<h2 style="font-size:17px;margin:28px 0 12px">全問振り返り（解説・和訳）</h2>',
        '<div style="display:grid;gap:10px">',
        state.questions.map(function (q, i) {
          const ch = state.answers[q.id];
          const ok = ch === q.answer;
          return '<details class="lx-review-card">' +
            '<summary><span class="teap-pill ' + (ok ? 'is-mint' : 'is-amber') + '">' + (ok ? '正解' : ch === undefined ? '未回答' : '誤答') + '</span> <span><strong>Q' + (i + 1) + '</strong> [' + esc(q.part) + '] ' + esc(q.question) + '</span></summary>' +
            '<div class="lx-review-body">' +
              '<p><b>正解：</b>(' + (q.answer + 1) + ') ' + esc(q.options[q.answer]) + '</p>' +
              '<p><b>解説：</b>' + esc(q.explanation) + '</p>' +
              '<p style="white-space:pre-line"><b>和訳スクリプト：</b>\n' + esc(q.jaScript) + '</p>' +
            '</div>' +
          '</details>';
        }).join(''),
        '</div>'
      ].join('\n');

      root.querySelector('#btn-el-skipped')?.addEventListener('click', () => startSession(state.grade, 'study', skipped));
      const rw = root.querySelector('#btn-el-retry');
      if (rw) rw.addEventListener('click', function () { startSession(state.grade, 'study', wrongQs); });
      root.querySelector('#btn-el-res-home').addEventListener('click', function () { window.location.href = '/eiken/'; });
      root.querySelector('#btn-el-again').addEventListener('click', function () { window.location.href = '/eiken/'; });
      if (window.LexBooks) {
        const books = window.LexBooks;
        books.render(root, books.EIKEN_BOOK_MAP.listening[state.grade], books.EIKEN_BOOK_CATALOG);
      }
    }

    function render() {
      if (state.view === 'launcher') renderLauncher();
      else if (state.view === 'running') renderRunning();
      else renderResults();
    }

    document.addEventListener('keydown', function (e) {
      if (state.view !== 'running') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (/^[1-4]$/.test(e.key)) {
        const b = root.querySelector('[data-el-opt="' + (Number(e.key) - 1) + '"]');
        if (b && !b.disabled) { e.preventDefault(); b.click(); }
      } else if (e.key === 'Enter' && !e.target.closest('button, a, summary, [role="button"]')) {
        const nb = root.querySelector('#btn-el-next');
        if (nb) { e.preventDefault(); nb.click(); }
      } else if (e.key === 'r' || e.key === 'R') {
        const pb = root.querySelector('#btn-el-play');
        if (pb && !pb.disabled) { e.preventDefault(); pb.click(); }
      }
    });

    const params = new URLSearchParams(window.location.search);
    const qGrade = params.get('grade');
    const qMode = params.get('mode');
    const qSet = params.get('set');
    const qSort = params.get('sort') === 'frequent' ? 'frequent' : 'recent';
    if (qMode === 'weak' && window.LexSophiaProgress) {
      state.weakSort = qSort;
      const orderedIds = window.LexSophiaProgress.getWeakIds('eiken', 'listening', qSort);
      const byId = new Map(Object.values(bank).flatMap(g => g.questions).map(q => [q.id, q]));
      const questions = orderedIds.map(id => byId.get(id)).filter(Boolean);
      if (questions.length) startSession(bank.pre1.questions.includes(questions[0]) ? 'pre1' : '2', 'weak', questions);
      else render();
    } else if (qGrade) startSession(qGrade, qMode || 'study', null, qSet || 'all');
    else render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
  else initApp();
})();
