const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {gunzipSync} = require('node:zlib');
const {words, timing, romanize, lookup, locationFields} = require('../tools/utility-core.js');

test('speech timing and word boundaries', () => {
  assert.deepEqual(words("Don't stop. It’s part-time! 1,200.50"), ["Don't",'stop','It’s','part-time','1,200.50']);
  assert.equal(words('  日本語 / …').length,0);
  assert.deepEqual(timing(360,3,120),{target:360,seconds:180});
  assert.deepEqual(timing(301,2.5,120),{target:300,seconds:151});
  assert.equal(timing(300,3,0),null);
});

test('name conversion handles contracted sounds, long vowels and half-width forms', () => {
  for (const [input,expected] of Object.entries({
    'しょうた':'Shota','サトウ':'Sato','ｼﾞｭﾝ':'Jun','しんばし':'Shimbashi','なんば':'Namba',
    'おおの':'Ono','ほっち':'Hotchi','はっとり':'Hattori','ようこ':'Yoko','まつうら':'Matsuura',
    'いしい':'Ishii','まつお':'Matsuo','山田':null,'っ':null,'ー':null
  })) assert.equal(romanize(input),expected,input);
  assert.equal(romanize('こ・うま'),'Kouma');
  assert.equal(romanize('ショウタ',true),'Shouta');
  assert.equal(romanize('しんいち',true),"Shin'ichi");
});

test('postcode lookup and address parsing use the shipped dictionary', () => {
  const places = gunzipSync(fs.readFileSync(require.resolve('../tools/address/places.gz'))).toString().split('\n');
  assert.ok(places.length > 100000);
  const row = lookup(places,'東京都千代田区丸の内１丁目９番１号');
  assert.equal(row.length,1);
  assert.deepEqual(locationFields(row[0]),{postal:'100-0005',pref:'Tokyo',city:'Chiyoda-ku',street:'1-9-1 Marunouchi'});
  assert.equal(lookup(places,'〒１５０ー０００１')[0].code,'1500001');
  assert.equal(lookup(places,'100-0000')[0].tr,'');
  assert.ok(lookup(places,'4520961').length>1);
  assert.equal(lookup(places,'000-0000').length,0);
  assert.equal(locationFields(lookup(places,'2200012 横浜市西区みなとみらい2-3-1')[0]).street,'2-3-1 Minatomirai');
});
