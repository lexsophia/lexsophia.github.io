/* ============================================================
   LexSophia Vocabulary Check UI Controller (/vocab/)
   Powered by VocabBank (1,000 items) & VocabEngine (v2)
   ============================================================ */
(function () {
  'use strict';

  if (typeof VocabEngine === 'undefined') return;

  const SKILL_LABELS = {
    meaning: '語義',
    synonym: '類義語',
    context: '文脈',
    polysemy: '多義語',
    collocation: 'コロケーション'
  };

  const BAND_LABELS = [
    'Band 1 (〜2,000語)',
    'Band 2 (〜4,000語)',
    'Band 3 (〜6,000語)',
    'Band 4 (〜8,000語)',
    'Band 5 (〜10,000語)'
  ];

  // DOM
  const modeTabs = Array.from(document.querySelectorAll('.vc-mode-tab'));
  const modeNote = document.getElementById('vc-mode-note');
  const seedBox = document.getElementById('vc-seed-box');
  const seedInput = document.getElementById('vc-seed-input');
  const seedGenBtn = document.getElementById('vc-seed-gen');
  const startForm = document.getElementById('vc-start-form');

  const quizStage = document.getElementById('vc-quiz-stage');
  const resultStage = document.getElementById('vc-result-stage');
  const elTurn = document.getElementById('vc-turn');
  const elSkill = document.getElementById('vc-skill');
  const elProgress = document.getElementById('vc-progress-fill');
  const elInstruction = document.getElementById('vc-instruction');
  const elPrompt = document.getElementById('vc-prompt');
  const elChoices = document.getElementById('vc-choices');
  const skipBtn = document.getElementById('vc-skip-btn');
  const quitBtn = document.getElementById('vc-quit-btn');

  // Result DOM
  const elResKicker = document.getElementById('vc-res-kicker');
  const elRankBadge = document.getElementById('vc-rank-badge');
  const elVocabEst = document.getElementById('vc-vocab-est');
  const elResRange = document.getElementById('vc-res-range');
  const elResNote = document.getElementById('vc-res-note');
  const elKpiScore = document.getElementById('vc-kpi-score');
  const elKpiCorrect = document.getElementById('vc-kpi-correct');
  const elKpiDev = document.getElementById('vc-kpi-dev');
  const elNormNote = document.getElementById('vc-norm-note');
  const elBandBars = document.getElementById('vc-band-bars');
  const elSkillBars = document.getElementById('vc-skill-bars');
  const elReviewList = document.getElementById('vc-review-list');
  const elReviewSub = document.getElementById('vc-review-sub');
  const retryBtn = document.getElementById('vc-retry-btn');
  const shareChallengeBtn = document.getElementById('vc-share-challenge-btn');

  let selectedMode = 'adaptive';
  let game = null;
  let currentQ = null;
  let questionStartedAt = 0;
  let lastResult = null;

  function randomSeed() {
    return Math.random().toString(36).slice(2, 8);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPrompt(prompt) {
    let html = escapeHtml(prompt);
    html = html.replace(/\[([^\]]+)\]/g, '<span class="vc-target-word">$1</span>');
    html = html.replace(/___+/g, '<span class="vc-blank" aria-label="空欄"></span>');
    return html;
  }

  function setMode(mode) {
    selectedMode = mode === 'challenge' ? 'challenge' : 'adaptive';
    modeTabs.forEach((t) => {
      const active = t.dataset.mode === selectedMode;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    if (selectedMode === 'challenge') {
      seedBox.hidden = false;
      if (!seedInput.value.trim()) seedInput.value = randomSeed();
      modeNote.textContent = '同じ合言葉（シード）を使うと、誰が挑戦しても同じ30問・同じ順番で出題されます。';
    } else {
      seedBox.hidden = true;
      modeNote.textContent = '回答に応じて最適な難度を自動出題。頻度別20問＋運用5分野10問で語彙力を測定します。';
    }
  }

  function startQuiz() {
    const opts = { mode: selectedMode };
    if (selectedMode === 'challenge') {
      const s = (seedInput.value || '').trim() || randomSeed();
      seedInput.value = s;
      opts.seed = s;
    }
    game = VocabEngine.create(opts);
    lastResult = null;
    resultStage.hidden = true;
    quizStage.hidden = false;
    renderQuestion();
    quizStage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderQuestion() {
    currentQ = game.next();
    if (!currentQ) return;
    questionStartedAt = performance.now();

    elTurn.textContent = `Q ${currentQ.turn} / ${VocabEngine.length}`;
    elSkill.textContent = SKILL_LABELS[currentQ.skill] || currentQ.skill;
    elProgress.style.width = `${Math.round(((currentQ.turn - 1) / VocabEngine.length) * 100)}%`;
    elInstruction.textContent = currentQ.instruction;

    const isSentence = currentQ.prompt.includes(' ') || currentQ.prompt.length > 22;
    elPrompt.className = isSentence ? 'vc-prompt vc-prompt--sentence' : 'vc-prompt';
    elPrompt.innerHTML = formatPrompt(currentQ.prompt);

    elChoices.innerHTML = currentQ.choices.map((choice, idx) => `
      <button type="button" class="vc-choice-btn" data-choice="${idx}">
        <span class="vc-choice-key">${idx + 1}</span>
        <span>${escapeHtml(choice)}</span>
      </button>
    `).join('');
  }

  function submitAnswer(choiceIdx) {
    if (!game || !currentQ) return;
    const elapsed = Math.max(0, Math.round(performance.now() - questionStartedAt));
    const finished = game.answer(currentQ.turn, choiceIdx, elapsed);
    if (finished) {
      elProgress.style.width = '100%';
      lastResult = game.result();
      renderResult(lastResult);
    } else {
      renderQuestion();
    }
  }

  function formatVocabHeadline(vocab) {
    if (!vocab) return '算出不可（語義正解なし）';
    if (vocab.limit === 'lower') return '500語未満相当';
    if (vocab.limit === 'upper') return '約1万語相当（測定上限）';
    return `約 ${vocab.estimate.toLocaleString()}語`;
  }

  function renderResult(res) {
    quizStage.hidden = true;
    resultStage.hidden = false;

    const modeLabel = res.mode === 'challenge'
      ? `対戦モード · シード: ${res.seed}`
      : '通常診断（適応型 · v2）';
    const timeSec = res.elapsedMs !== null ? ` · ${(res.elapsedMs / 1000).toFixed(1)}秒` : '';
    elResKicker.textContent = `${modeLabel}${timeSec}`;

    elRankBadge.textContent = res.rank;
    elVocabEst.textContent = formatVocabHeadline(res.vocabulary);

    if (res.vocabulary) {
      elResRange.textContent = `${res.vocabulary.label} · モデル内90%幅: ${res.vocabulary.range[0].toLocaleString()}〜${res.vocabulary.range[1].toLocaleString()}語`;
      elResNote.textContent = res.vocabulary.note;
    } else {
      elResRange.textContent = '頻度別の語義問題で正解がなかったため推定語彙数は表示されません。';
      elResNote.textContent = 'もう一度挑戦して語義問題に回答すると推定語彙数が算出されます。';
    }

    elKpiScore.textContent = `${res.score}`;
    elKpiCorrect.textContent = `${res.correct} / ${res.total}`;
    elKpiDev.textContent = res.referenceDeviation ? `${res.referenceDeviation.value}` : '—';

    if (res.nationalDeviation) {
      elNormNote.textContent = `全国偏差値: ${res.nationalDeviation.value}（${res.nationalDeviation.source}）`;
    } else {
      elNormNote.textContent = '※参考偏差値は仮想集団ベースのゲーム用参考値です。全国偏差値は基準データ準備中。';
    }

    // Frequency bands (byLevel)
    elBandBars.innerHTML = res.byLevel.map((row, idx) => {
      const pct = row.total ? Math.round((row.correct / row.total) * 100) : 0;
      return `
        <div class="vc-bar-row">
          <span class="vc-bar-label">${BAND_LABELS[idx]}</span>
          <div class="vc-bar-track"><div class="vc-bar-fill" style="width:${pct}%"></div></div>
          <span class="vc-bar-val">${row.correct} / ${row.total}</span>
        </div>
      `;
    }).join('');

    // 5 skills (bySkill)
    elSkillBars.innerHTML = Object.keys(SKILL_LABELS).map((key) => {
      const row = res.bySkill[key] || { correct: 0, total: 0 };
      const pct = row.total ? Math.round((row.correct / row.total) * 100) : 0;
      return `
        <div class="vc-bar-row">
          <span class="vc-bar-label">${SKILL_LABELS[key]}</span>
          <div class="vc-bar-track"><div class="vc-bar-fill vc-bar-fill--dark" style="width:${pct}%"></div></div>
          <span class="vc-bar-val">${row.correct} / ${row.total}</span>
        </div>
      `;
    }).join('');

    // Review list
    if (!res.review.length) {
      elReviewSub.textContent = '全30問正解です。復習対象はありません。';
      elReviewList.innerHTML = '';
    } else {
      elReviewSub.textContent = `誤答・未回答 ${res.review.length}問（クリック不要でそのまま見返せます）`;
      elReviewList.innerHTML = res.review.map((r) => `
        <div class="vc-review-item">
          <div>
            <span class="vc-review-word">${escapeHtml(r.word)}</span>
            <p class="vc-review-prompt">${formatPrompt(r.prompt)}</p>
          </div>
          <div class="vc-review-ans">
            <span class="vc-review-correct">正解: ${escapeHtml(r.answer)}</span>
            <span class="vc-review-yours">${r.selected ? `あなた: ${escapeHtml(r.selected)}` : '未回答（わからない）'}</span>
          </div>
        </div>
      `).join('');
    }

    resultStage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Events
  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => setMode(tab.dataset.mode));
  });

  seedGenBtn.addEventListener('click', () => {
    seedInput.value = randomSeed();
  });

  startForm.addEventListener('submit', (e) => {
    e.preventDefault();
    startQuiz();
  });

  elChoices.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-choice]');
    if (!btn) return;
    submitAnswer(parseInt(btn.dataset.choice, 10));
  });

  skipBtn.addEventListener('click', () => submitAnswer(null));

  quitBtn.addEventListener('click', () => {
    game = null;
    currentQ = null;
    quizStage.hidden = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  retryBtn.addEventListener('click', () => {
    if (selectedMode === 'challenge') {
      seedInput.value = randomSeed();
    }
    startQuiz();
  });

  shareChallengeBtn.addEventListener('click', async () => {
    const seed = (lastResult && lastResult.mode === 'challenge')
      ? lastResult.seed
      : (seedInput.value.trim() || randomSeed());
    const url = `${window.location.origin}/vocab/?mode=challenge&seed=${encodeURIComponent(seed)}`;
    try {
      await navigator.clipboard.writeText(url);
      shareChallengeBtn.textContent = '対戦URLをコピーしました';
      setTimeout(() => {
        shareChallengeBtn.textContent = '友達に対戦リンクを共有';
      }, 2200);
    } catch (_) {
      window.prompt('このURLを友達に共有してください', url);
    }
  });

  // Keyboard shortcuts during quiz (1-4, 0 for skip)
  document.addEventListener('keydown', (e) => {
    if (quizStage.hidden || !currentQ) return;
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key >= '1' && e.key <= '4') {
      e.preventDefault();
      submitAnswer(parseInt(e.key, 10) - 1);
    } else if (e.key === '0') {
      e.preventDefault();
      submitAnswer(null);
    }
  });

  // Initial URL query check (?mode=challenge&seed=...)
  const params = new URLSearchParams(window.location.search);
  if (params.get('mode') === 'challenge') {
    if (params.get('seed')) seedInput.value = params.get('seed');
    setMode('challenge');
  } else {
    setMode('adaptive');
  }
})();
