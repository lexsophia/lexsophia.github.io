(() => {
  const el = id => document.getElementById(id);
  const fields = [...document.querySelectorAll('#teap-inputs input')];
  const goal = el('teap-goal');
  const programs = entries.filter(p => supportsExam(p, 'teap'));
  const routes = ['Reading','Listening','Writing','Speaking'];
  const link = el('teap-find');
  function update() {
    const scores = fields.map(input => input.valueAsNumber);
    // Native step validation can accept values just below an integer cutoff.
    const valid = scores.every(Number.isInteger) && fields.every(field => field.checkValidity());
    el('teap-results').hidden = !valid;
    if (!valid) {
      el('teap-total').textContent = '4技能それぞれに20〜100の整数を入力してください。';
      return;
    }
    const total = scores.reduce((a,b) => a + b);
    const gap = Number(goal.value) - total;
    el('teap-total').textContent = '合計 ' + total + ' / 400点　' +
      (gap > 0 ? '目標まであと' + gap + '点' : '合計の目標に到達');
    ToolFlow.send(link, () => ({exam:'teap', total, scores}));
    const weakest = Math.min(...scores);
    const practice = el('teap-practice');
    practice.replaceChildren();
    routes.forEach((name,i) => {
      if (scores[i] !== weakest && scores[i] >= wasedaTeap.each) return;
      const anchor = document.createElement('a');
      anchor.href = '/teap/' + name.toLowerCase() + '/';
      anchor.textContent = name + '（' + scores[i] + '点）を練習';
      practice.append(anchor, '　');
    });
    const lists = [...document.querySelectorAll('#teap-matches ul')];
    lists.forEach(ul => ul.replaceChildren());
    for (const p of programs) {
      const result = assess(p, 'teap', total, scores, {});
      const group = result.rank === 2 ? 3 :
        p.name === wasedaTeap.name && scores.some(s => s < p.each) ? 2 :
        result.rank === 0 ? 0 : result.near ? 1 : 4;
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = p.source;
      a.textContent = p.name + '｜' + p.route;
      const method = p.teapEligibility || p.minimum?.teap ? '出願条件' :
        typeof p.rules?.teap === 'string' ? '方式案内' : p.method || '得点換算';
      li.append(a, document.createElement('br'), method + ' · ' + result.text);
      lists[group].append(li);
    }
    lists.forEach(ul => {
      ul.parentElement.hidden = !ul.children.length;
      ul.previousElementSibling.querySelector('span').textContent = ul.children.length;
    });
  }
  fields.forEach(field => field.addEventListener('input',update));
  goal.addEventListener('change',update);
  update();
})();
