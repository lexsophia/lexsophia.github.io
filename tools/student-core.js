const StudentTools = (() => {
  const presets = [
    [5,6,7,8,10,12,13,14],
    [4,5,6,7,10,12,14,17],
    [6,7,8,9,10,11,12,12]
  ];

  function score(r,l,rMax,lMax) {
    if (![r,l,rMax,lMax].every(Number.isInteger) || Math.min(r,l,rMax,lMax)<0 ||
        Math.max(r,l)>100 || Math.max(rMax,lMax)>10000 || !(rMax+lMax)) return null;
    const points = r*rMax + l*lMax;
    return {reading:r*rMax/100, listening:l*lMax/100, total:points/100,
      max:rMax+lMax, percent:points/(rMax+lMax)};
  }

  function schedule(start,minutes) {
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(start) ||
        minutes.length!==8 || !minutes.every(n=>Number.isInteger(n) && n>0 && n<=80)) return null;
    const [h,m] = start.split(':').map(Number);
    const clock = elapsed => {
      const t = h*60+m+elapsed;
      const pad = n => String(n).padStart(2,'0');
      return (t>=1440?'翌 ':'') + pad(Math.floor(t/60)%24)+':'+pad(t%60);
    };
    let elapsed = 0;
    const rows = minutes.map(n => {
      elapsed += n;
      return {end:clock(elapsed), left:80-elapsed};
    });
    return {rows, review:80-elapsed, finish:clock(80)};
  }

  function shuffle(items) {
    const shuffled = [...items];
    for (let i=items.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];
    }
    return shuffled;
  }
  return {presets,score,schedule,shuffle};
})();
if (typeof module !== 'undefined') module.exports = StudentTools;
