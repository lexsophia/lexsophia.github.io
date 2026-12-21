(() => {
  const plans = [...document.querySelectorAll('#pace-plans tbody tr')];
  const goal = document.getElementById('pace-goal');
  const start = document.getElementById('pace-start');
  const output = document.getElementById('pace-output');
  const save = document.getElementById('pace-save');
  for (const row of plans) goal.add(new Option(row.cells[0].textContent));
  goal.selectedIndex = 0;

  const next = document.getElementById('pace-next');
  const left = document.getElementById('pace-left');
  const status = document.getElementById('pace-status');
  const duration = seconds => {
    const n = Math.abs(seconds);
    return (n>=60 ? Math.floor(n/60)+'分' : '') + (n%60 ? (n%60)+'秒' : '') || '0秒';
  };
  function replan() {
    const row = plans[goal.selectedIndex];
    const budget = [1,2,3].map(i=>parseInt(row.cells[i].textContent,10));
    const result = remainingPace(budget,next.valueAsNumber,left.valueAsNumber);
    if (!result) {
      status.textContent = '問題番号は101〜200、残り時間は0〜75分の整数で入力してください。';
      return;
    }
    if (left.valueAsNumber <= 2) {
      status.textContent = left.valueAsNumber ? '確認時間に入りました。マーク漏れと番号のずれを確認しましょう。' : '終了です。解答を止めましょう。';
      return;
    }
    const {delta,parts} = result;
    const labels = ['Part 5','Part 6','Part 7 単一文書','Part 7 複数文書'];
    status.replaceChildren();
    const caption = document.createElement('strong');
    caption.textContent = (201-next.valueAsNumber)+'問残り ｜ '+(delta===0?'予定通り':duration(delta)+(delta>0?'の余裕':'の遅れ'));
    status.append(caption);
    parts.forEach(({count,seconds},i)=>{
      if (!count) return;
      const p = document.createElement('p');
      p.textContent = labels[i]+'（'+count+'問） '+duration(seconds);
      status.append(p);
    });
  }
  next.oninput = left.oninput = replan;
  function update() {
    replan();
    save.hidden = true;
    save.removeAttribute('href');
    if (!start.value) {
      output.textContent = '開始時刻を入力してください。';
      return;
    }
    const [hour, minute] = start.value.split(':').map(Number);
    let time = hour * 60 + minute;
    const row = plans[goal.selectedIndex];
    const lines = ['Part 5 開始', 'Part 5 終了 → 6', 'Part 6 終了 → 7', 'Part 7 終了 → 確認', '終了'].map((label, i) => {
      if (i) time += i === 4 ? 2 : parseInt(row.cells[i].textContent, 10);
      const stamp = [Math.floor(time / 60) % 24, time % 60].map(n => String(n).padStart(2, '0')).join(':');
      return label + '　' + (time>=1440?'翌日 ':'') + stamp;
    });
    output.replaceChildren(...lines.map(line => {
      const span = document.createElement('span');
      span.style.display = 'block';
      span.textContent = line;
      return span;
    }));
    const canvas = document.createElement('canvas');
    canvas.width = 900;
    canvas.height = 840;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#f4f8ff';
    ctx.fillRect(0, 0, 900, 840);
    ctx.fillStyle = '#1459c8';
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText('TOEIC Reading  /  ' + goal.value + '配分', 60, 90);
    ctx.fillStyle = '#172139';
    ctx.font = 'bold 52px sans-serif';
    lines.forEach((line, i) => ctx.fillText(line, 60, 215 + 110 * i));
    ctx.font = '32px sans-serif';
    ctx.fillText('LexSophia  ·  75分の練習用タイムテーブル', 60, 770);
    save.href = canvas.toDataURL('image/png');
    save.hidden = false;
  }

  goal.addEventListener('change', update);
  start.addEventListener('input', update);
  document.getElementById('pace-clock').hidden = false;
  update();
})();
