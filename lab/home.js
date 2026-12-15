(() => {
  const panel = document.querySelector('.suggestion');
  const buttons = new Map();
  // Start with ordinary article links so every choice works without JS.
  const tips = {
    rest: [panel.querySelector('h3').textContent, panel.querySelector('#tip-body').textContent, panel.querySelector('a').textContent],
    short: ['昨日の単語を、3つ思い出そう。', '1分で何も見ずに書き出し、3分で答え合わせと例文作り。最後の1分で、もう一度答えを隠してみましょう。', '5分でできる復習法を読む →'],
    focus: ['通知を休ませて、まずは一段落。', '教材を開いたら、必要な連絡だけ受け取れる設定に。読み終わったら、途中で別のアプリを開きたくなった場面を振り返ってみましょう。', 'スマホと集中力の研究を読む →'],
    night: ['夜に選んだ3語を、朝にもう一度。', '今夜は例文を読んで、明日試す単語を3つ選びます。朝になったら、答えを見る前に日本語の意味から英語を言ってみましょう。', '睡眠と単語の記憶について読む →']
  };
  document.querySelectorAll('#today [data-tip]').forEach(link => {
    const key = link.dataset.tip;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = link.className;
    button.style.cssText = link.style.cssText;
    button.append(...link.childNodes);
    button.setAttribute('aria-pressed', String(key === 'rest'));
    buttons.set(key, button);
    button.onclick = () => {
      buttons.forEach((el, id) => el.setAttribute('aria-pressed', String(id === key)));
      panel.style.setProperty('--c', button.style.getPropertyValue('--c'));
      const [title, body, label] = tips[key];
      panel.querySelector('h3').textContent = title;
      panel.querySelector('#tip-body').textContent = body;
      const next = panel.querySelector('a');
      next.href = link.href;
      next.textContent = label;
    };
    link.replaceWith(button);
  });
})();
