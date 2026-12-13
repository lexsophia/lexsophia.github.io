'use strict';
(() => {
  const log = StudyLog, m = StudyPlanner;
  const el = id => document.getElementById(id);
  const text = (id,value) => { el(id).textContent=value; };
  const today = () => m.dateKey();
  const minute = n => Math.floor(n/60);
  const format = s => s > 0 && s < 60 ? '1分未満' : log.duration(minute(s));
  const names = log.labels;
  el('log-continue').onclick=()=>{
    const task=el('planner-today').querySelector('[data-pending]');
    if (task) task.click();
  };
  const dayInput = el('log-date');
  dayInput.max = dayInput.value = today();
  for (const [id,label] of Object.entries(names)) el('log-kind').add(new Option(label,id));
  el('log-kind').value = 'other';

  let selectedDay;
  function heatmap(data,now,monday) {
    const grid=el('heat-grid'), days=getAllStudyDaySet();
    const start=m.offset(monday,-63);
    if (!selectedDay || selectedDay<start || selectedDay>now) selectedDay=now;
    let count=0;
    grid.replaceChildren();
    for (const day of '月火水木金土日') {
      const label=document.createElement('small');
      label.textContent=day;
      grid.append(label);
    }
    for (let date=start; date<=now; date=m.offset(date,1)) {
      const {level,answers,secondsLogged}=log.heatDay(data[date],days.has(date));
      if (level) count++;
      const button=document.createElement('button');
      const detail=date+' · '+(level ? (secondsLogged ? format(secondsLogged) : '時間未計測')+
        (answers ? ' · '+answers+'問回答':'') : '記録なし');
      button.type='button';
      button.dataset.level=level;
      button.title=detail;
      button.setAttribute('aria-label',detail);
      button.setAttribute('aria-pressed',String(selectedDay===date));
      if (date===selectedDay) text('heat-detail',detail);
      button.onclick=()=>{
        grid.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
        selectedDay=date;
        button.setAttribute('aria-pressed','true');
        text('heat-detail',detail);
      };
      grid.append(button);
    }
    text('heat-total','直近10週間で '+count+'日学習 · '+start.slice(5)+' 〜 '+now.slice(5));
  }

  function report() {
    const data=log.read(), now=today(), a=log.week(data,now), b=log.week(data,now,1);
    if (el('history').classList.contains('is-active')) heatmap(data,now,a.monday);
    const delta=a.minutes-b.minutes;
    const diff = delta===0 ? '先週と同じ' : '先週比 '+(delta>0?'＋':'−')+log.duration(Math.abs(delta));
    text('week-time',a.monday+' 〜 '+m.offset(a.monday,6)+' ｜ '+log.duration(a.minutes)+' · '+diff);
    const rate = x => Math.round(100*x.correct/x.total);
    const change=a.total && b.total ? rate(a)-rate(b) : null;
    text('week-score',a.total+'問回答' + (a.total ? ' · 正答率 '+rate(a)+'%' : '') +
      (change===null ? '' : '（先週比 '+(change>0?'＋':'')+change+'ポイント）'));
    const p=m.load();
    let target=0, credited=0;
    if (p && !p.paused) for (let i=0;i<7;i++) {
      const date=m.offset(a.monday,i);
      if (date<p.start || date>=p.exam) continue;
      target+=m.budget(p,date);
      credited+=log.seconds(data[date]);
    }
    text('week-goal',target ? '週間計画 '+log.duration(target)+' · 達成率 '+Math.round(minute(credited)*100/target)+'%' : '週間の時間目標は学習計画から設定できます。');
    text('week-split',log.categories.map(k=>names[k]+' '+format(a.totals[k])).join(' ／ '));
    text('week-advice',a.weakest ? '今週はPart '+a.weakest+'の正答率が最も低めです。間違えた問題から解き直しましょう。' :
      a.total ? '今週の記録は全問正解です。別のPartにも挑戦しましょう。' : '今日の5問から始めましょう。');
  }
  const form=el('log-form');
  let editing=null, original=null;
  function reset() {
    editing=null;
    original=null;
    el('log-minutes').value='';
    text('log-add','追加する');
    el('log-cancel').hidden=true;
  }
  function entries() {
    const row=log.read()[dayInput.value];
    const list=el('log-items');
    list.replaceChildren();
    for (const item of row?.manual || []) {
      const line=document.createElement('div');
      const edit=document.createElement('button'), remove=document.createElement('button');
      edit.type=remove.type='button';
      edit.textContent='編集';
      remove.textContent='削除';
      edit.onclick=()=>{
        editing=item.id;
        original=JSON.stringify(item);
        el('log-kind').value=item.category;
        el('log-minutes').value=item.minutes;
        text('log-add','変更を保存');
        el('log-cancel').hidden=false;
        el('log-minutes').focus();
      };
      remove.onclick=()=>{
        if (!confirm('この学習記録を削除しますか？')) return;
        if (log.change(data=>{
          const day=data[dayInput.value];
          if (day) day.manual=day.manual?.filter(x=>x.id!==item.id);
        })) refresh('削除しました。');
      };
      line.append(names[item.category]+' '+item.minutes+'分 ',edit,remove);
      list.append(line);
    }
    text('log-auto','自動計測　'+format(Object.values(row?.auto||{}).reduce((a,b)=>a+b,0)));
  }
  function refresh(msg) {
    reset();
    entries();
    text('log-status',msg);
    refreshHomeLearning();
    report();
  }
  dayInput.onchange=()=>{reset();entries();};
  el('log-cancel').onclick=reset;
  el('log-panel').ontoggle=entries;
  window.addEventListener('pageshow',()=>{entries();report();});
  form.onsubmit=e=>{
    e.preventDefault();
    const date=dayInput.value, minutes=Number(el('log-minutes').value),category=el('log-kind').value;
    if (!date || date>today() || !Number.isInteger(minutes) || minutes<1 || minutes>1440) return;
    const row=log.read()[date];
    const old=row?.manual?.find(x=>x.id===editing);
    if (editing && (!old || JSON.stringify(old)!==original)) return refresh('別の画面で記録が変更されました。');
    if (log.seconds(row)/60+minutes-(old?.minutes||0)>1440) return text('log-status','1日の合計は24時間以内で入力してください。');
    const item={id:old?.id || window.crypto?.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2),created:old?.created||Date.now(),category,minutes};
    if (log.change(data=>{
      const day=data[date] ||= {};
      const items=day.manual ||= [];
      if (editing) day.manual=items.map(x=>x.id===editing ? item : x);
      else items.push(item);
    })) refresh(editing?'変更を保存しました。':'学習時間を追加しました。');
  };
  el('log-week').onclick=()=>{
    openHistory('home');
    el('week-report').scrollIntoView({block:'start'});
  };

  // A single clock owns each interval, separate from the diagnostic scoring timer.
  let last=Date.now(), activeUntil=0, kind=null, card=null;
  function activity() {
    if (document.hidden || !document.hasFocus()) return null;
    if (isQuestionActivelyVisible()) {
      if (state.mode==='weak') return 'review';
      return state.questions[state.index]?.part<=4?'listening':'reading';
    }
    if (el('review').classList.contains('is-active') || el('lp-feedback').classList.contains('is-active')) return 'review';
    if (!card || !el('home').classList.contains('is-active')) return null;
    const rect=card.getBoundingClientRect();
    if (rect.bottom<60 || rect.top>innerHeight-60) return null;
    return card.id==='vocab-card'?'vocab':'reading';
  }
  function flush() {
    const now=Date.now(), end=Math.min(now,activeUntil);
    if (kind && end>last) log.change(data=>log.logInterval(data,kind,last,end));
    last=now;
    kind=activity();
  }
  function interact(e) {
    flush();
    if (e.target instanceof Element) card=e.target.closest('#daily-quiz-card,#vocab-card');
    kind=activity();
    activeUntil=Date.now()+90000;
  }
  for (const type of ['pointerdown','keydown','focusin']) document.addEventListener(type,interact,true);
  document.addEventListener('study-screen',()=>{
    card=null;
    flush();
    activeUntil=last+90000;
    if (el('history').classList.contains('is-active')) report();
    if (el('home').classList.contains('is-active') || el('today-menu')?.classList.contains('is-active')) renderStudyPlan(getHistory(),getTargetScore());
  });
  document.addEventListener('study-account-reset',()=>{
    kind=card=null;
    activeUntil=0;
    reset();
    entries();
    report();
    text('log-status','');
  });
  document.addEventListener('study-flush',flush);
  document.addEventListener('visibilitychange',()=>{
    flush();
    if (document.hidden) kind=null;
  });
  document.addEventListener('scroll',()=>{
    if (!card) return;
    if (!kind && activity()) flush();
    else if (kind && !activity()) {flush();card=null;kind=null;}
  },{passive:true});
  new MutationObserver(flush).observe(el('exit-dialog'),{attributes:true,attributeFilter:['hidden']});
  window.addEventListener('blur',()=>{flush();kind=null;});
  window.addEventListener('focus',()=>{flush();activeUntil=last+90000;});
  window.addEventListener('pagehide',()=>{flush();kind=null;});
  window.addEventListener('storage',e=>{
    if ([log.key,m.key,null].includes(e.key)) {report();renderStudyPlan(getHistory(),getTargetScore());entries();}
  });
  let date=today();
  setInterval(()=>{
    const previous=kind;
    flush();
    if (date!==today()) {
      const followToday=dayInput.value===date && !editing && !el('log-minutes').value;
      date=today();
      dayInput.max=date;
      if (followToday) dayInput.value=date;
      entries();
      refreshHomeLearning();
      report();
    } else if (previous && el('today-menu')?.classList.contains('is-active')) showSavedPlanner();
  },5000);
  kind=activity();
  activeUntil=last+90000;
  report();
})();
