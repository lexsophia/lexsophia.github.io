'use strict';
const EnglishTools = (() => {
  const words = text => text.match(/[a-zA-Z0-9]+(?:['’\-][a-zA-Z0-9]+|[.,](?=\d)\d+)*/g) || [];
  function timing(count, minutes, rate) {
    if (![minutes, rate].every(Number.isFinite) || minutes <= 0 || rate <= 0) return null;
    return {seconds:Math.ceil(count * 60 / rate), target:Math.floor(minutes * rate)};
  }

  const kana = {};
  for (const row of [
    'あいうえお a i u e o','かきくけこ ka ki ku ke ko','さしすせそ sa shi su se so',
    'たちつてと ta chi tsu te to','なにぬねの na ni nu ne no','はひふへほ ha hi fu he ho',
    'まみむめも ma mi mu me mo','やゆよ ya yu yo','らりるれろ ra ri ru re ro','わゐゑをん wa i e o n',
    'がぎぐげご ga gi gu ge go','ざじずぜぞ za ji zu ze zo','だぢづでど da ji zu de do',
    'ばびぶべぼ ba bi bu be bo','ぱぴぷぺぽ pa pi pu pe po','ゔ vu'
  ]) {
    const [letters,...sounds] = row.split(' ');
    [...letters].forEach((c,i) => { kana[c] = sounds[i]; });
  }
  for (const c of 'きぎしじちぢにひびぴみり') {
    const stem = kana[c].slice(0,-1);
    [...'ゃゅょ'].forEach((y,i) => {
      kana[c+y] = stem + (['sh','j','ch'].includes(stem) ? '' : 'y') + 'auo'[i];
    });
  }
  Object.assign(kana,{'ふぁ':'fa','ふぃ':'fi','ふぇ':'fe','ふぉ':'fo','てぃ':'ti','でぃ':'di',
    'しぇ':'she','じぇ':'je','ちぇ':'che','うぃ':'wi','うぇ':'we','うぉ':'wo','ゔぁ':'va','ゔぃ':'vi','ゔぇ':'ve','ゔぉ':'vo'});
  function romanize(value, literal = false) {
    const s = value.normalize('NFKC').trim().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
    // Common compound name with a vowel boundary (松 + 浦).
    if (s === 'まつうら') return 'Matsuura';
    let out = '', last = '', double = false;
    for (let i=0; i<s.length; i++) {
      if (s[i] === '・' && last && !double && i < s.length-1) {
        last = '';
        continue;
      }
      if (s[i] === 'っ') {
        if (double) return null;
        double = true;
        continue;
      }
      if (s[i] === 'ー' && /[aeiou]$/.test(last) && !double) {
        if (literal) out += last.slice(-1);
        continue;
      }
      let sound = kana[s.slice(i,i+2)];
      if (sound) i++;
      else sound = kana[s[i]];
      if (!sound) return null;
      if (double) {
        if (/^[aeioun]/.test(sound)) return null;
        out += sound.startsWith('ch') ? 't' : sound[0];
        double = false;
      }
      if (last === 'n' && /^[bmp]/.test(sound)) out = out.slice(0,-1) + 'm';
      if (literal && last === 'n' && /^[aeiouy]/.test(sound)) out += "'";
      const long = (sound === 'u' && /[ou]$/.test(last)) || (sound === 'o' && last.endsWith('o') && i < s.length-1);
      if (literal || !long) out += sound;
      last = long ? '' : sound;
    }
    return double ? null : out.slice(0,1).toUpperCase() + out.slice(1);
  }

  const normalize = text => text.normalize('NFKC').replace(/[\s〒]/g,'').replace(/[−‐‑–—―]/g,'-');
  const townName = t => t.startsWith('以下に掲載') ? '' : normalize(t).split('(')[0];
  function lookup(lines, input) {
    const q = normalize(input).replace(/^(\d{3})ー(?=\d{4})/,'$1-');
    const zip = q.match(/^(\d{3})-?(\d{4})/)?.[0] || '';
    const digits = zip.replace('-','');
    const rest = q.slice(zip.length);
    if (!zip && rest.length < 3) return [];
    let best = -1, found = [];
    for (const line of lines) {
      if (zip ? !line.startsWith(digits) : !line.includes(rest.slice(0,2))) continue;
      const [code,pref,city,town,pr,cr,tr] = line.split('\t');
      const name = townName(town);
      const prefixes = [pref+city+name,city+name];
      if (zip && name) prefixes.push(name);
      const match = prefixes.find(p=>rest.startsWith(p)) || '';
      if (!zip && (!match || !name)) continue;
      if (match.length < best) continue;
      if (match.length > best) { found = []; best = match.length; }
      found.push({code,label:pref+city+town,pr,cr,tr:name ? tr.split('(')[0].trim() : '',tail:rest.slice(match.length)});
    }
    return found;
  }
  function locationFields(row) {
    const title = text => text.toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase());
    const city = title(row.cr).replace(/ (Shi|Ku|Gun|Machi|Cho|Chou|Son|Mura)\b/g,(_,s)=>'-'+s.toLowerCase());
    const tail = row.tail.replace(/(\d)(丁目|番地の|番地|番|の|号)(?=\d)/g,'$1-').replace(/(\d)(番地|号)$/,'$1');
    return {postal:row.code.slice(0,3)+'-'+row.code.slice(3),pref:title(row.pr.replace(/ (KEN|TO|FU)$/,'')),
      city, street:[tail,title(row.tr)].filter(Boolean).join(' ')};
  }
  return {words,timing,romanize,lookup,locationFields};
})();
if (typeof module !== 'undefined') module.exports = EnglishTools;
