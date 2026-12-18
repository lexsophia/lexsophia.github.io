// Responses stay in the open page. No conversion from practice accuracy to TEAP points.
for (const panel of document.querySelectorAll('[data-review]')) {
  const items = [...panel.querySelectorAll('input[type=checkbox]')];
  const out = panel.querySelector('output');
  function update() {
    const missing = items.filter(item => !item.checked);
    out.textContent = (items.length - missing.length) + ' / ' + items.length + ' 項目を確認。' +
      (missing.length ? '次は' + missing[0].dataset.tip : '別の課題でも同じ観点を確かめましょう。');
  }
  panel.addEventListener('change', update);
  panel.querySelector('button').onclick = () => {
    items.forEach(item => item.checked = false);
    update();
  };
  update();
}
for (const card of document.querySelectorAll('[data-accuracy]')) {
  const [correct, count] = card.querySelectorAll('input');
  function update() {
    const n = correct.valueAsNumber;
    const total = count.valueAsNumber;
    const out = card.querySelector('output');
    if (!correct.value && !correct.validity.badInput) out.textContent = '正解数を入力してください。';
    else if (!count.validity.valid || !correct.validity.valid || n > total)
      out.textContent = '問題数は1以上、正解数は0〜問題数の整数で入力してください。';
    else out.textContent = '正答率 ' + Math.round(100*n/total) + '％ ｜ ' +
      (n === total ? '全問正解。次の問題へ進みましょう。' : 'あと' + (total - n) + '問を解き直しましょう。');
  }
  card.addEventListener('input', update);
  update();
}
const chooser = document.querySelector('#exam-choice');
if (chooser) {
  function suggest() {
    const allowed = chooser.querySelector('#accepted').value;
    const style = chooser.querySelector('#preference').value;
    const output = chooser.querySelector('output');
    const link = chooser.querySelector('a');
    const pick = allowed === 'both' ? style : allowed;
    const [message,path,label] = {
      teap:['TEAPを候補に。対面での質問と資料を使った論述を試しましょう。','/teap/past-papers/','公式見本と無料演習へ'],
      scbt:['英検S-CBTを候補に。受検級と締切を確認して、録音での受け答えを試しましょう。','/eiken/scbt-speaking/','吹込み式の対策へ'],
      unsure:['まず募集要項で試験名・級・受検方式・有効年度を確認しましょう。','/teap/universities/','大学別の利用条件へ'],
      compare:['両方の問題を試して、提出期限までに再受検しやすい方を選びましょう。','#try-both','練習方法を比較する'],
    }[pick];
    output.textContent = message;
    link.href = path;
    link.textContent = label + ' →';
  }
  chooser.addEventListener('change', suggest);
  suggest();
}
