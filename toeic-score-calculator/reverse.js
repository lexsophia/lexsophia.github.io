// For each L count, keep the smallest feasible R. Drop dominated pairs,
// then choose the frontier point closest to each preferred raw-count split.
function toeicPlans(model, l, r, target) {
  const pairs = [];
  let reading = 100;
  for (let listening = l; listening <= 100; listening++) {
    const score = model.estListening(listening);
    if (score + model.estReading(reading) < target) continue;
    while (reading > r && score + model.estReading(reading - 1) >= target) reading--;
    if (!pairs.length || reading < pairs.at(-1).rRaw)
      pairs.push(model.estimateFromRaw(listening, reading));
    if (reading === r) break;
  }
  return [8, 0, -8].map(offset => {
    const distance = p => Math.abs(p.lRaw - p.rRaw - offset);
    return pairs.reduce((a,b) => distance(b) < distance(a) ||
      (distance(b) === distance(a) && b.lRaw + b.rRaw < a.lRaw + a.rRaw) ? b : a);
  });
}
if (typeof module !== 'undefined') module.exports = toeicPlans;
