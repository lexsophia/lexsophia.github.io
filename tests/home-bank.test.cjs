const {test} = require('node:test');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, 'assets', name), 'utf8');
const core = read('home-bank.js');
const home = read('lexsophia-home.js');
const loader = home.slice(home.indexOf('let listeningLoad;'), home.indexOf('function prepareDetails('));
const details = JSON.parse(read('listening-details.json'));

test('generated bank and cache revisions are current', () => {
  execFileSync(process.execPath, ['scripts/build-home-data.cjs', '--check'], {cwd: root});
  execFileSync(process.execPath, ['scripts/build-home-assets.cjs', '--check'], {cwd: root});
});

test('lazy data restores every original question, answer, translation, explanation and audio reference', () => {
  const full = read('lexsophia-data.js');
  const names = Array.from(full.matchAll(/^const (\w+) =/gm), m => m[1]);
  const snapshot = '\nJSON.stringify({' + names.join(',') + '})';
  const expected = JSON.parse(vm.runInNewContext(full + snapshot));
  const context = vm.createContext({details, reading: JSON.parse(read('reading-details.json'))});
  vm.runInContext(core + loader, context);
  assert.equal(vm.runInContext('needsListening(QUESTION_BANK)', context), false);
  assert.equal(vm.runInContext('needsListening(LISTENING_BANK)', context), true);
  const actual = JSON.parse(vm.runInContext('installListeningDetails(details);installReadingDetails(reading);' + snapshot, context));
  assert.deepEqual(actual, expected);
  assert.equal(vm.runInContext('needsListening(ALL_QUESTION_BANK)', context), false);
});

test('concurrent starts share a single request and a failed request can be retried', async () => {
  let calls = 0;
  const context = vm.createContext({fetch: async () => {
    calls++;
    return {ok: calls > 1, status: 503, json: async () => details};
  }});
  vm.runInContext(core + loader, context);
  const load = () => vm.runInContext('loadListeningDetails()', context);
  const pending = load();
  assert.equal(pending, load());
  await assert.rejects(pending, /503/);
  await load();
  await load();
  assert.equal(calls, 2);
});

test('cancelling while loading does not start a diagnostic or its clock', async () => {
  const retry = {};
  const dialog = {
    querySelector: selector => selector === 'p' ? {} : retry,
    showModal() { this.open = true; },
    close() { this.open = false; this.onclose(); }
  };
  let resolve;
  const pending = new Promise(done => { resolve = done; });
  const prepare = home.slice(home.indexOf('function prepareDetails('), home.indexOf('function beginTest('));
  let starts = 0;
  const context = vm.createContext({$: () => dialog, loadDetails: () => pending, start: () => starts++});
  vm.runInContext(prepare + 'prepareDetails([],start)', context);
  dialog.close();
  resolve();
  await pending;
  assert.equal(starts, 0);
});

test('Part 5 needs no download and a mixed session retries only missing details', async () => {
  let readingCalls = 0;
  let listeningCalls = 0;
  const context = vm.createContext({fetch: async url => {
    if (url.includes('reading-details')) {
      readingCalls++;
      return {ok: readingCalls > 1, status: 503, json: async () => JSON.parse(read('reading-details.json'))};
    }
    listeningCalls++;
    return {ok: true, json: async () => details};
  }});
  vm.runInContext(core + loader, context);
  await vm.runInContext('loadDetails([{part:5}])', context);
  assert.deepEqual([readingCalls, listeningCalls], [0, 0]);
  const start = () => vm.runInContext('loadDetails([{part:2},{part:7}])', context);
  await assert.rejects(start(), /Reading HTTP 503/);
  await start();
  assert.deepEqual([readingCalls, listeningCalls], [2, 1]);
  assert.equal(vm.runInContext('needsDetails(ALL_QUESTION_BANK)', context), false);
});
