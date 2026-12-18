// Estimate the remaining workload in each part using the selected practice plan.
function remainingPace(plan, next, minutes) {
  if (!Number.isInteger(next) || next < 101 || next > 200 ||
      !Number.isInteger(minutes) || minutes < 0 || minutes > 75) return null;
  const work = [[101,130],[131,146],[147,175],[176,200]];
  const split = Math.round(plan[2]*28/53);
  const budget = [plan[0],plan[1],split,plan[2]-split];
  const parts = work.map(([from,to],i) => {
    const count = Math.max(0,to-Math.max(next,from)+1);
    return {count, weight:budget[i]*count/(to-from+1)};
  });
  const total = parts.reduce((sum,p)=>sum+p.weight,0);
  const available = Math.max(0,minutes-2)*60;
  let cumulative = 0, used = 0;
  for (const part of parts) {
    cumulative += part.weight;
    const end = Math.round(available*cumulative/total);
    part.seconds = end-used;
    used = end;
  }
  return {parts, delta:Math.round((minutes-2-total)*60)};
}
if (typeof module !== 'undefined') module.exports = remainingPace;
