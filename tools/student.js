(() => {
  const $ = id => document.getElementById(id);
  const app = $('student');
  const mode = document.body.dataset.tool;
  const core = StudentTools;
  const num = el => /^\d+$/.test(el.value) ? Number(el.value) : NaN;
  const fmt = n => n.toLocaleString('ja-JP',{maximumFractionDigits:2});
  const output = $('summary');

  if (mode === 'common-test-score') {
    const fields = ['reading','listening','rMax','lMax'].map($);
    function update() {
      const [r,l,a,b] = fields.map(num);
      const result = core.score(r,l,a,b);
      if (!result) {
        output.textContent = '素点は各0〜100、配点は各0〜10,000の整数で入力してください。配点の合計は1以上です。';
        return;
      }
      const {reading,listening,total,max,percent} = result;
      output.innerHTML = `<small>換算後の英語合計</small><strong class="big">${fmt(total)} / ${fmt(max)} 点</strong>
        <strong>得点率 ${fmt(percent)}%</strong><span>R ${fmt(reading)}点 ＋ L ${fmt(listening)}点</span>
        <small>素点合計 ${r+l} / 200点（${(r+l)/2}%）</small>`;
    }
    app.querySelectorAll('[data-weight]').forEach(btn => btn.onclick = () => {
      const [a,b] = btn.dataset.weight.split(',');
      $('rMax').value = a;
      $('lMax').value = b;
      update();
    });
    app.addEventListener('input',update);
    update();
    return;
  }

  if (mode === 'common-test-time') {
    const fields = [...app.querySelectorAll('[data-min]')];
    function update() {
      const plan = core.schedule($('start').value,fields.map(num));
      fields.forEach((field,i) => {
        const row = plan?.rows[i];
        $('end'+i).textContent = row?.end || '—';
        $('left'+i).textContent = row ? row.left+'分' : '—';
      });
      output.textContent = !plan ? '開始時刻と各大問の分数（1〜80の整数）を入力してください。'
        : plan.review < 0 ? '80分を'+(-plan.review)+'分超えています。配分を短くしてください。'
        : '解答 '+(80-plan.review)+'分 ＋ 見直し '+plan.review+'分　終了 '+plan.finish;
      output.classList.toggle('warning',!plan || plan.review<0);
    }
    $('preset').onchange = () => {
      const preset = core.presets[$('preset').value];
      if (preset) fields.forEach((field,i) => field.value = preset[i]);
      update();
    };
    app.addEventListener('input',e => {
      if (fields.includes(e.target)) $('preset').value = 'custom';
      update();
    });
    update();
    return;
  }

  const order = mode === 'word-order';
  const verbs = mode === 'irregular-verbs';
  const verbRows = verbs ? [...document.querySelectorAll('#verbs tbody tr')] : [];
  const list = verbRows.map(row => [...row.cells].map(td => td.textContent));
  if (verbs) {
    $('search').oninput = () => {
      const term = $('search').value.trim().toLowerCase();
      verbRows.forEach((row,i) => row.hidden = !list[i].some(x => x.includes(term)));
      $('matches').textContent = verbRows.filter(row => !row.hidden).length+'件';
    };
  }

  function questions() {
    if (order) {
      const start = Number($('level').value);
      return studentBank.order.slice(start,start+10).map(([jp,pattern,tip]) => {
        const tokens = pattern.split('/');
        return {prompt:jp,tokens,answer:tokens.join(' '),tip};
      });
    }
    if (verbs) {
      return core.shuffle(list).slice(0,10).map(([base,past,part,meaning],i) => {
        const target = Number($('form').value) || (i%2+1);
        const answer = target===1 ? past : part;
        const alternatives = [...new Set([base,past,part,base+'ed',...core.shuffle(list).map(row=>row[target])])];
        return {prompt:base+'（'+meaning+'）の'+(target===1?'過去形':'過去分詞')+'は？',answer,
          choices:[answer,...alternatives.filter(x=>x!==answer).slice(0,2)],
          tip:[base,past,part].join(' → ')+(base==='read'?'　過去形・過去分詞の発音は /red/ です。':'')};
      });
    }
    const types = [...new Set(studentBank.parts.map(q=>q[1]))];
    return types.map(type => {
      const [prompt,answer,tip] = core.shuffle(studentBank.parts.filter(q=>q[1]===type))[0];
      return {prompt,answer,tip,choices:[answer,...core.shuffle(types.filter(x=>x!==type)).slice(0,3)]};
    });
  }

  const panel = $('quiz');
  let deck, index, missed;
  function start(items) {
    $('setup').hidden = true;
    panel.hidden = false;
    deck = core.shuffle(items);
    index = 0;
    missed = [];
    render();
  }
  function focusPanel() {
    panel.focus({preventScroll:true});
    app.scrollIntoView({block:'start',behavior:'instant'});
  }
  function render() {
    const q = deck[index];
    panel.innerHTML = `<div class="row"><strong>第 ${index+1} 問 / ${deck.length}問</strong><button id="exit">最初に戻る</button></div>
      <progress aria-label="問題番号" max="${deck.length}" value="${index+1}"></progress>
      <h2>${q.prompt.replace(/\[(.+?)\]/,'<mark>$1</mark>')}</h2>
      ${order?'<div id="sentence" aria-live="polite" lang="en"></div>':''}
      <div class="actions" id="choices"></div>
      ${order?'<div class="actions"><button id="undo">1つ戻す</button><button class="primary" id="check">答え合わせ</button></div>':''}
      <div role="status" id="feedback"></div><button id="next" class="primary" hidden>${index+1===deck.length?'結果を見る':'次の問題へ →'}</button>`;
    $('exit').onclick = reset;
    const buttons = [];
    const picked = [];
    const words = core.shuffle(q.tokens || q.choices);
    if (order && words.join(' ')===q.answer) words.push(words.shift());
    function refresh() {
      $('sentence').textContent = picked.map(i=>words[i]).join(' ') || 'ここに英文が入ります';
      $('undo').disabled = !picked.length;
      $('check').disabled = picked.length !== words.length;
    }
    function judge(value) {
      const correct = value === q.answer;
      if (!correct) missed.push(q);
      panel.querySelectorAll('button:not(#exit)').forEach(b=>b.disabled=true);
      $('feedback').classList.toggle('warning',!correct);
      $('feedback').innerHTML = `<strong>${correct?'正解！':'もう一度確認'}　${q.answer}${order?(q.prompt.endsWith('？')?'?':'.'):''}</strong><p>${q.tip}</p>`;
      $('next').disabled = false;
      $('next').hidden = false;
      $('next').focus();
    }
    words.forEach((word,i) => {
      const b = document.createElement('button');
      b.textContent = word;
      b.onclick = () => {
        if (!order) { b.classList.add('picked'); judge(word); return; }
        picked.push(i);
        b.disabled = true;
        refresh();
      };
      buttons.push(b);
      $('choices').append(b);
    });
    if (order) {
      refresh();
      $('undo').onclick = () => { buttons[picked.pop()].disabled=false; refresh(); };
      $('check').onclick = () => judge($('sentence').textContent);
    }
    $('next').onclick = () => ++index<deck.length ? render() : finish();
    focusPanel();
  }

  function finish() {
    panel.innerHTML = `<h2>今回の結果</h2><div class="result"><strong class="big">${deck.length-missed.length} / ${deck.length} 問正解</strong></div>
      ${missed.length?'<button class="primary" id="retry">間違えた '+missed.length+'問だけ解き直す</button>':'<strong>全問正解！</strong>'}
      <button id="restart">最初に戻る</button>`;
    if (missed.length) $('retry').onclick = () => start(missed);
    $('restart').onclick = reset;
    focusPanel();
  }
  function reset() {
    panel.hidden = true;
    $('setup').hidden = false;
    $('begin').focus();
  }
  $('begin').disabled = false;
  $('begin').onclick = () => start(questions());
})();
