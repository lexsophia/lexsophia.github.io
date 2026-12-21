"use strict";
// IIBC 公開テスト 2026-10-25 午後、Total欄。区間下限と区間内人数。
const distribution = [
  [895, 697],
  [845, 649],
  [795, 990],
  [745, 1151],
  [695, 1406],
  [645, 1536],
  [595, 1640],
  [545, 1691],
  [495, 1465],
  [445, 1278],
  [395, 955],
  [345, 808],
  [295, 485],
  [245, 287],
  [195, 108],
  [145, 30],
  [95, 0],
  [45, 4],
  [10, 3],
];
const total = distribution.reduce((sum, [, n]) => sum + n, 0);
const percent = (n) => ((100 * n) / total).toFixed(1);
const cutoff = distribution
  .filter(([min]) => above(min) <= total / 10)
  .at(-1)[0];
function above(score) {
  return distribution.reduce(
    (sum, [min, n]) => sum + (min >= score ? n : 0),
    0,
  );
}
function band(score) {
  const index = distribution.findIndex(([min]) => score >= min);
  const [min, size] = distribution[index];
  const high = above(min);
  const low = high - size;
  const range =
    score === min || !size
      ? percent(high)
      : percent(low) + "〜" + percent(high);
  return {index,range};
}
const quick = document.getElementById('quick-rank');
if (quick) {
  const field = document.getElementById('level-input');
  const refresh = () => {
    quick.textContent = field.validity.valid ? field.value+'点は上位約'+band(field.valueAsNumber).range+'％' :
      '10〜990点を5点刻みで入力してください。';
  };
  field.addEventListener('input',refresh);
  if (field.value) refresh();
} else {
const input = document.querySelector("#score");
const panel = document.querySelector("#report");
const message = document.querySelector("#feedback");
const chart = document.querySelector("#chart");
const peak = Math.max(...distribution.map(([, n]) => n));
const draft = ToolFlow.take();
let shareText;
function update() {
  message.textContent = "";
  panel.hidden = !input.validity.valid;
  if (panel.hidden) {
    message.textContent = "10〜990点を5点刻みで入力してください。";
    return;
  }
  const score = input.valueAsNumber;
  const {index,range} = band(score);
  const difference = score - 607.6;
  const target = draft?.current===score && ToolFlow.score(draft.goal) && draft.goal>score
    ? draft.goal : Math.max(300,distribution[index - 1]?.[0] || 990);
  const rank = "上位 約" + range + "％";
  document.querySelector("#summary").textContent = "TOEIC L&R  " + score + "点";
  document.querySelector("#rank").textContent = rank;
  const barFill = document.querySelector("#tp-bar-fill");
  const barCur = document.querySelector("#tp-bar-cur");
  if (barFill) barFill.style.width = Math.max(2, Math.min(100, Math.round(((score - 10) / 980) * 100))) + "%";
  if (barCur) barCur.textContent = score + "点 現在";
  document.querySelector("#delta").textContent =
    "平均607.6点との差 " +
    (difference > 0 ? "＋" : "−") +
    Math.abs(difference).toFixed(1) +
    "点";
  document.querySelector("#ten").textContent =
    score >= cutoff
      ? "上位10％以内です。"
      : "上位10％以内と確認できる" +
        cutoff +
        "点まであと" +
        (cutoff - score) +
        "点。";
  document.querySelector("#goal").textContent =
    score === 990
      ? "満点です。"
      : "次の目標は" + target + "点（あと" + (target - score) + "点）";
  const hours = document.querySelector('#rank-hours');
  ToolFlow.send(document.querySelector('#rank-career'),()=>({current:score}));
  const goal = target;
  hours.hidden = score===990;
  hours.textContent = goal+'点までの勉強時間を計算 →';
  ToolFlow.send(hours,()=>({current:score,goal,balance:draft?.current===score ? draft.balance : null}));
  const practice = document.querySelector("#practice");
  practice.href = score < 700 ? "/toeic-part5/" : "/toeic-part7/";
  practice.textContent =
    score < 700
      ? "Part 5で文法・語彙を練習する"
      : "Part 7で長文の時間配分を練習する";
  shareText =
    "TOEIC L&R " +
    score +
    "点 ｜ " +
    rank +
    "（2026年10月25日午後の国内公開テスト分布で比較・同点含む）";
  chart.replaceChildren();
  distribution.forEach(([start, n], i) => {
    const end = i ? distribution[i - 1][0] - 5 : 990;
    const row = document.createElement("li");
    if (i === index) row.setAttribute("aria-current", "true");
    const bar = document.createElement("span");
    bar.style.setProperty("--share", (n / peak) * 100 + "%");
    row.append(start + "–" + end, bar, n.toLocaleString("ja-JP") + "人");
    chart.append(row);
  });
}
input.addEventListener("input", update);
document.querySelector("#share").onclick = async () => {
  const url = "https://mylexsophia.com/toeic-percentile/";
  const text = shareText;
  try {
    if (navigator.share) await navigator.share({ text, url });
    else {
      await navigator.clipboard.writeText(text + " " + url);
      message.textContent = "結果とURLをコピーしました。";
    }
  } catch (error) {
    if (error.name !== "AbortError") message.textContent = text + " " + url;
  }
};
if (ToolFlow.score(draft?.current)) input.value=String(draft.current);
const qScore = Number(ToolFlow.initial.get("score"));
if (Number.isInteger(qScore) && qScore >= 10 && qScore <= 990 && qScore % 5 === 0) {
  input.value = String(qScore);
}
update();

}
