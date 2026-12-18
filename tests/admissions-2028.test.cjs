const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {check} = require('../admissions/check-2028.js');
const input = {exam:'cse', grade:'準1級', year:'2026', sitting:'one', total:2304};

test('Sophia 2028 preserves both ranges at shared endpoints and never extrapolates', () => {
  const a='200〜249', b='250〜299', c='300〜349', d='350〜400';
  for (const [total, expected] of [
    [1972,[]],[1973,[a]],[2146,[a,b]],[2304,[b]],[2320,[b,c]],
    [2400,[c]],[2497,[c,d]],[2671,[d]],[2672,[]],
  ]) assert.deepEqual(check({...input,total}).matches, expected);
});

test('Sophia checks grade, year and single sitting before conversion', () => {
  for (const patch of [{grade:'2級以下'},{year:''},{year:'other'},{sitting:''},{sitting:'other'}])
    assert.deepEqual(check({...input,...patch}).matches, []);
  assert.deepEqual(check({...input,year:'2027',grade:'1級'}).matches,['250〜299']);
  for (const total of [NaN,2200.5,-1,3001]) assert.ok(check({...input,total}).error);
  for (const total of [79,401]) assert.ok(check({...input,exam:'teap',total}).error);
  assert.match(check({...input,exam:'teap',total:400}).sophia,/TEAP 400点/);
});

test('Waseda 2028 checks total and individual scores independently', () => {
  const compare = (total,lowest) => check({...input,total,lowest}).waseda;
  assert.match(compare(2199,500),/あと1点/);
  assert.match(compare(2200,499),/あと1点/);
  assert.match(compare(2200,500),/到達/);
  assert.match(compare(2200),/最低技能点を入力/);
  assert.match(compare(2200,551),/一致しません/);
  assert.match(compare(2900,500),/一致しません/);
});

const {entries,assess,wasedaTeap} = vm.runInNewContext(
  ['score-gap/programs-2027.js','admissions/additions.js','admissions/criteria.js']
    .map(file=>fs.readFileSync(require.resolve('../'+file),'utf8')).join('\n')+
  '\n;({entries,assess,wasedaTeap})');

test('Waseda TEAP 280 remains available only in the 2027 search', () => {
  const program = entries.find(p=>p.name===wasedaTeap.name);
  assert.equal(assess(program,'teap',280,[70,70,70,70],{}).rank,0);
  assert.match(check({...input,exam:'teap',total:280}).waseda,/対象外/);
});

test('Gakushuin 2027 applies pass and grade constraints from the examples', () => {
  const programs = entries.filter(p=>p.name.startsWith('学習院大学'));
  const physics = programs.find(p=>p.name.includes('物理'));
  const social = programs.find(p=>p.name.includes('国際社会'));
  const convert = (grade,total,passResult='合格') => assess(social,'cse',total,[],{grade,passResult});
  assert.match(convert('2級',2310).text,/^120点換算/);
  assert.match(convert('準1級',2510).text,/^130点換算/);
  assert.equal(convert('準1級',2510,'不合格').rank,3);
  assert.equal(convert('準1級',2510,'').rank,2);
  assert.equal(assess(physics,'teap',209,[],{}).rank,1);
  assert.equal(assess(physics,'teap',210,[],{}).rank,0);
  assert.equal(assess(physics,'teap',210,[],{taken:'2024-12-31'}).rank,3);
  for (const [score,points] of [[210,100],[250,110],[280,120],[310,130],[340,140],[390,150]])
    assert.ok(assess(social,'teap',score,[],{}).text.startsWith(points+'点換算'));
});
