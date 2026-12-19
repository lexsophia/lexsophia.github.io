'use strict';
const StudyDashboard = (() => {
  const names = {all:'すべて', toeic:'TOEIC', teap:'TEAP', eiken:'英検', ielts:'IELTS', vocab:'英単語'};
  const pref = 'lexsophia.dashboard.exam';
  function state() {
    let exam;
    try { exam = localStorage.getItem(pref); } catch {}
    return {exam:Object.hasOwn(names,exam) ? exam : 'all', tab:location.hash === '#activity' ? 'activity' : 'overview',
      timeOnly:false, month:StudyPlanner.dateKey().slice(0,7), day:null, series:''};
  }

  function layout() {
    return `<nav class="study-tabs" aria-label="マイ学習の表示">
        <button data-view="overview">概要</button>
        <button data-view="analysis">分析</button>
        <button data-view="activity">学習履歴</button>
      </nav>
      <div id="study-lead">
        <section id="trend" class="study-card"></section>
        <div id="next-study"></div>
      </div>
      <div id="overview">
        ${StudyReports.layout()}
        <div id="weekly" class="study-card"></div>
        <section class="study-card" id="study-goal"></section>
        <div id="calendar" class="study-card"></div>
      </div>
      <div id="analysis" hidden>
        <section id="study-best" class="study-card"></section>
      </div>`;
  }

  function resumable(s, now) {
    return s?.v === 1 && Number.isFinite(s.savedAt) && now-s.savedAt <= 7*86400000 &&
      Array.isArray(s.questionIds) && Array.isArray(s.responses) && s.responses.length === s.questionIds.length &&
      Number.isInteger(s.index) && s.index >= 0 && s.index < s.questionIds.length &&
      Number.isFinite(s.elapsedSeconds) && s.elapsedSeconds >= 0;
  }

  function nextActions({safeJson, drafts, quickReviewItems, ui, timeline}) {
    const actions = [];
    const saved = safeJson('lexsophia.session.v1', null);
    if (resumable(saved, Date.now())) actions.push({key:'toeic', exam:'TOEIC', label:'中断した診断',
      cta:(saved.index+1)+' / '+saved.questionIds.length+'問目から再開 →', href:'/?mode=resume', date:saved.savedAt});
    try {
      const reading = Object.keys(localStorage).filter(k=>k.startsWith('lexsophia_eiken_reading_v1/'))
        .map(k=>safeJson(k,null)).filter(d=>d && Array.isArray(d.ids) && d.ids[d.idx] && d.sessionId)
        .sort((a,b)=>b.updatedAt-a.updatedAt)[0];
      if (reading) actions.push({key:'eiken',exam:'英検 Reading',label:'中断した演習',
        cta:(reading.idx+1)+' / '+reading.ids.length+'問目から再開 →',href:'/eiken/practice/?mode=resume',date:reading.updatedAt});
    } catch {}
    for (const [key, draft] of Object.entries(drafts)) {
      const match = /^(teap|eiken):writing:([\w-]+)$|^(ielts):(IELTS-W-T[12])$/.exec(key);
      if (!match || !draft?.text?.trim?.()) continue;
      const exam = match[1] || match[3], task = match[2] || match[4];
      const path = exam === 'ielts' ? '/ielts/writing-practice/' : '/'+exam+'/writing/';
      actions.push({key:exam,exam:names[exam]+' Writing', label:'下書き・'+task,
        href:path+'?task='+encodeURIComponent(task),cta:'続きを書く →',date:Date.parse(draft.updatedAt)||0});
    }
    actions.sort((a,b)=>b.date-a.date);
    const recent = timeline.find(t=>t.exam!=='time' && Object.hasOwn(names,t.exam))?.exam;
    const reviews = quickReviewItems.map(item=>({...item, key:item.badge.slice(2)}));
    reviews.sort((a,b)=>Number(b.key===recent)-Number(a.key===recent));
    const available = [...actions,...reviews].filter(a=>ui.exam==='all'||a.key===ui.exam);
    if (available.length) return available;
    const choices = {
      toeic:['20問のクイック診断','/?mode=quick'],
      teap:['12問のミニ診断','/teap/quick-test/'],
      eiken:['準1級・15問の診断','/eiken/practice/?grade=pre1&mode=quick'],
      ielts:['Listening 5問','/ielts/listening-practice/'],
      vocab:['60秒チャレンジ・10問','/vocab/#vc-daily']
    };
    const selected = ui.exam==='all' ? recent || 'toeic' : ui.exam;
    return Object.keys(choices).filter(k=>ui.exam==='all'||k===selected)
      .sort((a,b)=>Number(b===selected)-Number(a===selected))
      .map(k=>({key:k,exam:names[k],label:choices[k][0],href:choices[k][1],cta:'学習を始める →'}));
  }

  // Keep different scales and self-assessment results out of the same line.
  function seriesFor({toeicHist, sessions, records}, exam, dayOf, today) {
    const groups = new Map();
    function add(key, label, max, value, date, unit='点') {
      if (exam !== 'all' && key !== exam) return;
      const day = dayOf(date);
      if (!day || day>today || !Number.isFinite(value) || value<0 || value>max) return;
      if (!groups.has(label)) groups.set(label,{label,max,unit,points:[]});
      groups.get(label).points.push({day,value,ts:new Date(date).getTime()});
    }
    for (const h of [...toeicHist].reverse()) {
      const day = h.takenAt || h.date || h.createdAt;
      const section = h.mode==='reading'||(!h.mode && h.reading!=null) ? 'Reading' :
        h.mode==='listening' ? 'Listening' : '総合';
      const max = section==='総合' ? 990 : 495;
      if (!h.maxScore || h.maxScore===max) add('toeic','TOEIC '+section,max,h.score??h.reading,day);
      if (section==='総合') {
        add('toeic','TOEIC Reading',495,h.readingScore,day);
        add('toeic','TOEIC Listening',495,h.listeningScore,day);
      }
    }
    for (const s of [...sessions].reverse()) {
      if (!['reading','listening'].includes(s.skill) || !Object.hasOwn(names,s.exam) ||
          !(s.total>0) || !Number.isFinite(s.correct) || (s.answered!=null && s.answered<s.total)) continue;
      const skill = s.skill==='reading'?'Reading':'Listening';
      add(s.exam,names[s.exam]+' '+skill+' 正答率',100,Math.round(s.correct/s.total*100),s.createdAt,'％');
    }
    for (const r of records.diagnoses) add('vocab',r.mode==='challenge'?'英単語 対戦':'英単語 診断',100,r.score,r.day);
    for (const r of records.daily) add('vocab','英単語 60秒',10,r.correct,r.day,'問');
    for (const group of groups.values()) group.points.sort((a,b)=>a.ts-b.ts);
    return [...groups.values()].sort((a,b)=>b.points.at(-1).ts-a.points.at(-1).ts);
  }

  function bind(context) {
    const {root, ui, timeline, records, esc, duration, showRows} = context;
    const find = selector => root.querySelector(selector);
    const picker = document.getElementById('study-exam');
    const today = StudyPlanner.dateKey();
    const offset = StudyPlanner.offset;
    const timeByDay = new Map(records.times.map(r=>[r.day,r.seconds]));
    const byDay = new Map();
    const tabs = [...root.querySelectorAll('[data-view]')];
    function switchView(tab) {
      ui.tab = tab;
      for (const btn of tabs) {
        const active = btn.dataset.view===tab;
        btn.setAttribute('aria-pressed',String(active));
        find('#'+btn.dataset.view).hidden = !active;
      }
      find('#study-lead').hidden = tab==='activity';
      find('#trend').hidden = tab==='overview' && !find('#plot');
      find('#next-study').hidden = tab==='analysis';
      find('#materials').hidden = tab!=='analysis';
    }
    for (const btn of tabs) btn.onclick = () => switchView(btn.dataset.view);

    function renderActions() {
      const [a,...others] = nextActions(context);
      find('#next-study').innerHTML = `<div class="study-action">
        <div><span>今日のおすすめ　/　${esc(a.exam)}</span><h2>${esc(a.label)}</h2>
        <a href="${esc(a.href)}">${esc(a.cta)}</a></div>
        <img src="/img/owl-blue.png" alt="" width="106" height="122"></div>
        ${others.length ? '<details class="study-options"><summary>ほかの学習を選ぶ（'+others.length+'件）</summary>'+
          others.map(o=>'<a href="'+esc(o.href)+'"><b>'+esc(o.exam)+'</b> '+esc(o.label)+' →</a>').join('')+'</details>' : ''}`;
    }
    function renderWeek(report) {
      const week = Array.from({length:7},(_,i)=>offset(report.end,i-6));
      const times = week.map(day=>timeByDay.get(day)||0);
      const max = Math.max(1,...times);
      find('#weekly').innerHTML = `<div class="study-line"><h2>学習時間</h2>
        <span class="study-pill">${records.streak ? '全体で'+records.streak+'日連続' : '今日からスタート'}</span></div>
        <p class="study-note">${report.start} 〜 ${report.end}　全教材合計・分</p>
        ${report.seconds ? `<div class="study-bars">${week.map((day,i)=>`<button data-day="${day}" aria-label="${day} 全教材 ${duration(times[i])}">
          <span>${times[i] && times[i]<60 ? '&lt;1' : Math.floor(times[i]/60)}</span>
          <i style="height:${times[i]?Math.max(4,72*times[i]/max):2}px"></i>
          ${day===today?'今日':Number(day.slice(5,7))+'/'+Number(day.slice(8))}</button>`).join('')}</div>` :
          '<p class="study-note">この期間の時間記録はありません。参考書や通勤中の学習も記録すると、曜日ごとのグラフが表示されます。</p>'}
        <div class="study-line"><small>自動計測と手動記録の合計</small><a href="/#log-panel">時間を記録 →</a></div>`;
      find('#weekly').onclick = event => {
        const button = event.target.closest('[data-day]');
        if (!button) return;
        ui.day = button.dataset.day;
        ui.month = ui.day.slice(0,7);
        renderCalendar();
        find('#day-info').focus();
      };
    }
    function renderCalendar() {
      const first = ui.month+'-01';
      const date = new Date(first);
      const last = new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,0)).getUTCDate();
      const blank = (date.getUTCDay()+6)%7;
      const days = Array.from({length:last},(_,i)=>offset(first,i));
      const label = date.getUTCFullYear()+'年'+(date.getUTCMonth()+1)+'月';
      find('#calendar').innerHTML = `<div class="study-line"><h2>学習カレンダー</h2>
        <small>${days.filter(d=>byDay.has(d)).length}日学習</small></div>
        <div class="study-line month-nav"><button data-step="-1" aria-label="前の月">‹</button>
        <strong>${label}</strong><button data-step="1" aria-label="次の月" ${ui.month>=today.slice(0,7)?'disabled':''}>›</button></div>
        <div class="study-days">${[...'月火水木金土日'].map(d=>'<span>'+d+'</span>').join('')}
          ${'<span></span>'.repeat(blank)}
          ${days.map((day,i)=>{
            const rows = byDay.get(day);
            const n = rows?.filter(r=>r.exam!=='time').length||0;
            const level = rows ? n>=3?3:n===2?2:1 : 0;
            return `<button data-day="${day}" data-level="${level}" aria-label="${day} ${rows?'学習あり・演習'+n+'回':'記録なし'}"
              ${day>today?'disabled':''} ${day===today?'aria-current="date"':''}>${i+1}</button>`;
          }).join('')}</div>
        <p class="study-note"><span class="study-key"><i></i>0〜1回<i></i>2回<i></i>3回以上</span>学習日の演習回数</p>
        <div id="day-info" tabindex="-1" aria-live="polite"></div>`;
      function detail() {
        const day = ui.day;
        find('#calendar').querySelectorAll('[data-day]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.day===day)));
        const items = byDay.get(day);
        find('#day-info').innerHTML = !day ? '日付を選ぶと記録が表示されます。' :
          `<strong>${day.replaceAll('-','/')}　${esc(names[ui.exam])}</strong>
          ${!items?'<p>学習記録はありません。</p>':!items.length?'<p>学習日の記録のみ残っています。</p>':
            items.map(r=>'<p>'+esc(r.label)+'<br>'+esc(r.detail)+'</p>').join('')}
          ${ui.exam!=='all' ? '<p>全教材の学習時間　'+duration(timeByDay.get(day)||0)+'</p>' : ''}`;
      }
      detail();
      find('#calendar').onclick = event => {
        const b = event.target.closest('button');
        if (!b) return;
        if (b.dataset.day) { ui.day = b.dataset.day; detail(); return; }
        const step = Number(b.dataset.step);
        ui.month = offset(first,step===1?last:-1).slice(0,7);
        ui.day = null;
        renderCalendar();
        const next = find('[data-step="'+step+'"]');
        (next.disabled ? find('[data-step="-1"]') : next).focus();
      };
    }

    function renderTrend(groups) {
      const section = find('#trend');
      section.innerHTML = '<h2>成績の推移</h2>';
      if (!groups.length) {
        section.innerHTML += '<p class="study-note">診断やReading・Listeningを完了すると、ここに結果が残ります。2回目から推移を比較できます。</p>';
        return;
      }
      section.innerHTML += '<div id="plot"></div><select aria-label="比較する成績">'+groups.map(g=>'<option>'+esc(g.label)+'</option>').join('')+
        '</select><select id="plot-period" aria-label="成績の集計期間"><option value="0">全期間</option><option value="7">7日間</option><option value="30">30日間</option><option value="90">90日間</option></select>';
      const select = section.querySelector('select');
      const preferred = groups.find(g=>g.label===ui.series) || groups.find(g=>g.points.length>1);
      if (preferred) select.value = preferred.label;
      const period = find('#plot-period');
      period.value = String(ui.period||0);
      period.onchange = plot;
      function plot() {
        const {label,max,unit,points} = groups[select.selectedIndex];
        ui.series = label;
        ui.period = Number(period.value);
        const start = ui.period ? offset(today,1-ui.period) : '';
        const shown = points.filter(p=>p.day>=start);
        if (!shown.length) {
          find('#plot').textContent='この期間に成績はありません。期間を広げてみましょう。';
          return;
        }
        const latest = shown.at(-1);
        const delta = shown.length>1 ? latest.value-shown.at(-2).value : null;
        const coords = shown.map((p,i)=>[shown.length===1?150:10+i*280/(shown.length-1),110-100*p.value/max]);
        find('#plot').innerHTML = `<div class="study-line"><strong>${latest.value}${unit==='％'?'％':' / '+max+unit}</strong>
          <small>${delta==null?'期間内に1件':'前回比 '+(delta>0?'+':'')+delta+(unit==='％'?'pt':unit)}</small></div>
          <svg viewBox="0 0 300 120" aria-hidden="true">
            <path d="M0 10H300 M0 60H300 M0 110H300" stroke="#d6e2ea" fill="none"/>
            <polyline fill="none" stroke="#097e74" stroke-width="3" stroke-linejoin="round" points="${coords.join(' ')}"/>
            ${coords.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#097e74" stroke="white" stroke-width="1.5"/>`).join('')}
          </svg>
          <div class="study-line"><small>${shown.length>1?shown[0].day:''}</small><small>${latest.day}</small></div>
          <p class="study-note">${delta===null?'次の記録から折れ線で比較できます。':shown.length+'件を実施順に表示しています。'}
          ${unit==='％'?'問題の難易度や出題範囲は回により異なります。':''}</p>
          <details><summary>各回の成績を見る</summary>
          ${shown.reverse().map(p=>'<div class="study-line"><span>'+p.day+'</span><b>'+p.value+unit+'</b></div>').join('')}</details>`;
      }
      select.onchange = plot;
      plot();
    }
    function refresh() {
      picker.value = ui.exam;
      byDay.clear();
      if (ui.exam==='all') for (const day of records.days) byDay.set(day,[]);
      for (const row of timeline) {
        if (!row.day || row.day>today || (ui.exam!=='all' && row.exam!==ui.exam)) continue;
        if (!byDay.has(row.day)) byDay.set(row.day,[]);
        byDay.get(row.day).push(row);
      }
      renderActions();
      renderCalendar();
      const groups = seriesFor(context,ui.exam,StudyRecords.dayOf,today);
      renderTrend(groups);
      StudyReports.render(context,byDay,groups,today,names[ui.exam],renderWeek);
      const controls = find('#time-filter');
      controls.hidden = ui.exam!=='all';
      controls.querySelector('input').checked = ui.timeOnly;
      controls.querySelector('input').onchange = e => {ui.timeOnly = e.target.checked; showRows();};
      find('#all-summary').hidden = ui.exam!=='all';
      const active = new Set(timeline.map(t=>t.exam));
      for (const card of root.querySelectorAll('[data-exam-card]')) {
        const exam = card.dataset.examCard;
        card.hidden = ui.exam!=='all' && ui.exam!==exam;
        card.style.order = active.has(exam)?0:1;
      }
      showRows();
      switchView(ui.tab);
    }
    picker.onchange = () => {
      ui.exam = picker.value;
      ui.timeOnly = false;
      ui.series = '';
      try { localStorage.setItem(pref,ui.exam); } catch {}
      refresh();
    };
    refresh();
  }
  return {layout,state,bind,seriesFor,resumable,nextActions};
})();
if (typeof module !== 'undefined') module.exports = StudyDashboard;
