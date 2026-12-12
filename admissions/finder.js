'use strict';
const form = document.querySelector('#finder');
const results = document.querySelector('#matches');
const maximum = {'3級':2200,'準2級':2400,'準2級プラス':2500,'2級':2600,'準1級':3000,'1級':3400};
const entries = [
  ...programs2027.map(p => ({...p, group:p.name.startsWith('慶應') ? 'その他' : 'MARCH'})),
  ...regionalPrograms,
  {...wasedaTeap, minimum:{teap:280,cse:2200,ielts:5.5}, group:'その他'},
  {...sophiaTeap, group:'その他', rules:{teap:sophiaTeap.condition}},
  {...rikkyoTeap, group:'MARCH', rules:{cse:rikkyoTeap.condition,teap:rikkyoTeap.condition,ielts:rikkyoTeap.condition}}
];
function assessment(p, exam, score) {
  const rule = p.rules?.[exam];
  const grade = form.grade.value;
  if (exam === 'cse') {
    if (p.grades && !p.grades.includes(grade)) return '受験級が対象外';
    if (p.name.startsWith('法政') || p.name.startsWith('立命館')) {
      return form.pass.value === '合格' && ['準1級','1級'].includes(grade) ? '合格級の条件に到達' : '準1級以上の合格が必要';
    }
  }
  if (typeof rule === 'string') return rule;
  const levels = rule || [[p.minimum[exam],'合計基準に到達']];
  const next = levels.find(([min]) => min > score);
  const reached = levels.filter(([min]) => score >= min).at(-1);
  let status = reached ? reached[1] : '基準未到達';
  if (next) status += ' ／ ' + next[0] + 'まであと' + (next[0]-score);
  if (p.name === wasedaTeap.name) status += ' ／ 各技能' + ({teap:65,cse:500,ielts:5})[exam] + '以上も必要';
  if (exam === 'cse' && form.pass.value === '不合格' &&
      !['青山学院','日本大学','東洋大学'].some(prefix => p.name.startsWith(prefix))) status += ' ／ 不合格時の提出条件は要項で確認';
  return status;
}
function render() {
  const exam = form.exam.value;
  const isCse = exam === 'cse';
  form.querySelector('#grade-fields').hidden = !isCse;
  form.score.max = isCse ? maximum[form.grade.value] : exam === 'teap' ? 400 : 9;
  form.score.step = exam === 'ielts' ? 0.5 : 1;
  results.replaceChildren();
  if (!form.checkValidity()) {
    document.querySelector('#count').textContent = 'スコアを0〜' + form.score.max + 'の範囲で入力してください。';
    return;
  }
  for (const p of entries) {
    if (!(p.minimum?.[exam] || p.rules?.[exam])) continue;
    if (p.name.startsWith('同志社')) continue; // 掲載日程では独自試験を受験
    const region = p.group === '関関同立' ? '近畿' : '関東';
    const method = p.name.startsWith('関西大学') ? '加点' :
      p.teapEligibility || p.minimum && !p.name.startsWith('慶應') || p.name.startsWith('関西学院') ? '出願条件' :
      p.name.startsWith('同志社') || p.name === rikkyoTeap.name ? '方式案内' : '得点換算';
    if (form.region.value && region !== form.region.value || form.group.value && p.group !== form.group.value ||
        form.method.value && method !== form.method.value || !p.name.includes(form.keyword.value.trim())) continue;
    const card = document.createElement('article');
    card.className = 'section';
    const title = document.createElement('h3');
    title.textContent = p.name;
    const status = document.createElement('strong');
    status.textContent = assessment(p, exam, form.score.valueAsNumber);
    const route = document.createElement('p');
    route.textContent = p.route + '（' + method + '）';
    const note = document.createElement('p');
    note.textContent = p.validity || p.note || p.condition || '';
    const source = document.createElement('a');
    source.href = p.source;
    source.textContent = '大学公式資料で条件を確認';
    card.append(title,route,status,note,source);
    results.append(card);
  }
  document.querySelector('#count').textContent = results.childElementCount + '方式。' + (results.childElementCount ? '証明書の有効期間と提出方法も確認してください。' : '地域・学部などの条件を広げてください。');
}
form.exam.onchange = () => {form.score.value = ''; render(); form.score.focus();};
form.addEventListener('input',render);
form.onsubmit = event => {event.preventDefault();render();};
render();
