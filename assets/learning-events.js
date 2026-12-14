// Only allow coarse actions. Never include the current query, hash or user input.
window.trackLearning = (() => {
  const events = new Set(['vocab_start','vocab_progress','vocab_complete','vocab_share','vocab_image_save',
    'vocab_challenge_start','vocab_daily_complete','vocab_retry','vocab_review','teap_start','teap_complete','planner_create']);
  const modes = new Set(['daily','review','adaptive','challenge','quick','study','exam','manual','auto','writing']);
  const skills = new Set(['reading','listening','speaking','writing']);
  const methods = new Set(['copy','x','line','native','story','post','wide']);
  return (name, {mode, skill, method, milestone} = {}) => {
    if (!events.has(name) || typeof window.gtag !== 'function') return;
    const data = {page_location:location.origin+location.pathname, page_referrer:document.referrer.split(/[?#]/)[0]};
    if (modes.has(mode)) data.mode = mode;
    if (skills.has(skill)) data.skill = skill;
    if (methods.has(method)) data.method = method;
    if (name === 'vocab_progress' && [10,20].includes(milestone)) data.milestone = milestone;
    try { window.gtag('event', name, data); } catch { /* Analytics must never block a session. */ }
  };
})();
