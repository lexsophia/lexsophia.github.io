const Practical = (() => {
  const numbers = typeof module !== 'undefined' ? require('./everyday-core.js') : (typeof Everyday === "undefined" ? null : Everyday);
  const cardinal = n => numbers.cardinal({digits:String(n)});
  function fraction(raw) {
    const input = raw.normalize('NFKC').trim().replace(/−/g,'-');
    const match = input.match(/^(-?)(\d{1,9})\s*\/\s*(\d{1,9})$/);
    if (!match) {
      const parsed = numbers.parse(input);
      return parsed && numbers.cardinal(parsed);
    }
    const [,sign,a,b] = match;
    const d = Number(b);
    if (!d) return null;
    const many = Number(a)!==1;
    const denom = d===1 ? (many?'wholes':'whole') :
      d===2 ? (many?'halves':'half') :
      (d===4?'quarter':numbers.ordinal(d)[1])+(many?'s':'');
    return (sign?'minus ':'') + cardinal(Number(a))+' '+denom;
  }
  function time(value) {
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return null;
    const [h,m] = value.split(':').map(Number);
    const hour = h%12||12;
    const minute = (m<10?'oh ':'') + cardinal(m);
    const clock = hour+':'+value.slice(3)+(h<12?' a.m.':' p.m.');
    const amount = {15:'a quarter',30:'half',45:'a quarter'}[m] || cardinal(Math.min(m,60-m)) + (m%5 ? (m===1||m===59?' minute':' minutes') : '');
    const spoken = !m ? ({0:'midnight',12:'noon'}[h] || cardinal(hour)+" o'clock") :
      amount + (m<=30?' past '+cardinal(hour):' to '+cardinal(hour%12+1));
    return [clock,cardinal(hour)+(m?' '+minute:" o'clock"),spoken];
  }
  function wordPairs(value) {
    const rows = value.split(/\r?\n/).filter(s=>s.trim());
    if (!rows.length || rows.length>50) return null;
    const pairs = rows.map(row=>row.split(/[,，\t]/).map(x=>x.trim()));
    if (pairs.some(r=>r.length!==2||!r[0]||!r[1])) return null;
    return pairs;
  }
  function convert(text,mode) {
    switch (mode) {
      case 'upper': return text.toUpperCase();
      case 'lower': return text.toLowerCase();
      case 'words': return text.toLowerCase().replace(/\b[a-z][a-z']*/g,w=>w[0].toUpperCase()+w.slice(1));
      case 'sentence': return text.toLowerCase().replace(/(^|[.!?]\s+|\n)\s*[a-z]/g,m=>m.toUpperCase()).replace(/\bi\b/g,'I');
    }
  }
  return {fraction,time,wordPairs,convert};
})();
if(typeof module!=='undefined') module.exports=Practical;
