# Eiken Listening — Sets 6 & 7 STOCK (2026-12-17)

**Status: LOCAL STOCK ONLY. Not pushed, not published.** Merge only on the user's explicit instruction.

## Contents
- `set6/` — Set 6: EL-G2-51–60 / EL-P1-51–60, `eiken-listening-bank-set6.js` (`window.EIKEN_LISTENING_SET6`), frag-*.json, audio-jobs.json, gen_audio.py, `audio/` 76 MP3s
- `set7/` — Set 7: EL-G2-61–70 / EL-P1-61–70, `eiken-listening-bank-set7.js` (`window.EIKEN_LISTENING_SET7`), frag-*.json, audio-jobs.json, gen_audio.py, `audio/` 76 MP3s
- `validate.py` — full validation for both sets (re-runnable)

## Position in the bank
- Live: Sets 1–2 (01–20 per grade). Stock: Set 3 (21–30, 2026-12-01), Set 4 (31–40, 2026-12-02), Set 5 (41–50, 2026-12-03), all unpublished.
- These packages continue sequentially: Set 6 = 51–60, Set 7 = 61–70. Composition per set/grade matches Sets 1–5: Part 1 （会話） ×6 (4-turn M/W alternating), Part 2 （パッセージ） ×4 (90–110 words).

## Schema / audio (same as live bank / Sets 3–5)
- Entry: `id, set, part, partLabel, turns[{speaker,text,audio}], question, options×4, answer (0-based), jaScript, explanation, questionAudio`. All questions have Japanese translation (jaScript) and explanation.
- Audio paths `/eiken/audio/<lowercase-id>-t<K>.mp3` / `-q.mp3`. Question clip = `"Question. " + question` only (options not read), male voice. Voices M=`avocado_v2:MAI_01`, W=`avocado_v2:MAI_03`. (No A./B./C. response announcements — that rule is TOEIC Part 2 format, not Eiken.)
- Generated with `/opt/hatch/bin/tts speak`: Set 6 76/76, Set 7 76/76, 0 failures.

## Topics
### Set 6 — 2級 EL-G2-51–60
51 ビデオカメラ予約 / 52 誕生日ケーキ受取変更 / 53 図書館休館で公民館勉強 / 54 眼鏡レンズ交換 / 55 海岸清掃ボランティア / 56 ヨガ満員→ストレッチ / 57 紅葉の仕組み / 58 タコの心臓と知能 / 59 熱気球の歴史 / 60 玉ねぎで涙が出る理由
### Set 6 — 準1級 EL-P1-51–60
51 部品出荷遅延と代替調達 / 52 電子顕微鏡の共有予約 / 53 家賃値上げと契約交渉 / 54 学会発表のポスター化 / 55 データ分析講座の費用補助 / 56 ヘッドホン保証交換 / 57 ヒートアイランド対策 / 58 抗生物質耐性 / 59 深海熱水噴出孔 / 60 ナッジとデフォルト
### Set 7 — 2級 EL-G2-61–70
61 陶芸の釉薬選び / 62 市民農園の水やり交代 / 63 水族館ボランティアのシフト交換 / 64 スマホのバッテリー交換 / 65 味噌作り教室の持ち物 / 66 教科書を後輩に譲る / 67 ホタルが光る仕組み / 68 ペニー・ブラック / 69 ポップコーンがはじける仕組み / 70 スヴァールバル種子保管庫
### Set 7 — 準1級 EL-P1-61–70
61 漁師インタビューのアーカイブ同意 / 62 新入社員研修の改訂 / 63 仮設自転車レーン試験 / 64 織物の展示を複製品に / 65 サブスク値上げ延期 / 66 退院後の血圧電話確認 / 67 サンゴ幼生による礁再生 / 68 鉄道と標準時 / 69 カバークロップ / 70 都市の騒音と鳥のさえずり

No topic duplicates Sets 3–5 stock; two cross-set duplicates found during authoring (onion tears, heat island) were replaced before audio generation.

## Validation (2026-12-17, `validate.py`, all passed)
- 40 questions, unique IDs exactly 51–70 per grade; zero collisions with live 01–20 and Sets 3–5 stock 21–50
- Answer distribution per set perfectly balanced 0×5/1×5/2×5/3×5; passages 90–110 words; dialogues 4 alternating turns; jaScript lines/prefixes match speakers
- Audio: 152 referenced = 152 on disk, none missing/unreferenced/≤1KB (Set 6 65–645KB, Set 7 64–733KB)

## Merge instructions (for when the user says 「入れる」)
Publish after Sets 3–5 (21–50) so the bank stays sequential. Append each grade's questions to `EIKEN_LISTENING_BANK[grade].questions` in `/eiken/data/eiken-listening-bank.js`; upload `set6/audio/*.mp3` and `set7/audio/*.mp3` (152 files) to repo `/eiken/audio/` via browser web upload (≤50/batch, connector push is text-only). Verify live playback per grade/set.
