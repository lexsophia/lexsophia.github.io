'use strict';
// SCORE-GAP-SPEC.md §§2–3. Bands are ordered by increasing minimum.
const reference = {
  exams: {
    teap: {name:'TEAP', label:'4技能合計（0–400）', min:0, max:400, placeholder:'例：280', bands:{A2:[135], B1:[225], B2:[309], C1:[375]}, waseda:[wasedaTeap.minimum.teap,wasedaTeap.each]},
    cse: {name:'英検CSE', label:'4技能総合スコア', min:0, max:3400, placeholder:'例：2150', bands:{A1:[1400], A2:[1700], B1:[1950], B2:[2300], C1:[2600]}, waseda:[2200,500]},
    toeic: {name:'TOEIC L&R', min:5, max:495, step:5, bands:{A1:[60,60], A2:[110,115], B1:[275,275], B2:[400,385], C1:[490,455]}},
    ielts: {name:'IELTS', label:'Overall Band（0–9.0）', min:0, max:9, step:0.5, placeholder:'例：5.5', bands:{B1:[4], B2:[5.5], C1:[7], C2:[8.5]}, borderline:[5,6.5,8], waseda:[5.5,5]}
  },
  // https://www.eiken.or.jp/eiken/exam/eiken-cse_admission.html
  skillMax: {'1級':850, '準1級':750, '2級':650, '準2級プラス':625, '準2級':600, '3級':550},
  stages: {'1級':[2028,602], '準1級':[1792,512], '2級':[1520,460], '準2級プラス':[1402,427], '準2級':[1322,406], '3級':[1103,353]},
  sophia: {bonus:{A2:5,B1:10,B2:20,C1:30}, deemed:{B2:180,C1:200}}
};
const fields = document.querySelector('#fields');
const result = document.querySelector('#result');
const choices = document.querySelector('#choices');
let selected;

function numberField(label, min, max, step, required, placeholder) {
  return '<label>'+label+'<input type="number" min="'+min+'" '+(max == null ? '' : 'max="'+max+'"')+' step="'+step+'" '+(placeholder?'placeholder="'+placeholder+'" ':'')+(required?'required':'')+'></label>';
}

function selectExam(key) {
  selected = key;
  const exam = reference.exams[key];
  for (const button of choices.children) {
    const active = button.value === key;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  }
  if (key === 'toeic') {
    fields.innerHTML =
      '<div class="sg-fields-2col">'+
        numberField('Listening（5–495）', exam.min, exam.max, exam.step, true, '例：380')+
        numberField('Reading（5–495）', exam.min, exam.max, exam.step, true, '例：340')+
      '</div>'+
      '<p class="sg-guide-note">ETSの技能別推奨最低スコアに基づく目安（厳密な運用は非推奨）</p>';
  } else {
    fields.innerHTML = numberField(exam.label, exam.min, exam.max, exam.step || 1, true, exam.placeholder);
  }
  if (key === 'cse') {
    fields.insertAdjacentHTML('beforeend', '<label>受験級（任意）<select><option value="">選択しない</option>'+Object.keys(reference.stages).map(g=>'<option>'+g+'</option>').join('')+'</select></label>');
    fields.insertAdjacentHTML('beforeend','<label>合否（任意）<select id="sg-pass"><option value="">未選択</option><option>合格</option><option>不合格</option></select></label>');
    const grade = fields.querySelector('select');
    grade.onchange = () => {
      fields.querySelector('.stage-score')?.remove();
      const max = reference.skillMax[grade.value];
      fields.querySelector('input').max = max ? max * 4 : exam.max;
      if (max) {
        fields.insertAdjacentHTML('beforeend', '<div class="stage-score">' +
          numberField('二次（Speaking・任意）', 0, max, 1, false, '0〜' + max) + '</div>');
      }
    };
  }
  if (key === 'teap') {
    fields.insertAdjacentHTML('beforeend',
      '<details><summary>技能別スコアも入力（任意）</summary>'+
      '<div class="sg-subskills">'+['Reading','Listening','Writing','Speaking'].map(label=>numberField(label,0,100,1,false,'0–100')).join('')+'</div></details>'
    );
  }
  result.replaceChildren();
}

const DOT_MAP = { teap: 'mint', cse: 'amber', toeic: 'blue', ielts: 'violet' };
for (const [key,exam] of Object.entries(reference.exams)) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'lx-chip';
  button.setAttribute('data-dot', DOT_MAP[key] || 'blue');
  button.innerHTML = '<span class="lx-chip__dot" aria-hidden="true"></span>' + exam.name;
  button.value = key;
  button.onclick = () => selectExam(key);
  choices.append(button);
}
selectExam('teap');

const distance = (minimum,value) => Math.max(0, Math.round((minimum - value) * 10) / 10);
function gapPill(minimum, value, isBand) {
  if (value >= minimum) return '<span class="sg-pill sg-pill--mint">到達</span>';
  const d = distance(minimum, value);
  return '<span class="sg-pill sg-pill--blue">あと' + (isBand ? d.toFixed(1) : d + '点') + '</span>';
}

function buildStepper(bands, reachedLen, values) {
  let pct = 0;
  if (reachedLen >= bands.length) pct = 100;
  else if (reachedLen === 0) {
    const firstMin = bands[0][1][0];
    pct = Math.max(4, Math.min(20, Math.round((values[0] / firstMin) * (100 / bands.length))));
  } else {
    const seg = 100 / bands.length;
    const prevMin = bands[reachedLen - 1][1][0];
    const nextMin = bands[reachedLen][1][0];
    const intra = Math.max(0, Math.min(1, (values[0] - prevMin) / Math.max(1, nextMin - prevMin)));
    pct = Math.round((reachedLen - 1 + 0.5 + intra * 0.5) * seg);
  }
  const labels = bands.map(([name], idx) => {
    const cls = idx === reachedLen - 1 ? ' class="is-current"' : (idx === reachedLen ? ' class="is-next"' : '');
    return '<span'+cls+'>'+name+'</span>';
  }).join('');
  return '<div class="sg-progress-wrap" aria-label="CEFR到達バー">'+
    '<div class="sg-track"><div class="sg-track__fill" style="width:'+pct+'%"></div></div>'+
    '<div class="sg-scale">'+labels+'</div></div>';
}

function admissionInput(value, skills) {
  return {exam:selected,total:value,grade:fields.querySelector('select')?.value,
    passResult:document.querySelector('#sg-pass')?.value,
    scores:selected==='cse' ? [null,null,null,skills[0]] : skills};
}

function programRows(value,skills) {
  const input=admissionInput(value,skills);
  const groups=new Map();
  for (const p of entries) {
    if ((!supportsExam(p,selected) && !p.name.startsWith("同志社")) || [wasedaTeap,sophiaTeap,rikkyoTeap].some(x=>x.name===p.name)) continue;
    const {text}=assess(p,selected,value,input.scores,input);
    const group=p.group || 'その他';
    if (!groups.has(group)) groups.set(group,[]);
    const source='<a href="'+p.source+'">大学公式資料</a>'+(p.table?' ／ <a href="'+p.table+'">指定対照表</a>':'');
    groups.get(group).push('<div class="sg-uni-row"><div class="sg-uni-copy"><strong>'+p.name+
      '</strong><p>'+text+'</p><span class="sg-uni-row__sub">'+p.route+'。'+(p.validity||p.note||'')+' '+source+'</span></div></div>');
  }
  return [...groups].map(([name,rows])=>'<details><summary>'+name+'（'+rows.length+'方式）</summary>'+rows.join('')+'</details>').join('');
}

function admission(exam, value, skills, current) {
  const isBand = selected === 'ielts';
  const b2 = exam.bands.B2[0];
  const [total, each] = exam.waseda;
  const {bonus, deemed} = reference.sophia;
  const skillSub = '各技能 ' + each + ' 以上が必要';
  const below = skills.some(score => score < each);
  let status = gapPill(total, value, isBand);
  if (value >= total && below) {
    status = '<span class="sg-pill sg-pill--amber">技能基準未達</span>';
  } else if (value >= total && (skills.length !== 4 || !skills.every(Number.isFinite))) {
    status = '<span class="sg-pill sg-pill--neutral">技能別要確認</span>';
  }
  const level = current === 'C2' ? 'C1' : current;
  const conversion = deemed[level] ? '共テみなし' + deemed[level] + '点・' : '';
  const sophiaInfo = bonus[level] ? conversion + '併用+' + bonus[level] + '点' : '加点対象外';
  return '<div class="sg-block"><div class="sg-block__head"><h3>2027年度 大学基準との距離</h3></div><div class="sg-list-card">'+
    '<div class="sg-uni-row">'+
      '<div class="sg-uni-copy"><span class="sg-uni-row__name">上智大学（B2目標 '+b2+'）</span><span class="sg-uni-row__sub">現在のCEFR '+current+'：'+sophiaInfo+' ／ '+sophiaTeap.route+'は'+sophiaTeap.condition+'</span></div>'+
      gapPill(b2,value,isBand)+'</div>'+
    '<div class="sg-uni-row">'+
      '<div class="sg-uni-copy"><span class="sg-uni-row__name">早稲田 文・文化構想（'+total+'）</span><span class="sg-uni-row__sub">'+skillSub+(selected==='teap'?' ／ 2028年度TEAP対象外':'')+'</span></div>'+
      status+'</div>'+
    '<div class="sg-uni-row">'+
      '<div class="sg-uni-copy"><span class="sg-uni-row__name">立教大学</span><span class="sg-uni-row__sub">'+rikkyoTeap.condition+'</span></div>'+
      '<span class="sg-pill sg-pill--neutral">原則足切りなし</span></div>'+
    programRows(value,skills) +
    '</div></div>';
}

function learning(exam, values, gaps) {
  const links = [];
  if (selected==='teap') {
    if (values[0] < exam.bands.B2[0]) links.push(['/teap/listening/','TEAP Listening 演習'],['/teap/reading/','TEAP Reading 60問']);
    links.push(['/teap/quick-test/','TEAP 12問クイック診断']);
  } else if (selected==='cse') {
    if (values[0] < exam.bands.B2[0]) links.push(['/eiken/','英検 準1級・2級 技能別演習']);
    links.push(['/eiken/cse-score/','英検CSEスコアの仕組み'],['/eiken/cse-calculator/','英検 CSE合格判定シミュレーター']);
  } else if (selected==='toeic') {
    if (gaps.length && gaps[0] >= gaps[1]) links.push(['/toeic-listening/','TOEIC Listening 演習']);
    if (gaps.length && gaps[1] >= gaps[0]) links.push(['/toeic-part5/','Part 5 練習'],['/toeic-part7/','Part 7 練習']);
    links.push(['/toeic-score-predictor/','TOEIC 無料スコア予測']);
  } else {
    links.push(['/ielts/study-plan/','IELTS 目標バンド別計画'],['/ielts/reading-tfng/','IELTS Reading T/F/NG攻略']);
  }
  return '<section class="sg-next-section"><h3>次の学習ステップ</h3><div class="sg-action-list">'+
    links.map(([url,label], i) => '<a class="sg-action-link" href="'+url+'"><span class="sg-action-link__body"><span class="sg-action-link__num">'+(i+1)+'</span><span>'+label+'</span></span><span>→</span></a>').join('')+
    '</div></section>';
}

fields.addEventListener('invalid', event => {
  const details = event.target.closest('details');
  if (details) details.open = true;
}, true);
fields.oninput = () => result.replaceChildren();

document.querySelector('#sg-form').onsubmit = event => {
  event.preventDefault();
  const exam = reference.exams[selected];
  const values = Array.from(fields.querySelectorAll('input'), input => input.valueAsNumber);
  const [value, ...skills] = values;
  const supplied=skills.filter(Number.isFinite);
  const sum=supplied.reduce((a,b)=>a+b,0);
  if (selected==='teap' && (sum>value || sum+(4-supplied.length)*100<value)) {
    result.innerHTML = '<div class="sg-error">技能別の得点と合計スコアが一致しません。</div>';
    return;
  }
  const bands = Object.entries(exam.bands);
  const reached = bands.filter(([,minimum]) => minimum.every((n,i) => values[i] >= n));
  const current = reached.length ? reached.at(-1)[0] : '範囲外';
  const next = bands[reached.length];
  const gaps = next ? next[1].map((n,i) => distance(n, values[i])) : [];
  const toeic = selected === 'toeic';
  const isBand = selected === 'ielts';

  let nextCard = '';
  if (next) {
    const gapVal = toeic
      ? gaps.map((gap, i) => (i ? 'R ' : 'L ') + (gap ? 'あと' + gap + '点' : '達成済み')).join('<br>')
      : (isBand ? 'あと ' + gaps[0].toFixed(1) : 'あと ' + gaps[0] + '<span class="u">点</span>');
    const gapSub = toeic
      ? (gaps[0]===gaps[1] ? 'L/Rバランス型' : (gaps[0]>gaps[1]?'Listening':'Reading') + ' 優先')
      : 'CEFR ' + next[0] + ' 下限（' + next[1][0] + '）まで';
    nextCard = '<div class="sg-metric sg-metric--accent"><p class="sg-metric__k">次の目標（CEFR '+next[0]+'）</p><p class="sg-metric__v">'+gapVal+'</p><p class="sg-metric__s">'+gapSub+'</p></div>';
  } else {
    nextCard = '<div class="sg-metric sg-metric--mint"><p class="sg-metric__k">次の目標</p><p class="sg-metric__v">最高バンド</p><p class="sg-metric__s">対応表の上限に到達</p></div>';
  }

  const inputSummary = toeic
    ? '入力：L ' + values[0] + ' / R ' + values[1]
    : (selected === 'teap' ? '入力スコア：' + value + ' / 400' : '入力スコア：' + value);

  let extra = '';
  if (exam.borderline) {
    extra += '<p class="sg-guide-note">' + (exam.borderline.includes(value) ? '境界域（borderline）／ ' : '') + 'IELTSとCEFRは厳密な1対1対応ではありません。</p>';
  }
  const grade = fields.querySelector('select')?.value;
  if (grade) {
    const [first, second] = reference.stages[grade];
    const speaking = skills[0];
    let detail = '一次 ' + first + '点・二次 ' + second + '点がそれぞれ必要です。';
    if (Number.isFinite(speaking)) {
      const written = value - speaking;
      if (written < 0 || written > reference.skillMax[grade] * 3) {
        result.innerHTML = '<div class="sg-error" role="alert">総合点と二次の点数から一次の点数を算出できません。入力を確認してください。</div>';
        return;
      }
      detail += '<br>一次 ' + written + '点 ' + gapPill(first, written, false) +
        '<br>二次 ' + speaking + '点 ' + gapPill(second, speaking, false);
    } else {
      detail += '二次の点数を入力すると各段階の不足点を確認できます。';
    }
    extra += '<div class="sg-list-card"><div class="sg-uni-row"><div class="sg-uni-copy"><strong>' +
      grade + ' 合格基準</strong><span class="sg-uni-row__sub">' + detail + '</span></div></div></div>';
  }

  result.innerHTML =
    '<div class="sg-res-card" data-exam="'+selected+'">'+
      '<div class="sg-res-top">'+
        '<span class="sg-pill sg-pill--exam">'+exam.name+' 診断結果</span>'+
        (toeic ? '<span class="sg-pill sg-pill--amber">ETS目安</span>' : '<span class="sg-pill sg-pill--neutral">公式対応表</span>')+
      '</div>'+
      '<div class="sg-summary-grid">'+
        '<div class="sg-metric"><p class="sg-metric__k">現在のレベル</p><p class="sg-metric__v">CEFR '+current+(toeic?'<small>目安</small>':'')+'</p><p class="sg-metric__s">'+inputSummary+'</p></div>'+
        nextCard+
      '</div>'+
      buildStepper(bands, reached.length, values)+
      extra +
      (exam.waseda ? '<p><a id="find-admissions" href="/admissions/">この成績で使える大学・学部を探す →</a></p>'+admission(exam, value, skills, current) : '') +
      '<p class="sg-disclaimer">※公式対応表に基づく目安であり合否を保証しません。最新要項をご確認ください。</p>'+
    '</div>' +
    learning(exam, values, gaps);
  if (exam.waseda) {
    const draft=admissionInput(value,skills);
    ToolFlow.send(document.querySelector('#find-admissions'),()=>draft);
  }
  result.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const toeicDraft=ToolFlow.take();
if (ToolFlow.score(toeicDraft?.current)) {
  const scores=[toeicDraft.balance,toeicDraft.current-toeicDraft.balance];
  if (scores.every(n=>Number.isInteger(n) && n>=5 && n<=495 && n%5===0)) {
    selectExam('toeic');
    fields.querySelectorAll('input').forEach((input,i)=>{input.value=scores[i];});
  }
}
