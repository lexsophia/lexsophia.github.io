// Only allow coarse actions. Never include the current query, hash or user input.
window.trackLearning = (() => {
  const events = new Set(['vocab_first_answer','vocab_result','vocab_timeout','vocab_abandon',
    'teap_first_answer','teap_result','teap_abandon','teap_timeout','vocab_start','vocab_progress','vocab_complete','vocab_share','vocab_image_save',
    'vocab_challenge_start','vocab_daily_complete','vocab_retry','vocab_review','teap_start','teap_complete','planner_create']);
  const modes = new Set(['daily','review','adaptive','challenge','quick','study','exam','manual','auto','writing']);
  const skills = new Set(['reading','listening','speaking','writing']);
  const methods = new Set(['copy','x','line','native','story','post','wide']);
  let active, answered;
  const emit = (name, {mode, skill, method, milestone} = {}) => {
    if (name === 'teap_start' || name === 'vocab_start') {
      active = {mode,skill};
      answered = false;
    }
    if (name === 'teap_first_answer') {
      if (!active || answered) return;
      answered = true;
    }
    if (['teap_result','vocab_result','vocab_abandon','teap_abandon'].includes(name)) active = null;
    if (!events.has(name) || typeof window.gtag !== 'function') return;
    const data = {page_location:location.origin+location.pathname, page_referrer:document.referrer.split(/[?#]/)[0]};
    if (modes.has(mode)) data.mode = mode;
    if (skills.has(skill)) data.skill = skill;
    if (methods.has(method)) data.method = method;
    if (name === 'vocab_progress' && [10,20].includes(milestone)) data.milestone = milestone;
    try { window.gtag('event', name, data); } catch { /* Analytics must never block a session. */ }
  };
  window.addEventListener?.('pagehide', event => {
    if (active && !event.persisted) emit(active.skill ? 'teap_abandon' : 'vocab_abandon',active);
  });
  return emit;
})();
