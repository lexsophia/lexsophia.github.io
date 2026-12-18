"use strict";
const grades = ["1級", "準1級", "2級", "準2級プラス", "準2級", "3級"];
const maximum = {
  "3級": 2200,
  準2級: 2400,
  準2級プラス: 2500,
  "2級": 2600,
  準1級: 3000,
  "1級": 3400,
};
const entries = [
  ...additional,
  ...programs2027.map((p) => ({
    ...p,
    group: p.name.startsWith("慶應") ? "その他" : "MARCH",
  })),
  ...regionalPrograms,
  {
    ...wasedaTeap,
    minimum: { teap: 280, cse: 2200, ielts: 5.5 },
    group: "その他",
  },
  { ...sophiaTeap, group: "その他", rules: { teap: sophiaTeap.condition } },
  {
    ...rikkyoTeap,
    group: "MARCH",
    rules: {
      cse: rikkyoTeap.condition,
      teap: rikkyoTeap.condition,
      ielts: rikkyoTeap.condition,
    },
  },
];
function startDate(p, exam) {
  if (p.from) return p.from;
  if (p.starts) return p.starts[exam];
  if (/^(日本大学|駒澤大学)/.test(p.name)) return "2025-01-01";
  if (p.name.startsWith("専修")) return "2025-04-01";
  if (p.name.startsWith("東洋")) return "2025-04-01";
  if (exam === "cse") return;
  if (p.name.startsWith("法政")) return "2025-02-01";
  if (p.name.startsWith("明治")) return "2025-01-01";
  if (p.name.startsWith("立命館")) return "2025-04-01";
}
function assess(p, exam, total, scores, {grade,passResult,taken=""}) {
  const from = startDate(p, exam);
  const max = exam==="cse" ? maximum[grade] || 3400 : exam==="teap" ? 400 : 9;
  if (
    exam === "cse" &&
    p.name.startsWith("慶應") &&
    taken > "2026-12-31"
  )
    return { rank: 3, text: "受験期限は2026年12月31日" };
  const rule = p.rules?.[exam];
  if (from && taken && taken < from)
    return { rank: 3, text: "受験日が対象期間より前です" };
  if (exam === "cse") {
    if (p.requiresPass && passResult !== "合格")
      return {rank: passResult ? 3 : 2, text: "受験級の合格とCSE基準の両方が必要です"};
    if (p.convertCse)
      return {
        rank: 0,
        text: "偏差値換算前の得点 " + p.convertCse(total) + "点（100点満点）",
      };
    if (!grade && (p.grades || p.passGrade || /^(法政|立命館)/.test(p.name))) return {rank:2,text:"受験級を要確認"};
    if (p.grades && !p.grades.includes(grade))
      return { rank: 3, text: "対象級は" + p.grades.join("・") };
    const pass = p.passGrade || (/^(法政|立命館)/.test(p.name) && "準1級");
    if (pass) {
      if (!passResult) return {rank:2,text:pass+"以上の合否を要確認"};
      if (
        passResult !== "合格" ||
        grades.indexOf(grade) > grades.indexOf(pass)
      )
        return { rank: 3, text: pass + "以上の合格が必要" };
      return { rank: 0, text: pass + "以上の合格条件に到達" };
    }
  }
  if (typeof rule === "string") return { rank: 2, text: rule };
  if (exam==="cse" && !grade && rule?.some(level=>level[2])) return {rank:2,text:"受験級を要確認"};
  const levels = rule?.filter(
    ([, , eligible]) => !eligible || eligible.includes(grade),
  ) || [[p.minimum[exam], "総合点の基準に到達"]];
  if (!levels.length) return {rank:3,text:"受験級が対象外"};
  const upcoming = levels.find(([min]) => min > total);
  const current = levels.filter(([min]) => min <= total).at(-1);
  const gap = upcoming && upcoming[0] - total;
  const near =
    upcoming &&
    upcoming[0] <= max &&
    gap <= { cse: 50, teap: 20, ielts: 0.5 }[exam];
  let rank = current ? 0 : near ? 1 : 3;
  let text = current ? current[1] : "総合点が不足";
  if (upcoming && upcoming[0] > max)
    text += " ／ 次の基準は受験級の満点を超えます";
  else if (upcoming) text += " ／ " + upcoming[0] + "まであと" + gap;
  if (p.name === wasedaTeap.name) {
    const min = { teap: 65, cse: 500, ielts: 5 }[exam];
    const low = scores.flatMap((score, i) =>
      score < min
        ? [["Reading","Listening","Writing","Speaking"][i] + " あと" + (min - score)]
        : [],
    );
    text += " ／ 各技能" + min + "以上";
    if (low.length)
      return { rank: 3, text: text + "（" + low.join("、") + "）" };
    if (scores.some(Number.isNaN))
      return { rank: 2, text: text + "・技能別入力で確認" };
  }
  if (
    exam === "cse" &&
    passResult !== "合格" &&
    !p.acceptsFail &&
    !/^(青山学院|日本大学|東洋大学)/.test(p.name)
  )
    return {
      rank: current ? 2 : rank,
      gap: upcoming && upcoming[0]<=max ? gap : null,
      near:near && !current,
      text: text + " ／ 合否条件を要項で確認",
    };
  return {
    rank,
    text,
    gap: upcoming && upcoming[0]<=max ? gap : null,
    near: near && !current,
    upgrade: near && current ? upcoming[1] : null,
  };
}

function supportsExam(p, exam) {
  return !p.name.startsWith("同志社") && Boolean(p.minimum?.[exam] ||
    p.rules?.[exam] || (exam==="cse" && (p.passGrade || p.convertCse)));
}
