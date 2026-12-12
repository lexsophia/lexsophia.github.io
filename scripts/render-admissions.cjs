// Run after editing score-gap/programs-2027.js. Commit the rendered HTML with the data.
const fs = require('node:fs');
const path = require('node:path');
const { sophiaTeap, rikkyoTeap, teapRequirements, regionalPrograms } = require('../score-gap/programs-2027.js');

function escapeHtml(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
}

function condition(program) {
  if (program.condition) return program.condition;
  if (program.minimum) {
    const skills = program.each ? '・各技能' + program.each + '点以上' : '';
    return '出願条件：合計' + program.minimum.teap + '点以上' + skills;
  }
  const rule = program.rules.teap;
  if (typeof rule === 'string') return rule;
  return rule.map(([score, result]) => score + '点以上で' + result).join('、');
}

function render(page, full) {
  const file = path.resolve(__dirname, '..', page, 'index.html');
  const programs = [sophiaTeap, ...teapRequirements];
  if (full) {
    programs.push(rikkyoTeap, ...regionalPrograms.filter(p => !programs.some(row => row.name === p.name)));
  }
  const rows = programs.map(p => {
    const note = full && (p.validity || p.note);
    const details = note ? '<br><small>' + escapeHtml(note) + '</small>' : '';
    return '          <tr><th scope="row"><a href="' + escapeHtml(p.source) + '">' +
      escapeHtml(p.name) + '</a><br>' + escapeHtml(p.route) + '</th><td>' +
      escapeHtml(condition(p)) + details + '</td></tr>';
  });
  const title = full ? 'TEAPの出願条件・得点換算と独自試験の違い' : 'TEAPの大学別出願条件早見表';
  const link = full ? '' : '<p><a href="/teap/universities/">得点換算・加点方式と証明書の条件も見る</a></p>';
  const section = `<!-- admissions:start -->
    <section class="section">
      <h2>${title}</h2>
      <p>2027年度の指定方式を掲載しています。大学名から公式資料を開き、対象学科・有効期間・提出方法を確認してください。資料確認日：2026年12月11日</p>
      <div style="overflow-x:auto">
        <table class="teap-table">
          <thead><tr><th scope="col">大学・方式（公式資料）</th><th scope="col">4技能の条件と扱い</th></tr></thead>
          <tbody>
${rows.join('\n')}
          </tbody>
        </table>
      </div>
      ${link}
    </section>
<!-- admissions:end -->`;
  const html = fs.readFileSync(file, 'utf8');
  const marker = /<!-- admissions:start -->[\s\S]*?<!-- admissions:end -->/;
  if (!marker.test(html)) throw new Error('Missing admission table in ' + page);
  fs.writeFileSync(file, html.replace(marker, () => section.trimEnd().replace(/ +\n/g, '\n')));
}

render('score-gap', false);
render('teap/universities', true);
