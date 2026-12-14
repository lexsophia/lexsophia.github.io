'use strict';
(() => {
  const m = StudyPlanner;
  const el = id => document.getElementById(id);
  const text = (id, value) => { el(id).textContent = value; };
  const today = m.dateKey();
  const fields = ['current','goal','balance','focus','week','weekend','exam'];
  const read = name => {
    try { return JSON.parse(localStorage.getItem('lexsophia.' + name + '.v1')); }
    catch { return null; }
  };
  const history = read('history');
  const recent = Array.isArray(history) && history.find(h => h?.mode === 'combined' && Number.isFinite(h.score));
  let plan, week = 0, thinkTimers = [];
  function clearThinking() {
    for (const id of thinkTimers) clearTimeout(id);
    thinkTimers = [];
    el('thinking').hidden = true;
    el('submit-plan').disabled = false;
    el('submit-plan').textContent = '学習計画を作る →';
  }
  let saved = m.load(), adjusted;
  el('link-home').checked = saved?.linked ?? true;
  el('redistribute').checked = !!saved?.redistribute;
  for (let i=1;i<=7;i++) el('focus').add(new Option('Part ' + i,i));
  el('exam').min = m.offset(today,1);
  el('exam').max = m.offset(today,730);
  const exam = read('examDate');
  el('exam').value = typeof exam === 'string' && exam > today && exam <= el('exam').max ? exam : m.offset(today,90);
  const goal = read('goal');
  if (Number.isInteger(goal) && goal >= 300 && goal <= 990) el('goal').value = goal;

  function syncFocusChips() {
    const val = String(el('focus').value || 0);
    for (const btn of document.querySelectorAll('#focus-chips .sp-chip')) {
      const active = btn.dataset.part === val;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active);
    }
  }
  for (const btn of document.querySelectorAll('#focus-chips .sp-chip')) {
    btn.onclick = () => {
      el('focus').value = btn.dataset.part;
      syncFocusChips();
      el('planner').oninput();
    };
  }
  function setValues(values) {
    for (const id of fields) if (id in values) el(id).value = values[id] ?? '';
    syncFocusChips();
    el('result').hidden = true;
    text('saved-message','');
    text('error','');
  }
  function useDiagnostic() {
    clearThinking();
    const weak = Object.entries(recent.parts || {})
      .filter(([id,p]) => /^[1-7]$/.test(id) && p?.total > 0 && p.correct < p.total)
      .sort(([,a],[,b]) => a.correct/a.total - b.correct/b.total)[0];
    setValues({current: recent.score, balance: recent.listeningScore, focus: weak?.[0] || 0});
    text('source','直近の総合診断から点数と重点Partを反映しました。必要に応じて調整できます。');
  }
  el('import-score').hidden = !recent;
  el('import-score').onclick = useDiagnostic;
  el('remove').hidden = !saved;
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    if (today !== m.dateKey() || JSON.stringify(saved) !== JSON.stringify(m.load())) location.reload();
    else if (plan && !el('result').hidden) show(plan);
  });
  if (saved && !saved.paused && saved.exam > today && saved.start <= today) {
    setValues(saved);
    text('source','保存済みの計画を表示中。変更後は再度保存してください。');
    show(saved);
  } else {
    if (saved?.paused) {
      setValues({...saved,exam:''});
      text('source','計画を再開するには試験日を設定してください。');
    } else if (recent) useDiagnostic();
    else text('source','現在点は入力例です。手元のスコアに変更してください。');
    if (saved) text('notice','保存した計画の期間外です。新しい試験日で作成できます。');
  }
  const transfer = ToolFlow.take();
  if (ToolFlow.score(transfer?.current)) {
    const {current,goal,balance,daily}=transfer;
    const hasTime=[15,30,45,60,90,120].includes(daily);
    const section=n=>Number.isInteger(n) && n>=5 && n<=495 && n%5===0;
    const patch={current,balance:section(balance) && section(current-balance) ? balance : null};
    if (hasTime) Object.assign(patch,{week:daily,weekend:daily});
    if (ToolFlow.score(goal) && goal>=300 && (hasTime || !saved || transfer.explicitGoal === true)) patch.goal=goal;
    setValues(patch);
    text('source',(hasTime?'勉強時間の試算':'正解数からの予想点')+'を反映しました。保存するまで既存の計画は変わりません。');
  } else {
    try {
      const draft = JSON.parse(sessionStorage.getItem('lx.hoursDraft'));
      sessionStorage.removeItem('lx.hoursDraft');
      if (draft && Date.now()-draft.at < 60000 && document.referrer.split('?')[0].endsWith('/toeic-study-hours/')) {
        setValues({current:draft.current,goal:draft.goal,week:draft.daily,weekend:draft.daily,balance:null,focus:0});
        text('source','勉強時間シミュレーターから点数と学習時間を反映しました。');
      }
    } catch {}
  }
  {
    const qs = new URLSearchParams(location.search);
    const qGoal = Number(qs.get('goal'));
    const qCur = Number(qs.get('current'));
    const patch = {};
    if (Number.isInteger(qCur) && qCur >= 10 && qCur <= 990 && qCur % 5 === 0) patch.current = qCur;
    if (Number.isInteger(qGoal) && qGoal >= 300 && qGoal <= 990 && qGoal % 5 === 0) patch.goal = qGoal;
    if (Object.keys(patch).length) {
      setValues(patch);
      text('source', (patch.goal ? '目標' + patch.goal + '点' : '現在' + patch.current + '点') + 'のガイドから反映しました。条件を調整して作成できます。');
    }
  }

  function calendar() {
    el('calendar').replaceChildren();
    const days = m.distance(today,plan.exam);
    for (let i=week; i<Math.min(days,week+7); i++) {
      const date = m.offset(today,i);
      const d = m.schedule(adjusted,date);
      const row = document.createElement('p');
      const title = document.createElement('strong');
      title.textContent = date.slice(5).replace('-','/') + '（' + '日月火水木金土'[new Date(date).getUTCDay()] + '）';
      if (!d.minutes) {
        const rest = document.createElement('span');
        rest.className = 'sp-cal-rest';
        rest.textContent = '休み';
        row.append(title, rest);
      } else {
        const meta = document.createElement('span');
        meta.className = 'sp-cal-meta';
        const badge = document.createElement('span');
        badge.className = 'sp-cal-badge';
        badge.textContent = d.phase + ' · ' + d.minutes + '分';
        const detail = document.createElement('span');
        detail.className = 'sp-cal-tasks';
        detail.textContent = d.tasks.map(([label,n]) => label + ' ' + n + '分').join(' ／ ');
        meta.append(badge, detail);
        row.append(title, meta);
      }
      el('calendar').append(row);
    }
    el('prev').disabled = !week;
    el('next').disabled = week+7 >= days;
  }

  function show(p) {
    plan = p;
    week = 0;
    const r = StudyLog.progress(p,today,StudyLog.read());
    adjusted = r.adjusted;
    const {minutes,count,pace} = r;
    const d = m.schedule(adjusted,today);
    text('headline', p.current+'点 → '+p.goal+'点 ｜ '+p.exam+' 受験');
    const duration=StudyLog.duration;
    text('need',r.need ? duration(r.remaining) : '目標到達済み');
    text('available',duration(minutes));
    text('pace','試験まで'+r.days+'日 · 学習できる日 '+count+'日 ｜ ' +
      (!r.remaining ? '維持・復習を続けましょう' : !count ? '空き時間がありません' :
      '学習日あたり平均'+pace+'分'+(minutes < r.remaining ? '（目標・日程の見直しを検討）' : '（予定内）')));
    const percent=r.need ? Math.min(100,Math.floor(100*r.done/r.need)) : 100;
    el('plan-progress').value=percent;
    text('logged','試算の中心値 '+duration(r.need)+' · 記録済み '+duration(r.done)+'（'+percent+'%）');
    text('plan-status',StudyLog.paceText(r)+'。学習時間での比較です。');
    const added=Object.entries(r.extra).map(([date,n])=>date.slice(5)+' ＋'+n+'分');
    text('shift-preview',added.length ? (p.redistribute?'再配分中　':'再配分案　')+added.join(' ／ ')+
      (r.deficit?' · 残り'+duration(r.deficit)+'は日程の見直しが必要です。':'') :
      r.deficit?'追加できる学習日がありません。':'振り替える時間はありません。');
    text('phase', d.minutes ? '今日の'+d.phase+' · '+d.minutes+'分' : '今日は休みです');
    el('tasks').replaceChildren();
    for (const [label,n,href] of d.tasks) {
      const a = document.createElement('a');
      a.href = href;
      a.onclick = e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
        const style=document.createElement('style');
        style.textContent='@view-transition { navigation: none; }';
        document.head.append(style);
        window.addEventListener('pageshow',()=>style.remove(),{once:true});
      };
      const span = document.createElement('span');
      span.textContent = n+'分 →';
      a.append(label,span);
      el('tasks').append(a);
    }
    calendar();
    el('result').hidden = false;
  }

  el('planner').oninput = () => {
    clearThinking();
    el('result').hidden = true;
    text('source','現在点を変更すると、その時点から必要時間を再計算します。');
    text('saved-message','');
    text('error','');
    text('notice','');
  };
  el('planner').onsubmit = e => {
    e.preventDefault();
    if (stale()) return;
    clearThinking();
    const p = {start:today};
    for (const id of fields) p[id] = id === 'exam' ? el(id).value : Number(el(id).value);
    if (!el('balance').value) p.balance = null;
    p.redistribute=el('redistribute').checked;
    if (!m.valid(p)) return text('error','総合点とListening点を確認してください。Readingも5〜495点の範囲です。');
    if (!m.summary(p,today).minutes) return text('error','試験前日までに学習時間が取れるように、曜日ごとの時間を変更してください。');
    const nextPlan=StudyLog.revise(saved,p,today,StudyLog.read());
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      show(nextPlan);
      window.trackLearning?.('planner_create');
      el('result').focus();
      return;
    }
    el('result').hidden = true;
    el('result').classList.remove('is-entering');
    el('submit-plan').disabled = true;
    el('submit-plan').textContent = '計算中…';
    el('thinking-bar').style.width = '15%';
    text('thinking-step','目標スコアまでの必要時間を試算しています');
    el('thinking').hidden = false;
    el('thinking').scrollIntoView({behavior:'smooth',block:'nearest'});
    thinkTimers.push(
      setTimeout(() => {
        el('thinking-bar').style.width = '42%';
        text('thinking-step','試験日までの残り日数と曜日ペースを逆算中');
      }, 550),
      setTimeout(() => {
        el('thinking-bar').style.width = '72%';
        text('thinking-step','重点PartとL/Rバランスを配分に反映しています');
      }, 1150),
      setTimeout(() => {
        el('thinking-bar').style.width = '95%';
        text('thinking-step','日別メニューと週間カレンダーを仕上げています');
      }, 1750),
      setTimeout(() => {
        clearThinking();
        show(nextPlan);
        window.trackLearning?.('planner_create');
        el('result').classList.add('is-entering');
        el('result').focus();
      }, 2200)
    );
  };
  el('next').onclick = () => { week += 7; calendar(); };
  el('prev').onclick = () => { week -= 7; calendar(); };
  el('print').onclick = () => window.print();
  el('redistribute').onchange = () => {
    show({...plan,redistribute:el('redistribute').checked});
    text('saved-message','変更を確定するには保存してください。');
  };
  function stale() {
    if (today===m.dateKey() && JSON.stringify(saved)===JSON.stringify(m.load())) return false;
    text('notice','日付または別の画面の計画が変わりました。再読み込みしてから変更してください。');
    el('notice').scrollIntoView({block:'center'});
    return true;
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !stale() && plan && !el('result').hidden) show(plan);
  });
  el('save').onclick = () => {
    if (stale()) return;
    try {
      plan={...plan,linked:el('link-home').checked};
      if (plan.linked) {
        localStorage.setItem('lexsophia.goal.v1',JSON.stringify(plan.goal));
        localStorage.setItem('lexsophia.examDate.v1',JSON.stringify(plan.exam));
      }
      localStorage.setItem(m.key,JSON.stringify(plan));
      saved=plan;
      el('remove').hidden = false;
      text('saved-message','保存しました。ホームの「今日の学習メニュー」で確認できます。');
    } catch { text('saved-message','保存できません。ブラウザのストレージ設定を確認してください。'); }
  };
  el('remove').onclick = () => {
    if (stale()) return;
    try {
      localStorage.removeItem(m.key);
      saved=null;
      el('result').hidden=true;
      el('remove').hidden = true;
      text('source','');
      text('saved-message','');
      text('notice','保存した計画を削除しました。');
    } catch { text('notice','削除できませんでした。'); }
  };
})();
