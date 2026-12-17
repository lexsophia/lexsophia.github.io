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
  const items = (unit,practice) => units[unit][2].slice(practice?5:0,practice?8:5)
    .map(line => ({unit,parts:line.split('|')}));
  function home() {
    app.innerHTML = menu;
    if (location.hash === '#junior' || document.readyState === 'complete') app.scrollIntoView();
    button('30問の診断を始める',()=>run(units.flatMap((_,i)=>items(i,false)),true));
    app.insertAdjacentHTML('beforeend','<h3>単元を選んで練習（各3問）</h3>');
    units.forEach(([name],i)=>button(name,()=>run(items(i,true))));
  }
  function run(list,diagnosis=false,back=null) {
    const deck = shuffle(list);
    const missed = [];
    let index = 0;
    function question() {
      const {unit,parts:[prompt,right,b,c,tip]} = deck[index];
      show(`<small>${diagnosis?'習熟度診断':units[unit][0]}　${index+1} / ${deck.length} 問</small>
        <progress aria-label="問題番号" value="${index+1}" max="${deck.length}"></progress>
        <h2 lang="en">${prompt}</h2>`);
      for (const word of shuffle([right,b,c])) {
        button(word,()=>{
          const ok = word===right;
          if (!ok) missed.push(deck[index]);
          app.querySelectorAll('[data-choice]').forEach(el=>el.disabled=true);
          app.insertAdjacentHTML('beforeend',`<p role="status"><strong>${ok?'正解！':'正解は '+right}</strong><br>${tip}</p>`);
          button(index+1===deck.length?'結果を見る':'次の問題へ',()=>++index===deck.length?result():question());
          app.lastChild.focus();
        });
        app.lastChild.dataset.choice = '';
      }
      button(back?'元の結果に戻る':'中断して最初に戻る',back||home);
    }
    function result() {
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
      if(back) button('元の結果に戻る',back);
      button('最初に戻る',()=>{home();app.focus();app.scrollIntoView()});
    }
    question();
  }
  home();
})();
