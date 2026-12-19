// Shared presentation for a single comparable series. Never include answer text.
const ScoreChart = (() => {
  function target() {
    try {
      const n=Number(StudyPlanner.load()?.goal ?? JSON.parse(localStorage.getItem('lexsophia.goal.v1')));
      return Number.isInteger(n) && n>=300 && n<=990 ? n : null;
    } catch { return null; }
  }
  function draw(host,points,max,unit,goal=null) {
    const high=points.reduce((a,b)=>a.value>=b.value?a:b);
    const last=points.at(-1);
    const y=v=>184-142*v/max;
    const ticks=max===990?[300,500,700,990]:max===495?[150,250,350,495]:[0,max/2,max];
    const gap=goal-last.value;
    host.innerHTML=`<div class="sc-summary">最新 ${last.value}${unit}　自己ベスト ${high.value}${unit}
      ${goal?'<span>目標 '+goal+'点 · '+(gap>0?'あと'+gap+'点':'達成')+'</span>':''}</div>
      <div class="sc-scroll"><div class="sc-frame"></div></div>
      <output class="sc-detail" aria-live="polite"></output>`;
    const frame=host.querySelector('.sc-frame');
    const scroll=frame.parentElement;
    const output=host.querySelector('output');
    frame.style.minWidth=(82+Math.max(0,points.length-1)*50)+'px';
    function select(i) {
      const p=points[i], r=p.record||{};
      const info=[p.day||'日付不明', '表示順 '+(i+1),p.value+unit];
      if (Number.isInteger(r.correct)&&Number.isInteger(r.total)&&r.total>0)
        info.push(r.correct+'/'+r.total+'問正解（'+Math.round(100*r.correct/r.total)+'%）');
      if (Number.isFinite(r.listeningScore)) info.push('L '+r.listeningScore);
      if (Number.isFinite(r.readingScore)) info.push('R '+r.readingScore);
      output.textContent=info.join(' · ');
      frame.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
      frame.querySelectorAll('button')[i].setAttribute('aria-pressed','true');
    }
    function paint() {
      const w=frame.clientWidth;
      if (!w) return;
      const xs=points.map((p,i)=>points.length===1?w/2:54+(w-82)*i/(points.length-1));
      const line=points.map((p,i)=>xs[i]+','+y(p.value)).join(' ');
      const svg=frame.querySelector('svg');
      const active=frame.querySelector('[aria-pressed=true]')?.dataset.index;
      if(svg && svg.clientWidth===w && svg.getAttribute('width')===String(w)) return;
      frame.innerHTML=`<svg width="${w}" height="220" aria-hidden="true">
        <defs><linearGradient id="sc-fill" x2="0%" y2="100%"><stop stop-color="#0076ff" stop-opacity=".21"/><stop offset="1" stop-color="#0076ff" stop-opacity="0"/></linearGradient></defs>
        ${ticks.map(t=>`<path d="M36 ${y(t)}H${w-10}" stroke="#e4eaf1"/><text x="30" y="${y(t)+4}" text-anchor="end">${t}</text>`).join('')}
        ${goal?`<path d="M36 ${y(goal)}H${w-10}" stroke="#8741ff" stroke-width="2" stroke-dasharray="6 5"/>`:''}
        <polygon points="${xs[0]},184 ${line} ${xs.at(-1)},184" fill="url(#sc-fill)"/>
        <polyline points="${line}" pathLength="1" fill="none" stroke="#0676ee" stroke-width="3.5" stroke-linejoin="round"/>
        ${points.map((p,i)=>`<text x="${xs[i]}" y="210" text-anchor="middle">${p.day?Number(p.day.slice(5,7))+'/'+Number(p.day.slice(-2)):'—'}</text>`).join('')}
      </svg>`;
      points.forEach((p,i)=>{
        const b=document.createElement('button');
        b.type='button';
        b.dataset.index=i;
        b.style.left=xs[i]+'px';
        b.style.top=y(p.value)+'px';
        b.setAttribute('aria-label',(p.day||'')+' '+p.value+unit+' の詳細');
        b.innerHTML='<b>'+p.value+'</b>'+(p===high?'<span aria-hidden="true">♛</span>':'');
        b.onclick=()=>select(i);
        frame.appendChild(b);
      });
      select(active??points.length-1);
      scroll.scrollLeft=scroll.scrollWidth;
    }
    paint();
    if (typeof ResizeObserver!=='undefined') {
      const observer=new ResizeObserver(()=>{
        if (!frame.isConnected) observer.disconnect();
        else paint();
      });
      observer.observe(frame);
    }
  }
  return {draw,target};
})();
