'use strict';
// SCORE-GAP-SPEC.md §§2–3. Bands are ordered by increasing minimum.
const reference = {
  exams: {
    teap: {name:'TEAP', label:'4技能合計', min:0, max:400, bands:{A2:[135], B1:[225], B2:[309], C1:[375]}, waseda:[280,65]},
    cse: {name:'英検CSE', label:'4技能総合スコア', min:0, bands:{A1:[1400], A2:[1700], B1:[1950], B2:[2300], C1:[2600]}, waseda:[2200,500]},
    toeic: {name:'TOEIC L&R', min:5, max:495, step:5, bands:{A1:[60,60], A2:[110,115], B1:[275,275], B2:[400,385], C1:[490,455]}},
    ielts: {name:'IELTS', label:'Overall Band', min:0, max:9, step:0.5, bands:{B1:[4], B2:[5.5], C1:[7], C2:[8.5]}, borderline:[5,6.5,8], waseda:[5.5,5]}
  },
  stages: {'1級':[2028,602], '準1級':[1792,512], '2級':[1520,460], '準2級プラス':[1402,427], '準2級':[1322,406], '3級':[1103,353]},
  sophia: {bonus:{A2:5,B1:10,B2:20,C1:30}, deemed:{B2:180,C1:200}}
};
const fields = document.querySelector('#fields');
const result = document.querySelector('#result');
const choices = document.querySelector('#choices');
let selected;
function numberField(label, min, max, step, required) {
  return '<label>'+label+'<input type="number" min="'+min+'" '+(max == null ? '' : 'max="'+max+'"')+' step="'+step+'" '+(required?'required':'')+'></label>';
}
function selectExam(key) {
  selected = key;
  const exam = reference.exams[key];
  for (const button of choices.children) button.setAttribute('aria-pressed',button.value===key);
  const labels = key==='toeic' ? ['Listening','Reading'] : [exam.label];
  fields.innerHTML = labels.map(label=>numberField(label,exam.min,exam.max,exam.step||1,true)).join('');
  if (key==='toeic') fields.insertAdjacentHTML('beforeend','<p>ETSの技能別推奨最低スコアに基づく目安です。ETSはこの最低スコアの厳密な運用を推奨していません。</p>');
  if (key==='cse') fields.insertAdjacentHTML('beforeend','<label>受験級（任意）<select><option value="">選択しない</option>'+Object.keys(reference.stages).map(g=>'<option>'+g+'</option>').join('')+'</select></label>');
  if (key==='teap') fields.insertAdjacentHTML('beforeend','<details><summary>技能別スコア（任意・参考）</summary>'+['Reading','Listening','Writing','Speaking'].map(label=>numberField(label,0,100,1,false)).join('')+'</details>');
  result.replaceChildren();
}
for (const [key,exam] of Object.entries(reference.exams)) {
  const button = document.createElement('button');
  button.textContent=exam.name;
  button.value=key;
  button.onclick=()=>selectExam(key);
  choices.append(button);
}
selectExam('teap');
const distance = (minimum,value)=>Math.max(0,minimum-value);
function describeGap(minimum,value) {
  return value>=minimum ? '到達' : 'あと'+distance(minimum,value)+'点';
}
function admission(exam,value,skills) {
  const b2=exam.bands.B2[0];
  const [total,each]=exam.waseda;
  const {bonus,deemed}=reference.sophia;
  let skillStatus='各技能の成績も確認してください。';
  if (skills.length && skills.every(Number.isFinite)) skillStatus=skills.every(v=>v>=each)?'各技能の条件に到達。':'最低点に届いていない技能があります。';
  return '<h3>2027年度入試の目標</h3><p><strong>上智大学</strong>　B2の参照ライン '+b2+'（'+describeGap(b2,value)+'）。B2で共通テスト利用方式のみなし得点'+deemed.B2+'点、併用方式では+'+bonus.B2+'点。TEAPスコア利用方式に出願基準点はなく、スコアを学科別配点に換算します。旧制度の学科別基準点は適用されません。</p>'+
    '<p><strong>早稲田大学 文・文化構想</strong>　総合 '+total+'（'+describeGap(total,value)+'）に加え、全技能で各'+each+'以上が必要です。'+skillStatus+(selected==='teap'?' 2028年度からTEAPは対象外です。':'')+'</p>'+
    '<p><strong>立教大学</strong>　一般入試では外部試験または共通テストの英語を使用します。原則として出願最低点はありません。法学部国際ビジネス法学科グローバルコースには個別の基準があります。</p>';
}
function learning(exam,values,gaps) {
  const links=[];
  if(selected==='teap'){
    if(values[0]<exam.bands.B2[0]) links.push(['/teap/listening/','聴解を練習'],['/teap/reading/','読解を練習']);
    links.push(['/teap/quick-test/','TEAPクイックテスト']);
  } else if(selected==='cse'){
    if(values[0]<exam.bands.B2[0]) links.push(['/eiken/','級別・技能別に練習']);
    links.push(['/eiken/cse-score/','CSEスコアの読み方']);
  } else if(selected==='toeic'){
    if(gaps.length && gaps[0]>=gaps[1]) links.push(['/toeic-listening/','Listening対策']);
    if(gaps.length && gaps[1]>=gaps[0]) links.push(['/toeic-part5/','Part 5練習'],['/toeic-part7/','Part 7練習']);
    links.push(['/toeic-score-predictor/','スコア予測で確認']);
  } else links.push(['/ielts/study-plan/','目標バンド別の学習計画']);
  return '<h3>おすすめの学習順</h3><ol>'+links.map(([url,label])=>'<li><a href="'+url+'">'+label+'</a></li>').join('')+'</ol>';
}
fields.oninput=()=>result.replaceChildren();
document.querySelector('form').onsubmit=event=>{
  event.preventDefault();
  const exam=reference.exams[selected];
  const values=Array.from(fields.querySelectorAll('input'),input=>input.valueAsNumber);
  const [value,...skills]=values;
  if(skills.length===4 && skills.every(Number.isFinite) && skills.reduce((a,b)=>a+b,0)!==value){
    result.textContent='4技能の合計と入力した合計スコアを確認してください。';
    return;
  }
  const bands=Object.entries(exam.bands);
  const reached=bands.filter(([,minimum])=>minimum.every((n,i)=>values[i]>=n));
  const current=reached.length ? reached.at(-1)[0] : '対応範囲外';
  const next=bands[reached.length];
  const gaps=next ? next[1].map((n,i)=>distance(n,values[i])) : [];
  const toeic=selected==='toeic';
  let html='<h2>現在地　'+current+(toeic?' <small>目安</small>':'')+'</h2>';
  if(next){
    html+='<p>'+next[0]+'まで '+(toeic?'Listening あと'+gaps[0]+'点 ／ Reading あと'+gaps[1]+'点':'あと'+gaps[0]+'点')+'</p>';
    if(toeic) html+='<p>'+ (gaps[0]===gaps[1]?'両技能の差は同じです。':(gaps[0]>gaps[1]?'Listening':'Reading')+'を優先しましょう。')+'</p>';
  } else html+='<p>この試験の対応表の最高バンドに到達しています。</p>';
  if(exam.borderline) html+='<p>'+ (exam.borderline.includes(value)?'境界域です。':'')+'IELTSとCEFRは1対1の厳密な等価ではありません。</p>';
  const grade=fields.querySelector('select')?.value;
  if(grade){
    const [first,second]=reference.stages[grade];
    const total=first+second;
    html+='<p>'+grade+'の合格基準の合計 '+total+'（'+describeGap(total,value)+'）。一次 '+first+'・二次 '+second+' の各基準を満たす必要があります。'+(['1級','3級'].includes(grade)?'合計は一次・二次の公表値を足した合算値です。':'')+'</p>';
  }
  if(exam.waseda) html+=admission(exam,value,skills);
  result.innerHTML=html+learning(exam,values,gaps)+'<p class="small">本ツールの判定は公式の対応表に基づく目安であり、合否を保証しません。各大学の最新要項を確認してください。</p>';
};
