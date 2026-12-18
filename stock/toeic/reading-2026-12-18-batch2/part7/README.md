# TOEIC Reading Part 7 作りだめ batch2（2026-12-18）

LexSophia 用 TOEIC Reading Part 7 ストック。**未公開**（push・repo 編集は一切していない）。公開は啓の指示があったときだけ。
仕様は既存バッチ（`reading-2026-12-18/part7/`）と同一スキーマ、全問に和訳＋解説、正解位置の分散、実在の企業名・人名・地名なし。

## データファイル

- `toeic-part7-stock.js` — 本体。以下の5つの定数を含む:
  - `STOCK_P7_PASSAGES`（16セット分）
  - `STOCK_P7_QUESTION_BANK`（54問）
  - `STOCK_P7_QUESTION_TRANSLATIONS`（54問分）
  - `STOCK_P7_PASSAGE_TRANSLATIONS`（16セット分）
  - `STOCK_P7_QUESTION_EXPLANATIONS`（54問分）
- `frag-p7a.js`（p7-399〜425）/ `frag-p7b.js`（p7-426〜452）— 作成用フラグメント

## 内訳

| 構成 | 問数 | ID範囲 |
|---|---|---|
| シングル文書13セット×3問 | 39 | p7-399〜437 |
| ダブル文書2セット×5問 | 10 | p7-438〜447 |
| トリプル文書1セット×5問 | 5 | p7-448〜452 |
| 合計 | 54 | p7-399〜452 |

題材: コーヒー豆定期便、駐車場料金改定、歯科予約確認、地域清掃ボランティア、オンライン英会話料金、ホテルチェックイン、図書館読書会、引越し見積もり、スポーツ用品セール、美容院予約、宅配再配達、料理教室、博物館特別展、コワーキング（ダブル）、社員研修（ダブル）、演劇公演（トリプル）。既存バッチと題材重複なし。

正解分布 A/B/C/D = 14/14/14/12。パッセージキーは全て `_r3` 末尾で既存キーと衝突なし。
採番は前バッチ末尾（p7-398）の続き。次回 Part 7 は p7-453〜。

## 検証結果（2026-12-18 実施）

- JS パース OK（本体・フラグメントとも `node --check`）
- 54問 ID 一意・連番（p7-399〜452）、既存在庫との ID・パッセージキー衝突 0
- 全問に和訳（問題文＋選択肢4つ）と解説あり、全文書に和訳あり（セクション数一致）
- 計算問題（割引・総額・料金比較等）は本文と整合を確認、ダブル/トリプルには文書間照合問題を各2問以上含む

## マージ手順（公開時）

1. `STOCK_P7_QUESTION_BANK` の全要素を本番 `assets/lexsophia-data.js` の `QUESTION_BANK` 配列末尾に追加。
2. `STOCK_P7_PASSAGES` → `PASSAGES`、`STOCK_P7_QUESTION_TRANSLATIONS` → `QUESTION_TRANSLATIONS`、`STOCK_P7_PASSAGE_TRANSLATIONS` → `PASSAGE_TRANSLATIONS`、`STOCK_P7_QUESTION_EXPLANATIONS` → `QUESTION_EXPLANATIONS` にキー単位で統合（STOCK_P7_ 接頭辞は外す）。
3. push は本人の指示・手動操作で行う。

## ID振り直し（2026-12-18）
既存stockとID衝突したため、p7-339〜392 → p7-399〜452 に振り直し済み。次回開始点は p7-453〜。
