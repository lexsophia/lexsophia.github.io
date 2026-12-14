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
const loader = home.slice(home.indexOf('let listeningLoad;'), home.indexOf('function prepareListening('));
const details = JSON.parse(read('listening-details.json'));

test('generated bank and cache revisions are current', () => {
  execFileSync(process.execPath, ['scripts/build-home-data.cjs', '--check'], {cwd: root});
});

test('lazy data restores every original question, answer, translation, explanation and audio reference', () => {
  const full = read('lexsophia-data.js');
  const names = Array.from(full.matchAll(/^const (\w+) =/gm), m => m[1]);
  const snapshot = '\nJSON.stringify({' + names.join(',') + '})';
  const expected = JSON.parse(vm.runInNewContext(full + snapshot));
  const context = vm.createContext({details});
  vm.runInContext(core + loader, context);
  assert.equal(vm.runInContext('needsListening(QUESTION_BANK)', context), false);
  assert.equal(vm.runInContext('needsListening(LISTENING_BANK)', context), true);
  const actual = JSON.parse(vm.runInContext('installListeningDetails(details);' + snapshot, context));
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
  const prepare = home.slice(home.indexOf('function prepareListening('), home.indexOf('function beginTest('));
  let starts = 0;
  const context = vm.createContext({$: () => dialog, loadListeningDetails: () => pending, start: () => starts++});
  vm.runInContext(prepare + 'prepareListening(start)', context);
  dialog.close();
  resolve();
  await pending;
  assert.equal(starts, 0);
});
