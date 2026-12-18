# TOEIC Reading Part 5 在庫 batch2（2026-12-18）

LexSophia 用 TOEIC Reading Part 5 ストック。**未公開**（push・repo 編集なし）。公開は啓の指示があったときだけ。
形式は既存在庫 `reading-2026-12-18/part5/frag-p5.js` と同一スキーマ（`STOCK_P5_QUESTIONS` / `STOCK_P5_TRANSLATIONS` / `STOCK_P5_EXPLANATIONS`）。

## 内訳

- Part 5：30問（p5-311 〜 p5-340）
- 採番根拠：既存在庫 batch1 が p5-281〜310 のため、その続きから採番。衝突なし。
- 正解分布（A/B/C/D）：8 / 8 / 7 / 7
- 全問に和訳（問題文＋選択肢4つ）と解説付き。
- 出題範囲：品詞・by/until の使い分け・未来完了・語彙・unless・所有格・最上級・不定詞構文・関係副詞・前置詞の後の動名詞・another/other・neither〜nor の主述一致・分詞・enough 構文・推量の must・使役 have・間接疑問・並列構造・頻度/時の副詞・among/between・接続副詞・仮定法過去完了・分詞形容詞・冠詞・every/all 等。batch1（p5-281〜310）と題材・出題ポイントが重ならないよう配分。

## 検証結果（2026-12-18 実施）

- JS パース OK（node --check）
- 30問すべて ID 一意、batch1 ID（p5-281〜310）との衝突 0、問題文の重複 0
- 全問に和訳・解説あり、欠け 0
- 全問選択肢4つ、正解分布は上記のとおりほぼ均等

## マージ手順（公開時）

`frag-p5.js` の `STOCK_P5_QUESTIONS` 全要素を本番 `assets/lexsophia-data.js` の `QUESTION_BANK` 末尾に追加し、`STOCK_P5_TRANSLATIONS` / `STOCK_P5_EXPLANATIONS` をキー単位で統合する（STOCK_ 接頭辞は外す）。batch1（p5-281〜310）を先に入れること。

## ID振り直し（2026-12-18）
batch1の振り直しに合わせ、p5-281〜310 → p5-311〜340 に振り直し済み。次回開始点は p5-341〜。
