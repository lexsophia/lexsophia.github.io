"use strict";
const form = document.querySelector("#finder");
const results = document.querySelector("#matches");
const skills = [...form.querySelectorAll(".skill")];
const count = document.querySelector("#count");
const next = document.querySelector("#next");
const labels = ["基準到達・換算可", "あと少し", "要確認", "条件外"];
// 同一判定ランク内の並び順用（一般的な目安偏差値ベースのソート優先度）
const tierByPrefix = [
  ["早稲田大学", 67.5],
  ["慶應義塾大学", 66.0],
  ["上智大学", 63.5],
  ["明治大学", 62.5],
  ["立教大学", 61.5],
  ["青山学院大学", 61.0],
  ["東京理科大学", 60.5],
  ["中央大学", 60.0],
  ["広島大学", 59.0],
  ["法政大学 国際文化", 59.0],
  ["法政大学 法学部", 58.5],
  ["法政大学 文学部", 58.5],
  ["法政大学 経済学部", 58.0],
  ["法政大学", 57.0],
  ["関西学院大学", 57.5],
  ["立命館大学", 57.0],
  ["関西大学", 56.5],
  ["成蹊大学", 55.5],
  ["芝浦工業大学", 55.0],
  ["津田塾大学", 54.5],
  ["日本女子大学", 53.5],
  ["東京女子大学", 53.0],
  ["東洋大学", 52.5],
  ["日本大学", 51.5],
  ["駒澤大学", 51.0],
  ["専修大学", 50.0],
  ["京都産業大学", 49.5],
];
function tierScore(name) {
  const hit = tierByPrefix.find(([prefix]) => name.startsWith(prefix));
  return hit ? hit[1] : 50;
}
const saved = new Set();
try {
  for (const id of JSON.parse(localStorage.getItem("lx-admissions-27") || "[]"))
    saved.add(id);
} catch {}

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}
function card({ p, id, method, rank, text, from, gap, near, upgrade }) {
  const item = element("article", "");
  item.dataset.rank = rank;
  const top = element("div", "");
  top.className = "adm-card__top";
  const button = element(
    "button",
    saved.has(id) ? "保存済み" : "志望校に保存",
  );
  button.type = "button";
  button.className = "adm-save-btn";
  button.setAttribute("aria-pressed", saved.has(id));
  button.onclick = () => {
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    try {
      localStorage.setItem("lx-admissions-27", JSON.stringify([...saved]));
    } catch {
      count.textContent = "このブラウザでは保存できません。";
    }
    if (form.saved.checked) render();
    else {
      button.textContent = saved.has(id) ? "保存済み" : "志望校に保存";
      button.setAttribute("aria-pressed", saved.has(id));
    }
  };
  top.append(element("strong", labels[rank]), button);

  const route = element("small", method + " ／ " + p.route);
  route.className = "adm-card__route";
  const result = element("p", text);
  result.className = "adm-card__result";

  const foot = element("div", "");
  foot.className = "adm-card__foot";
  const link = element("a", "公式資料 ↗");
  link.href = p.source;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = "adm-card__link";

  const memoParts = [];
  if (p.validity || p.note) memoParts.push(p.validity || p.note);
  if (from)
    memoParts.push(
      "対象は" +
        from +
        "以降" +
        (form.taken.value && form.taken.value >= from
          ? "（開始日条件を満たします）"
          : ""),
    );
  if (memoParts.length) {
    const details = element("details", "");
    details.className = "adm-card__note";
    details.append(element("summary", "要項メモ"));
    for (const part of memoParts) details.append(element("small", part));
    foot.append(details);
  }
  const actions = element("div", "");
  actions.className = "adm-card__actions";
  actions.append(link);
  if (gap>0) {
    const exam=form.exam.value;
    const short=near || upgrade;
    const route={
      cse:["/eiken/practice/","/eiken/writing/","英検の練習問題","英作文を練習"],
      teap:["/teap/study-plan/","/teap/quick-test/","TEAP学習計画","TEAPミニ診断"],
      ielts:["/ielts/study-plan/","/ielts/reading-practice/","IELTS学習計画","Readingを練習"]
    }[exam];
    const action=element("a","あと"+gap+(exam==="ielts"?"バンド":"点")+" · "+route[short?3:2]+" →");
    action.className="adm-card__link";
    action.href=route[short?1:0];
    actions.append(action);
  }
  foot.append(actions);

  item.append(top, element("h3", p.name), route, result, foot);
  return item;
}
function render() {
  results.replaceChildren();
  next.textContent = "";
  const exam = form.exam.value;
  const max = { cse: (maximum[form.grade.value] || 3400), teap: 400, ielts: 9 }[exam];
  form.score.max = max;
  form.score.step = exam === "ielts" ? 0.5 : 1;
  document.querySelector("#grade-fields").hidden = exam !== "cse";
  for (const field of skills) {
    field.max = exam === "ielts" ? 9 : max / 4;
    field.step = form.score.step;
  }
  if (!form.checkValidity()) {
    count.textContent =
      "総合点（0〜" + max + "）と技能別の入力範囲を確認してください。";
    return;
  }
  const total = form.score.valueAsNumber;
  const scores = skills.map((field) => field.valueAsNumber);
  const supplied = scores.filter(Number.isFinite);
  const sum = supplied.reduce((a, b) => a + b, 0);
  if (
    exam === "ielts"
      ? supplied.length === 4 && Math.round(sum / 2) / 2 !== total
      : sum > total || sum + ((4 - supplied.length) * max) / 4 < total
  ) {
    count.textContent = "技能別の得点と総合点が一致しません。";
    return;
  }
  const rows = [];
  for (const p of entries) {
    if (!supportsExam(p,exam)) continue;
    const region =
      p.region ||
      (["関関同立", "産近甲龍"].includes(p.group) ? "近畿" : "関東");
    let method = p.method || "得点換算";
    if (
      p.teapEligibility ||
      (p.minimum && !p.name.startsWith("慶應")) ||
      p.name.startsWith("関西学院")
    )
      method = "出願条件";
    if (p.name.startsWith("関西大学")) method = "加点";
    if (p.name === rikkyoTeap.name) method = "方式案内";
    const id = p.name + "|" + p.route;
    if (form.saved.checked && !saved.has(id)) continue;
    if (
      (form.region.value && region !== form.region.value) ||
      (form.group.value && p.group !== form.group.value) ||
      (form.method.value && method !== form.method.value) ||
      !p.name.includes(form.keyword.value.trim())
    )
      continue;
    const result = assess(p, exam, total, scores, {
      grade: form.grade.value, passResult: form.pass.value, taken: form.taken.value,
    });
    const filter = form.attainment.value;
    if ((filter === "met" && result.rank !== 0) ||
        (filter === "near" && !(result.near || result.upgrade)) ||
        (filter === "check" && result.rank !== 2)) continue;
    rows.push({
      p,
      id,
      method,
      from: startDate(p, exam),
      ...result,
    });
  }
  rows.sort((a, b) => a.rank - b.rank || tierScore(b.p.name) - tierScore(a.p.name));
  count.textContent = rows.length
    ? rows.length +
      "方式中、基準到達・換算可 " +
      rows.filter((r) => !r.rank).length +
      "件。出願前に証明書・有効期間・対象学科を確認してください。"
    : "該当なし。絞り込みや試験を変更してください。";
  const upgrades = rows.filter((r) => r.upgrade);
  const close = rows.filter((r) => r.near);
  if (close.length)
    next.textContent =
      "あと" +
      { cse: "50点", teap: "20点", ielts: "0.5バンド" }[exam] +
      "以内で総合点が届く方式　" +
      close.map((r) => r.p.name).join("、");
  if (upgrades.length)
    next.append(
      element(
        "span",
        " あと" +
          { cse: "50点", teap: "20点", ielts: "0.5バンド" }[exam] +
          "以内で換算点・加点が上がる方式　" +
          upgrades.map((r) => r.p.name + "（" + r.upgrade + "）").join("、"),
      ),
    );
  results.append(...rows.map(card));
}
form.exam.onchange = () => {
  document.querySelector("#transfer-note").hidden=true;
  for (const field of [form.score, ...skills]) field.value = "";
  render();
  form.score.focus();
};
form.addEventListener(
  "invalid",
  (e) => {
    if (skills.includes(e.target)) {
      const more = document.querySelector(".adm-more");
      if (more) more.open = true;
      document.querySelector("#skills").open = true;
    }
  },
  true,
);
form.addEventListener("input", render);
form.onsubmit = (e) => {
  e.preventDefault();
  render();
  document
    .querySelector("#results-top")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
};
// Only public examples are passed between the guide and the finder.
const guide = new URLSearchParams(location.search).get("guide");
const examples = new Map([
  ["1980", ["2級", "不合格", 1980]],
  ["2100", ["2級", "不合格", 2100]],
  ["2200", ["準1級", "不合格", 2200]],
  ["2300", ["準1級", "不合格", 2300]],
  ["2400", ["準1級", "合格", 2400]],
  ["pre2-plus", ["準2級プラス", "合格", 2100]],
  ["2500", ["準1級", "合格", 2500]],
  ["eiken-2", ["2級", "合格", 1980]],
  ["eiken-pre1", ["準1級", "合格", 2304]],
]);
const transfer=ToolFlow.take();
if (!guide && ["teap","cse","ielts"].includes(transfer?.exam) && Number.isFinite(transfer.total)) {
  form.exam.value=transfer.exam;
  form.score.value=transfer.total;
  if (transfer.exam==="cse") {
    form.grade.value=transfer.grade || "";
    form.pass.value=transfer.passResult || "";
  }
  skills.forEach((field,i)=>{
    const n=transfer.scores?.[i];
    if (Number.isFinite(n)) field.value=n;
  });
  if (skills.some(field=>field.value)) {
    document.querySelector(".adm-more").open=true;
    document.querySelector("#skills").open=true;
  }
  document.querySelector("#transfer-note").hidden=false;
}
if (guide === "public") {
  form.group.value = "国公立";
  document.querySelector(".adm-more").open = true;
}
if (examples.has(guide)) {
  form.exam.value = "cse";
  [form.grade.value, form.pass.value, form.score.value] = examples.get(guide);
}
render();
