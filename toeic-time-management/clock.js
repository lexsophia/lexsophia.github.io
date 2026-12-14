(() => {
  const plans = [...document.querySelectorAll('#pace-plans tbody tr')];
  const goal = document.getElementById('pace-goal');
  const start = document.getElementById('pace-start');
  const output = document.getElementById('pace-output');
  const save = document.getElementById('pace-save');
  for (const row of plans) goal.add(new Option(row.cells[0].textContent));
  goal.selectedIndex = 0;

  function update() {
    save.hidden = true;
    save.removeAttribute('href');
    if (!start.value) {
      output.textContent = '開始時刻を入力してください。';
      return;
    }
    const [hour, minute] = start.value.split(':').map(Number);
    let time = hour * 60 + minute;
    const row = plans[goal.selectedIndex];
    const lines = ['Part 5 開始', 'Part 6 開始', 'Part 7 開始', 'マーク確認', '終了'].map((label, i) => {
      if (i) time += i === 4 ? 2 : parseInt(row.cells[i].textContent, 10);
      const stamp = [Math.floor(time / 60) % 24, time % 60].map(n => String(n).padStart(2, '0')).join(':');
      return label + '　' + stamp;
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
    ctx.fillText('TOEIC Reading  /  ' + goal.value + '目標', 60, 90);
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
