// Pure conversions shared by the everyday English tools.
const Everyday = (() => {
  const small = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
  const tens = 'zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  const scales = ['', 'thousand', 'million', 'billion', 'trillion', 'quadrillion'];
  const normalize = s => s.normalize('NFKC').trim().replace(/−/g, '-');

  function parse(raw) {
    const value = normalize(raw);
    if (!/^[+-]?(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)(?:\.[0-9]{1,12})?$/.test(value)) return null;
    const [whole, fraction = ''] = value.replace(/^[+-]|,/g, '').split('.');
    const digits = whole.replace(/^0+(?=.)/, '');
    if (digits.length > 18) return null;
    return {digits, fraction, negative: value.startsWith('-') && /[1-9]/.test(digits + fraction)};
  }

  function group(n) {
    if (n < 20) return small[n];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? '-' + small[n % 10] : '');
    return small[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + group(n % 100) : '');
  }

  function cardinal({digits, fraction, negative}) {
    const parts = [];
    for (let end = digits.length, i = 0; end > 0; end -= 3, i++) {
      const n = Number(digits.slice(Math.max(0, end - 3), end));
      if (n) parts.unshift((group(n) + ' ' + scales[i]).trim());
    }
    return (negative ? 'minus ' : '') + (parts.join(' ') || 'zero') +
      (fraction ? ' point ' + [...fraction].map(d => small[d]).join(' ') : '');
  }

  function ordinal(n) {
    const suffix = [11,12,13].includes(n % 100) ? 'th' : (['th','st','nd','rd'][n % 10] || 'th');
    const irregular = {one:'first', two:'second', three:'third', five:'fifth', eight:'eighth', nine:'ninth', twelve:'twelfth'};
    const words = cardinal({digits:String(n)}).replace(/[a-z]+$/, w => irregular[w] || w.replace(/y$/, 'ie') + 'th');
    return [n + suffix, words];
  }

  function date(raw) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return null;
    const d = new Date(raw + 'T00:00:00Z');
    if (!Number(raw.slice(0,4)) || isNaN(d) || d.toISOString().slice(0,10) !== raw) return null;
    const format = locale => d.toLocaleDateString(locale, {timeZone:'UTC', weekday:'long', year:'numeric', month:'long', day:'numeric'});
    return [format('en-US'), format('en-GB'), ordinal(d.getUTCDate()).join(' · ')];
  }

  function phone(raw) {
    const n = normalize(raw).replace(/[\s()‐‑–ー-]/g,'').replace(/^\+81/, '0');
    if (!/^0(?:[56789]0\d{8}|[1-9]\d{8})$/.test(n) ||
        (/^0[56789]0/.test(n) && n.length !== 11) || /^0(?:120|570|800)/.test(n)) return null;
    return ['+81' + n.slice(1), n.slice(1), n];
  }

  // Shift a decimal string without rounding, including fractions smaller than one yen.
  function shift({digits, fraction, negative}, power) {
    const all = digits + fraction;
    const point = digits.length + power;
    const int = point <= 0 ? '0' : all.slice(0,point).padEnd(point,'0');
    const frac = (point <= 0 ? '0'.repeat(-point) + all : all.slice(point)).replace(/0+$/, '');
    return (negative ? '-' : '') + BigInt(int).toLocaleString('en-US') + (frac ? '.' + frac : '');
  }
  function japanese(n) {
    const [int, frac] = shift(n,0).replace(/[-,]/g,'').split('.');
    const units = ['', '万', '億', '兆', '京'];
    let out = '';
    for (let i = 0, end = int.length; end > 0; end -= 4, i++) {
      const part = Number(int.slice(Math.max(0,end-4),end));
      if (part) out = part + units[i] + out;
    }
    return (n.negative ? '−' : '') + (out || '0') + (frac ? (int.length > 4 && int.endsWith('0000') ? '0.' : '.') + frac : '');
  }

  function readability(text) {
    // Keep initials together. Retain a final period before a likely new sentence.
    const normalized = text.replace(/\b(?:[A-Za-z]\.){2,}/g, (abbr, offset) => {
      const next = text.slice(offset + abbr.length);
      const boundary = /^\s+(?:I|We|He|She|It|They|The|This|That|My|You)\b/.test(next);
      return abbr.replace(/\./g,'') + (boundary ? '.' : '');
    }).replace(/\b(Mr|Mrs|Ms|Dr|Prof)\.(?=\s+[A-Z])/g,'$1')
      .replace(/(\d)\.(?=\d)/g,'$1');
    const words = normalized.match(/[a-z]+(?:['’-][a-z]+)*/gi) || [];
    if (!words.length || /[ぁ-ヿ一-鿿]/u.test(text)) return null;
    const letters = words.join('').replace(/[^a-z]/gi,'').length;
    const sentences = normalized.split(/[.!?]+/).filter(s => /[a-z]/i.test(s)).length;
    const grade = 5.88 * letters / words.length - 29.6 * sentences / words.length - 15.8;
    return {words:words.length, sentences, grade:Math.round(grade*10)/10};
  }

  const factors = {ft:30.48, in:2.54, yd:91.44, mi:1.609344, lb:0.45359237, oz:28.349523125, gal:3.785411784};
  function convert(x, unit, reverse) {
    if (unit === 'F') return reverse ? x * 1.8 + 32 : (x-32)/1.8;
    return reverse ? x / factors[unit] : x * factors[unit];
  }
  return {parse, cardinal, ordinal, phone, date, shift, japanese, readability, convert};
})();
if (typeof module !== 'undefined') module.exports = Everyday;
