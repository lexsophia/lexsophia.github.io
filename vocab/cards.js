// Same-origin assets only. The QR always opens the public quiz, never a private invitation.
const VocabCards = (() => {
  async function load(src) {
    const img = new Image();
    img.src = src;
    await img.decode();
    return img;
  }
  async function draw(format, result, estimate) {
    const wide = format === 'wide';
    const og = !result;
    const daily = result?.mode === 'daily';
    const [title,accent,owl] = og || daily ? ['10 QUESTIONS','#81f4d0','blue'] : VocabRecords.ranks[result.rank];
    const [art,qr] = await Promise.all([load('/img/'+(og?'lexsophia-owls-hero.png':'owl-'+owl+'.png')),load('/vocab/diagnosis-qr.png')]);
    const canvas = document.createElement('canvas');
    const w = canvas.width = wide ? 1200 : 1080;
    const h = canvas.height = wide ? 630 : format === 'story' ? 1920 : 1350;
    const ctx = canvas.getContext('2d');
    function text(value,x,y,size,color='#fff',max=w-144) {
      ctx.font = 'bold '+size+'px "Geist", "Noto Sans JP", sans-serif';
      ctx.fillStyle = color;
      ctx.fillText(value,x,y,max);
    }
    function dot(x,y,r,color) {
      ctx.beginPath();
      ctx.arc(x,y,r,0,Math.PI*2);
      ctx.fillStyle = color;
      ctx.fill();
    }
    const gradient = ctx.createLinearGradient(0,0,w,h);
    gradient.addColorStop(0,'#151638');
    gradient.addColorStop(1,'#4922a1');
    ctx.fillStyle = gradient;
    ctx.fillRect(0,0,w,h);
    const top = wide ? 76 : format === 'story' ? 240 : 110;
    const bottom = h-top;
    const cx = wide ? 927 : 540;
    const cy = wide ? 262 : top+326;
    const radius = wide ? 192 : 269;
    for (const scale of [1.35,1.15,1]) dot(cx,cy,radius*scale,accent+'22');
    dot(cx+radius,cy-radius*.72,14,'#ffca63');
    dot(cx-radius*.9,cy+radius*.7,9,'#ff97b1');
    const height = og ? 0 : radius*1.58;
    const width = og ? 520 : height*art.width/art.height;
    const ah = width*art.height/art.width;
    ctx.drawImage(art,cx-width/2,cy-ah/2,width,ah);
    text('LexSophia',72,top,wide?36:51);
    text('VOCABULARY   /   '+(daily?'DAILY 10':'CHECK'),wide?290:470,top-3,wide?20:28,accent);
    const y = wide ? 176 : top+665;
    const available = wide ? 615 : 930;
    text(og?'無料  •  全30問':daily?result.day+'　60秒チャレンジ':'RANK  '+result.rank+'   /   '+title,72,y,wide?33:48,accent,available);
    text(og?'英単語力診断':daily?result.correct+' / 10問正解':estimate,68,y+(wide?108:145),wide?86:122,'#fff',available);
    text(og?'あなたは何語知ってる？':daily?'毎日変わる、みんなの10問':'推定語彙数（試算）　正答数 '+result.correct+' / 30',72,y+(wide?173:226),wide?32:42,'#e7ddff',available);
    if (!og) {
      ctx.fillStyle='#ffffff32';
      ctx.fillRect(72,y+(wide?207:275),available,12);
      ctx.fillStyle=accent;
      ctx.fillRect(72,y+(wide?207:275),available*result.correct/result.total,12);
    }
    text(og?'推定語彙数とランクをチェック':daily?'60秒で何問解ける？':'あなたは何語知ってる？',72,bottom-(wide?48:81),wide?32:48,accent,wide?740:690);
    text('mylexsophia.com/vocab/',72,bottom,wide?27:34);
    const size = wide ? 148 : 185;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(qr,w-72-size,bottom+16-size,size,size);
    return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob ? resolve(blob) : reject(new Error('PNG unavailable')),'image/png'));
  }
  return {draw};
})();
