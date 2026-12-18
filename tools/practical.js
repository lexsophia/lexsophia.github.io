(() => {
  const $ = id => document.getElementById(id);
  const app = $('practical');
  const mode = app.dataset.mode;
  const input = $('entry');
  const output = $('out');
  const status = $('notice');
  if (mode==='abbreviations') {
    const rows = [...app.querySelectorAll('li')];
    input.oninput = () => {
      const term = input.value.trim().normalize('NFKC').toLowerCase();
      rows.forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(term));
      const count = rows.filter(row=>!row.hidden).length;
      status.textContent = count ? count+'件' : '該当なし。別の英単語や日本語を試してください。';
    };
    input.oninput();
    return;
  }
  if(mode==='quiz-maker'){
    $('create').onclick = () => {
      const pairs = Practical.wordPairs(input.value);
      $('exercise').replaceChildren();
      if(!pairs) {
        status.textContent='1行に「英単語,日本語」を1組、合計1〜50組で入力してください。';
        return;
      }
      for(let i=pairs.length-1;i>0;i--) {
        const j = Math.floor(Math.random()*(i+1));
        [pairs[i],pairs[j]]=[pairs[j],pairs[i]];
      }
      const side = Number($('kind').value);
      const heading = document.createElement('h2');
      heading.textContent='単語テスト　'+pairs.length+'問';
      const list = document.createElement('ol');
      const key = document.createElement('details');
      key.innerHTML='<summary>答えを確認</summary>';
      pairs.forEach(([a,b],i)=>{
        const row = document.createElement('li');
        row.textContent=(side?b:a)+'　________________';
        list.append(row);
        const answer = document.createElement('p');
        answer.textContent=(i+1)+'. '+(side?a:b);
        key.append(answer);
      });
      $('exercise').append(heading,list,key);
      $('print').hidden=false;
      status.textContent='問題を作りました。印刷時は答えを隠します。';
    };
    app.oninput=()=>{ $('exercise').replaceChildren(); $('print').hidden=true; status.textContent=''; };
    $('print').onclick=()=>window.print();
    return;
  }
  const option = ()=>$('kind').value;
  function result(value) {
    switch(mode) {
      case 'word-count': return EnglishTools.words(value).length+' words\n'+Array.from(value).length+' 文字（空白・改行込み）\n'+Array.from(value.replace(/\s/g,'')).length+' 文字（空白・改行なし）';
      case 'letter-case':return Practical.convert(value,option());
      case 'cursive':return value;
      case 'fractions':return Practical.fraction(value);
      case 'time':return Practical.time(value)?.join('\n');
      case 'email-subject':return value.trim() ? option()+' '+value.trim() : null;
      case 'salutation':return option()==='team' ? 'Dear Hiring Manager,' : value.trim() ? option()+value.trim()+',' : null;
      case 'shoe-size':{
        const women = option()==='women';
        const cm = Number(value);
        return cm+' cm → US '+(cm-(women?17:18))+'（'+(women?'ウィメンズ':'メンズ')+'）';
      }
    }
  }
  function update(){
    status.textContent='';
    if(mode==='salutation') input.disabled=option()==='team';
    const value = result(input.value);
    output.textContent = value || app.dataset.error;
    $('copy-out').disabled=!value;
    if(mode==='cursive') {
      output.style.fontSize=option()+'px';
      if(/[^\x00-\x7f]/.test(input.value)) status.textContent='英数字以外は別の書体で表示される場合があります。';
    }
  }
  app.oninput=update;
  app.onchange=update;
  $('copy-out').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(output.textContent);
      status.textContent='コピーしました。';
    }catch{
      const range=document.createRange();
      range.selectNodeContents(output);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      status.textContent='選択した文字をコピーしてください。';
    }
  };
  update();
})();
