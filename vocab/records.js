// Keep only summaries in this browser. Keep review IDs and streaks, never answer text.
const VocabRecords = (() => {
  const key = 'lx.vocab.history.v2';
  const ranks = {
    SSS:['語彙の覇者','#ffd66a','amber'], SS:['単語マスター','#ffcb67','amber'],
    S:['語彙の達人','#d2afff','violet'], A:['上級チャレンジャー','#92d9ff','blue'],
    B:['実力派','#7fe9ce','blue'], C:['成長株','#ffba86','amber'],
    D:['期待のルーキー','#ffaccd','pink'], E:['ことばの探検家','#ffbceb','pink'], F:['はじめの一歩','#c1caff','violet']
  };
  const today = (time = Date.now()) => new Date(time + 9*3600000).toISOString().slice(0,10);
  const validDay = d => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d) && Number.isFinite(Date.parse(d));
  const int = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
  const validEstimate = n => n === null || (int(n,10000) && n%500 === 0);
  const skills = ['meaning','context','synonym','collocation','polysemy'];
  const minimum = mode => mode === 'daily' ? 5 : 1;
  const answered = res => res.total - res.unknown;
  const eligible = res => answered(res) >= minimum(res.mode);
  function summaries(run) {
    const bySkill = {};
    for (const key of skills) {
      const stat = run.bySkill?.[key];
      if (stat && int(stat.total,30) && stat.total && int(stat.correct,stat.total))
        bySkill[key] = {correct:stat.correct,total:stat.total};
    }
    return {correct:int(run.correct,30) ? run.correct : null, bySkill};
  }
  function read() {
    try {
      const {daily, runs, words = []} = JSON.parse(localStorage.getItem(key));
      return {
        words:Array.isArray(words) ? words.filter(w=>w && typeof w.id==='string' && int(w.hits,2) && validDay(w.due)) : [],
        daily:daily.filter(r => validDay(r.day) && int(r.correct,10)),
        runs:runs.filter(r => validDay(r.day) && int(r.score,100) && validEstimate(r.estimate) &&
          typeof r.rank==='string' && Object.hasOwn(ranks,r.rank) && ['adaptive','challenge'].includes(r.mode)).map(r=>({...r,...summaries(r)}))
      };
    } catch { return {daily:[], runs:[], words:[]}; }
  }
  function due(data, day = today()) {
    return data.words.filter(w=>w.hits<2 && w.due<=day).slice(0,10);
  }
  function updateWords(data, res) {
    const tomorrow = today(Date.now()+86400000);
    const wrong = new Set(res.review.map(r=>r.id));
    const touched = res.mode==='review' ? res.ids : [...wrong];
    const queue = new Map(data.words.map(w=>[w.id,w]));
    for (const id of touched) {
      const old = queue.get(id);
      if (!old && res.mode==='review' && !wrong.has(id)) continue;
      const hits = wrong.has(id) ? 0 : Math.min(2,old.hits+1);
      queue.delete(id);
      queue.set(id,{id,hits,due:tomorrow});
    }
    data.words = Array.from(queue.values());
  }
  function record(res) {
    const data = read();
    if (res.mode!=='review' && res.total != null && !eligible(res)) return false;
    if (res.review) updateWords(data,res);
    if (res.mode === 'daily') {
      const row = data.daily.find(r => r.day === res.day);
      if (row) row.correct = Math.max(row.correct, res.correct);
      else data.daily.push({day:res.day, correct:res.correct});
    } else if (res.mode === 'adaptive' || res.mode === 'challenge') {
      data.runs.push({day:today(), mode:res.mode, rank:res.rank, score:res.score, estimate:res.vocabulary?.estimate ?? null, ...summaries(res)});
    } else if (res.mode !== 'review') return true;
    try { localStorage.setItem(key, JSON.stringify(data)); return true; } catch { return false; }
  }
  function streak(rows, date = today()) {
    const days = new Set(rows.map(r => r.day));
    let t = Date.parse(date) - (days.has(date) ? 0 : 86400000);
    let n = 0;
    while (days.has(new Date(t).toISOString().slice(0,10))) { n++; t -= 86400000; }
    return n;
  }
  function challengeURL(result, include) {
    const params = new URLSearchParams({v:result.version, seed:result.seed});
    if (include) params.set('r', JSON.stringify([result.correct,result.elapsedMs,result.rank,result.vocabulary?.estimate ?? null]));
    return 'https://mylexsophia.com/vocab/?mode=challenge#'+params;
  }
  function parseInvite(value, version) {
    const params = new URLSearchParams(value);
    const seed = params.get('seed');
    if (!seed || seed.length > 32 || !seed.trim() || seed !== seed.trim() ||
        (params.get('v') !== version && !(params.get('mode') === 'challenge' && !params.has('v')))) return null;
    const invite = {seed};
    if (params.get('v') === version && params.has('r')) {
      try {
        const payload = JSON.parse(params.get('r'));
        if (!Array.isArray(payload) || payload.length !== 4) return invite;
        const [correct, elapsedMs, rank, estimate] = payload;
        if (int(correct,30) && int(elapsedMs,86400000) && typeof rank === 'string' && Object.hasOwn(ranks,rank) && validEstimate(estimate))
          invite.opponent = {mode:'challenge', version, seed, correct, elapsedMs, rank, vocabulary:estimate == null ? null :
            {estimate, limit:estimate === 0 ? 'lower' : estimate === 10000 ? 'upper' : null}};
      } catch { /* Invalid comparisons never prevent playing the same set. */ }
    }
    return invite;
  }
  return {key, today, due, answered, eligible, minimum, record, read, streak, ranks, challengeURL, parseInvite, clear:() => localStorage.removeItem(key)};
})();
if (typeof module !== 'undefined') module.exports = VocabRecords;
