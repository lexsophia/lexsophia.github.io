const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const read = file => readFileSync(join(__dirname, '..', file), 'utf8');

test('Published charts agree with their data tables and carry source and embed links', () => {
  const ids = [];
  for (const path of ['statistics', 'statistics/exam-trends', 'statistics/toeic-groups']) {
    const html = read(path + '/index.html');
    for (const [,id, block] of html.matchAll(/<section class="section st-block" id="([\w-]+)">([\s\S]*?)<\/section>/g)) {
      ids.push(id);
      const src = '/statistics/charts/' + id + '.svg';
      const svg = read(src);
      assert.ok(block.includes('src="' + src + '"'));
      assert.ok(block.includes('https://mylexsophia.com' + src));
      assert.ok(block.includes('https://mylexsophia.com/' + path + '/#' + id));
      assert.match(block, /出典：<a href="https:\/\//);
      assert.match(svg, /出典：/);
      assert.doesNotMatch(svg, /<script|<foreignObject|href=/);
      const rows = Array.from(block.matchAll(/<tr><th scope="row">([^<]+)<\/th>(?:<td>[^<]+<\/td>)*<td>([^<]+)<\/td><\/tr>/g));
      assert.ok(rows.length >= 3);
      const labels = [...svg.matchAll(/text-anchor="end"[^>]*>([\d.,]+)[点人]?<\/text>/g)];
      assert.deepEqual(labels.map(m=>m[1]),rows.map(m=>m[2]));
      for (const [,name,score] of rows) assert.ok(svg.includes(name+' '+score));
    }
  }
  assert.deepEqual(ids.sort(),['age','eiken','ielts','ip','jobs','public']);
});

test('Teacher materials provide separate student and answer downloads', () => {
  const html = read('educators/worksheets/index.html');
  assert.equal(html.match(/class="st-line"/g).length,12);
  assert.equal(html.match(/<li><strong>/g).length,12);
  for (const name of ['student','key']) {
    const path = '/educators/worksheets/' + name + '.pdf';
    assert.ok(html.includes('href="' + path + '"'));
    assert.ok(read(path).startsWith('%PDF-'));
  }
});
