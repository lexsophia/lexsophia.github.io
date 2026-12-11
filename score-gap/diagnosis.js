'use strict';
// SCORE-GAP-SPEC.md §§2–3. Bands are ordered by increasing minimum.
const reference = {
  exams: {
    teap: {name:'TEAP', label:'4技能合計（0–400）', min:0, max:400, bands:{A2:[135], B1:[225], B2:[309], C1:[375]}, waseda:[280,65]},
    cse: {name:'英検CSE', label:'4技能総合スコア', min:0, bands:{A1:[1400], A2:[1700], B1:[1950], B2:[2300], C1:[2600]}, waseda:[2200,500]},
    toeic: {name:'TOEIC L&R', min:5, max:495, step:5, bands:{A1:[60,60], A2:[110,115], B1:[275,275], B2:[400,385], C1:[490,455]}},
    ielts: {name:'IELTS', label:'Overall Band（0–9.0・0.5刻み）', min:0, max:9, step:0.5, bands:{B1:[4], B2:[5.5], C1:[7], C2:[8.5]}, borderline:[5,6.5,8], waseda:[5.5,5]}
  },
  stages: {'1級':[2028,602], '準1級':[1792,512], '2級':[1520,460], '準2級プラス':[1402,427], '準2級':[1322,406], '3級':[1103,353]},
  sophia: {bonus:{A2:5,B1:10,B2:20,C1:30}, deemed:{B2:180,C1:200}}
};
const fields = document.querySelector('#fields');
const result = document.querySelector('#result');
const choices = document.querySelector('#choices');
const EMPTY_HTML = '<div class="sg-empty">左のフォームにスコアを入力して「現在地とギャップを診断する」を押すと、CEFRレベル・次の目標までの点差・2027年度大学基準との距離・おすすめ学習順がここに表示されます。</div>';
let selected;

function numberField(label, min, max, step, required) {
  return '<label>'+label+'<input type="number" min="'+min+'" '+(max == null ? '' : 'max="'+max+'"')+' step="'+step+'" '+(required?'required':'')+'></label>';
}

function selectExam(key) {
  selected = key;
  const exam = reference.exams[key];
  for (const button of choices.children) button.setAttribute('aria-pressed', String(button.value===key));
  const labels = key==='toeic' ? ['Listening（5–495）','Reading（5–495）'] : [exam.label];
  fields.innerHTML = labels.map(label=>numberField(label,exam.min,exam.max,exam.step||1,true)).join('');
  if (key==='toeic') fields.insertAdjacentHTML('beforeend','<p class="sg-guide-note">ETSの技能別推奨最低スコアに基づく目安です。ETSはこの最低スコアの厳密な運用を推奨していません。</p>');
  if (key==='cse') fields.insertAdjacentHTML('beforeend','<label>受験級（任意）<select><option value="">選択しない</option>'+Object.keys(reference.stages).map(g=>'<option>'+g+'</option>').join('')+'</select></label>');
  if (key==='teap') fields.insertAdjacentHTML('beforeend','<details><summary>技能別スコア（任意・参考）</summary>'+['Reading','Listening','Writing','Speaking'].map(label=>numberField(label,0,100,1,false)).join('')+'</details>');
  result.innerHTML = EMPTY_HTML;
}

for (const [key,exam] of Object.entries(reference.exams)) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = exam.name;
  button.value = key;
  button.onclick = () => selectExam(key);
  choices.append(button);
}
selectExam('teap');

const distance = (minimum,value) => Math.max(0, Math.round((minimum - value) * 10) / 10);
function formatGap(minimum, value, isBand) {
  if (value >= minimum) return '到達';
  const d = distance(minimum, value);
  return 'あと' + (isBand ? d.toFixed(1) : d + '点');
}

function admission(exam, value, skills) {
  const isBand = selected === 'ielts';
  const b2 = exam.bands.B2[0];
  const [total, each] = exam.waseda;
  const {bonus, deemed} = reference.sophia;
  let skillStatus = '各技能の成績も確認してください。';
  if (skills.length && skills.every(Number.isFinite)) {
    skillStatus = skills.every(v => v >= each) ? '各技能の条件に到達。' : '最低点に届いていない技能があります。';
  }
  return '<div class="sg-block"><h3>2027年度入試の目標との距離</h3>'+
    '<p><strong>上智大学</strong>：B2参照ライン '+b2+'（'+formatGap(b2,value,isBand)+'）。B2到達で共通テスト利用方式のみなし得点'+deemed.B2+'点、併用方式では+'+bonus.B2+'点。TEAPスコア利用方式に出願基準点はなく、スコアを学科別配点に換算します（旧制度の学科別基準点は適用されません）。</p>'+
    '<p><strong>早稲田大学 文・文化構想</strong>：総合 '+total+'（'+formatGap(total,value,isBand)+'）に加え、全技能で各'+each+'以上が必要です。'+skillStatus+(selected==='teap'?' なお2028年度からTEAPは対象外です。':'')+'</p>'+
    '<p><strong>立教大学</strong>：一般入試では外部試験または共通テストの英語を使用します。原則として出願最低点はありません（法学部国際ビジネス法学科グローバルコースには個別の基準があります）。</p></div>';
}

function learning(exam, values, gaps) {
  const links = [];
  if (selected==='teap') {
    if (values[0] < exam.bands.B2[0]) links.push(['/teap/listening/','TEAP Listening 演習で聴解を固める'],['/teap/reading/','TEAP Reading 60問で読解を練習']);
    links.push(['/teap/quick-test/','TEAP Reading 12問クイック診断']);
  } else if (selected==='cse') {
    if (values[0] < exam.bands.B2[0]) links.push(['/eiken/','英検 準1級・2級 対策トップで技能別に練習']);
    links.push(['/eiken/cse-score/','英検CSEスコアの仕組みと読み方'],['/eiken/cse-calculator/','英検 CSEスコア合格判定シミュレーター']);
  } else if (selected==='toeic') {
    if (gaps.length && gaps[0] >= gaps[1]) links.push(['/toeic-listening/','TOEIC Listening 無料練習（Part 1〜4）']);
    if (gaps.length && gaps[1] >= gaps[0]) links.push(['/toeic-part5/','Part 5 短文穴埋め練習'],['/toeic-part7/','Part 7 長文読解練習']);
    links.push(['/toeic-score-predictor/','TOEIC 無料スコア予測で確認']);
  } else {
    links.push(['/ielts/study-plan/','IELTS 目標バンド別の学習計画'],['/ielts/reading-tfng/','IELTS Reading T/F/NG 攻略']);
  }
  return '<div class="sg-block"><h3>おすすめの学習順</h3><ol class="sg-steps">'+links.map(([url,label])=>'<li><a href="'+url+'">'+label+' →</a></li>').join('')+'</ol></div>';
}

fields.oninput = () => { result.innerHTML = EMPTY_HTML; };

document.querySelector('#sg-form').onsubmit = event => {
  event.preventDefault();
  const exam = reference.exams[selected];
  const values = Array.from(fields.querySelectorAll('input'), input => input.valueAsNumber);
  const [value, ...skills] = values;
  if (skills.length===4 && skills.every(Number.isFinite) && skills.reduce((a,b)=>a+b,0)!==value) {
    result.innerHTML = '<div class="sg-error">4技能の合計と入力した合計スコアが一致していません。入力値を確認してください。</div>';
    return;
  }
  const bands = Object.entries(exam.bands);
  const reached = bands.filter(([,minimum]) => minimum.every((n,i) => values[i] >= n));
  const current = reached.length ? reached.at(-1)[0] : '対応範囲外';
  const next = bands[reached.length];
  const gaps = next ? next[1].map((n,i) => distance(n, values[i])) : [];
  const toeic = selected === 'toeic';
  const isBand = selected === 'ielts';

  let gapHtml = '';
  if (next) {
    const gapLine = toeic
      ? next[0] + 'まで Listening あと' + gaps[0] + '点 ／ Reading あと' + gaps[1] + '点'
      : next[0] + 'まで あと' + (isBand ? gaps[0].toFixed(1) : gaps[0] + '点');
    const prio = toeic
      ? '<p class="sg-gap-sub">' + (gaps[0]===gaps[1] ? '両技能の差は同じです。バランスよく底上げしましょう。' : 'ボトルネックは ' + (gaps[0]>gaps[1]?'Listening':'Reading') + ' です。こちらを優先しましょう。') + '</p>'
      : '';
    gapHtml = '<div class="sg-gap-box"><p class="sg-gap-main">'+gapLine+'</p>'+prio+'</div>';
  } else {
    gapHtml = '<div class="sg-gap-box"><p class="sg-gap-main">この試験の対応表の最高バンドに到達しています</p></div>';
  }

  let notesHtml = '';
  if (exam.borderline) {
    notesHtml += '<p class="sg-gap-sub">' + (exam.borderline.includes(value) ? '※境界域（borderline）に該当します。' : '') + 'IELTSとCEFRは1対1の厳密な等価ではありません。</p>';
  }
  const grade = fields.querySelector('select')?.value;
  if (grade) {
    const [first, second] = reference.stages[grade];
    const total = first + second;
    notesHtml += '<div class="sg-block"><h3>'+grade+' 合格基準との位置関係</h3><p>合計 '+total+'（'+formatGap(total,value,false)+'）。一次 '+first+'・二次 '+second+' の各基準を満たす必要があります。'+(['1級','3級'].includes(grade)?' ※合計は一次・二次の公表値を足した合算値です。':'')+'</p></div>';
  }

  result.innerHTML =
    '<div class="sg-res-card">'+
      '<div class="sg-res-head"><span class="sg-badge">'+exam.name+' 診断結果</span>'+(toeic?'<span class="sg-badge sg-badge--note">ETS研究に基づく目安</span>':'<span class="sg-badge sg-badge--note">公式対応表</span>')+'</div>'+
      '<h2 class="sg-cefr-now">現在地：CEFR '+current+(toeic?'<small>（目安）</small>':'')+'</h2>'+
      gapHtml + notesHtml +
      (exam.waseda ? admission(exam, value, skills) : '') +
      learning(exam, values, gaps) +
      '<p class="sg-disclaimer">本ツールの判定は公式の対応表に基づく目安であり、合否を保証しません。各大学の最新要項を確認してください。</p>'+
    '</div>';
};
