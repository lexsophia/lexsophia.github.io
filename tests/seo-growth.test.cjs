const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('company examples separate official evidence from practice scores', () => {
  const window = {};
  vm.runInNewContext(read('shukatsu-toeic/data.js'), { window });
  const rows = window.LEXSOPHIA_SHUKATSU_COMPANIES;
  assert.equal(new Set(rows.map(row => row.id)).size, rows.length);
  for (const row of rows) {
    assert.ok(row.role && row.context && row.reviewed);
    if (row.purpose === '学習例') {
      assert.equal(row.source, null);
      assert.match(row.summary, /未確認/);
      assert.doesNotMatch(row.summary, /undefined/);
    } else {
      assert.match(row.source, /^https:\/\//);
    }
  }
  const civil = rows.find(row => row.id === 'national-civil-servant');
  assert.deepEqual([civil.minScore, civil.targetScore], [600, 730]);
});

test('TOEIC guides link to their score, study resources and a gap comparison', () => {
  for (const score of [600, 700, 730, 800, 900]) {
    const html = read('toeic-' + score + '-guide/index.html');
    for (const url of ['shukatsu-toeic/?score=' + score, 'toeic-study-hours/', 'toeic-score-calculator/',
      score === 730 ? 'toeic-percentile/?score=730' : 'toeic-percentile/' + score + '/']) {
      assert.ok(html.includes('href="/' + url + '"'), score + ' → ' + url);
    }
    assert.match(html, /href="\/toeic-\d+-\d+-gap\/"/);
  }
});
