// Sophia University, 2026-05-11. Endpoints overlap in the published chart.
// https://adm.sophia.ac.jp/jpn/news/gakubu_ad/ippan2028/
const Admissions2028 = (() => {
  const bands = [
    [1973, 2146, '200〜249'],
    [2146, 2320, '250〜299'],
    [2320, 2497, '300〜349'],
    [2497, 2671, '350〜400'],
  ];
  function check({exam, grade, year, sitting, total, lowest}) {
    const teap = exam === 'teap';
    const max = teap ? 400 : {'準1級':3000, '1級':3400, '2級以下':2600}[grade];
    const min = teap ? 80 : 0;
    if (!max || !Number.isInteger(total) || total < min || total > max)
      return {error: '4技能の合計を' + min + '〜' + max + 'の整数で入力してください。'};
    const matches = [];
    let sophia;
    if (!teap && grade === '2級以下') sophia = '対象外です。英検は準1級・1級を受けた成績に限ります。';
    else if (!year) sophia = '受検年度を選んでください。';
    else if (year !== '2026' && year !== '2027') sophia = '対象年度は2026・2027年度です。検定の受検年度を確認してください。';
    else if (!sitting) sophia = '4技能の受検回を選んでください。';
    else if (sitting !== 'one') sophia = '同じ回で受けた4技能が必要です。別の回の技能を合算することはできません。';
    else if (teap) sophia = 'TEAP ' + total + '点。英検への換算は不要です。学科別の配点を確認しましょう。';
    else {
      for (const [lo,hi,label] of bands) if (total >= lo && total <= hi) matches.push(label);
      sophia = matches.length ? 'CSE ' + total + '点 → TEAP ' + matches.join('点 または ') + '点相当。' :
        '公表換算表の範囲外です。利用可否や換算点は大学に確認してください。';
      if (matches.length === 2) sophia += '公式表の境界に両方の区分が記載されています。';
    }
    // Waseda CMS/HSS 2028: only compare published test types and score minima.
    let waseda;
    if (teap) waseda = '2028年度からTEAPは対象外です。英検・IELTS Academic・TOEFL iBTが対象です。';
    else if (!sitting) waseda = '4技能の受検回を選んでください。';
    else if (sitting !== 'one') waseda = '同一回の4技能合計を用意してから点数を比較してください。';
    else if (lowest != null && (!Number.isInteger(lowest) || lowest < 0 ||
      lowest * 4 > total || lowest + 3 * max / 4 < total))
      waseda = '最低技能点と合計が一致しません。成績表を確認してください。';
    else if (total < 2200) waseda = '合計2200点まであと' + (2200-total) + '点。各技能500点以上も必要です。';
    else if (lowest == null) waseda = '合計2200点以上です。最低技能点を入力すると、各技能500点の条件も確認できます。';
    else waseda = lowest >= 500 ? '総合・各技能の点数基準に到達しています。' :
      '合計は基準以上ですが、最も低い技能が500点まであと' + (500-lowest) + '点です。';
    return {sophia, waseda, matches};
  }
  return {check};
})();
if (typeof module !== 'undefined') module.exports = Admissions2028;
else {
  const box = document.querySelector('#check-2028');
  const get = name => box.querySelector('[data-field="' + name + '"]');
  function update() {
    const teap = get('exam').value === 'teap';
    get('grade').parentElement.hidden = get('lowest').parentElement.hidden = teap;
    get('total').placeholder = teap ? '例 300' : '例 2304';
    const result = Admissions2028.check({
      exam:get('exam').value, grade:get('grade').value, year:get('year').value,
      sitting:get('sitting').value, total:get('total').valueAsNumber,
      lowest:teap || !get('lowest').value ? null : get('lowest').valueAsNumber,
    });
    get('message').textContent = !get('total').value && !get('total').validity.badInput
      ? '4技能合計を入力し、受検年度と受検回を選んでください。' : result.error || '';
    get('results').hidden = !!result.error;
    get('sophia').textContent = result.sophia || '';
    get('waseda').textContent = result.waseda || '';
    document.querySelectorAll('[data-band]').forEach(row =>
      row.classList.toggle('selected-band',!!result.matches?.includes(row.dataset.band)));
  }
  box.addEventListener('input', e => {
    if (e.target === get('exam')) get('total').value = get('lowest').value = '';
    update();
  });
  update();
  box.hidden = false;
}

if (typeof document !== 'undefined') {
  const panel = document.getElementById('entry-2028');
  if (panel.tagName === 'DETAILS') {
    const openPanel = () => { panel.open = true; };
    document.querySelector('a[href="#entry-2028"]').addEventListener('click', openPanel);
    if (location.hash === '#entry-2028') openPanel();
  }
}
