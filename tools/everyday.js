(() => {
  const app = document.querySelector('.ut-app');
  const mode = document.body.dataset.tool;
  const $ = id => document.getElementById(id);
  const input = $('value');
  const results = $('results');
  const status = $('status');
  const core = Everyday;
  const units = {
    ft:['ft','cm'], in:['in','cm'], yd:['yd','cm'], mi:['mi','km'],
    lb:['lb','kg'], oz:['oz','g'], gal:['US gal','L'], F:['°F','°C']
  };
  let reverse = false;

  function calculate(raw) {
    switch (mode) {
      case 'phone': {
        const phone = core.phone(raw);
        if (!phone) return '日本の固定電話・携帯・050番号を先頭の0から、または +81 形式で入力してください。';
        return [['国際表記',phone[0]],['国番号を別に選ぶ場合（Japan +81）',phone[1]],['国内表記',phone[2]]];
      }
      case 'date': {
        const dates = core.date(raw);
        return dates ? [['アメリカ式',dates[0]],['イギリス式',dates[1]],['日の序数',dates[2]],['米国式・曜日なし',dates[0].split(', ').slice(1).join(', ')],['英国式・曜日なし',dates[1].replace(/^[A-Za-z]+,? +/,'')]] : '有効な日付を選択してください。';
      }
      case 'months': {
        const option = input.selectedOptions[0];
        return [['正式名',option.value],['略称',option.dataset.abbr],['例文',option.dataset.example]];
      }
      case 'readability': {
        const stats = core.readability(raw);
        if (!stats) return '英語の文章を入力してください。';
        const {words,sentences,grade} = stats;
        const rows = [['語数・文数',words+'語 / '+sentences+'文'],['平均文長',(words/sentences).toFixed(1)+'語']];
        if (words < 30) return [['判定には30語以上が必要です','あと'+(30-words)+'語'],...rows];
        const guide = grade < 6 ? '米国の小学校程度まで' : grade < 9 ? '米国の中学校程度' : grade < 13 ? '米国の高校程度' : '米国の大学程度以上';
        return [['読みやすさの目安'+(words<100?'（短文のため参考値）':''),guide],
          ['Coleman–Liau 指数',grade.toFixed(1)],...rows,
          ['読み方のヒント',words/sentences > 20 ? '長い文は接続詞や関係詞の前で区切り、主語と動詞を探しましょう。' : '知らない単語に印を付け、段落の要点を一文にまとめてみましょう。']];
      }
    }
    const n = core.parse(raw);
    if (!n) return '整数部18桁、小数部12桁までの数を入力してください。カンマは3桁ごとに入れます。';
    switch (mode) {
      case 'numbers':
        return [['英語の読み方',core.cardinal(n)],['数字',core.shift(n,0)],['万・億・兆の表記',core.japanese(n)]];
      case 'ordinal': {
        if (n.negative || n.fraction || n.digits.length > 9 || n.digits === '0') return '1〜999,999,999の整数を入力してください。';
        const [suffix, words] = core.ordinal(Number(n.digits));
        return [['序数',suffix],['英語のつづり',words],['例：第'+n.digits+'回の会議','the '+suffix+' meeting']];
      }
      case 'large-numbers': {
        const power = Number($('scale').value);
        if (n.digits.length + power > 18 && n.digits !== '0') return '換算後の整数部は18桁まで対応しています。';
        const full = core.shift(n,power);
        return [['数字',full],['日本語の位',core.japanese(core.parse(full))],
          ...[['million',6],['billion',9],['trillion',12]].map(([name,k]) => [name,core.shift(n,power-k)+' '+name])];
      }
      case 'units': {
        const unit = $('unit').value;
        const [from,to] = units[unit];
        const x = Number(core.shift(n,0).replace(/,/g,''));
        if (Math.abs(x) > 1e9 || n.fraction.length > 6 || (n.negative && unit !== 'F')) return '10億以下・小数6桁までで入力してください。負の値は温度のみ対応します。';
        const y = core.convert(x,unit,reverse);
        const format = v => Number(v.toPrecision(10)).toLocaleString('en-US',{maximumSignificantDigits:10});
        const rows = [['換算結果',format(y)+' '+(reverse?from:to)],['入力値',format(x)+' '+(reverse?to:from)]];
        if (unit === 'ft') {
          const inches = Math.round((reverse?y:x)*120);
          rows.push(['フィート＋インチ（概算）',Math.floor(inches/120)+' ft '+(inches%120)/10+' in']);
        }
        return rows;
      }
    }
  }

  function update() {
    status.textContent = '';
    results.replaceChildren();
    if (mode === 'units') {
      const pair = units[$('unit').value];
      $('direction').textContent = reverse ? pair[1]+' → '+pair[0] : pair.join(' → ');
    }
    const value = input.value.trim();
    const rows = value ? calculate(value) : '値を入力してください。';
    if (typeof rows === 'string') {
      results.textContent = rows;
      return;
    }
    rows.forEach(([label,text],i) => {
      const row = document.createElement('div');
      const name = document.createElement('small');
      name.textContent = label;
      const answer = document.createElement('strong');
      answer.textContent = text;
      if (!i) answer.className = 'big';
      row.append(name,answer);
      if (mode !== 'readability') {
        const copy = document.createElement('button');
        copy.type = 'button';
        copy.textContent = 'コピー';
        copy.setAttribute('aria-label',label+'をコピー');
        copy.onclick = async () => {
          try {
            await navigator.clipboard.writeText(text);
            status.textContent = label+'をコピーしました。';
          } catch {
            const range = document.createRange();
            range.selectNodeContents(answer);
            window.getSelection().removeAllRanges();
            window.getSelection().addRange(range);
            status.textContent = '選択した結果を手動でコピーしてください。';
          }
        };
        row.append(copy);
      }
      results.append(row);
    });
  }
  if (mode === 'date') {
    const today = new Date();
    input.value = new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
  }
  if (mode === 'months') {
    input.selectedIndex = new Date().getMonth();
    document.querySelectorAll('[data-month]').forEach(button => {
      button.onclick = () => {
        input.value = button.dataset.month;
        update();
        input.focus({preventScroll:true});
        app.scrollIntoView({block:'center'});
      };
    });
  }
  if ($('swap')) $('swap').onclick = () => { reverse = !reverse; update(); };
  if ($('clear')) $('clear').onclick = () => { input.value = ''; update(); input.focus(); };
  if ($('sample')) $('sample').onclick = () => { input.value = input.defaultValue; update(); };
  if ($('speak')) {
    $('speak').hidden = !('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window);
    $('speak').onclick = () => {
      const el = results.querySelector(mode === 'ordinal' ? 'div:nth-child(2) strong' : 'strong');
      if (!el) return;
      speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(el.textContent);
      utterance.lang = 'en-US';
      utterance.onerror = e => {
        if (!['interrupted','canceled'].includes(e.error)) status.textContent = '端末で英語の音声を再生できませんでした。';
      };
      speechSynthesis.speak(utterance);
    };
    window.addEventListener('pagehide', () => window.speechSynthesis?.cancel());
  }
  app.addEventListener('input',update);
  app.addEventListener('change',update);
  update();
})();
