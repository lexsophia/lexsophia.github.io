const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {time, fraction, convert, wordPairs} = require('../tools/practical-core.js');

test('Clock handles noon, midnight, rollover and invalid input', () => {
  assert.deepEqual(time('00:00'),["12:00 a.m.","twelve o'clock","midnight"]);
  assert.equal(time('12:00')[2],'noon');
  assert.equal(time('23:59')[2],'one minute to twelve');
  assert.equal(time('12:45')[2],'a quarter to one');
  assert.equal(time('09:05')[1],'nine oh five');
  assert.equal(time('13:30')[2],'half past one');
  for (const value of ['','24:01','12:60']) assert.equal(time(value),null);
});

test('Fraction readings handle full-width characters, signs and irregular plurals', () => {
  for (const [input,expected] of [
    ['１／２','one half'],['−3/2','minus three halves'],['3/4','three quarters'],
    ['2 / 12','two twelfths'],['1/20','one twentieth'],['0.50','zero point five zero'],
    ['1/0',null],['1/2/3',null],['',null]
  ]) assert.equal(fraction(input),expected);
});

test('Capitalization and bilingual word lists', () => {
  assert.equal(convert("IT'S LATE. i am here!",'sentence'),"It's late. I am here!");
  assert.equal(convert("DON'T STOP",'words'),"Don't Stop");
  assert.deepEqual(wordPairs('home，家\r\n\nbook\t 本 '),[['home','家'],['book','本']]);
  assert.equal(wordPairs('one,一\nerror'),null);
  assert.equal(wordPairs('word,訳\n'.repeat(51)),null);
  assert.equal(wordPairs('word,訳\n'.repeat(50)).length,50);
});

const source = path=>fs.readFileSync(require.resolve('../assets/'+path+'.js'),'utf8');
test('Every English diagnostic item has exactly one keyed answer', () => {
  const checks = vm.runInNewContext(source('english-check-data')+';englishChecks');
  for (const q of [...checks.grammar,...checks.listening,...checks.reading.flatMap(p=>p.questions)]) {
    assert.equal(new Set(q.choices).size,3);
    assert.equal(q.choices.filter(c=>c===q.answer).length,1);
    assert.ok(q.tip);
  }
});

test('Diagnostic checkpoints isolate modes, snapshot choices and handle inaccessible storage', () => {
  const data = new Map();
  const localStorage = {
    getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)
  };
  const script = source('diagnostic-kit')+'; DiagnosticKit.checkpoint';
  const checkpoint = vm.runInNewContext(script,{localStorage});
  const grammar = checkpoint('grammar'), listening = checkpoint('listening');
  const answers=['was'];
  assert.equal(grammar.save({answers}),true);
  answers.push('are');
  assert.equal(grammar.load().answers.length,1);
  listening.save({answers:[null]});
  grammar.clear();
  assert.equal(grammar.load(),null);
  assert.equal(listening.load().answers[0],null);
  localStorage.getItem=()=>'{';
  assert.equal(listening.load(),null);
  const disabled = vm.runInNewContext(script)('junior');
  assert.equal(disabled.save({answers}),false);
  assert.equal(disabled.load(),null);
  disabled.clear();
});
