// Extract one compact, reproducible mock without shipping the entire home bank.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'assets/lexsophia-data.js'), 'utf8');
const bank = vm.runInNewContext(source + '\n({ALL_QUESTION_BANK, HQ_LISTENING_AUDIO, LISTENING_AUDIO, PASSAGES, LISTENING_EXPLANATIONS, QUESTION_EXPLANATIONS})');
const used = new Set();
const passages = {};
const transcripts = {};
function take(part, n) {
  const rows = bank.ALL_QUESTION_BANK.filter(q => q.part === part && !used.has(q.id) && !(excludedPassage && q.passageId === excludedPassage)).slice(0,n);
  assert.equal(rows.length, n);
  if (part === 7) excludedPassage = rows.at(-1).passageId;
  return rows.map(q => {
    const {id, text, choices, answer, photo, audioId, passageId} = q;
    assert.ok(choices[answer] && !used.has(id));
    used.add(id);
    const explanation = bank.LISTENING_EXPLANATIONS[id] || bank.QUESTION_EXPLANATIONS[id];
    assert.ok(explanation, id);
    if (passageId) {
      const p = bank.PASSAGES[passageId];
      passages[passageId] = (p.sections || [p]).map(s => [s.header,s.body].filter(Boolean).join('\n')).join('\n\n');
      if (part === 6) assert.ok(passages[passageId].includes('['+q.blank+']'),id);
    }
    let audio;
    if (audioId) {
      const hq = bank.HQ_LISTENING_AUDIO[id];
      audio = [...(hq.passage || []), ...hq.question];
      transcripts[audioId] = bank.LISTENING_AUDIO[audioId].segments.map(s => s.text).join(' ');
      for (const file of [...audio, ...(photo ? [photo] : [])]) assert.ok(fs.existsSync(path.join(root,file)),file);
    }
    return {id, part, text, choices, answer, explanation, photo, audioId, audio, passageId};
  });
}
let excludedPassage;
const units = [
  [...take(1,3), ...take(2,4), ...take(3,9), ...take(4,9)],
  [...take(2,5), ...take(3,9), ...take(4,6)],
  [...take(5,5), ...take(6,4), ...take(7,16)],
  [...take(5,7), ...take(6,4), ...take(7,9)],
];
assert.equal(used.size, 90);
const file = path.join(root,'toeic-ip-mock/questions.json');
const data = JSON.stringify({units,passages,transcripts});
if (process.argv.includes('--check')) assert.ok(fs.readFileSync(file,'utf8') === data, 'Run node scripts/build-ip-mock.cjs');
else fs.writeFileSync(file,data);
