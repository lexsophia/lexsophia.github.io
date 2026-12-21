// TOEIC L&R public tests in Japan. Checked 2026-12-18 against
// https://www.iibc-global.org/toeic/test/lr/guide04.html#certificate_date
const ToeicDates = (() => {
  // Test date -> digital certificate issue date, paper certificate dispatch date.
  const dates = new Map([
    ['2026-07-12', ['2026-07-30', '2026-08-11']],
    ['2026-08-23', ['2026-09-10', '2026-09-22']],
    ['2026-09-05', ['2026-09-25', '2026-10-05']],
    ['2026-09-27', ['2026-10-15', '2026-10-27']],
    ['2026-10-25', ['2026-11-12', '2026-11-24']],
    ['2026-11-15', ['2026-12-04', '2026-12-15']],
    ['2026-12-06', ['2026-12-23', '2027-01-05']],
    ['2026-12-19', ['2027-01-08', '2027-01-18']],
    ['2027-01-10', ['2027-01-28', '2027-02-09']],
    ['2027-01-24', ['2027-02-11', '2027-02-23']],
    ['2027-02-14', ['2027-03-04', '2027-03-16']],
    ['2027-03-06', ['2027-03-26', '2027-04-05']],
    ['2027-03-14', ['2027-04-01', '2027-04-13']]
  ]);
  const day = 86400000;
  const valid = value => /^20\d\d-\d\d-\d\d$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value;
  function calculate(exam, due) {
    if (!valid(exam)) return null;
    const plus = n => new Date(Date.parse(exam) + day*n).toISOString().slice(0,10);
    const [pdf, paper] = dates.get(exam) || [plus(19), plus(30)];
    const remaining = date => valid(due) ? (Date.parse(due)-Date.parse(date))/day : null;
    return {listed: dates.has(exam), online:plus(17), pdf, paper,
      pdfDays:remaining(pdf), paperDays:remaining(paper)};
  }
  function message(days, paper) {
    const action = paper ? '発送' : '発行';
    if (days === null) return '';
    if (days < 0) return '締切の' + (-days) + '日後に' + action + '予定。代替書類や後日提出を相談してください。';
    if (!days) return '締切当日に' + action + '予定。' + (paper ? '必着なら提出先に相談してください。' : '受付終了時刻と発行時刻に注意。');
    return '締切の' + days + '日前に' + action + '予定。' + (paper ? '郵送と提出にかかる日数も必要です。' : 'PDFで提出できるか確認しましょう。');
  }
  return {exams:[...dates.keys()],calculate,message};
})();
if (typeof module !== 'undefined') module.exports = ToeicDates;
else {
  const box = document.getElementById('rd-check');
  const get = id => box.querySelector('#rd-'+id);
  const exam = get('exam-date'), due = get('deadline'), list = get('list');
  const format = new Intl.DateTimeFormat('ja-JP',{dateStyle:'full',timeZone:'UTC'});
  const date = iso => format.format(new Date(iso));
  for (const value of ToeicDates.exams) list.add(new Option(date(value),value));
  function render() {
    const r = ToeicDates.calculate(exam.value,due.value);
    list.value = r?.listed ? exam.value : '';
    get('results').hidden = !r;
    get('basis').textContent = !r ? '受験日を選んでください。' : r.listed ?
      'PDFと紙はIIBC公表の予定日です。スコア表示は17日後を基にした目安です。' :
      'この日は収録日程外です。実施の有無は未確認で、すべて標準日数による試算です。';
    const cert = document.getElementById('cert-check');
    if (cert) {
      cert.hidden = !r;
      if (r) cert.textContent = (r.listed?'予定':'概算')+' ｜ PDF '+r.pdf.replaceAll('-','/')+' ・ 紙の発送 '+r.paper.replaceAll('-','/')+
        (r.pdfDays===null?'。締切を入力して比較できます。':'。PDFは'+ToeicDates.message(r.pdfDays,false));
    }
    if (!r) return;
    get('out-online').textContent = date(r.online)+'頃';
    get('out-digital').textContent = date(r.pdf)+(r.listed?'':'頃');
    get('out-paper').textContent = date(r.paper)+(r.listed?'':'までが目安');
    get('pdf-gap').textContent = ToeicDates.message(r.pdfDays,false);
    get('paper-gap').textContent = ToeicDates.message(r.paperDays,true);
  }
  const today = new Date(Date.now()+9*3600000).toISOString().slice(0,10);
  const upcoming = document.getElementById('next-result');
  if (upcoming) {
    const next = ToeicDates.exams.find(d=>ToeicDates.calculate(d).online>=today);
    if (next) {
      const online = ToeicDates.calculate(next).online;
      const days = (Date.parse(online)-Date.parse(today))/86400000;
      upcoming.textContent = next.replaceAll('-','/')+' 受験分の発表目安は '+online.replaceAll('-','/')+' 頃（'+(days?'あと'+days+'日':'本日')+'）。試験日から17日後の概算です。';
      exam.value=next;
      upcoming.hidden=false;
    }
  }
  if (!exam.value && today <= ToeicDates.exams.at(-1)) exam.value = ToeicDates.exams.filter(d=>d<=today).pop() || '';
  list.onchange = () => { exam.value = list.value; render(); if (!list.value) exam.focus(); };
  exam.oninput = due.oninput = render;
  render();
  box.hidden = false;
}
