'use strict';
const StudyReports = (() => {
  const planner = typeof module === 'undefined' ? StudyPlanner : require('../study-planner/model.js');
  const log = typeof module === 'undefined' ? StudyLog : require('../study-planner/log.js');
  const {offset, distance} = planner;
  const monday = date => offset(date,-((new Date(date).getUTCDay()+6)%7));
  const short = date => date.slice(5).replace('-','/');
  const range = (start,end) => start.replaceAll('-','/')+' 〜 '+(start.slice(0,4)===end.slice(0,4)?short(end):end.replaceAll('-','/'));

  function summarize(byDay, data, end) {
    const start = offset(end,-6);
    const parts = {};
    let days = 0, sessions = 0, seconds = 0;
    for (let i=0;i<7;i++) {
      const day = offset(start,i);
      const rows = byDay.get(day);
      if (rows) {
        days++;
        sessions += rows.filter(r=>r.exam!=='time').length;
      }
      seconds += log.seconds(data[day]);
      for (const [part,p] of Object.entries(data[day]?.parts||{})) {
        if (!/^[1-7]$/.test(part) || !p.total) continue;
        const bin = parts[part] ||= {total:0,correct:0};
        bin.total += p.total;
        bin.correct += p.correct;
      }
    }
    return {start,end,days,sessions,seconds,parts};
  }

  function bests(byDay,data,today) {
    let longest = 0, run = 0, previous, most = 0, questions = 0;
    const weeks = new Map();
    for (const day of [...byDay.keys()].sort()) {
      if (day>today) continue;
      run = previous && distance(previous,day)===1 ? run+1 : 1;
      previous = day;
      longest = Math.max(run,longest);
      const week = monday(day);
      const count = byDay.get(day).filter(r=>r.exam!=='time').length;
      weeks.set(week,(weeks.get(week)||0)+count);
      most = Math.max(most,weeks.get(week));
    }
    const counts = new Map();
    for (const [day,row] of Object.entries(data)) {
      if (day>today || !row.parts || !Number.isFinite(Date.parse(day))) continue;
      const week = monday(day);
      const count = Object.values(row.parts).reduce((n,p)=>n+p.total,0);
      counts.set(week,(counts.get(week)||0)+count);
      questions = Math.max(questions,counts.get(week));
    }
    return {longest,most,questions};
  }

  function goalWeek(plan,data,today) {
    const start = monday(today);
    let target = 0, seconds = 0;
    for (let i=0;i<7;i++) {
      const date = offset(start,i);
      if (date<plan.start || date>=plan.exam) continue;
      const minutes = planner.budget(plan,date);
      if (Number.isInteger(minutes) && minutes>=0 && minutes<=720) target+=minutes;
      if (date<=today) seconds+=log.seconds(data[date]);
    }
    return {start,end:offset(start,6),target,minutes:Math.floor(seconds/60)};
  }

  function goalHtml(data,groups,today,safeJson) {
    const plan = planner.load();
    const goal = plan?.goal ?? Number(safeJson('lexsophia.goal.v1',0));
    const exam = plan?.exam ?? safeJson('lexsophia.examDate.v1','');
    const hasDate = typeof exam==='string' && /^\d{4}-\d\d-\d\d$/.test(exam) &&
      Number.isFinite(Date.parse(exam)) && offset(exam,0)===exam;
    const left = hasDate ? distance(today,exam) : null;
    const latest = groups.find(g=>g.label==='TOEIC 総合')?.points.at(-1);
    const useLatest = latest && (!plan || latest.day>=(plan.anchor?.date||plan.start));
    const current = useLatest ? latest.value : plan?.current;
    const valid = goal>=300 && goal<=990 && Number.isInteger(goal);
    const link = '<a href="/study-planner/">学習計画を開く →</a>';
    const head = '<div class="study-line"><h2>TOEICの目標</h2>'+link+'</div>';
    if (!valid && !hasDate) return head+'<p class="study-note">プランナーで目標点と試験日を設定すると、残り日数と今週の進み具合がわかります。</p>';
    const date = left===null?'':exam.replaceAll('-','/')+'　'+(left>0?'本番まであと'+left+'日':left===0?'試験当日':'試験日を過ぎました');
    let html = head+'<p class="study-note">'+date+'</p>';
    if (valid) {
      html += '<div class="study-line"><strong>'+(current!=null?(useLatest?'直近の総合予想 ':'計画時 ')+current+'点 → ':'')+'目標 '+goal+'点</strong>'+
        (current==null?'':'<span class="study-pill">'+(goal>current?'あと'+(goal-current)+'点':'目標に到達')+'</span>')+'</div>';
    }
    if (plan?.paused) return html+'<p>計画は一時停止中です。</p>';
    if (!plan || left<=0) return html;
    if (today<plan.start) return html+'<p>'+plan.start+'から計画が始まります。</p>';
    const w = goalWeek(plan,data,today);
    html+='<p class="study-note">週間計画　'+short(w.start)+' 〜 '+short(w.end)+'（月〜日）</p>';
    if (!w.target) return html+'<p>今週の予定はありません。</p>';
    return html+`<div class="study-line"><strong>${w.minutes} / ${w.target} 分</strong>
      <b>${Math.floor(100*w.minutes/w.target)}%</b></div>
      <progress aria-label="週間計画の達成度" value="${Math.min(w.minutes,w.target)}" max="${w.target}"></progress>
      <small>計画期間内の全教材の記録時間を集計</small>`;
  }

  function comparison(now,before) {
    const diff = now-before;
    return diff>0?'＋'+diff:diff<0?'−'+Math.abs(diff):'±0';
  }

  function partTable(a,b) {
    const rate = p=>Math.round(100*p.correct/p.total);
    const rows = Object.entries(a.parts).map(([id,p])=>{
      const prev = b.parts[id];
      return `<tr><th>Part ${id}</th><td>${p.correct}/${p.total}問</td><td>${rate(p)}%</td>
        <td>${prev ? comparison(rate(p),rate(prev))+'pt' : '—'}</td></tr>`;
    });
    if (!rows.length) return '';
    return `<details><summary>TOEICのPart別正答率</summary>
      <table><thead><tr><th>Part</th><th>正解</th><th>正答率</th><th>前週比</th></tr></thead>
      <tbody>${rows.join('')}</tbody></table>
      <p class="study-note">ホームで記録した回答を集計。比較期間に回答がないPartは「—」です。問題の難易度は回によって異なります。</p></details>`;
  }

  function csv(byDay,data,all) {
    const rows = [['日付','診断・演習回数',...(all?['全教材の記録時間（秒）']:[])]];
    for (const day of [...byDay.keys()].sort()) {
      if (!/^\d{4}-\d\d-\d\d$/.test(day)) continue;
      const count = byDay.get(day).filter(row=>row.exam!=='time').length;
      rows.push([day,count,...(all?[Math.floor(log.seconds(data[day]))]:[])]);
    }
    return '\uFEFF'+rows.map(r=>r.join(',')).join('\r\n');
  }

  function download(blob,name) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(()=>URL.revokeObjectURL(url),3000);
  }

  // Deliberately pass only aggregate values to the share card.
  function paint(canvas,{title,period,metrics}) {
    const c = canvas.getContext('2d');
    const bg = c.createLinearGradient(0,0,1080,900);
    bg.addColorStop(0,'#24292f');
    bg.addColorStop(1,'#181c22');
    c.fillStyle=bg;
    c.fillRect(0,0,1080,900);
    const glow = c.createRadialGradient(960,40,0,960,40,560);
    glow.addColorStop(0,'rgba(124,58,237,0.28)');
    glow.addColorStop(1,'rgba(124,58,237,0)');
    c.fillStyle=glow;
    c.fillRect(0,0,1080,900);
    const text = (s,x,y,size,color='#fff',weight=700,width=940)=>{
      c.font=weight+' '+size+'px "Noto Sans JP", sans-serif';
      c.fillStyle=color;
      c.fillText(s,x,y,width);
    };
    text('LexSophia',72,114,50,'#ddd6fe');
    text('WEEKLY REPORT',705,110,30,'#c4b5fd');
    text(title,72,264,68);
    text(period,74,333,36,'#d0d7de',500);
    const width = 936/metrics.length;
    metrics.forEach(([name,value],i)=>{
      const x=72+i*width;
      c.fillStyle='rgba(255,255,255,0.08)';
      c.fillRect(x,420,width-14,244);
      text(name,x+26,490,30,'#f5f3ff',500,width-58);
      text(value,x+26,600,68,'#ffffff',700,width-60);
    });
    text('mylexsophia.com',72,812,36,'#d0d7de');
    text('7 DAYS',829,812,34,'#ddd6fe');
  }

  function preview({root,report,name,all}) {
    const dialog = root.querySelector('#share-preview');
    const canvas = dialog.querySelector('canvas');
    const save = dialog.querySelector('[data-save]');
    const share = dialog.querySelector('[data-share]');
    const message = dialog.querySelector('[role=status]');
    const metrics = [['学習日数',report.days+'日'],['診断・演習',report.sessions+'回']];
    if (all) metrics.push(['全教材の時間',report.seconds>0 && report.seconds<60 ? '1分未満' : Math.floor(report.seconds/60)+'分']);
    const title = (all?'全教材':name)+'の学習記録';
    const period = range(report.start,report.end);
    canvas.setAttribute('aria-label',[title,period,...metrics.flat()].join(' '));
    dialog.showModal();
    message.textContent='画像を作成しています…';
    save.disabled=true;
    share.hidden=true;
    try {
      paint(canvas,{title,period,metrics});
      canvas.toBlob(blob=>{
        if (!blob) { message.textContent='画像を作成できませんでした。'; return; }
        const filename='LexSophia-'+report.end+'.png';
        save.disabled=false;
        save.onclick=()=>download(blob,filename);
        message.textContent='画像を保存してSNSに投稿できます。';
        if (!navigator.share || !navigator.canShare || typeof File==='undefined') return;
        const files=[new File([blob],filename,{type:'image/png'})];
        if (!navigator.canShare({files})) return;
        share.hidden=false;
        share.onclick=async()=>{
          try { await navigator.share({files}); }
          catch (e) { if (e.name!=='AbortError') message.textContent='共有できませんでした。画像を保存してご利用ください。'; }
        };
      },'image/png');
    } catch { message.textContent='この環境では画像を作成できません。'; }
  }

  function render({root,ui,safeJson,duration},byDay,groups,today,name,renderWeek) {
    const all = ui.exam==='all';
    const toeic = all || ui.exam==='toeic';
    const data = log.read();
    const find = selector=>root.querySelector(selector);
    const goal = find('#study-goal');
    goal.hidden=!toeic;
    goal.innerHTML=toeic ? goalHtml(data,groups,today,safeJson) : '';
    const best = bests(byDay,data,today);
    const stats = [['最長連続',best.longest+'日'],['週間最多',best.most+'回']];
    if (toeic && best.questions) stats.push(['TOEIC週間最多',best.questions+'問']);
    find('#study-best').innerHTML=`<h2>自己ベスト</h2>
      <div class="study-metrics">${stats.map(([k,v])=>'<div>'+k+'<strong>'+v+'</strong></div>').join('')}</div>
      ${groups.map(g=>{
        const point = g.points.reduce((a,b)=>b.value>=a.value?b:a);
        const record = g.points.length>1 && point===g.points.at(-1) &&
          g.points.slice(0,-1).every(p=>p.value<point.value);
        return '<div class="study-line best-line"><div>'+g.label+'<br><small>'+point.day+
          (record?' ・ 直近で更新':'')+'</small></div><b>'+point.value+g.unit+'</b></div>';
      }).join('')}
      <p class="study-note">保存中の記録が対象です。週間最多は月〜日の診断・演習回数、TOEICの回答数はホームで記録された問題のみです。</p>`;
    const choice = find('#report-week');
    choice.value=String(ui.back || 0);
    function week() {
      ui.back=Number(choice.value);
      const end=offset(today,-7*ui.back);
      const a=summarize(byDay,data,end);
      renderWeek(a);
      const b=summarize(byDay,data,offset(end,-7));
      const metrics=[['学習日数',a.days+'日',comparison(a.days,b.days)+'日'],
        ['診断・演習',a.sessions+'回',comparison(a.sessions,b.sessions)+'回']];
      if (all) metrics.push(['全教材の時間',duration(a.seconds),comparison(Math.floor(a.seconds/60),Math.floor(b.seconds/60))+'分']);
      const comparisonReady = b.days>0;
      const graduates = toeic ? Object.values(safeJson('lexsophia.weak.v1',{})||{}).filter(r=>{
        const day = StudyRecords.dayOf(r?.graduatedAt);
        return r?.active===false && r.correctStreak>=2 && day>=a.start && day<=end;
      }).length : 0;
      find('#week-content').innerHTML=`<p class="study-note">${range(a.start,end)}　${name}</p>
        ${a.days ? `<div class="report-figures">${metrics.map(([k,v,d])=>
          '<div>'+k+'<strong>'+v+'</strong>'+(comparisonReady?'<small>'+d+'</small>':'')+'</div>').join('')}</div>
          <p class="study-note">${comparisonReady?'前の7日間（'+range(b.start,b.end)+'）との差':'前の7日間に記録がないため、今回は実績のみ表示します。'}</p>` :
          '<p>この期間に学習記録はありません。</p>'}
        ${graduates?'<p>TOEICで2回以上連続正解し、現在も苦手リストから外れている問題が'+graduates+'問あります。</p>':''}
        ${toeic?partTable(a,b):''}`;
      find('#open-share').hidden=!a.days;
      find('#open-share').onclick=()=>preview({root,report:a,name,all});
    }
    choice.onchange=week;
    week();
    const csvButton=find('#save-summary');
    csvButton.disabled=!byDay.size;
    csvButton.textContent=name+'の日別CSVを保存';
    csvButton.onclick=()=>download(new Blob([csv(byDay,data,all)],{type:'text/csv;charset=utf-8'}),'LexSophia-'+ui.exam+'-'+today+'.csv');
    const dates=[...byDay.keys()].sort();
    find('#storage-range').textContent=dates.length ? name+'の記録　'+range(dates[0],dates.at(-1))+'・'+dates.length+'日分' : name+'の記録はありません。';
  }

  function layout() {
    return `<section id="growth" class="study-card">
      <div class="study-line"><h2>週間レポート</h2>
      <select id="report-week" aria-label="週間レポートの期間">
        <option value="0">直近7日間</option><option value="1">その前の7日間</option>
      </select></div>
      <div id="week-content"></div>
      <button id="open-share" class="report-action">週間のシェア画像を作る</button>
      <dialog id="share-preview" aria-labelledby="preview-title">
        <form method="dialog" class="study-line"><h2 id="preview-title">共有プレビュー</h2><button>閉じる</button></form>
        <canvas width="1080" height="900" role="img"></canvas>
        <p class="study-note">画像には期間・教材名・学習実績だけが入ります。成績や回答内容は含みません。</p>
        <p role="status"></p>
        <button class="report-action" data-save>PNG画像を保存</button>
        <button class="report-action" data-share hidden>画像を共有</button>
      </dialog>
    </section>`;
  }
  return {render,layout,bests,summarize,goalWeek,csv};
})();
if (typeof module!=='undefined') module.exports=StudyReports;
