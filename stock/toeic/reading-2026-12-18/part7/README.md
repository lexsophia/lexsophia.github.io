# TOEIC Reading Part 7 作りだめ（2026-12-18）

LexSophia 用 TOEIC Reading Part 7 ストック。**未公開**（push・repo 編集は一切していない）。公開は啓の指示があったときだけ。
仕様は既存バッチ（`reading-2026-12-03/`）と同一スキーマ、全問に和訳＋解説、正解位置の分散、実在の企業名・人名・地名なし。

## データファイル

- `toeic-part7-stock.js` — 本体。以下の5つの定数を含む:
  - `STOCK_P7_PASSAGES`（16セット分）
  - `STOCK_P7_QUESTION_BANK`（54問）
  - `STOCK_P7_QUESTION_TRANSLATIONS`（54問分）
  - `STOCK_P7_PASSAGE_TRANSLATIONS`（16セット分）
  - `STOCK_P7_QUESTION_EXPLANATIONS`（54問分）
- `frag-p7a.js`（p7-345〜368）/ `frag-p7b.js`（p7-369〜398）— 作成用フラグメント

## 内訳

| 構成 | 問数 | ID範囲 |
|---|---|---|
| シングル文書13セット×3問 | 39 | p7-345〜383 |
| ダブル文書2セット×5問 | 10 | p7-384〜393 |
| トリプル文書1セット×5問 | 5 | p7-394〜398 |
| 合計 | 54 | p7-345〜398 |

正解分布 A/B/C/D = 14/13/13/14。パッセージキーは全て `_r2` 末尾で既存キーと衝突なし。
採番は在庫末尾（p7-284）の続き。次回 Part 7 は p7-399〜。

## 検証結果（2026-12-18 実施）

- JS パース OK（本体・フラグメントとも `node --check`）
- 54問 ID 一意・連番（p7-345〜398）、既存在庫（reading-2026-12-02 / 2026-12-03）との ID・パッセージキー衝突 0
- 全問に和訳（問題文＋選択肢4つ）と解説あり、全文書に和訳あり（セクション数一致）
- 計算問題（割引・総額・キャンセル料等）は本文と整合を確認

## マージ手順（公開時）

1. `STOCK_P7_QUESTION_BANK` の全要素を本番 `assets/lexsophia-data.js` の `QUESTION_BANK` 配列末尾に追加。
2. `STOCK_P7_PASSAGES` → `PASSAGES`、`STOCK_P7_QUESTION_TRANSLATIONS` → `QUESTION_TRANSLATIONS`、`STOCK_P7_PASSAGE_TRANSLATIONS` → `PASSAGE_TRANSLATIONS`、`STOCK_P7_QUESTION_EXPLANATIONS` → `QUESTION_EXPLANATIONS` にキー単位で統合（STOCK_P7_ 接頭辞は外す）。
3. push は本人の指示・手動操作で行う。

## ID振り直し（2026-12-18）
既存stock（p7-285-314 / p7-315-344）とID衝突したため、p7-285〜338 → p7-345〜398 に振り直し済み。
