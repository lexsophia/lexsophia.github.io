(() => {
  const page = document.body.dataset.page;
  const el = id => document.getElementById(id);

  if (page === 'workday') {
    const buttons = document.querySelectorAll('[data-time]');
    buttons.forEach(button => button.addEventListener('click', () => {
      for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
      for (const plan of document.querySelectorAll('[data-plan]')) {
        plan.hidden = plan.dataset.plan !== button.dataset.time;
      }
    }));
    return;
  }

  if (page === 'review') {
    const start = el('start');
    const now = new Date();
    // Use local today, then UTC day arithmetic for date-only values across DST.
    start.valueAsDate = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    const day = 86400000;
    const format = new Intl.DateTimeFormat('ja-JP', {
      timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric', weekday: 'short'
    });
    const stamp = ms => new Date(ms).toISOString().slice(0, 10).replaceAll('-', '');
    let dates = [];
    function refresh() {
      const list = el('dates');
      list.replaceChildren();
      dates = [];
      el('download').disabled = !start.validity.valid;
      if (!start.validity.valid) {
        list.textContent = '1900年1月1日〜9999年12月20日の日付を指定してください。';
        return;
      }
      const intervals = {1: [1,3,7], 2: [1,2,5], 3: [1,1,3]}[el('misses').value];
      let time = start.valueAsNumber;
      intervals.forEach((gap, index) => {
        time += gap * day;
        dates.push(time);
        const item = document.createElement('li');
        item.textContent = (index + 1) + '回目　' + format.format(time);
        list.append(item);
      });
    }
    start.addEventListener('input', refresh);
    el('misses').addEventListener('change', refresh);
    refresh();
    el('download').addEventListener('click', () => {
      refresh();
      if (!dates.length) return;
      const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//LexSophia//Review//JA'];
      const created = new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+Z$/, 'Z');
      dates.forEach((time, i) => lines.push('BEGIN:VEVENT',
        'UID:review-' + stamp(start.valueAsNumber) + '-' + (i+1) + '@mylexsophia.com',
        'DTSTAMP:' + created, 'DTSTART;VALUE=DATE:' + stamp(time),
        'DTEND;VALUE=DATE:' + stamp(time + day),
        'SUMMARY:英語の復習（' + (i+1) + '回目）', 'END:VEVENT'));
      lines.push('END:VCALENDAR','');
      const link = document.createElement('a');
      link.download = 'review-' + start.value + '.ics';
      link.href = URL.createObjectURL(new Blob([lines.join('\r\n')], {type:'text/calendar;charset=utf-8'}));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    });
    return;
  }

  const commute = page === 'commute';
  const dictation = page === 'dictation';
  const audio = el('clip');
  const play = el('play');
  const script = el('script');
  const message = el('message');
  const total = () => commute ? Number(el('size').value) : practiceClips.length;
  const repeats = () => commute ? 2 : dictation ? 1 : Number(el('loops').value);
  let index = 0;
  let round = 1;
  let playing = false;
  let completed = false;
  let run = 0;
  const scores = new Map();
  const normalize = text => text.toLowerCase().replace(/[.,!?;:'’"]/g, '').trim().replace(/\s+/g, ' ');
  function updateCount() {
    el('position').textContent = '音声 ' + (index + 1) + ' / ' + total();
    el('round').textContent = dictation
      ? (scores.size ? '初回正解 ' + [...scores.values()].filter(Boolean).length + ' / ' + scores.size : '未回答')
      : round + ' / ' + repeats() + ' 回目';
  }
  function pause() {
    run++;
    playing = false;
    audio.pause();
    play.textContent = audio.currentTime && !audio.ended ? '▶ 続きから再生' : '▶ 音声を再生';
  }
  function loadItem() {
    pause();
    round = 1;
    completed = false;
    const item = practiceClips[index];
    audio.src = '/' + item.clip;
    play.textContent = '▶ 音声を再生';
    message.textContent = '';
    el('prev').disabled = index === 0;
    el('next').textContent = index + 1 === total() ? '最初へ ↺' : '次へ →';
    const progress = document.querySelector('progress');
    progress.max = total();
    progress.value = index + 1;
    const sentence = word => [item.before, word, item.after].join(' ').trim().replace(/\s+([.,?!])/g, '$1');
    el('sentence').textContent = sentence(item.answer);
    el('ja').textContent = item.ja;
    el('tip').textContent = item.tip;
    if (dictation) {
      script.open = false;
      el('gap').textContent = sentence('______');
      el('answer').value = '';
      el('verdict').textContent = '';
    }
    updateCount();
  }
  async function start() {
    const id = ++run;
    playing = true;
    audio.playbackRate = Number(el('rate').value);
    play.textContent = 'Ⅱ 一時停止';
    message.textContent = '';
    try {
      await audio.play();
    } catch {
      if (run !== id) return;
      pause();
      message.textContent = '再生できませんでした。通信や端末の設定を確認して、もう一度再生してください。';
    }
  }
  play.onclick = () => {
    if (playing) return pause();
    if (completed) {
      index = 0;
      loadItem();
    }
    start();
  };
  audio.onended = () => {
    if (!playing) return;
    if (round < repeats()) {
      round++;
      updateCount();
    } else if (commute && index + 1 < total()) {
      index++;
      loadItem();
    } else {
      pause();
      round = 1;
      if (commute) {
        message.textContent = total() + '本の連続再生が終わりました。';
        completed = true;
        play.textContent = '▶ 最初からもう一度';
      }
      return;
    }
    start();
  };
  audio.onplay = updateCount;
  el('rate').onchange = () => { audio.playbackRate = Number(el('rate').value); };
  if (commute) el('size').onchange = () => { index = 0; loadItem(); };
  if (el('loops')) el('loops').onchange = loadItem;
  el('prev').onclick = () => { if (index > 0) { index--; loadItem(); } };
  el('next').onclick = () => { index = (index + 1) % total(); loadItem(); };
  window.addEventListener('pagehide', pause);
  if (dictation) {
    function check(reveal) {
      const item = practiceClips[index];
      const answer = normalize(el('answer').value);
      if (!answer && !reveal) {
        el('verdict').textContent = '聞こえた英語を入力してください。';
        return;
      }
      const correct = !reveal && answer === normalize(item.answer);
      if (!scores.has(index)) scores.set(index, correct);
      el('verdict').textContent = (correct ? '正解！ ' : '正答は ') + item.answer;
      script.open = true;
      updateCount();
    }
    el('quiz').onsubmit = event => { event.preventDefault(); check(false); };
    el('reveal').onclick = () => check(true);
    script.ontoggle = () => {
      if (script.open && !scores.has(index)) check(true);
    };
  }
  loadItem();
})();
