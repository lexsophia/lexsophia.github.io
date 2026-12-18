# TOEIC Reading Part 5 在庫（2026-12-18）

LexSophia 用 TOEIC Reading Part 5 ストック。**未公開**（push・repo 編集なし）。公開は啓の指示があったときだけ。
形式は既存在庫 `reading-2026-12-03/frag-p5.js` と同一スキーマ（`STOCK_P5_QUESTIONS` / `STOCK_P5_TRANSLATIONS` / `STOCK_P5_EXPLANATIONS`）。

## 内訳

- Part 5：30問（p5-281 〜 p5-310）
- 採番根拠：本番データ（publish-work-2026-12-09/prod-data.js）で p5-250 まで使用済みを確認し、その続きから採番。衝突なし。
- 正解分布（A/B/C/D）：8 / 8 / 7 / 7
- 全問に和訳（問題文＋選択肢4つ）と解説付き。
- 出題範囲：品詞・受動態・分詞構文・接続表現（結果 vs 対比）・前置詞 vs 接続詞・比較級・関係代名詞・動名詞/不定詞・主述一致・時制・コロケーション等を混合。

## 検証結果（2026-12-18 実施）

- JS パース OK（node --check）
- 30問すべて ID 一意、本番 ID（〜p5-250）との衝突 0
- 全問に和訳・解説あり、欠け 0
- 全問選択肢4つ、正解分布は上記のとおりほぼ均等

## マージ手順（公開時）

`frag-p5.js` の `STOCK_P5_QUESTIONS` 全要素を本番 `assets/lexsophia-data.js` の `QUESTION_BANK` 末尾に追加し、`STOCK_P5_TRANSLATIONS` / `STOCK_P5_EXPLANATIONS` をキー単位で統合する（STOCK_ 接頭辞は外す）。

## ID振り直し（2026-12-18）
既存stock（p5-251-280.json）とID衝突したため、p5-251〜280 → p5-281〜310 に振り直し済み。上の採番根拠は作成時点の記録。
