(() => {
  const box = document.querySelector('#ip');
  const start = box.querySelector('#start-ip');
  const minutes = [13, 10, 20, 17];
  const letters = 'ABCD';
  const answers = new Map();
  let data, unit, index, deadline, clock, interval, player;
  function add(tag, text, parent = box, style = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    node.className = style;
    parent.append(node);
    return node;
  }
  function button(text, action, parent = box, style = 'btn') {
    const node = add('button', text, parent, style);
    node.onclick = action;
    return node;
  }
  function clear() {
    if (player) {
      player.onended = null;
      player.pause();
      player = null;
    }
    box.replaceChildren();
    box.tabIndex = -1;
    box.focus({preventScroll: true});
    box.scrollIntoView({block: 'start'});
  }
  function remaining() {
    const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    if (!seconds) {
      advance(deadline);
      return false;
    }
    clock.textContent = (unit < 2 ? 'Listening ' : 'Reading ') + (unit % 2 + 1)
      + ' ｜ 残り ' + Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    return true;
  }
  function advance(now) {
    clearInterval(interval);
    if (++unit === 4) return finish();
    deadline = now + minutes[unit] * 60000;
    index = 0;
    interval = setInterval(remaining, 500);
    render();
  }
  function listening(q) {
    if (q.photo) {
      const img = add('img','');
      img.src = '/' + q.photo;
      img.alt = 'Part 1 写真描写問題';
    }
    const audio = player = add('audio','');
    audio.controls = true;
    const info = add('span','');
    info.setAttribute('role','status');
    function play(i) {
      info.textContent = '音声 ' + (i+1) + ' / ' + q.audio.length;
      audio.src = '/' + q.audio[i];
      audio.onended = () => {
        if (i+1 < q.audio.length) play(i+1);
        else info.textContent = '再生終了';
      };
      audio.play().catch(() => {
        info.textContent = '再生できない場合は再生ボタンを押すか、通信を確認してください。';
      });
    }
    button('最初から再生', () => play(0), box, '');
    // The dialogue is shared by three questions. Replay remains available.
    const samePassage = data.units[unit][index - 1]?.audioId === q.audioId;
    play(samePassage ? q.audio.length - 1 : 0);
  }
  function render() {
    clear();
    const questions = data.units[unit];
    const q = questions[index];
    clock = add('div', '', box, 'clock');
    if (!remaining()) return;
    add('strong', 'Part ' + q.part + '　問 ' + (index+1) + ' / ' + questions.length);
    if (q.audio) listening(q);
    if (q.passageId) add('div', data.passages[q.passageId], box, 'passage').lang = 'en';
    add('strong', q.text).lang = 'en';
    const choices = q.choices.map((text,i) => {
      const option = button(letters[i] + (q.part <= 2 ? '' : '. ' + text), () => {
        if (!remaining()) return;
        answers.set(q.id,i);
        choices.forEach((item,j) => item.setAttribute('aria-pressed', i === j));
      },box,'choice');
      option.setAttribute('aria-pressed', answers.get(q.id) === i);
      return option;
    });
    const controls = add('div','',box,'controls');
    if (index) button('前へ', () => { index--; render(); }, controls, '');
    if (index < questions.length-1) {
      button('次の問題へ', () => { index++; render(); }, controls);
    } else {
      button(unit === 3 ? '採点する' : '次のUnitへ', () => {
        const n = questions.filter(x => !answers.has(x.id)).length;
        if (confirm('このUnitは未回答' + n + '問です。確定すると戻れません。') && remaining()) advance(Date.now());
      }, controls);
    }
    const missing = questions.findIndex(x => !answers.has(x.id));
    if (missing >= 0) button('最初の未回答に移動', () => {
      const next = questions.findIndex(x => !answers.has(x.id));
      if (next >= 0) { index = next; render(); }
    },controls,'');
    button('途中で終了', () => {
      if (confirm('残りは未回答として採点しますか？')) finish();
    },controls,'');
  }
  function finish() {
    clearInterval(interval);
    clear();
    const all = data.units.flat();
    const correct = q => answers.get(q.id) === q.answer;
    add('h3','正解 ' + all.filter(correct).length + ' / 90問');
    add('strong', '回答済み ' + answers.size + '問 ｜ 未回答 ' + (90 - answers.size) + '問');
    for (let i=1;i<=7;i++) {
      const rows = all.filter(q => q.part === i);
      add('div', 'Part ' + i + '　' + rows.filter(correct).length + ' / ' + rows.length);
    }
    button('もう一度解く', ready);
    add('h3','問題ごとの解説');
    all.forEach((q,i) => {
      const detail = add('details','');
      const result = correct(q) ? '正解' : answers.has(q.id) ? '不正解' : '未回答';
      add('summary', '問' + (i+1) + '　Part ' + q.part + '　' + result, detail);
      if (q.photo) add('img','',detail).src = '/' + q.photo;
      if (q.audioId || q.passageId) add('p',data.transcripts[q.audioId] || data.passages[q.passageId],detail,'passage');
      add('p',q.text,detail);
      add('p','解答 ' + (letters[answers.get(q.id)] || '—') + ' ／ 正解 ' + letters[q.answer] + '. ' + q.choices[q.answer],detail);
      add('p',q.explanation,detail);
    });
  }
  function ready() {
    clear();
    answers.clear();
    unit = -1;
    add('p','開始すると写真問題の音声が流れます。各Unitの終了後は前のUnitに戻れません。');
    button('Listeningを開始', () => advance(Date.now()));
  }
  start.onclick = async () => {
    start.disabled = true;
    box.querySelector('span').textContent = '準備中…';
    try {
      const response = await fetch('/toeic-ip-mock/questions.json');
      if (!response.ok) throw new Error();
      data = await response.json();
      ready();
    } catch {
      start.disabled = false;
      box.querySelector('span').textContent = '読み込みに失敗しました。通信を確認して再試行してください。';
    }
  };
})();
