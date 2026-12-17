const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const page = slug => readFileSync(join(__dirname, '..', 'tools', slug, 'index.html'), 'utf8');
const origin = 'https://mylexsophia.com';
const guides = ['english-tests','grammar-practice','converters','audio-learning','junior-english','common-test'];

test('Guide links are distinct from individual tools and match their structured data', () => {
  const index = page('');
  for (const slug of guides) {
    assert.ok(index.includes('href="/tools/' + slug + '/"'));
    const html = page(slug);
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
    const collection = graph.find(entry => entry['@type'] === 'CollectionPage');
    assert.equal(collection.url, origin + '/tools/' + slug + '/');
    const cards = [...html.matchAll(/<section class="guide-step">.*?<a href="([^"]+)"/gs)];
    assert.ok(cards.length >= 3);
    assert.equal(collection.mainEntity.numberOfItems, cards.length);
    assert.deepEqual(collection.mainEntity.itemListElement.map(item => item.url), cards.map(m => origin + m[1]));
  }
});

test('The tool directory lists every card once in its ItemList', () => {
  const html = page('');
  const cards = [...html.matchAll(/<a class="tl-card[^"]*"[^>]*href="([^"]+)"/g)].map(m=>origin+m[1]);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  const list = graph.find(entry => entry['@type'] === 'ItemList');
  assert.equal(list.numberOfItems, cards.length);
  assert.equal(new Set(cards).size, cards.length);
  assert.deepEqual(list.itemListElement.map(item => item.url).sort(), cards.sort());
});
