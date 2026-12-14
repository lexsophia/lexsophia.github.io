// Synthetic sensitivity check. Never interpret this as observed learner accuracy.
const engine = require('../vocab/engine.js');
const bank = new Map(require('../vocab/bank.js').map(q => [q.prompt, q]));
let state = 98761;
function random() {
  state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
  return state / 4294967296;
}

// The previous conversion rounded the overall model score to 500 words.
// Both conversions receive exactly the same 30 responses in each trial.
for (const guessing of [0, 0.5, 1]) {
  let old = 0, current = 0, paired = 0, missing = 0;
  for (let trial = 0; trial < 600; trial++) {
    const ability = 0.5 + 5 * random();
    const depthOffset = 2 * random() - 1;
    const slope = 1 + random();
    const known = (level, offset) => 1 / (1 + Math.exp(slope * (level - ability - offset)));
    const truth = [1,2,3,4,5].reduce((sum, l) => sum + 2000 * known(l, 0), 0);
    const game = engine.create({ seed: String(trial) });
    for (let q; (q = game.next());) {
      const item = bank.get(q.prompt);
      const answer = random() < known(item.level, item.optionGroup ? 0 : depthOffset)
        ? q.choices.indexOf(item.key) : random() < guessing ? Math.floor(random() * 4) : null;
      game.answer(q.turn, answer);
    }
    const r = game.result();
    if (!r.vocabulary) {
      missing++;
      continue;
    }
    old += Math.abs(500 * Math.round(r.score / 5) - truth);
    current += Math.abs(r.vocabulary.estimate - truth);
    paired++;
  }
  console.log({ guessing, paired, missing, oldMAE: Math.round(old / paired),
    newMAE: Math.round(current / paired) });
}
