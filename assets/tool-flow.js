// One same-tab handoff. Scores never go into the URL or the navigation event.
const ToolFlow = (() => {
  const key = 'lx.toolDraft.v1';
  const routes = new Set(['/', '/toeic-score-sugoi/', '/shukatsu-toeic/', '/toeic-score-calculator/', '/toeic-percentile/',
    '/toeic-study-hours/', '/study-planner/', '/score-gap/', '/admissions/',
    '/eiken/practice/', '/teap/quick-test/', '/teap/score-target/', '/teap/score-calculator/', '/ielts/reading-practice/',
    '/eiken/writing/', '/teap/study-plan/', '/ielts/study-plan/', '/tools/']);
  const score = n => Number.isInteger(n) && n >= 10 && n <= 990 && n % 5 === 0;
  // On legacy deep links, read parameters before loading analytics, then
  // remove numeric inputs from the current history entry. Keep routing keys.
  const initial = typeof lxToolInitial !== 'undefined' ? lxToolInitial : new URLSearchParams(location.search);
  if (typeof lxToolInitial === 'undefined' && ['/toeic-percentile/','/shukatsu-toeic/','/study-planner/'].includes(location.pathname)) {
    const clean = new URL(location.href);
    for (const name of ['current','goal','score']) clean.searchParams.delete(name);
    if (clean.href !== location.href) history.replaceState(history.state,'',clean.href);
  }
  function transfer(to, data) {
    try {
      sessionStorage.setItem(key, JSON.stringify({from:location.pathname,to,at:Date.now(),data}));
      return true;
    } catch { return false; }
  }
  function send(link, data) {
    link.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
      // A destination that replaces its default result on load can abort Chromium's
      // cross-document transition. Skip it for same-tab transfers only.
      if (document.startViewTransition) {
        const style=document.createElement('style');
        style.textContent='@view-transition { navigation: none; }';
        document.head.append(style);
        window.addEventListener('pageshow',()=>style.remove(),{once:true});
      }
      transfer(link.pathname,data());
    };
  }
  function take() {
    try {
      const raw = sessionStorage.getItem(key);
      sessionStorage.removeItem(key);
      const draft = JSON.parse(raw);
      if (!draft || draft.to !== location.pathname || !routes.has(draft.from) ||
          !Number.isFinite(draft.at) || Math.abs(Date.now()-draft.at)>120000) return;
      if (document.referrer && new URL(document.referrer).pathname !== draft.from) return;
      return draft.data;
    } catch { return; }
  }
  document.addEventListener('click',event=>{
    const link = event.target.closest('a[href]');
    if (!link || link.origin!==location.origin || link.pathname===location.pathname ||
        !routes.has(location.pathname) || !routes.has(link.pathname)) return;
    if (typeof gtag==='function') gtag('event','tool_navigation',{
      from_tool:location.pathname, to_tool:link.pathname,
      page_location:location.origin+location.pathname, page_referrer:location.origin
    });
  },true);
  return {send,take,score,transfer,initial};
})();
