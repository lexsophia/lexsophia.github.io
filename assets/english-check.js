(() => {
  const box = document.getElementById('english-check');
  const mode = box.dataset.mode;
  const reading = mode === 'reading';
  const listening = mode === 'listening';
  const bank = englishChecks[mode];
  const draft = DiagnosticKit.checkpoint(mode);
  const startScreen = box.innerHTML;
  let passage, questions, started, elapsed, answers, timer;
  const $ = selector => box.querySelector(selector);
  const words = item => item.text.trim().split(/\s+/).length;
  const audioUrl = item => '/' + practiceClips[item.clip].clip;
  const paragraphs = () => passage.text.split('\n\n').map(p => '<p lang="en">' + p + '</p>').join('');

  // Markup is built from the local question bank and numeric measurements only.
  function show(content) {
    clearInterval(timer);
    box.querySelectorAll('audio').forEach(a => a.pause());
    box.innerHTML = content;
    box.focus({ preventScroll: true });
    box.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  function start() {
    answers = [];
    if (!reading) {
      questions = bank;
      ask();
      return;
    }
    passage = bank[$('select').selectedIndex];
    questions = passage.questions;
    show(`<div class="ec-bar"><strong>${words(passage)} words</strong><span role="timer">0:00</span></div>
      <div class="ec-text">${paragraphs()}</div>
      <button class="btn" id="finish">読み終えた・計測を止める</button>`);
    started = performance.now();
    timer = setInterval(() => {
      const sec = Math.floor((performance.now() - started) / 1000);
      $('[role=timer]').textContent = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
    }, 250);
    $('#finish').onclick = () => {
      elapsed = performance.now() - started;
      if (elapsed < 1000) return;
      ask();
    };
    $('#finish').disabled = true;
    const finish = $('#finish');
    setTimeout(() => { finish.disabled = false; }, 1000);
  }

  function ask() {
    const saved = draft.save({answers, elapsed, passageIndex:reading ? bank.indexOf(passage) : 0});
    const i = answers.length;
    const item = questions[i];
    const choices = [...item.choices];
    for (let n = choices.length - 1; n > 0; n--) {
      const j = Math.floor(Math.random() * (n + 1));
      [choices[n], choices[j]] = [choices[j], choices[n]];
    }
    show(`<div class="ec-bar"><strong>${reading ? '内容確認' : item.skill}</strong> ${i + 1} / ${questions.length}</div>
      <progress aria-label="現在の問題番号" value="${i + 1}" max="${questions.length}"></progress>
      <h2 ${mode === 'grammar' ? 'lang="en"' : ''}>${item.prompt}</h2>
      ${listening ? '<button id="play" class="btn">▶ 音声を再生</button><audio></audio><p role="status"></p>' : ''}
      <div class="ec-options">${choices.map((s,j) => `<button ${listening ? 'disabled' : ''}><b>${'ABC'[j]}</b>${s}</button>`).join('')}</div>
      ${listening ? '<button class="ec-skip">聞き取れなかった</button>' : ''}`);
    if (!saved) box.insertAdjacentHTML('beforeend','<p>この端末では途中保存できません。</p>');
    const submit = choice => {
      answers.push(choice);
      if (answers.length === questions.length) result();
      else ask();
    };
    const buttons = box.querySelectorAll('.ec-options button');
    buttons.forEach((b,j) => b.onclick = () => submit(choices[j]));
    if (!listening) return;
    const audio = $('audio'), play = $('#play'), status = $('[role=status]');
    $('.ec-skip').onclick = () => submit(null);
    const failed = () => {
      play.textContent = '再生を再試行';
      status.textContent = '音声を再生できません。通信と音量を確認し、再試行してください。スキップは不正解になります。';
    };
    audio.onerror = failed;
    audio.onplaying = () => {
      play.textContent = 'Ⅱ 一時停止';
      buttons.forEach(b => b.disabled = false);
    };
    audio.onpause = () => { play.textContent = audio.ended ? '▶ もう一度聞く' : '▶ 続きから聞く'; };
    audio.onended = () => { play.textContent = '▶ もう一度聞く'; };
    play.onclick = () => {
      if (!audio.paused) return audio.pause();
      status.textContent = '';
      if (!audio.src || audio.error) audio.src = audioUrl(item);
      audio.play().catch(e => { if (e.name !== 'AbortError') failed(); });
    };
  }

  function result() {
    draft.clear();
    const correct = questions.filter((q,i) => answers[i] === q.answer);
    const score = correct.length + ' / ' + questions.length;
    const skills = [...new Set(questions.map(q => q.skill))];
    const wpm = reading ? Math.round(words(passage) * 60000 / elapsed) : 0;
    const stats = skills.map(skill => {
      const count = list => list.filter(q => q.skill === skill).length;
      return `<p class="ec-bar">${skill}<strong>${count(correct)} / ${count(questions)}</strong></p>`;
    }).join('');
    const review = questions.map((q,i) => {
      const clip = listening && practiceClips[q.clip];
      const transcript = clip && [clip.before,clip.answer,clip.after].join(' ').replace(/ +([?.!,])/g,'$1');
      return `<details ${answers[i] === q.answer ? '' : 'open'}>
        <summary>${i+1}. ${answers[i] === q.answer ? '正解' : '要復習'}　${q.prompt}</summary>
        ${clip ? `<audio controls preload="none" src="${audioUrl(q)}"></audio><p lang="en">${transcript}</p><p>${clip.ja}</p>` : ''}
        <p>あなたの回答　${answers[i] ?? '未回答'}<br><strong>正解　${q.answer}</strong></p><p>${q.tip}</p>
      </details>`;
    }).join('');
    const suggestions = {
      '質問の意図': '最初の疑問詞を聞き取り、時間・理由・依頼のどれを答えるか考えましょう。',
      '会話の要点': '話し手が困っていることと、それを解決する提案を一つずつメモしましょう。',
      '数字と条件': '数字の横に「人数」「時刻」などの単位を添えて聞き直しましょう。',
      '動詞・時制': '主語と時を表す語を先に見つけ、出来事の順番を整理しましょう。',
      '語形・比較': '空欄の前後から、必要な品詞や比較の形を絞りましょう。',
      '前置詞・接続詞': '空欄の後ろが名詞句か、主語と動詞のある節かを確かめましょう。',
      '文の構造': '文を意味のまとまりで区切り、動詞と主語の関係を確認しましょう。'
    };
    let message = '全問正解です。解説で根拠も確かめましょう。';
    if (correct.length < questions.length) {
      if (reading) {
        message = '本文に戻り、答えの根拠となる一文を探してみましょう。';
      } else {
        // Each skill has three questions. In a tie, start with the first skill in the quiz.
        const hits = skill => correct.filter(q => q.skill === skill).length;
        const first = skills.reduce((a,b) => hits(a) <= hits(b) ? a : b);
        message = 'まずは「' + first + '」から。' + suggestions[first];
      }
    }
    show(`<h2>今回の結果</h2>
      <div class="ec-score">${reading ? wpm + ' WPM' : score + ' 問'}</div>
      ${reading ? `<p>${passage.title}・${words(passage)}語・${(elapsed/1000).toFixed(1)}秒<br>内容理解　<strong>${score} 問正解</strong></p>` : stats}
      <p>${message}</p>
      <button class="btn" id="retry">${reading ? '別の英文を選ぶ' : 'もう一度診断する'}</button>
      <button class="btn alt" id="copy">結果をコピー</button><p role="status"></p>
      <h3>答えと解説</h3>${reading ? '<details><summary>英文を読み返す</summary>'+paragraphs()+'</details>' : ''}${review}`);
    const slot = document.createElement('div');
    $('#copy').before(slot);
    DiagnosticKit.card(slot,document.querySelector('h1').textContent,reading ? wpm+' WPM' : score,
      reading ? '内容理解 '+score+' 問正解' : '正解数 / 全問題数');
    $('#copy').onclick = async () => {
      const status = $('#copy + [role=status]');
      const text = document.querySelector('h1').textContent + '｜' + (reading ? wpm+' WPM・内容理解 ' : '') + score + ' 問正解｜LexSophia ' + document.querySelector('link[rel=canonical]').href;
      try {
        await navigator.clipboard.writeText(text);
        status.textContent = '結果とURLをコピーしました。';
      } catch { status.textContent = text; }
    };
    $('#retry').onclick = () => {
      show(startScreen);
      init();
      if (reading) $('select').selectedIndex = (bank.indexOf(passage)+1) % bank.length;
    };
  }

  function init() {
    if (reading) bank.forEach(item => $('select').add(new Option(item.title+'（'+words(item)+'語）')));
    $('#begin').disabled = false;
    $('#begin').onclick = start;
    const saved = draft.load();
    const list = reading ? bank[saved?.passageIndex]?.questions : bank;
    const resume = Array.isArray(list) && Array.isArray(saved?.answers) &&
      saved.answers.length < list.length &&
      (!reading || (Number.isInteger(saved.passageIndex) && Number.isFinite(saved.elapsed) && saved.elapsed>=1000)) &&
      saved.answers.every((answer,i)=>(listening && answer===null) || list[i].choices.includes(answer));
    box.insertAdjacentHTML('beforeend','<p>回答中はこのブラウザに自動保存します。'+(reading?'読解の計測中は保存されません。':'')+'</p>');
    if (resume) {
      $('#begin').textContent = '続きから再開（'+saved.answers.length+'問回答済み）';
      if (reading) {
        $('select').selectedIndex = saved.passageIndex;
        $('select').disabled = true;
      }
      $('#begin').onclick = () => {
        answers = saved.answers;
        questions = list;
        if (reading) {
          elapsed = saved.elapsed;
          passage = bank[saved.passageIndex];
        }
        ask();
      };
      box.insertAdjacentHTML('beforeend','<button class="btn alt" id="discard">途中の記録を削除</button>');
      $('#discard').onclick = () => {
        if (!confirm('途中の回答を削除しますか？')) return;
        draft.clear();
        show(startScreen);
        init();
      };
    }
  }
  init();
})();
