// Save only local question references and choices. Never serialize result markup.
const DiagnosticKit = (() => {
  function checkpoint(name) {
    const key = 'lx-draft-v1:' + name;
    return {
      load() {
        try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
      },
      save(value) {
        try { localStorage.setItem(key, JSON.stringify(value)); return true; }
        catch { return false; }
      },
      clear() { try { localStorage.removeItem(key); } catch {} }
    };
  }

  function card(container, title, score, detail) {
    const panel = document.createElement('details');
    panel.className = 'lx-score-image';
    panel.innerHTML = '<summary>結果画像を作成・シェア</summary><canvas width="1080" height="1350"></canvas><a download="LexSophia.png">画像を保存</a><button type="button" hidden>画像を共有</button><p role="status"></p>';
    container.append(panel);
    const canvas = panel.querySelector('canvas');
    const download = panel.querySelector('a');
    const share = panel.querySelector('button');
    const status = panel.querySelector('p');
    const ctx = canvas.getContext('2d');
    if (!ctx) return panel.remove();
    panel.addEventListener('toggle', async function draw() {
      if (!panel.open) return;
      panel.removeEventListener('toggle',draw);
      const background = ctx.createLinearGradient(0,0,1080,1350);
      background.addColorStop(0,'#e3dcff');
      background.addColorStop(1,'#c4efed');
      ctx.fillStyle = background;
      ctx.fillRect(0,0,1080,1350);
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(64,64,952,1222,64);
      else ctx.rect(64,64,952,1222);
      ctx.fill();
      const text = (value,y,size,color='#17213a') => {
        ctx.font = 'bold '+size+'px sans-serif';
        ctx.fillStyle = color;
        ctx.textAlign = 'center';
        ctx.fillText(value,540,y,860);
      };
      text('LexSophia',192,54);
      text(title,350,62);
      text(score,555,140,'#5622cc');
      text(detail,665,44);
      text('mylexsophia.com' + location.pathname,1194,37,'#5630ae');
      const owl = new Image();
      owl.src = '/img/owl-violet.png';
      try {
        await owl.decode();
        const w = 370 * owl.naturalWidth / owl.naturalHeight;
        ctx.drawImage(owl,540-w/2,730,w,370);
      } catch { text('ENGLISH CHECK',930,52); }
      download.href = canvas.toDataURL('image/png');
      canvas.toBlob(blob => {
        if (!blob || !navigator.share || !navigator.canShare) return;
        const data = {files:[new File([blob],'LexSophia.png',{type:blob.type})]};
        if (!navigator.canShare(data)) return;
        share.hidden = false;
        share.onclick = async () => {
          try { await navigator.share(data); }
          catch (error) { if (error.name !== 'AbortError') status.textContent = '画像を保存してから共有してください。'; }
        };
      });
    });
  }
  return {checkpoint,card};
})();
