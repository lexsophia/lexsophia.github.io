(() => {
  const rows = [...document.querySelectorAll('#bands tbody tr')].map(row => {
    const [low, high] = row.cells[0].textContent.split('〜').map(Number);
    return {row, low, high, band: row.cells[1].textContent};
  });
  const box = document.querySelector('#converter');
  const old = box.querySelector('#old input');
  const modern = box.querySelector('#new select');
  rows.forEach(({band}) => modern.add(new Option(band, band)));
  function update(event) {
    const reverse = box.querySelector('#direction').value === 'new';
    old.parentNode.hidden = reverse;
    modern.parentNode.hidden = !reverse;
    const value = old.valueAsNumber;
    const match = rows.find(r => reverse ? r.band === modern.value :
      old.validity.valid && value >= r.low && value <= r.high);
    for (const r of rows) r.row.classList.toggle('active', r === match);
    if (match && !reverse) modern.value = match.band;
    if (match && event?.target === modern) old.value = match.low;
    box.querySelector('output').textContent = match
      ? '旧 ' + match.low + '〜' + match.high + '点 ⇄ 新 ' + match.band
      : '0〜120の整数を入力してください。';
  }
  box.addEventListener('input', update);
  update();
})();
