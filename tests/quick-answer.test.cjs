const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const source = require('node:fs').readFileSync(require.resolve('../assets/quick-answer.js'), 'utf8');
const LexSophiaToeicRaw = require('../assets/lexsophia-toeic-raw.js');

function render(quick, ...values) {
  const inputs = values.map(value => ({
    value: String(value), valueAsNumber: Number(value), validity: {valid: value !== ''}
  }));
  const output = {};
  const panel = {dataset: {quick}, querySelectorAll: () => inputs, querySelector: () => output};
  vm.runInNewContext(source, {document: {querySelectorAll: () => [panel]}, window: {LexSophiaToeicRaw}});
  return output.textContent;
}

test('TEAP shows the next threshold and switches level at each cutoff', () => {
  assert.match(render('cefr', ''), /入力すると/);
  assert.match(render('cefr', 80), /A2未満/);
  for (const [score, level] of [[135,'A2'], [225,'B1'], [309,'B2'], [375,'C1']]) {
    assert.ok(render('cefr', score - 1).includes(level + 'の目安まであと1点'));
    assert.ok(render('cefr', score).startsWith(score + '点は' + level));
  }
  assert.match(render('cefr', 400), /C1/);
});

test('TOEIC shows a question gap only below target', () => {
  assert.match(render('raw', 64, 55), /推定550点。600点まであと50点。正解をあと8問/);
  assert.match(render('raw', 100, 100), /到達/);
  assert.match(render('raw', '', 55), /整数/);
});
