(() => {
  const app = document.querySelector('#junior');
  const menu = app.innerHTML;
  const units = juniorUnits;
  const shuffle = list => {
    const copy = [...list];
    for (let i=copy.length-1;i>0;i--) {
      const j = Math.floor(Math.random()*(i+1));
      [copy[i],copy[j]] = [copy[j],copy[i]];
    }
    return copy;
  };
  const button = (label,action) => {
    const el = document.createElement('button');
    el.textContent = label;
    el.onclick = action;
    app.append(el);
  };
  function show(html) {
    app.innerHTML = html;
    app.focus({preventScroll:true});
    app.scrollIntoView({block:'start',behavior:'instant'});
  }
  const draft = DiagnosticKit.checkpoint('junior');
  const item = (unit,id) => ({unit,id,parts:units[unit][2][id].split('|')});
  function items(unit,practice) {
    const ids = practice ? Array.from({length:10},(_,i)=>20+i) : Array.from({length:20},(_,i)=>i);
    return shuffle(ids).slice(0,practice?3:5).map(id=>item(unit,id));
  }
  function valid(saved) {
    if (!Array.isArray(saved?.ids) || saved.ids.length!==30 ||
        !Array.isArray(saved.answers) || saved.answers.length>30 ||
        !saved.answers.every(n=>[1,2,3].includes(n))) return false;
    const ids = saved.ids;
    return ids.every(n=>Number.isInteger(n) && n>=0 && n<120) &&
      new Set(ids).size===30 &&
      units.every((_,u)=>ids.filter(n=>Math.floor(n/20)===u).length===5);
  }
  function home() {
    app.innerHTML = menu;
    const saved = draft.load();
    if (valid(saved)) {
      button('続きから再開（'+saved.answers.length+' / 30問回答済み）',()=>{
        run(saved.ids.map(n=>item(Math.floor(n/20),n%20)),true,null,saved.answers);
      });
      button('途中の記録を削除',()=>{
        if(confirm('途中の診断を削除しますか？')) {draft.clear(); home();}
      });
    } else {
      button('30問の診断を始める',()=>run(units.flatMap((_,i)=>items(i,false)),true));
    }
    app.insertAdjacentHTML('beforeend','<h3>単元を選んで練習（各3問）</h3>');
    units.forEach(([name],i)=>button(name,()=>run(items(i,true))));
  }
  function run(list,diagnosis=false,back=null,resumed=null) {
    const deck = resumed ? list : shuffle(list);
    const answers = resumed || [];
    const missed = deck.filter((q,i)=>i<answers.length && answers[i]!==1);
    let index = answers.length;
    function save() {
      return !diagnosis || draft.save({ids:deck.map(q=>q.unit*20+q.id),answers});
    }
    function question() {
      const {unit,parts:[prompt,right,b,c,tip]} = deck[index];
      show(`<small>${diagnosis?'習熟度診断':units[unit][0]}　${index+1} / ${deck.length} 問</small>
        <progress aria-label="問題番号" value="${index+1}" max="${deck.length}"></progress>
        <h2 lang="en">${prompt}</h2>`);
      for (const word of shuffle([right,b,c])) {
        button(word,()=>{
          const ok = word===right;
          answers.push(deck[index].parts.indexOf(word));
          if (!ok) missed.push(deck[index]);
          if (!save()) app.insertAdjacentHTML('beforeend','<p>この端末では途中保存できません。</p>');
          app.querySelectorAll('[data-choice]').forEach(el=>el.disabled=true);
          app.insertAdjacentHTML('beforeend',`<p role="status"><strong>${ok?'正解！':'正解は '+right}</strong><br>${tip}</p>`);
          button(index+1===deck.length?'結果を見る':'次の問題へ',()=>++index===deck.length?result():question());
          app.lastChild.focus();
        });
        app.lastChild.dataset.choice = '';
      }
      button(back?'元の結果に戻る':'中断して最初に戻る',back||(()=>{home();app.focus();app.scrollIntoView()}));
    }
    function result() {
      if(diagnosis) draft.clear();
      const score = deck.length-missed.length;
      show(`<h2>${diagnosis?'診断結果':'練習結果'}　${Math.round(score*100/deck.length)}%</h2><p>${deck.length}問中${score}問正解${missed.length?'':'・全問正解！'}</p>`);
      if(missed.length) button('間違えた'+missed.length+'問を解き直す',()=>run(missed,false,back||result));
      if(diagnosis) {
        const counts = units.map((_,i)=>5-missed.filter(q=>q.unit===i).length);
        const low = Math.min(...counts);
        app.insertAdjacentHTML('beforeend','<p>単元を押すと別の3問に挑戦できます。</p>');
        units.forEach(([name,tip],i)=>{
          if(i%2===0) app.insertAdjacentHTML('beforeend',`<h3>中${1+i/2}の目安　${counts[i]+counts[i+1]} / 10</h3>`);
          button(`${name}　${counts[i]}/5`,()=>run(items(i,true),false,result));
          if(low<5 && counts[i]===low) app.insertAdjacentHTML('beforeend','<p>復習のポイント　'+tip+'</p>');
        });
      }
      if(diagnosis) DiagnosticKit.card(app,'中学英語習熟度診断',Math.round(score*100/30)+'%',score+' / 30問正解');
      if(back) button('元の結果に戻る',back);
      button('最初に戻る',()=>{home();app.focus();app.scrollIntoView()});
    }
    if(index===deck.length) return result();
    question();
    if (!save()) app.insertAdjacentHTML('beforeend','<p>この端末では途中保存できません。</p>');
  }
  home();
  const unit = new URLSearchParams(location.search).get('unit');
  if (/^[1-6]$/.test(unit)) run(items(Number(unit)-1,true));
})();
