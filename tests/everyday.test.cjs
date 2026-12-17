const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('../tools/everyday-core');

test('number words and decimals preserve precision', () => {
  assert.equal(core.cardinal(core.parse('−１，００１．０５')), 'minus one thousand one point zero five');
  assert.equal(core.cardinal(core.parse('0.00')), 'zero point zero zero');
  assert.equal(core.cardinal(core.parse('1250230')), 'one million two hundred fifty thousand two hundred thirty');
  for (const bad of ['1,00','1,','1e5','','-','1234567890123456789','1.2.3']) assert.equal(core.parse(bad),null);
});

test('shift exact digits between Western and Japanese units', () => {
  assert.equal(core.shift(core.parse('1.25'),9),'1,250,000,000');
  assert.equal(core.shift(core.parse('0.01'),-9),'0.00000000001');
  assert.equal(core.shift(core.parse('999999999999999999'),0),'999,999,999,999,999,999');
  assert.equal(core.japanese(core.parse('1250000000')),'12億5000万');
  assert.equal(core.japanese(core.parse('10000.50')),'1万0.5');
  assert.equal(core.japanese(core.parse('10000000000000000')),'1京');
});

test('ordinals cover suffix exceptions and irregular words', () => {
  for (const [n,s] of [[1,'1st'],[2,'2nd'],[3,'3rd'],[11,'11th'],[12,'12th'],[13,'13th'],[111,'111th'],[112,'112th'],[113,'113th'],[121,'121st']]) assert.equal(core.ordinal(n)[0],s);
  for (const [n,w] of [[8,'eighth'],[9,'ninth'],[12,'twelfth'],[20,'twentieth'],[25,'twenty-fifth'],[100,'one hundredth']]) assert.equal(core.ordinal(n)[1],w);
});

test('dates are independent of the local time zone', () => {
  assert.deepEqual(core.date('2024-02-29'), ['Thursday, February 29, 2024','Thursday, 29 February 2024','29th · twenty-ninth']);
  assert.equal(core.date('2023-02-29'),null);
  assert.equal(core.date('2024-04-31'),null);
});

test('Japanese phone numbers handle the country code once', () => {
  assert.deepEqual(core.phone('０９０ー１２３４ー５６７８'),['+819012345678','9012345678','09012345678']);
  assert.equal(core.phone('+81 3 1234 5678')[2],'0312345678');
  for (const bad of ['+8109012345678','0901234567','0120-123-456','03-abc','+1 2345678901']) assert.equal(core.phone(bad),null);
});

test('unit conversions work in both directions', () => {
  for (const [unit,x,y] of [['ft',6,182.88],['in',67,170.18],['F',32,0],['mi',1,1.609344],['gal',1,3.785411784],['lb',1,0.45359237],['oz',1,28.349523125],['yd',1,91.44]]) {
    assert.ok(Math.abs(core.convert(x,unit,false)-y)<1e-9);
    assert.ok(Math.abs(core.convert(y,unit,true)-x)<1e-9);
  }
});

test('readability counts words and sentences and rejects non-English examples', () => {
  assert.equal(core.readability('日本語です'),null);
  assert.equal(core.readability("It's well-known.").words,2);
  const passage = ('word words '.repeat(10)+'. ').repeat(5);
  assert.deepEqual(core.readability(passage),{words:100,sentences:5,grade:9.2});
});

test('Japanese 060 mobile numbers keep their full subscriber number', () => {
  assert.deepEqual(core.phone('060-1234-5678'),['+816012345678','6012345678','06012345678']);
  assert.deepEqual(core.phone('+81 60 1234 5678'),core.phone('06012345678'));
  assert.equal(core.phone('0601234567'),null);
});
test('Readability handles initials, decimals and common titles', () => {
  const result = core.readability('I live in the U.S. and I work in Tokyo.');
  assert.equal(result.words,10);
  assert.equal(result.sentences,1);
  assert.equal(core.readability('Dr. Brown lives in the U.S. She walks 1.5 miles.').sentences,2);
});
