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
    $('autosave').hidden = selectedMode !== 'adaptive';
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
    inviteNotice();
  }

  const $ = id => document.getElementById('vc-'+id);
  const records = VocabRecords;
  const invitation = records.parseInvite(vocabInvite, VocabEngine.version);
  const track = (event, fields) => window.trackLearning?.('vocab_'+event, fields);
  let mode, deadline, timer, opponent, remaining;
  const dayNow = () => records.today();
  let firstAnswer, queued = false;
  function notice(title, message, retry, misses = []) {
    $('notice-title').textContent = title;
    $('notice-text').textContent = message;
    $('missed').innerHTML = misses.map(r=>'<p>'+formatPrompt(r.prompt)+' → <strong>'+escapeHtml(r.answer)+'</strong></p>').join('');
    $('again').hidden = !retry;
    $('again').onclick = retry;
    $('notice').hidden = false;
    $('notice').focus({preventScroll:true});
    $('notice').scrollIntoView({block:'start'});
  }
  $('top').onclick = () => { $('notice').hidden=true; window.scrollTo(0,0); };
  $('due').onclick = () => startQuiz('review',true);
  const draft = DiagnosticKit.checkpoint('vocab-' + VocabEngine.version);
  let session;
  function loadDraft() {
    const saved = draft.load();
    if (typeof saved?.seed !== 'string' || !saved.seed || saved.seed.length>40 ||
        !Array.isArray(saved.turns) || !saved.turns.length || saved.turns.length>=VocabEngine.length ||
        !saved.turns.every(t=>Array.isArray(t) && t.length===2 &&
          [null,0,1,2,3].includes(t[0]) && Number.isSafeInteger(t[1]) && t[1]>=0)) return null;
    return saved;
  }
  function updateResume() {
    const saved = loadDraft();
    $('resume').hidden = !saved;
    $('resume').textContent = saved ? '続きから再開（'+saved.turns.length+'問回答済み）' : '';
  }
  $('resume').onclick = () => startQuiz('adaptive',false,true);
  updateResume();
  function startQuiz(kind = selectedMode, fromQueue = false, resume = false) {
    if (!quizStage.hidden) return;
    if (kind === 'adaptive') {
      const saved = loadDraft();
      if (saved && !resume && !confirm('途中の記録を削除して最初から始めますか？')) return;
      if (!resume) draft.clear();
      session = resume && saved ? saved : {seed:String(Math.random()),turns:[]};
    }
    queued = fromQueue;
    firstAnswer = false;
    $('notice').hidden = true;
    mode = kind;
    const seed = seedInput.value.trim() || randomSeed();
    if (kind === 'challenge') {
      seedInput.value = seed;
      inviteNotice();
    }
    if (kind === 'daily') game = VocabEngine.practice({day:dayNow()});
    else if (kind === 'review') {
      const items = queued ? records.due(records.read()) : remaining;
      game = VocabEngine.practice({ids:items.map(r=>r.id)});
      if (!game.length) { game = null; renderHistory(); return; }
    }
    else if (kind === 'adaptive') {
      // Reconstruct the adaptive difficulty and option order using the original seed.
      game = VocabEngine.create({mode,seed:session.seed});
      for (const [choice,ms] of session.turns) {
        game.answer(game.next().turn,choice,ms);
        if (choice !== null) firstAnswer = true;
      }
    } else game = VocabEngine.create({mode,seed});
    opponent = kind === 'challenge' && invitation?.seed === seed ? invitation.opponent : null;
    if (kind === 'review') track('review', {mode:queued ? 'review' : lastResult.mode});
    else {
      if (!resume) track('start', {mode});
      if (kind === 'challenge') track('challenge_start', {mode});
    }
    resultStage.hidden = true;
    quizStage.hidden = false;
    startForm.inert = true;
    $('due').disabled = $('day-start').disabled = true;
    $('clock').hidden = kind !== 'daily';
    document.querySelector('.vc-skip-hint').hidden = !!game.length;
    renderQuestion();
    quizStage.scrollIntoView({block:'start', behavior:'instant'});
    if (kind === 'daily') {
      deadline = Date.now()+60000;
      timer = setInterval(tick, 200);
      tick();
    }
  }
  function tick() {
    if (!game || mode !== 'daily') return;
    const seconds = Math.ceil((deadline-Date.now())/1000);
    $('clock').textContent = '残り '+Math.max(0,seconds)+'秒';
    if (seconds <= 0) {
      while (!game.answer(currentQ.turn, null)) currentQ = game.next();
      finish(true);
    }
  }
  document.addEventListener('visibilitychange', tick);
  function stop() {
    clearInterval(timer);
    currentQ = game = null;
    quizStage.hidden = true;
    startForm.inert = false;
    updateResume();
    $('due').disabled = $('day-start').disabled = false;
  }
  function finish(timeout = false) {
    const res = game.result();
    if (mode === 'adaptive') draft.clear();
    stop();
    if (mode === 'review') {
      const saved = records.record(res);
      renderHistory();
      if (queued) {
        const more = records.due(records.read()).length;
        notice('復習 '+res.correct+' / '+res.total+'問正解',saved ?
          '2回連続で正解した単語は卒業です。残った単語は翌日にもう一度出題します。' :
          '記録を保存できませんでした。', more && saved ? () => startQuiz('review',true) : null, res.review);
        $('again').textContent = '次の'+more+'問を復習';
        return;
      }
      remaining = res.review;
      resultStage.hidden = false;
      $('review-btn').hidden = !remaining.length;
      $('review-btn').textContent = '残り'+remaining.length+'問を解き直す';
      $('review-status').textContent = '復習 '+res.correct+' / '+res.total+'問正解。'+(remaining.length ? '間違えた問題だけ再挑戦できます。' : 'すべて解き直せました！');
      if (!saved) $('review-status').textContent += ' この端末には保存できませんでした。';
      $('review-status').scrollIntoView({block:'center'});
      return;
    }
    track('result',{mode});
    if (timeout) track('timeout',{mode});
    if (!records.eligible(res)) {
      const daily = mode === 'daily';
      notice((timeout ? '時間終了・' : '')+'回答が不足しています',
        (daily ? '選択肢への回答は'+records.answered(res)+'問、正解は'+res.correct+'問です。5問以上回答すると連続記録に反映されます。' :
          '全問スキップのため採点できませんでした。')+' 今回は記録していません。',
        () => { track('retry',{mode:res.mode}); startQuiz(res.mode); }, daily ? res.review : []);
      $('again').textContent = 'もう一度挑戦';
      return;
    }
    track('complete',{mode});
    if (mode === 'daily') track('daily_complete',{mode});
    remaining = res.review;
    lastResult = res;
    const prior = records.read().runs.filter(r=>r.mode===mode);
    const stored = records.record(res);
    renderResult(res, timeout);
    decorate(res, prior, stored);
    renderHistory();
    resultStage.scrollIntoView({block:'start',behavior:'instant'});
  }

  function renderQuestion() {
    currentQ = game.next();
    if (!currentQ) return;
    questionStartedAt = performance.now();

    elTurn.textContent = `Q ${currentQ.turn} / ${(game.length || VocabEngine.length)}`;
    elSkill.textContent = SKILL_LABELS[currentQ.skill] || currentQ.skill;
    elProgress.style.width = `${Math.round(((currentQ.turn - 1) / (game.length || VocabEngine.length)) * 100)}%`;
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
    if (mode === 'daily' && Date.now() >= deadline) return tick();
    if (choiceIdx !== null && !firstAnswer && mode !== 'review') {
      firstAnswer = true;
      track('first_answer',{mode});
    }
    const elapsed = Math.max(0, Math.round(performance.now() - questionStartedAt));
    const finished = game.answer(currentQ.turn, choiceIdx, elapsed);
    if (mode === 'adaptive' && !finished) {
      session.turns.push([choiceIdx,elapsed]);
      if (!draft.save(session)) $('autosave').querySelector('p').textContent='この端末では途中保存できません。';
    }
    if (!game.length && [10,20].includes(currentQ.turn)) track('progress',{mode,milestone:currentQ.turn});
    if (finished) {
      elProgress.style.width = '100%';
      finish();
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

  function renderResult(res, timeout) {
    resultStage.hidden = false;
    if (res.mode === 'daily') {
      elResKicker.textContent = res.day+' ・ 60秒'+(timeout ? ' ・ 時間終了' : '');
      elVocabEst.textContent = res.correct+' / 10問正解';
      elResRange.textContent = '日本時間の午前0時に更新';
      elResNote.textContent = '未回答も復習できます。';
      elNormNote.textContent = '語彙数とランクは30問診断で確認できます。';
    } else {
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
    }

    // Review list
    if (!res.review.length) {
      elReviewSub.textContent = '全問正解です。復習対象はありません。';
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


  }

  function decorate(res, prior, stored) {
    const daily = res.mode === 'daily';
    const challenge = res.mode === 'challenge';
    const [title,accent,owl] = daily ? ['今日のチャレンジ','#9af5d5','blue'] : records.ranks[res.rank];
    $('summary').style.setProperty('--accent',accent);
    $('owl').src = '/img/owl-'+owl+'.png';
    $('title').textContent = title;
    $('rank-info').hidden = daily;
    if (!daily) {
      const levels = Object.entries(VocabEngine.thresholds);
      const next = levels.find(([,min])=>min>res.score);
      $('goal').textContent = next ? '次のランク '+next[0]+' まであと'+(next[1]-res.score)+'点' : '最高ランク達成！';
      $('scale').textContent = levels.map(([key,min],i)=>key+' '+min+'〜'+((levels[i+1]?.[1] ?? 101)-1)+'点').join(' ／ ');
      if (records.answered(res)<15) elResNote.textContent += ' 回答数が半分未満のため、結果は参考程度にご覧ください。';
    }
    $('stats').hidden = daily;
    $('highlights').textContent = '';
    if (!daily) {
      const rows = Object.entries(res.bySkill).filter(([,r])=>r.total);
      rows.sort(([,a],[,b])=>b.correct/b.total - a.correct/a.total);
      const [strong, a] = rows[0], [weak, b] = rows.at(-1);
      if (a.correct/a.total > b.correct/b.total) {
        $('highlights').textContent = '今回の得意　'+SKILL_LABELS[strong]+' '+a.correct+'/'+a.total+
          '　｜　復習候補　'+SKILL_LABELS[weak]+' '+b.correct+'/'+b.total;
      }
    }
    elRankBadge.hidden = daily;
    document.querySelector('.vc-breakdown').hidden = daily;
    $('review-btn').hidden = !remaining.length;
    $('review-btn').textContent = '間違いだけ解き直す';
    $('review-status').textContent = '';
    retryBtn.textContent = daily ? '今日の10問に挑戦' : challenge ? '同じ30問で再戦' : 'もう一度診断する';
    const previous = prior.at(-1);
    const best = stored && prior.length && res.score > Math.max(...prior.map(r=>r.score));
    const delta = previous?.estimate != null && res.vocabulary ? res.vocabulary.estimate-previous.estimate : null;
    $('best').textContent = !stored ? 'この端末には記録を保存できません。' :
      daily ? records.streak(records.read().daily)+'日連続で挑戦中' :
      (best ? '自己ベスト更新！ ' : '') + (delta === null ? '' : '前回の推定値から '+(delta>0?'+':'')+delta.toLocaleString()+'語（目安）');
    $('best').classList.toggle('vc-new',!!best);
    $('duel').hidden = !opponent;
    if (opponent) {
      const outcome = VocabEngine.compare(res,opponent);
      const rows = [['正答数',r=>r.correct+' / 30'],['推定語彙数',r=>formatVocabHeadline(r.vocabulary)],
        ['ランク',r=>r.rank],['解答時間',r=>(r.elapsedMs/1000).toFixed(3)+'秒']];
      $('duel').innerHTML = '<h2>'+(outcome>0?'あなたの勝利！':outcome<0?'友達の勝利！':'引き分け')+'</h2>'+
        '<table><thead><tr><th>対戦結果</th><th>あなた</th><th>友達</th></tr></thead><tbody>'+
        rows.map(([label,get])=>'<tr><th>'+label+'</th><td>'+get(res)+'</td><td>'+get(opponent)+'</td></tr>').join('')+
        '</tbody></table><p>正答数が同じ場合は解答時間で比較し、1秒未満の差は引き分けです。共有リンクの記録は自己申告です。</p>';
    }
    $('include').checked = false;
    $('consent').textContent = daily ? '投稿文に今日の正答数を含める' :
      challenge ? '対戦リンクに正答数・ランク・推定語彙数・解答時間を含める（リンクを知る全員に公開）' :
      '投稿文に推定語彙数・ランク・正答数を含める';
    $('duel-start').hidden = daily || challenge;
    $('share-note').textContent = challenge ? '同じ30問に招待できます。合言葉も共有されます。' :
      daily ? '日本時間の午前0時に問題が変わります。' :
      '通常診断は回答ごとに出題が変わります。同じ問題で比べるには、対戦モードで挑戦しましょう。';
    $('share').querySelector('h2').textContent = challenge ? '友達と同じ30問で対戦' : daily ? '今日の10問をシェア' : '診断をシェア';
    shareChallengeBtn.textContent = challenge ? '対戦リンクをコピー' : 'リンクをコピー';
    $('images').open = false;
    $('share-status').textContent = '';
    $('preview').hidden = true;
    $('include').onchange = () => {
      if (!challenge) shareChallengeBtn.textContent = $('include').checked ? '投稿文とリンクをコピー' : 'リンクをコピー';
    };
  }

  function renderWordList() {
    if (!$('word-list').open) return;
    const items = new Map(VocabBank.map(item=>[item.id,item]));
    const words = records.read().words.sort((a,b)=>a.hits-b.hits);
    $('word-rows').innerHTML = words.map(w=>{
      const item = items.get(w.id);
      if (!item) return '';
      const label = w.hits===2 ? '習得済み' : (w.due<=dayNow() ? '復習できます' : w.due.slice(5)+'から')+' ・ '+w.hits+'/2';
      return '<li><strong>'+escapeHtml(item.word)+'</strong>　'+escapeHtml(item.key)+'<br><small>'+label+'</small></li>';
    }).join('');
  }
  $('word-list').addEventListener('toggle',renderWordList);
  function renderHistory() {
    const data = records.read();
    const {daily,runs,words} = data;
    const mastered = words.filter(w=>w.hits===2).length;
    const due = records.due(data).length;
    $('word-list').hidden = $('words').hidden = !words.length;
    if (words.length) renderWordList();
    else $('word-rows').replaceChildren();
    $('word-count').textContent = '復習待ち '+(words.length-mastered)+'問・習得済み '+mastered+'問（2回連続正解で卒業）';
    $('due').disabled = !due || !quizStage.hidden;
    $('due').textContent = due ? '今日の復習 '+due+'問' : '本日の復習なし';
    const day = dayNow();
    const done = daily.find(d=>d.day===day);
    $('day-info').textContent = day.slice(5).replace('-','/')+' ・ 全員共通10問 ・ '+records.streak(daily)+'日連続'+
      (done ? ' ・ 今日の最高 '+done.correct+'/10' : '');
    $('history').hidden = !runs.length && !daily.length && !words.length;
    $('log').innerHTML = daily.length ? '<p>毎日10問の自己ベスト　'+Math.max(...daily.map(d=>d.correct))+' / 10問</p>' : '';
    for (const kind of ['adaptive','challenge']) {
      const list = runs.filter(r=>r.mode===kind);
      if (!list.length) continue;
      const recent = list.slice(-10);
      const best = Math.max(...list.map(r=>r.score));
      const latest = recent.at(-1);
      const window5 = recent.slice(-5);
      const mean = Math.round(window5.reduce((total,r)=>total+r.score,0)/window5.length*10)/10;
      const diff = n => (n>0?'+':'')+n;
      function chart(label,get,ceiling,color) {
        const values = recent.map(get);
        if (!values.some(v=>v!=null)) return '';
        const points = values.map((v,i)=>v==null ? null : [10+280*i/Math.max(1,recent.length-1),90-v/ceiling*80]);
        const marks = points.map((p,i)=>{
          if (!p) return '';
          const prev = points[i-1];
          return (prev?'<line x1="'+prev[0]+'" y1="'+prev[1]+'" x2="'+p[0]+'" y2="'+p[1]+'" stroke="'+color+'" stroke-width="2"/>':'')+
            '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="'+color+'"/>';
        }).join('');
        return '<figure><figcaption>'+label+'</figcaption><svg viewBox="0 0 300 100" role="img" aria-label="'+label+' '+values.map(v=>v??'記録なし').join('、')+
          '"><path d="M10 10h280M10 50h280M10 90h280" stroke="#ddd"/>'+marks+'</svg></figure>';
      }
      const trends = Object.entries(SKILL_LABELS).map(([key,label])=>{
        const samples = list.map(r=>r.bySkill[key]).filter(Boolean);
        if (!samples.length) return '';
        const pct = r=>Math.round(r.correct/r.total*100);
        const now = pct(samples.at(-1));
        return '<li>'+label+'　'+now+'%'+(samples.length>1?'（記録開始時比 '+diff(now-pct(samples[0]))+'pt）':'')+'</li>';
      }).join('');
      $('log').insertAdjacentHTML('beforeend','<h3>'+(kind==='adaptive'?'通常診断':'友達対戦')+'　最高 '+best+' / 100点</h3>'+
        '<p>直近'+window5.length+'回平均 '+mean+'点 ・ 初回比 '+diff(latest.score-list[0].score)+'点 ・ 最高まであと'+(best-latest.score)+'点</p>'+
        '<p>直近'+recent.length+'回を古い順に表示。推定値には誤差があります。未記録の項目は空白です。</p>'+
        '<div class="vc-charts">'+chart('総合スコア（0〜100点）',r=>r.score,100,'#6741d9')+
        chart('推定語彙数（0〜1万語）',r=>r.estimate,10000,'#00836b')+
        chart('正答率（0〜100%）',r=>r.correct==null?null:Math.round(r.correct/30*100),100,'#2463bb')+'</div>'+
        (trends?'<details><summary>分野別の正答率と変化</summary><ul>'+trends+'</ul></details>':'')+
        '<table><thead><tr><th>日付</th><th>スコア</th><th>推定語彙数</th><th>ランク</th></tr></thead><tbody>'+
        recent.map(r=>'<tr><td>'+r.day.slice(5)+'</td><td>'+r.score+'</td><td>'+(r.estimate===null?'—':r.estimate===0?'500語未満':r.estimate.toLocaleString()+'語')+'</td><td>'+escapeHtml(r.rank)+'</td></tr>').join('')+'</tbody></table>');
    }
  }
  $('clear').onclick = () => {
    if (!confirm('この端末の英単語力診断と毎日10問・苦手単語帳の記録を削除しますか？')) return;
    try { records.clear(); renderHistory(); $('best').textContent = ''; } catch { alert('削除できませんでした。'); }
  };
  $('day-start').onclick = () => startQuiz('daily');
  $('review-btn').onclick = () => startQuiz('review');
  $('duel-start').onclick = () => { seedInput.value = randomSeed(); setMode('challenge'); startQuiz(); };
  renderHistory();
  let visibleDay = dayNow();
  function refreshDay() {
    if (visibleDay === dayNow()) return;
    visibleDay = dayNow();
    renderHistory();
  }
  function scheduleMidnight() {
    refreshDay();
    const tomorrow = Date.parse(dayNow()+'T00:00:00+09:00')+86400000;
    setTimeout(scheduleMidnight, Math.max(100, tomorrow-Date.now()));
  }
  scheduleMidnight();
  document.addEventListener('visibilitychange', refreshDay);
  window.addEventListener('storage', e => { if (e.key === records.key || !e.key) renderHistory(); });

  // Events
  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => setMode(tab.dataset.mode));
  });

  seedGenBtn.addEventListener('click', () => {
    seedInput.value = randomSeed();
    inviteNotice();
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
    if (mode !== 'review') track('abandon',{mode});
    stop();
    renderHistory();
    if (mode === 'review' && !queued) {
      resultStage.hidden = false;
      resultStage.scrollIntoView();
    } else window.scrollTo({top:0,behavior:'smooth'});
  });
  retryBtn.addEventListener('click', () => {
    const {mode, seed} = lastResult;
    track('retry',{mode});
    if (mode === 'challenge') seedInput.value = seed;
    startQuiz(mode);
  });

  function shareContent(result) {
    const include = $('include').checked;
    const daily = result.mode === 'daily';
    const duel = result.mode === 'challenge';
    const url = duel ? records.challengeURL(result,include) : 'https://mylexsophia.com/vocab/'+(daily?'#vc-daily':'');
    const intro = daily ? result.day+' 英単語10問チャレンジ' : 'LexSophia 英単語力診断';
    const stats = include ? (daily ? '' : ' '+formatVocabHeadline(result.vocabulary)+'・ランク'+result.rank)+' '+result.correct+'/'+result.total+'問正解' : '';
    return {url,text:intro+stats+'\n'+(duel?'同じ30問で対戦しよう！':daily?'60秒で何問解ける？':'あなたは何語知ってる？')+' #英単語力診断 #LexSophia'};
  }
  document.querySelectorAll('[data-share]').forEach(btn => {
    btn.onclick = async () => {
      const {url,text} = shareContent(lastResult);
      const method = btn.dataset.share;
      const mode = lastResult.mode;
      const message = $('share-status');
      message.textContent = '';
      try {
        if (method === 'copy') {
          await navigator.clipboard.writeText(mode !== 'challenge' && $('include').checked ? text+'\n'+url : url);
          message.textContent = 'リンクをコピーしました。';
        } else if (method === 'native') {
          if (!navigator.share) return window.prompt('共有したい内容をコピーしてください',text+'\n'+url);
          await navigator.share({text,url});
        } else {
          const target = method === 'x' ? 'https://twitter.com/intent/tweet?'+new URLSearchParams({url,text}) :
            'https://line.me/R/msg/text/?'+encodeURIComponent(text+'\n'+url);
          window.open(target,'_blank','noopener,noreferrer');
        }
        track('share',{mode,method});
      } catch (err) {
        if (err.name !== 'AbortError') window.prompt('リンクをコピーしてください',url);
      }
    };
  });
  let previewURL;
  document.querySelectorAll('[data-image]').forEach(btn => {
    btn.onclick = async () => {
      const method = btn.dataset.image;
      const res = lastResult;
      const status = $('share-status');
      status.textContent = '画像を作成中…';
      try {
        const blob = await VocabCards.draw(method,res,formatVocabHeadline(res.vocabulary));
        if (res !== lastResult) return;
        if (previewURL) URL.revokeObjectURL(previewURL);
        previewURL = URL.createObjectURL(blob);
        $('preview').src = previewURL;
        $('preview').hidden = false;
        const link = document.createElement('a');
        link.href = previewURL;
        link.download = 'LexSophia-'+method+'.png';
        document.body.append(link);
        link.click();
        link.remove();
        track('image_save',{method,mode:res.mode});
        status.textContent = '保存できない場合は、画像を長押しして保存してください。';
      } catch { status.textContent = '画像を作成できませんでした。通信状態を確認し、もう一度お試しください。'; }
    };
  });


  // Keyboard shortcuts during quiz (1-4, 0 for skip)
  document.addEventListener('keydown', (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || quizStage.hidden || !currentQ) return;
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key >= '1' && e.key <= '4') {
      e.preventDefault();
      submitAnswer(parseInt(e.key, 10) - 1);
    } else if (e.key === '0') {
      e.preventDefault();
      submitAnswer(null);
    }
  });

  if (invitation) {
    seedInput.value = invitation.seed;
    setMode('challenge');
  } else {
    setMode('adaptive');
  }
  function inviteNotice() {
    $('invite').hidden = !vocabInvite;
    $('invite').textContent = !invitation ? 'この対戦リンクは無効か、バージョンが異なります。' :
      seedInput.value.trim() === invitation.seed && selectedMode === 'challenge' ?
        (invitation.opponent ? '友達からの挑戦です。終了後に記録を比べます。' : '友達と同じ30問に挑戦できます。') :
        '対戦相手との比較は元の合言葉でのみ有効です。';
  }
  seedInput.addEventListener('input',inviteNotice);
})();
