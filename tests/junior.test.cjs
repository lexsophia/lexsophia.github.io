const test = require('node:test');
const assert = require('node:assert/strict');
const units = require('../junior/bank.js');

test('Six junior units have separate diagnostic and practice questions', () => {
  assert.equal(units.length,6);
  const prompts = new Set();
  for (const [name,tip,items] of units) {
    assert.ok(name && tip);
    assert.equal(items.length,30);
    for (const item of items) {
      const fields = item.split('|');
      assert.equal(fields.length,5);
      assert.ok(fields.every(x=>x.trim()));
      assert.equal(new Set(fields.slice(1,4)).size,3);
      assert.equal(fields[0].split('___').length,2);
      prompts.add(fields[0]);
    }
  }
  assert.equal(prompts.size,180);
});
