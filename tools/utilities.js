'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const {words,timing,romanize,lookup,locationFields} = EnglishTools;
  const status = message => { $('notice').textContent = message; };
  const tool = document.body.dataset.tool;
  const sample = 'Good morning, everyone. Today I want to share a small habit that changed the way I learn English. Every morning, I read one short story out loud.';
  const clock = s => Math.floor(s/60)+'分'+String(s%60).padStart(2,'0')+'秒';
  if ($('copy')) $('copy').onclick = async () => {
    const text = $('answer').textContent;
    try {
      await navigator.clipboard.writeText(text);
      status('コピーしました。');
    } catch {
      const r = document.createRange();
      r.selectNodeContents($('answer'));
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(r);
      status('選択した文字を手動でコピーしてください。');
    }
  };
  if ($('script')) {
    $('example').onclick = () => {
      $('script').value = sample;
      $('script').dispatchEvent(new Event('input'));
    };
    $('clear').onclick = () => {
      $('script').value = '';
      $('script').dispatchEvent(new Event('input'));
      $('script').focus();
    };
  }
  if (tool === 'speech-time') {
    function calculate() {
      const minutes = $('minutes'), rate = $('rate');
      const count = words($('script').value).length;
      const result = timing(count, minutes.valueAsNumber, rate.valueAsNumber);
      $('count').textContent = count+'語';
      if (!minutes.validity.valid || !rate.validity.valid || !result) {
        $('answer').textContent = '制限時間は0.5〜120分、速度は50〜300語/分で入力してください。';
        $('diff').textContent = '';
        return;
      }
      const {target,seconds} = result;
      $('answer').textContent = count ? '推定 '+clock(seconds) : '目標 '+target+'語';
      const gap = target-count;
      $('diff').textContent = !count ? '原稿を入れると、読み終わるまでの時間を表示します。' :
        '目標 '+target+'語 · '+(gap < 0 ? -gap+'語ほど減らすと収まります。' : gap ? 'あと約'+gap+'語入ります。' : 'ちょうど制限時間です。');
    }
    const paragraphs = [];
    document.querySelectorAll('details[data-duration]').forEach(section => {
      section.querySelectorAll('p[lang="en"]').forEach(p => paragraphs.push(p.textContent));
      const text = [...paragraphs, $('speech-ending').textContent].join('\n\n');
      const button = section.querySelector('button');
      button.hidden = false;
      button.onclick = () => {
        const script = $('script');
        if (script.value.trim() && script.value !== text &&
            !window.confirm('入力中の原稿を例文に置き換えますか？')) return;
        script.value = text;
        $('minutes').value = section.dataset.duration;
        $('rate').value = '100';
        calculate();
        $('minutes').focus({preventScroll:true});
        $('minutes').scrollIntoView({block:'center'});
        status('例文を入力し、速度を毎分100語に設定しました。');
      };
    });
    document.querySelector('main').addEventListener('input',calculate);
    calculate();
  }

  if (tool === 'read-aloud') {
    const synth = window.speechSynthesis;
    const available = !!synth && !!window.SpeechSynthesisUtterance;
    const script = $('script');
    let generation = 0, current, voices = [];
    function refresh() {
      const previous = $('voice').value;
      voices = synth.getVoices().filter(v=>/^en([-_]|$)/i.test(v.lang));
      $('voice').replaceChildren(new Option('英語（自動選択）',''));
      voices.forEach(v=>$('voice').add(new Option(v.name+' · '+v.lang+(v.localService?'（端末内）':''),v.voiceURI)));
      if (voices.some(v=>v.voiceURI===previous)) $('voice').value = previous;
    }
    function reset(message='') {
      generation++;
      if (current) synth.cancel();
      current = null;
      $('play').disabled = !available || !script.value.trim();
      $('stop').disabled = $('pause').disabled = true;
      $('pause').textContent = '一時停止';
      $('rate').disabled = $('voice').disabled = !available;
      $('count').textContent = words(script.value).length+'語';
      status(available ? message : 'この環境では読み上げを利用できません。音声合成対応ブラウザをお試しください。');
    }
    if (available) {
      refresh();
      synth.onvoiceschanged = refresh;
    }
    script.oninput = () => reset();
    $('stop').onclick = () => reset('停止しました。');
    $('pause').onclick = () => {
      if (synth.paused) {
        synth.resume();
        $('pause').textContent = '一時停止';
        status('読み上げ中');
      } else {
        synth.pause();
        $('pause').textContent = '再開';
        status('一時停止中');
      }
    };
    $('play').onclick = () => {
      const id = ++generation;
      const voice = voices.find(v=>v.voiceURI===$('voice').value);
      const pieces = script.value.trim().match(/[\s\S]{1,170}(?:[.!?]\s+|\s+|$)|[\s\S]{1,170}/g);
      let index = 0;
      $('play').disabled = $('voice').disabled = $('rate').disabled = true;
      $('stop').disabled = $('pause').disabled = false;
      function next() {
        if (id !== generation) return;
        if (index === pieces.length) return reset('読み上げが終わりました。');
        const fail = () => {
          if (generation === id) reset('再生できませんでした。英語音声の設定や接続を確認し、別の声を選んでください。');
        };
        try {
          current = new SpeechSynthesisUtterance(pieces[index++]);
          current.lang = voice?.lang || 'en-US';
          if (voice) current.voice = voice;
          current.rate = Number($('rate').value);
          current.onend = next;
          current.onerror = fail;
          status('読み上げ中 · '+index+' / '+pieces.length);
          if (synth.paused) synth.resume();
          synth.speak(current);
        } catch { fail(); }
      }
      next();
    };
    window.addEventListener('pagehide',()=>reset());
    reset();
  }

  if (tool === 'romaji') {
    function convert() {
      const literal = $('style').value === 'literal';
      const names = [$('family').value,$('given').value].map(s=>romanize(s,literal));
      const valid = !names.includes(null) && names.some(Boolean);
      if ($('order').value === 'given') names.reverse();
      const name = names.filter(Boolean).join(' ');
      $('answer').textContent = valid ? ($('upper').checked ? name.toUpperCase() : name) : '—';
      $('copy').disabled = !valid;
      status(names.includes(null) ? '姓・名それぞれに、読みをひらがなかカタカナで入力してください。' : '');
    }
    document.querySelector('main').addEventListener('input',convert);
    $('example').onclick = () => {
      $('family').value='さとう';
      $('given').value='しょうた';
      convert();
    };
    convert();
  }

  if (tool === 'address') {
    let data, matches = [], version = 0;
    async function download() {
      const res = await fetch('/tools/address/places.gz');
      if (!res.ok) throw Error();
      const bytes = new Uint8Array(await res.arrayBuffer());
      const body = new Blob([bytes]).stream();
      const text = await new Response(bytes[0]===31 ? body.pipeThrough(new DecompressionStream('gzip')) : body).text();
      if (!/^\d{7}\t/.test(text)) throw Error();
      return text.split('\n');
    }
    const fields = ['postal','pref','city','street','building'];
    function render() {
      const [postal,pref,city,street,building] = fields.map(k=>$(k).value.trim().normalize('NFKC'));
      const valid = pref && city && street && /^[0-9]{3}-?[0-9]{4}$/.test(postal) &&
        [pref,city,street,building].every(v=>/^[ -~]*$/.test(v));
      $('answer').textContent = valid ? [building,street,city+', '+pref+' '+postal.replace(/^(\d{3})(\d{4})$/,'$1-$2'),'JAPAN'].filter(Boolean).join('\n') : '—';
      $('copy').disabled = !valid;
      status(valid ? '番地・部屋番号と地名の表記を確認してからコピーしてください。' :
        '郵便番号7桁と、都道府県・市区町村・町名と番地を英数字で入力してください。建物名も英字に直してください。');
    }
    function select() {
      const row = matches[$('choices').selectedIndex];
      if (!row) return;
      const values = locationFields(row);
      for (const k of fields) $(k).value = values[k] || '';
      $('editor').hidden = false;
      render();
      if (!row.tail) status('町名の前に番地を追加してください。建物名・部屋番号も入力できます。');
    }
    function clear() {
      version++;
      $('choose').hidden = $('editor').hidden = true;
      $('choices').replaceChildren();
      fields.forEach(k=>$(k).value='');
      $('answer').textContent = '';
      matches = [];
      status('');
    }
    $('query').oninput = clear;
    $('choices').onchange = select;
    $('editor').oninput = render;
    $('manual').onclick = () => {
      clear();
      $('editor').hidden = false;
      $('postal').focus();
      render();
    };
    $('example').onclick = () => {
      $('query').value='東京都千代田区丸の内１丁目９番１号';
      $('lookup').requestSubmit();
    };
    $('lookup').onsubmit = async event => {
      event.preventDefault();
      clear();
      const id = version;
      status('全国の住所辞書を読み込んでいます…');
      try {
        data ||= download();
        const lines = await data;
        if (id !== version) return;
        matches = lookup(lines,$('query').value);
      } catch {
        data = null;
        if (id === version) status('辞書を読み込めません。再試行するか、手入力で作成してください。');
        return;
      }
      if (!matches.length) return status('一致する町域がありません。郵便番号7桁か、都道府県から町名までを入力してください。');
      const multiple = matches.length > 1;
      $('choose').hidden = !multiple;
      for (const m of matches) $('choices').add(new Option(m.label+' · '+m.code));
      if (multiple) {
        $('choices').selectedIndex = -1;
        status('該当する町域を選択してください。');
      } else select();
    };
  }
})();
