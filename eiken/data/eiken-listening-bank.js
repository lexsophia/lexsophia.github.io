/* LexSophia Eiken (Grade Pre-1 & Grade 2) Original Listening Bank — 40 Questions (2 Sets x 10 Qs per grade)
   Unofficial original practice matching Eiken Listening Part 1 (Dialogues) & Part 2 (Passages). */
window.EIKEN_LISTENING_BANK = {
  pre1: {
    gradeId: 'pre1',
    gradeName: '英検 準1級',
    questions: [
      {
        id: 'EL-P1-01', part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'W', text: 'Mark, did you manage to reserve the conference room for our client presentation on Thursday?' },
          { speaker: 'M', text: 'I booked Room 302, though the projector in there has been flickering all week. I asked IT to replace the cable, or we could switch to the lounge on the fifth floor.' },
          { speaker: 'W', text: 'Let us not risk technical trouble during a pitch. Is the fifth-floor lounge quiet enough?' },
          { speaker: 'M', text: 'Yes, it has glass doors and a brand-new display. I will move our reservation there right now.' }
        ],
        question: 'What will the man do next?',
        options: [
          'Ask the IT team to bring a spare projector to Room 302.',
          'Change the meeting reservation to the fifth-floor lounge.',
          'Postpone the client presentation until Friday morning.',
          'Test the flickering cable with the woman before Thursday.'
        ],
        answer: 1,
        jaScript: '女：マーク、木曜のクライアント発表用に会議室は予約できた？\n男：302室を取ったんだけど、そこのプロジェクターが今週ずっとちらついててね。ITにケーブル交換を頼むか、5階ラウンジに移ることもできるよ。\n女：プレゼン中に機材トラブルのリスクは避けましょう。5階ラウンジは十分静か？\n男：うん、ガラス扉があって新品のディスプレイもある。今すぐそっちに予約を移すよ。',
        explanation: '男性は最後に 5階ラウンジへ予約を移す（move our reservation there right now）と決めています。'
      },
      {
        id: 'EL-P1-02', part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'M', text: 'Are you still planning to take the early express train to Osaka tomorrow?' },
          { speaker: 'W', text: 'Actually, my morning appointment got pushed back to two o’clock, so I do not need to leave at six a.m. anymore.' },
          { speaker: 'M', text: 'That is a relief. You can take the nine-thirty train and still arrive with plenty of time for lunch.' },
          { speaker: 'W', text: 'Exactly—and I already exchanged my ticket online without any fee.' }
        ],
        question: 'Why did the woman change her train ticket?',
        options: [
          'The six a.m. express train was sold out online.',
          'Her meeting in Osaka was moved to the afternoon.',
          'She wanted to have lunch with the man before leaving.',
          'She was charged an extra fee for the early train.'
        ],
        answer: 1,
        jaScript: '男：明日、まだ朝早い特急で大阪に行く予定？\n女：実は午前の予定が2時に繰り下がったから、もう朝6時に出なくてよくなったの。\n男：それはよかったね。9時半の電車でもランチの余裕があるね。\n女：そう、もうオンラインで手数料なしで切符を変更したよ。',
        explanation: '午前の予定が午後2時に延期された（pushed back to two o’clock）のが理由です。'
      },
      {
        id: 'EL-P1-03', part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'W', text: 'Professor Lin, I enjoyed reading your article on coastal wetlands, and I was hoping to use it as the main source for my thesis.' },
          { speaker: 'M', text: 'I am glad you found it helpful, Hannah. Keep in mind, though, that my study focused exclusively on temperate marshes in northern Japan.' },
          { speaker: 'W', text: 'Right—my thesis compares temperate and tropical mangroves, so I will need a second core source for the tropical side.' },
          { speaker: 'M', text: 'Exactly. Email me tonight and I will send you two recent papers by a colleague in Singapore.' }
        ],
        question: 'What does Professor Lin offer to do for Hannah?',
        options: [
          'Send her recent studies on tropical wetlands.',
          'Review the first draft of her thesis tonight.',
          'Introduce her to a researcher in northern Japan.',
          'Lend her an unpublished article on coastal marshes.'
        ],
        answer: 0,
        jaScript: '女：リン先生、沿岸湿地についての先生の論文を楽しく読みました。卒論の主要資料に使いたいのですが。\n男：役に立って嬉しいよ。ただ私の研究は北日本の温帯湿地だけに絞っている点は忘れないで。\n女：はい、私の卒論は温帯と熱帯のマングローブを比較するので、熱帯側の主要資料がもう1つ必要です。\n男：その通り。今夜メールしてくれれば、シンガポールの同僚の最新論文を2本送るよ。',
        explanation: '熱帯側を補うため、シンガポールの同僚による最新論文を2本送ると申し出ています。'
      },
      {
        id: 'EL-P1-04', part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'M', text: 'Have you tried the new salad bar in the office cafeteria? Everyone has been talking about it.' },
          { speaker: 'W', text: 'I went yesterday. The ingredients were super fresh, though the line moved slowly because there is only one scale at checkout.' },
          { speaker: 'M', text: 'Good to know. Maybe I will go at eleven-thirty before the noon rush hits.' },
          { speaker: 'W', text: 'Smart move—around twelve-fifteen it took me almost twenty minutes just to pay.' }
        ],
        question: 'What complaint does the woman have about the salad bar?',
        options: [
          'The vegetables were not as fresh as she expected.',
          'It closes before twelve-fifteen on weekdays.',
          'The prices are higher than the regular cafeteria menu.',
          'Paying takes a long time during busy lunch hours.'
        ],
        answer: 3,
        jaScript: '男：社食の新しいサラダバー試した？みんな話題にしてるよね。\n女：昨日行ったよ。食材はすごく新鮮だったけど、レジに計量器が1台しかないせいで列の進みが遅かったな。\n男：いいこと聞いた。昼ラッシュ前の11時半に行こうかな。\n女：賢いね、12時15分ごろは会計だけで20分近くかかったよ。',
        explanation: 'レジの計量器が1台しかなく、昼の混雑時に会計に時間がかかる点が不満でした。'
      },
      {
        id: 'EL-P1-05', part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'W', text: 'David, we need to finalize the volunteer schedule for Saturday’s charity run, and we are still short two people at the water station.' },
          { speaker: 'M', text: 'I can cover the water station if someone else takes over my registration desk shift.' },
          { speaker: 'W', text: 'Maya offered to handle registration since she injured her ankle and cannot stand for long.' },
          { speaker: 'M', text: 'Perfect—then put me down for the water station, and I will ask my brother if he can fill the last spot.' }
        ],
        question: 'What is true about Maya?',
        options: [
          'She prefers sitting at the registration desk due to an injury.',
          'She will work at the water station with David’s brother.',
          'She canceled her volunteer shift for Saturday’s run.',
          'She is organizing the entire charity run schedule.'
        ],
        answer: 0,
        jaScript: '女：デイビッド、土曜のチャリティランのボランティアシフトを確定させたいんだけど、給水所があと2人足りないの。\n男：誰かが僕の受付シフトを代わってくれるなら給水所に入るよ。\n女：マヤが足首を痛めて長く立てないから、受付を担当するって申し出てくれたよ。\n男：完璧だ。じゃあ僕を給水所に入れて。最後の1枠は弟に聞いてみるよ。',
        explanation: 'マヤは足首のけがで長時間立てないため、座ってできる受付を担当すると申し出ています。'
      },
      {
        id: 'EL-P1-06', part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'M', text: 'This jacket looks great on you, though I thought you were looking for something waterproof for your hiking trip.' },
          { speaker: 'W', text: 'The tag says it is water-resistant, so it handles light drizzle, just not heavy mountain downpours.' },
          { speaker: 'M', text: 'The weather forecast for next weekend calls for steady rain on Sunday.' },
          { speaker: 'W', text: 'You are right—I had better keep looking for a fully waterproof shell instead.' }
        ],
        question: 'What does the woman decide to do?',
        options: [
          'Buy the water-resistant jacket for her hiking trip.',
          'Cancel her hiking trip because of Sunday’s forecast.',
          'Look for a jacket that offers stronger rain protection.',
          'Borrow a waterproof shell from the man.'
        ],
        answer: 2,
        jaScript: '男：そのジャケット似合うけど、ハイキング用に防水のものを探してたんじゃなかった？\n女：タグには撥水って書いてあるから小雨なら大丈夫だけど、山の土砂降りは無理なの。\n男：来週末の天気予報、日曜はずっと雨だよ。\n女：そうね、完全防水のシェルジャケットを探し続けた方がよさそう。',
        explanation: '日曜の雨予報を受け、完全防水（fully waterproof）のジャケットを探し続けることにしています。'
      },
      {
        id: 'EL-P1-07', part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'M', text: 'For centuries, European mapmakers relied on hand-engraved copper plates to print atlases. Updating a single coastline or border required scraping the metal and hammering it flat before re-engraving, a slow process that made maps expensive luxuries. When lithography was introduced in the early nineteenth century, printers could draw directly onto smooth limestone slabs with greasy crayons. Because revisions became faster and far cheaper, accurate maps soon reached classrooms, travelers, and everyday readers.' }
        ],
        question: 'How did lithography change mapmaking in the nineteenth century?',
        options: [
          'It required thicker copper plates to print colorful coastlines.',
          'It made maps faster to update and affordable for more people.',
          'It replaced printed atlases with hand-drawn travel guides.',
          'It limited map ownership to universities and royal libraries.'
        ],
        answer: 1,
        jaScript: '何世紀もの間、欧州の地図製作者は手彫りの銅板で地図帳を印刷していた。海岸線1つ修正するにも金属を削って叩き直す手間がかかり、地図は高価な贅沢品だった。19世紀初頭にリトグラフが導入されると、滑らかな石灰岩に油脂クレヨンで直接描けるようになり、修正が速く安価になったため、正確な地図が教室や旅行者、一般読者へ普及した。',
        explanation: '修正が速く安くなったことで一般にも手頃に広まった、が要点です。'
      },
      {
        id: 'EL-P1-08', part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'W', text: 'Many commuters assume that listening to music through headphones always improves concentration on a crowded train. However, acoustic psychologists have found that lyrics compete with the brain’s language centers when people read or write. Instrumental tracks with a steady tempo, on the other hand, can mask unpredictable chatter without interfering with verbal processing. For tasks requiring close reading, silence or wordless ambient sound usually outperforms lyrical playlists.' }
        ],
        question: 'According to the passage, why can songs with lyrics hinder reading?',
        options: [
          'Their words compete with the brain areas used for language.',
          'They are usually recorded at a faster tempo than instrumental music.',
          'Headphones cannot block train noise when vocals are playing.',
          'Listeners spend too much time choosing songs on their phones.'
        ],
        answer: 0,
        jaScript: '混雑した電車で音楽を聴けば常に集中力が上がると思われがちだが、音響心理学者は読み書きの際に歌詞が脳の言語中枢と競合することを発見した。一方、一定テンポのインスト曲は言語処理を妨げずに周囲の雑音を遮断できる。精読には無音か歌詞のない環境音の方が効果的である。',
        explanation: '歌詞（lyrics）が脳の言語中枢と競合する（compete with the brain’s language centers）ためです。'
      },
      {
        id: 'EL-P1-09', part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'M', text: 'In dry regions of Chile, coastal hills receive almost no rainfall, yet thick ocean fog rolls inland nearly every morning. Local engineers have turned this fog into drinking water by stretching large vertical mesh nets across the hillsides. As moist air passes through the fine threads, microscopic droplets collect, merge, and drip into troughs below. A single well-placed net can harvest hundreds of liters of fresh water per day without consuming any electricity.' }
        ],
        question: 'What is a key advantage of the fog-harvesting nets described?',
        options: [
          'They can generate rainfall during dry winter months.',
          'They prevent ocean fog from reaching coastal farms.',
          'They purify salty seawater using solar-powered pumps.',
          'They collect fresh water without needing electrical power.'
        ],
        answer: 3,
        jaScript: 'チリの乾燥地帯の沿岸丘陵は雨がほとんど降らないが、毎朝濃い海霧が流れ込む。現地の技術者は斜面に大きなメッシュネットを張り、霧を飲料水に変えている。湿った空気が細かい糸を通ると微細な水滴が集まって下の樋へ落ち、電力を一切使わずに1日何百リットルもの淡水を集められる。',
        explanation: 'without consuming any electricity（電力を使わずに淡水を集められる）が大きな利点です。'
      },
      {
        id: 'EL-P1-10', part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'W', text: 'When a museum acquires a fragile medieval manuscript, displaying it under bright gallery lights poses a dilemma. Light gradually fades natural inks and weakens parchment over time. To balance public access with long-term preservation, many curators now exhibit the original volume for only three months at a time, turning a single page every few weeks, while offering high-resolution digital viewers so visitors can inspect every page year-round.' }
        ],
        question: 'How do museums protect fragile manuscripts while keeping them accessible?',
        options: [
          'By coating the parchment with protective plastic sheets.',
          'By keeping galleries completely dark except on weekends.',
          'By limiting display periods and providing digital viewing options.',
          'By lending original volumes only to university libraries.'
        ],
        answer: 2,
        jaScript: '美術館が脆い中世写本を収蔵すると、明るい照明下での展示はジレンマになる。光はインクを退色させ羊皮紙を弱めるためだ。公開と長期保存を両立するため、多くの学芸員は原本の展示を一度に3か月に限り、数週間ごとにページをめくりつつ、来館者が年間を通じて全ページを見られる高精細デジタルビューアを提供している。',
        explanation: '展示期間を3か月に制限し、高精細デジタルビューアを併用する方法が述べられています。'
      },
      /* Set 2 — Part 1: Dialogues (6 Qs) */
      {
        id: 'EL-P1-11', set: 2, part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'M', text: 'Claire, did the printing shop finish our conference brochures on schedule?' },
          { speaker: 'W', text: 'They printed all five hundred copies, though I noticed the map on the back cover had the old subway exit number.' },
          { speaker: 'M', text: 'Oh no—do we have time to reprint the whole batch before Friday?' },
          { speaker: 'W', text: 'Not the whole batch, so the shop offered to print correction stickers free of charge and deliver them tomorrow morning.' }
        ],
        question: 'How will the printing error be handled?',
        options: [
          'Correction stickers will be delivered tomorrow at no extra cost.',
          'The shop will reprint all five hundred brochures overnight.',
          'The conference organizers will hand out separate subway maps.',
          'The woman will edit the digital file and postpone the event.'
        ],
        answer: 0,
        jaScript: '男：クレア、印刷所は予定通りカンファレンスのパンフレットを仕上げてくれた？\n女：500部すべて刷り上がったんだけど、裏表紙の地図の地下鉄出口番号が古いままだったの。\n男：大変だ、金曜までに全部刷り直す時間はある？\n女：全部は無理だから、印刷所が無料で訂正シールを作って明朝届けてくれることになったよ。',
        explanation: '全量刷り直しは間に合わないため、印刷所が無料で訂正シールを明朝届けることになりました。'
      },
      {
        id: 'EL-P1-12', set: 2, part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'W', text: 'I heard you switched from a gym membership to an outdoor running club, Tom.' },
          { speaker: 'M', text: 'Yeah, I realized I was paying every month just to stare at a treadmill screen. Running along the river with a group keeps me much more motivated.' },
          { speaker: 'W', text: 'What do you do when it rains heavily?' },
          { speaker: 'M', text: 'Our coach sends out a twenty-minute indoor strength routine we can follow at home.' }
        ],
        question: 'Why did Tom leave his gym?',
        options: [
          'The monthly fee increased twice this year.',
          'His doctor told him to stop running indoors.',
          'The gym closed its indoor strength training room.',
          'He found using the treadmill monotonous compared to group running.'
        ],
        answer: 3,
        jaScript: '女：トム、ジムの会員をやめて屋外のランニングクラブに移ったんだって？\n男：うん、ランニングマシンの画面を眺めるためだけに毎月払ってるって気づいてね。川沿いを仲間と走る方がずっとやる気が出るんだ。\n女：大雨の日はどうするの？\n男：コーチが自宅でできる20分の室内筋トレメニューを送ってくれるよ。',
        explanation: 'ランニングマシンの画面を眺めるだけの単調さに気づき、グループで川沿いを走る方がやる気が出るためです。'
      },
      {
        id: 'EL-P1-13', set: 2, part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'M', text: 'Excuse me, I reserved a quiet study booth under the name Nakamura for two o’clock.' },
          { speaker: 'W', text: 'Let me check, Mr. Nakamura. Your reservation is for Booth B, though the air conditioning in that room is being serviced until two-thirty.' },
          { speaker: 'M', text: 'I have an online interview at two-fifteen, so I really need a quiet spot right away.' },
          { speaker: 'W', text: 'No problem—I can upgrade you to one of our glass conference pods on the third floor at the same rate.' }
        ],
        question: 'What does the woman offer Mr. Nakamura?',
        options: [
          'A refund so he can take his interview at home.',
          'A new reservation time starting at three o’clock.',
          'A portable fan to use inside Booth B until two-thirty.',
          'A glass conference pod on the third floor for the same price.'
        ],
        answer: 3,
        jaScript: '男：すみません、2時に中村の名前で静かな学習ブースを予約したのですが。\n女：確認します。Bブースですが、2時半まで空調点検中なんです。\n男：2時15分からオンライン面接があるので、今すぐ静かな場所が必要なんです。\n女：大丈夫です。同じ料金で3階のガラス製会議ポッドへアップグレードしますね。',
        explanation: '同料金で3階のガラス製会議ポッドへアップグレードする提案をしています。'
      },
      {
        id: 'EL-P1-14', set: 2, part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'W', text: 'Daniel, are we still buying fresh flowers for the hotel lobby from Greenfield Nursery?' },
          { speaker: 'M', text: 'Actually, their delivery truck broke down twice last month, so we signed a trial contract with a local cooperative closer to downtown.' },
          { speaker: 'W', text: 'How has the quality been so far?' },
          { speaker: 'M', text: 'The arrangements last almost a full week longer, and because the farm is nearby, our transport costs dropped by fifteen percent.' }
        ],
        question: 'What is one benefit of the new flower supplier?',
        options: [
          'They deliver twice a day using refrigerated trucks.',
          'Their flowers stay fresh longer and cost less to transport.',
          'They provide free lobby vases with every weekly order.',
          'They grow rare tropical orchids imported from abroad.'
        ],
        answer: 1,
        jaScript: '女：ダニエル、ホテルのロビー用の生花はまだグリーンフィールド農園から仕入れてる？\n男：実は先月2回も配送トラックが故障したから、都心に近い地元組合と試験契約を結んだんだ。\n女：品質はどう？\n男：花がほぼ1週間長く持つし、農園が近いから輸送費も15%下がったよ。',
        explanation: '花が1週間近く長持ちし、農園が近いため輸送費が15%下がった点が利点です。'
      },
      {
        id: 'EL-P1-15', set: 2, part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'M', text: 'Professor Sato, I am torn between taking your seminar on urban economics and the statistics lab next semester.' },
          { speaker: 'W', text: 'Both are useful, Kenji. Are you still aiming to apply for graduate programs in public policy?' },
          { speaker: 'M', text: 'Yes, most of the programs I looked at emphasize quantitative research methods.' },
          { speaker: 'W', text: 'Then take the statistics lab first—you can always audit my seminar in the fall once your core requirements are settled.' }
        ],
        question: 'What does Professor Sato advise Kenji to do next semester?',
        options: [
          'Take both the seminar and the statistics lab at the same time.',
          'Apply to public policy programs that do not require statistics.',
          'Enroll in the statistics lab before attending her seminar later.',
          'Postpone his graduate school applications for another year.'
        ],
        answer: 2,
        jaScript: '男：佐藤先生、来学期に先生の都市経済学ゼミと統計学実習のどちらを取るか迷っています。\n女：どちらも役立つわね。まだ公共政策の大学院を目指しているの？\n男：はい、調べたプログラムの多くが定量研究手法を重視しています。\n女：それなら先に統計学実習を取りなさい。必修が落ち着いたら秋に私のゼミを聴講できるわ。',
        explanation: '定量手法が重視されるため、まず統計学実習を履修し、秋にゼミを聴講するよう助言しています。'
      },
      {
        id: 'EL-P1-16', set: 2, part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'W', text: 'Did you notice that the bakery across the street stopped accepting cash last week?' },
          { speaker: 'M', text: 'Yes, the owner told me counting registers at closing time used to take nearly an hour every night.' },
          { speaker: 'W', text: 'I suppose it speeds up the morning line too, though my grandmother still prefers paying with coins.' },
          { speaker: 'M', text: 'They actually put a small prepaid card machine by the door so cash customers can load a card in seconds.' }
        ],
        question: 'How is the bakery helping customers who prefer using cash?',
        options: [
          'By keeping one cash-only register open in the morning.',
          'By offering a discount to senior citizens who pay with coins.',
          'By installing a prepaid card machine near the entrance.',
          'By letting regular customers pay their bill once a week.'
        ],
        answer: 2,
        jaScript: '女：向かいのパン屋さん、先週から現金払いをやめたのに気づいた？\n男：うん、閉店後のレジ締めに毎晩1時間近くかかってたって店主が言ってたよ。\n女：朝の列も早くなりそうだけど、うちの祖母はまだ小銭で払いたがるのよね。\n男：入口に小型のプリペイドカード機を置いてあって、現金客も数秒でチャージできるようになってるよ。',
        explanation: '入口付近にプリペイドカード機を設置し、現金客もすぐチャージできるように対応しています。'
      },
      /* Set 2 — Part 2: Passages (4 Qs) */
      {
        id: 'EL-P1-17', set: 2, part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'M', text: 'In many historic European cities, cobblestones give streets a charming appearance, yet they present serious challenges for modern transit. Uneven stones create loud vibrations when buses pass over them and make cycling or pushing wheelchairs uncomfortable. Rather than tearing up heritage streets altogether, several municipalities now shave a few millimeters off the top of existing stones and re-lay them with tighter joints, preserving the historic look while creating a smoother, quieter surface.' }
        ],
        question: 'How are some cities improving cobblestone streets without losing their historic look?',
        options: [
          'By replacing all stone roads with dark asphalt pavement.',
          'By flattening the stone tops slightly and resetting them closer together.',
          'By banning bicycles and buses from entering downtown districts.',
          'By covering the stones with removable rubber mats during winter.'
        ],
        answer: 1,
        jaScript: '欧州の歴史都市では石畳が趣ある景観を作る一方、現代交通には課題もある。凹凸のある石はバス通過時に大きな振動を生み、自転車や車椅子での移動を不快にする。歴史的な通りを撤去する代わりに、いくつかの自治体は既存の石の表面を数ミリ削って隙間を詰めて敷き直し、景観を保ちつつ滑らかで静かな路面を実現している。',
        explanation: '石の上面を数ミリ削り、隙間を狭くして敷き直すことで歴史的景観と滑らかさを両立しています。'
      },
      {
        id: 'EL-P1-18', set: 2, part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'W', text: 'When people hear the word "plankton," they often picture tiny animals drifting in the sea. Yet plant-like phytoplankton perform a service vital to life on land: through photosynthesis, they generate roughly half of the oxygen in Earth’s atmosphere and absorb vast quantities of carbon dioxide. Because phytoplankton populations respond quickly to changes in ocean temperature and nutrient flow, satellites now monitor ocean color daily to track the health of these microscopic ecosystems.' }
        ],
        question: 'Why do scientists monitor ocean color from satellites?',
        options: [
          'To locate underwater volcanoes before they erupt.',
          'To track changes in phytoplankton populations and ocean health.',
          'To measure the depth of coastal shipping lanes.',
          'To predict where tropical storms will reach land.'
        ],
        answer: 1,
        jaScript: 'プランクトンと聞くと海の小さな生き物を思い浮かべがちだが、植物プランクトンは光合成によって地球の大気中の酸素の約半分を生み出し、大量の二酸化炭素を吸収する重要な働きを担う。水温や栄養塩の変化に敏感に反応するため、人工衛星が毎日海の色を観測し、この微細な生態系の健全性を追跡している。',
        explanation: '植物プランクトンは水温・栄養変化に敏感なため、衛星で海の色を観測して生態系の健全性を追跡しています。'
      },
      {
        id: 'EL-P1-19', set: 2, part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'M', text: 'Psychologists studying decision-making have documented a phenomenon called "choice overload." While shoppers generally assume that more product options lead to greater satisfaction, experiments show that facing dozens of nearly identical items can actually increase anxiety and cause people to walk away without buying anything. Retailers who curate a smaller, clearly organized selection often see higher sales and fewer product returns because customers feel more confident about their decision.' }
        ],
        question: 'According to the passage, what can happen when retailers offer too many similar choices?',
        options: [
          'Product returns decrease because everyone finds an exact match.',
          'Shoppers spend less time comparing prices online.',
          'Customers may feel anxious and decide not to purchase anything.',
          'Store employees need less training to explain product features.'
        ],
        answer: 2,
        jaScript: '意思決定を研究する心理学者は「選択の過負荷」という現象を記録している。買い物客は選択肢が多いほど満足度が高いと考えがちだが、似た商品が何十種類も並ぶと不安が増し、何も買わずに立ち去ってしまうことがある。選択肢を絞って分かりやすく整理した小売店の方が、顧客が納得して購入できるため売上が伸び返品も減る傾向がある。',
        explanation: '似た選択肢が多すぎると不安が増し、何も買わずに帰ってしまう（walk away without buying anything）と述べられています。'
      },
      {
        id: 'EL-P1-20', set: 2, part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'W', text: 'Traditional concrete production accounts for roughly eight percent of global carbon dioxide emissions, largely because heating limestone to extreme temperatures releases trapped carbon. Engineers are now testing alternative mixtures that inject captured industrial carbon dioxide into wet concrete as it cures. The gas reacts chemically to form solid carbonate minerals inside the concrete, permanently locking away carbon while slightly increasing the material’s compressive strength.' }
        ],
        question: 'What happens when captured carbon dioxide is injected into wet concrete?',
        options: [
          'It turns into solid minerals that store carbon and strengthen the concrete.',
          'It lowers the temperature needed to transport limestone by truck.',
          'It makes the concrete lighter so buildings require fewer steel beams.',
          'It slows down the drying time so workers can reshape walls later.'
        ],
        answer: 0,
        jaScript: '従来のコンクリート製造は世界のCO2排出量の約8%を占める。石灰石を高温加熱する際に炭素が放出されるためだ。現在技術者たちは、硬化前の湿ったコンクリートに回収したCO2を注入する手法を試験している。ガスは化学反応して内部で固体の炭酸塩鉱物となり、炭素を半永久的に閉じ込めると同時に圧縮強度もわずかに高める。',
        explanation: '注入されたCO2が固体の炭酸塩鉱物に変化し、炭素を固定すると同時に強度も高めると説明しています。'
      }
    ]
  },

  '2': {
    gradeId: '2',
    gradeName: '英検 2級',
    questions: [
      {
        id: 'EL-G2-01', part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'W', text: 'Excuse me, I bought this desk lamp here yesterday, but the switch does not work properly.' },
          { speaker: 'M', text: 'I am sorry about that. Do you have the receipt with you?' },
          { speaker: 'W', text: 'Yes, here it is. Could I exchange it for a working one?' },
          { speaker: 'M', text: 'Of course. Let me get a new box from the back room and test it for you right here.' }
        ],
        question: 'What does the woman want to do?',
        options: [
          'Exchange a broken lamp for a working one.',
          'Get a refund because the lamp is too bright.',
          'Buy a spare light bulb from the back room.',
          'Ask the clerk how to assemble the lamp.'
        ],
        answer: 0,
        jaScript: '女：すみません、昨日ここで買ったデスクランプのスイッチがうまく動かないんです。\n男：申し訳ありません。レシートはお持ちですか？\n女：はい、これです。正常に動くものに交換していただけますか？\n男：もちろんです。奥から新しい箱を持ってきてここで動作確認しますね。',
        explanation: 'Could I exchange it for a working one?（動くものに交換したい）が直接の要望です。'
      },
      {
        id: 'EL-G2-02', part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'M', text: 'Are you ready for Saturday’s soccer match, Lisa?' },
          { speaker: 'W', text: 'I am excited, though I realized my cleats are worn out. I need to buy a new pair before Friday’s practice.' },
          { speaker: 'M', text: 'There is a sports shop near the station having a twenty-percent student discount this week.' },
          { speaker: 'W', text: 'Really? I will stop by after school today with my student ID.' }
        ],
        question: 'Where will Lisa go after school today?',
        options: [
          'To the soccer field for extra practice.',
          'To the school office to renew her student ID.',
          'To a sports shop near the station.',
          'To a shoe repair shop downtown.'
        ],
        answer: 2,
        jaScript: '男：土曜のサッカーの試合、準備できた？リサ。\n女：楽しみだけど、スパイクがすり減ってるのに気づいたの。金曜の練習前に新しいのを買わなきゃ。\n男：駅近くのスポーツ店で今週学生20%オフセールやってるよ。\n女：本当？今日放課後に学生証を持って寄ってみるね。',
        explanation: '駅近くのスポーツ店へ放課後に寄ると決めています。'
      },
      {
        id: 'EL-G2-03', part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'W', text: 'Tom, did you remember to water the plants on the balcony before it got dark?' },
          { speaker: 'M', text: 'I was just about to, when I checked the weather app—heavy rain is supposed to start in an hour.' },
          { speaker: 'W', text: 'Oh, good catch! Let us bring the small herb pots inside so they do not get flooded.' },
          { speaker: 'M', text: 'Sure, I will put them by the kitchen window right now.' }
        ],
        question: 'Why did Tom not water the balcony plants?',
        options: [
          'He forgot until it was already dark outside.',
          'The herb pots were already inside the kitchen.',
          'The woman already watered them this morning.',
          'He saw that heavy rain is expected soon.'
        ],
        answer: 3,
        jaScript: '女：トム、暗くなる前にベランダの植物に水やり覚えてた？\n男：ちょうどやろうとしたら天気アプリで1時間後に大雨が降る予報だったんだ。\n女：あっ、よく気づいたね！小さいハーブの鉢は水浸しにならないよう中に入れよう。\n男：わかった、今すぐ台所の窓辺に置くよ。',
        explanation: '1時間後に大雨が降る予報を見たため水やりを控えました。'
      },
      {
        id: 'EL-G2-04', part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'M', text: 'Excuse me, does this bus go to the Botanical Garden?' },
          { speaker: 'W', text: 'No, this is Route 12—it turns left before the park. You want Route 18 from Platform B across the street.' },
          { speaker: 'M', text: 'Thanks! Do you know how often Route 18 runs?' },
          { speaker: 'W', text: 'Every fifteen minutes on weekends, so you will not have to wait long.' }
        ],
        question: 'What should the man do to reach the Botanical Garden?',
        options: [
          'Cross the street and take Route 18 from Platform B.',
          'Stay on Route 12 and get off after the park.',
          'Walk fifteen minutes straight down the main road.',
          'Wait at the same platform for a weekend express bus.'
        ],
        answer: 0,
        jaScript: '男：すみません、このバスは植物園に行きますか？\n女：いいえ、これは12番線で公園の手前で左折します。通り向かいのB乗り場から18番線に乗ってください。\n男：ありがとう！18番線はどのくらいの間隔で来ますか？\n女：週末は15分おきなので長く待ちませんよ。',
        explanation: '通り向かいのB乗り場から18番線に乗るのが正解です。'
      },
      {
        id: 'EL-G2-05', part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'W', text: 'You look tired, Kenji. Did you stay up late studying for the history test?' },
          { speaker: 'M', text: 'Actually, I finished studying by ten, but my neighbor’s dog kept barking until two in the morning.' },
          { speaker: 'W', text: 'That is rough. At least the history test is in the afternoon, so you can rest during lunch break.' },
          { speaker: 'M', text: 'Yeah, I am definitely grabbing a quiet spot in the library after fourth period.' }
        ],
        question: 'Why is Kenji tired today?',
        options: [
          'He stayed up past midnight studying history.',
          'He had four difficult classes in the morning.',
          'A neighbor’s dog kept him awake late at night.',
          'He could not find a quiet seat in the library.'
        ],
        answer: 2,
        jaScript: '女：疲れてるね、ケンジ。歴史のテスト勉強で夜更かししたの？\n男：いや、勉強は10時に終わったんだけど、隣の家の犬が朝2時まで吠え続けてて。\n女：それは大変だね。せめてテストが午後だから昼休みに休めるよ。\n男：うん、4限の後に図書館の静かな席で絶対休むよ。',
        explanation: '勉強は10時に終わっており、隣の犬の鳴き声で眠れなかったのが原因です。'
      },
      {
        id: 'EL-G2-06', part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'M', text: 'Should we order pizza for the club welcome party, or make sandwiches ourselves?' },
          { speaker: 'W', text: 'Making sandwiches for thirty freshmen would take all morning, and we do not have a big fridge to store them.' },
          { speaker: 'M', text: 'True. If we order pizza from Tony’s, they deliver hot boxes right at noon.' },
          { speaker: 'W', text: 'Let us do that—and we can pick up fruit and drinks from the supermarket next door.' }
        ],
        question: 'What do the students decide to do for the party food?',
        options: [
          'Prepare sandwiches together in the club room.',
          'Order pizza for delivery and buy fruit and drinks.',
          'Ask the thirty freshmen to bring their own lunch.',
          'Rent a large refrigerator from the supermarket.'
        ],
        answer: 1,
        jaScript: '男：新歓パーティー、ピザを頼む？それともサンドイッチを手作りする？\n女：新入生30人分のサンドイッチは午前中いっぱいかかるし、大きい冷蔵庫もないよ。\n男：確かに。トニーズで頼めば正午ちょうどに温かいピザを届けてくれるよ。\n女：それにしよう。果物と飲み物は隣のスーパーで買えばいいね。',
        explanation: 'ピザを配達注文し、果物と飲み物をスーパーで買うことに合意しています。'
      },
      {
        id: 'EL-G2-07', part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'W', text: 'Many people throw away coffee grounds after brewing their morning cup, not realizing how useful they can be at home. Dried coffee grounds absorb strong smells, so placing a small open bowl of them in a refrigerator works as a natural deodorizer. Gardeners also mix used grounds into compost because they add nitrogen that helps plants grow. Reusing them is a simple way to cut daily kitchen waste.' }
        ],
        question: 'What is one way used coffee grounds can be reused in the kitchen?',
        options: [
          'To stop vegetables from freezing in winter.',
          'To keep freshly brewed coffee warm for longer.',
          'To polish stainless-steel bowls and spoons.',
          'To remove unpleasant odors inside a refrigerator.'
        ],
        answer: 3,
        jaScript: '朝のコーヒーを淹れた後の出し殻を捨ててしまう人は多いが、家庭でとても役立つ。乾燥させた出し殻は強い臭いを吸収するため、小さな器に入れて冷蔵庫に置くと自然な消臭剤になる。また窒素を含むため庭の堆肥に混ぜて植物を育てることもでき、日常の生ごみ削減につながる。',
        explanation: '冷蔵庫の消臭剤（natural deodorizer）として使える点が述べられています。'
      },
      {
        id: 'EL-G2-08', part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'M', text: 'Before alarm clocks became common in nineteenth-century Britain, factory workers could not afford to miss their early shifts. To solve this problem, some towns employed people called "knocker-uppers." Carrying long bamboo poles, they walked through residential streets before dawn and tapped on customers’ bedroom windows until the sleeper showed their face. Although the job disappeared once cheap mechanical clocks spread, it played a vital role during the Industrial Revolution.' }
        ],
        question: 'What was the job of a "knocker-upper"?',
        options: [
          'Repairing broken factory machines before dawn.',
          'Waking workers up by tapping on their windows.',
          'Selling inexpensive mechanical alarm clocks.',
          'Delivering bamboo poles to local builders.'
        ],
        answer: 1,
        jaScript: '19世紀英国で目覚まし時計が普及する前、工場労働者は早朝シフトに遅れるわけにいかなかった。そこで「ノッカーアッパー」と呼ばれる人々が雇われ、長い竹竿を持って夜明け前の住宅街を歩き、客が顔を見せるまで寝室の窓を叩いて起こした。安価な機械式時計の普及で消えたが、産業革命期に重要な役割を果たした。',
        explanation: '長い棒で窓を叩いて労働者を起こす仕事でした。'
      },
      {
        id: 'EL-G2-09', part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'W', text: 'Attention, library visitors. Our second-floor study area will be closed tomorrow morning from nine to eleven for carpet cleaning. During those two hours, quiet individual desks are still available on the third floor, and the book return box outside the main entrance remains open as usual. All second-floor rooms will reopen at eleven a.m. Thank you for your cooperation.' }
        ],
        question: 'Where can visitors study quietly tomorrow at 10 a.m.?',
        options: [
          'In the second-floor study area.',
          'Inside the book return room near the entrance.',
          'At the individual desks on the third floor.',
          'Nowhere, because the entire library is closed.'
        ],
        answer: 2,
        jaScript: '図書館来館者の皆さまへお知らせです。明日午前9時から11時までカーペット清掃のため2階学習エリアを閉鎖します。その2時間は3階の静かな個人席が利用可能で、正面入口外の返却ボックスも通常通り利用できます。2階は午前11時に再開します。',
        explanation: '9〜11時の間は3階の個人席が利用可能です。'
      },
      {
        id: 'EL-G2-10', part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'M', text: 'Sea otters are famous for floating on their backs while eating shellfish, but they also play a crucial role in protecting ocean forests. Otters love to eat sea urchins, which feed on giant underwater kelp. Without enough otters, sea urchin populations explode and chew through entire kelp forests, leaving fish and crabs without shelter. For this reason, marine biologists call sea otters a "keystone species" whose presence keeps the whole coastal ecosystem balanced.' }
        ],
        question: 'Why are sea otters important for underwater kelp forests?',
        options: [
          'They plant new kelp seeds along the ocean floor.',
          'They carry shells that protect kelp from strong waves.',
          'They chase away large fish that feed on crabs.',
          'They eat sea urchins that would otherwise destroy the kelp.'
        ],
        answer: 3,
        jaScript: 'ラッコは仰向けで貝を食べる姿で有名だが、海の森を守る重要な役割も担っている。ラッコは巨大な海藻（ケルプ）を食べるウニを好んで食べる。ラッコが減るとウニが爆発的に増えてケルプの森を食い尽くし、魚やカニが住処を失う。そのため海洋生物学者はラッコを生態系のバランスを保つ「キーストーン種」と呼ぶ。',
        explanation: 'ケルプを食べ尽くすウニをラッコが食べて抑えるため、海の森が守られます。'
      },
      /* Set 2 — Part 1: Dialogues (6 Qs) */
      {
        id: 'EL-G2-11', set: 2, part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'M', text: 'Hi, Emma. Did you finish your poster for the school culture festival?' },
          { speaker: 'W', text: 'Almost—I drew the main illustration, though I ran out of blue markers for the title.' },
          { speaker: 'M', text: 'I have a set of thick markers in my locker. Want to borrow them after homeroom?' },
          { speaker: 'W', text: 'That would be a huge help! Let us meet outside the art room at four.' }
        ],
        question: 'What will the speakers do at four o’clock?',
        options: [
          'Meet outside the art room so Emma can borrow markers.',
          'Buy new blue markers at a stationery store.',
          'Hang their finished posters in the school hallway.',
          'Ask the art teacher to draw the poster title.'
        ],
        answer: 0,
        jaScript: '男：エマ、学園祭のポスターもう終わった？\n女：ほぼ終わったけど、タイトル用の青いマーカーが切れちゃって。\n男：ロッカーに太字マーカーのセットがあるよ。ホームルームのあと借りる？\n女：すごく助かる！4時に美術室の前で会おう。',
        explanation: '4時に美術室の前で会い、エマがマーカーを借りる約束をしています。'
      },
      {
        id: 'EL-G2-12', set: 2, part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'W', text: 'Excuse me, does this express bus stop at the botanical garden?' },
          { speaker: 'M', text: 'No, this one goes directly to the airport. You need Route 12 from Platform Three.' },
          { speaker: 'W', text: 'Oh, thank you! How often does Route 12 come?' },
          { speaker: 'M', text: 'Every fifteen minutes, and the next one should arrive in about five minutes.' }
        ],
        question: 'What should the woman do to reach the botanical garden?',
        options: [
          'Stay on the express bus until the airport stop.',
          'Go to Platform Three and take the Route 12 bus.',
          'Wait fifteen minutes at the current bus stop.',
          'Walk to the botanical garden from the airport.'
        ],
        answer: 1,
        jaScript: '女：すみません、この急行バスは植物園に停まりますか？\n男：いいえ、これは空港直行です。3番乗り場から12番系統に乗ってください。\n女：ありがとうございます！12番はどのくらいの間隔で来ますか？\n男：15分おきで、次のは5分ほどで来ますよ。',
        explanation: '3番乗り場から12番系統のバスに乗る必要があります。'
      },
      {
        id: 'EL-G2-13', set: 2, part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'M', text: 'Mom, I am thinking about signing up for a weekend cooking class next month.' },
          { speaker: 'W', text: 'That sounds great, Leo. Is it for beginners?' },
          { speaker: 'M', text: 'Yes, we learn basic knife skills and how to make simple pasta and soups. It will really help when I move into a college dorm next spring.' },
          { speaker: 'W', text: 'Good thinking. Let me check the fee and we can register tonight.' }
        ],
        question: 'Why does Leo want to take the cooking class?',
        options: [
          'He wants to work part-time at an Italian restaurant.',
          'He wants to prepare for living in a college dorm next year.',
          'His school requires students to pass a cooking test.',
          'His mother asked him to cook dinner every weekend.'
        ],
        answer: 1,
        jaScript: '男：お母さん、来月から週末の料理教室に申し込もうかと思ってるんだ。\n女：いいわね、初心者向けなの？\n男：うん、包丁の基本や簡単なパスタ・スープを習うんだ。来春に大学寮へ引っ越すときにきっと役立つから。\n女：いい考えね。料金を確認して今夜申し込もう。',
        explanation: '来春に大学寮へ引っ越す際の準備として料理を学びたいと述べています。'
      },
      {
        id: 'EL-G2-14', set: 2, part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'W', text: 'Kenji, did you enjoy the jazz concert at the park yesterday?' },
          { speaker: 'M', text: 'The musicians were fantastic, though it started drizzling halfway through the second song.' },
          { speaker: 'W', text: 'Did they have to cancel the rest of the performance?' },
          { speaker: 'M', text: 'No, everyone moved under the covered pavilion next to the fountain, and the band played for another hour.' }
        ],
        question: 'What happened after it started to rain at the concert?',
        options: [
          'The band canceled the rest of the show.',
          'Staff handed out free umbrellas to everyone in the park.',
          'Kenji went home before the second song ended.',
          'The audience moved under a covered pavilion to keep listening.'
        ],
        answer: 3,
        jaScript: '女：健二、昨日公園であったジャズコンサート楽しかった？\n男：演奏は最高だったけど、2曲目の途中で小雨が降り始めてね。\n女：残りは中止になっちゃったの？\n男：いや、みんなで噴水横の屋根付きパビリオンの下に移動して、バンドはあと1時間演奏してくれたよ。',
        explanation: '屋根付きパビリオンの下へ移動して演奏が続行されました。'
      },
      {
        id: 'EL-G2-15', set: 2, part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'M', text: 'Sarah, I noticed you brought a reusable stainless steel bottle instead of buying iced tea from the vending machine.' },
          { speaker: 'W', text: 'Yeah, the student council installed free cold-water refill stations on every floor this week.' },
          { speaker: 'M', text: 'Really? I did not know there was one on the second floor too.' },
          { speaker: 'W', text: 'Right next to the elevator. It saves me over a thousand yen a week.' }
        ],
        question: 'Why did Sarah start bringing a reusable bottle to school?',
        options: [
          'The vending machines on the second floor were removed.',
          'Her teacher asked the class to test stainless steel bottles.',
          'Free cold-water refill stations were installed on every floor.',
          'Iced tea prices at the cafeteria doubled this week.'
        ],
        answer: 2,
        jaScript: '男：サラ、自販機でアイスティーを買う代わりにマイボトルを持ってきたんだね。\n女：うん、今週生徒会が全フロアに無料の冷水給水機を設置してくれたの。\n男：本当に？2階にもあるとは知らなかったよ。\n女：エレベーターのすぐ横。週に千円以上節約できるんだ。',
        explanation: '生徒会が各階に無料の冷水給水機を設置したため、マイボトルを使うようになりました。'
      },
      {
        id: 'EL-G2-16', set: 2, part: 'Part 1', partLabel: '会話',
        turns: [
          { speaker: 'W', text: 'Good afternoon. I would like to return these three history books, please.' },
          { speaker: 'M', text: 'Sure thing. Let me scan them... Oh, there is a small bookmark left inside the second book.' },
          { speaker: 'W', text: 'Oh, thank goodness you found it! My sister gave me that bookmark after her trip to Kyoto.' },
          { speaker: 'M', text: 'Glad I checked before putting it on the cart. Here you go!' }
        ],
        question: 'Why is the woman relieved?',
        options: [
          'She does not have to pay a late fee for her history books.',
          'Her sister returned the books to the library for her.',
          'The library extended the borrowing period for another week.',
          'The librarian found a meaningful bookmark inside a book she returned.'
        ],
        answer: 3,
        jaScript: '女：こんにちは。この歴史の本3冊を返却したいのですが。\n男：かしこまりました。スキャンしますね…あ、2冊目の中に小さなしおりが挟まったままですよ。\n女：わあ、見つけてくれてよかった！姉が京都旅行のお土産にくれたものなんです。\n男：カートに乗せる前に気づいてよかったです。どうぞ！',
        explanation: '姉からもらった大切なしおりを図書館員が見つけてくれたことに安堵しています。'
      },
      /* Set 2 — Part 2: Passages (4 Qs) */
      {
        id: 'EL-G2-17', set: 2, part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'M', text: 'Many people think bamboo is a type of tree, yet it is actually the largest member of the grass family. Unlike hardwood trees that take decades to reach full height, certain bamboo species can grow more than half a meter in a single day. Because it regenerates quickly from its root system without needing to be replanted, designers increasingly use bamboo to make flooring, furniture, and even bicycle frames.' }
        ],
        question: 'Why is bamboo considered an eco-friendly building material?',
        options: [
          'It grows very rapidly and regrows from its roots without replanting.',
          'It is heavier and harder to cut than traditional oak trees.',
          'It only grows in dry desert climates with little water.',
          'It lasts longer underwater than steel or concrete.'
        ],
        answer: 0,
        jaScript: '竹を木の一種と思う人は多いが、実はイネ科の草の仲間で最大の植物だ。成長に何十年もかかる広葉樹と違い、ある種の竹は1日に50センチ以上伸びることもある。植え直さなくても根から素早く再生するため、床材や家具、さらには自転車のフレームにまで活用が広がっている。',
        explanation: '非常に成長が速く、植え直しなしで根から再生する点が理由として述べられています。'
      },
      {
        id: 'EL-G2-18', set: 2, part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'W', text: 'Welcome to the Harbor Science Museum. Before you begin exploring, please note that our planetarium show at two o’clock is already sold out. However, extra tickets are still available for the three-thirty show at the information desk near the main lobby. Also, photography without flash is permitted in all permanent galleries, though videos are not allowed inside the special ocean exhibition on the second floor.' }
        ],
        question: 'What can visitors do if they want to see the planetarium show today?',
        options: [
          'Pick up tickets for the three-thirty show at the information desk.',
          'Line up early for the two o’clock show.',
          'Watch a recorded video of the show on the second floor.',
          'Reserve seats online for tomorrow morning instead.'
        ],
        answer: 0,
        jaScript: 'ハーバー科学館へようこそ。見学を始める前にお知らせします。午後2時のプラネタリウム上映はすでに満席ですが、3時半の回の追加チケットはメインロビー近くの案内所でまだ入手可能です。また、常設展ではフラッシュなしの写真撮影が可能ですが、2階の特別海洋展では動画撮影はご遠慮ください。',
        explanation: '2時の回は満席ですが、3時半の回のチケットが案内所で入手できます。'
      },
      {
        id: 'EL-G2-19', set: 2, part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'M', text: 'Have you ever wondered why airplane cabin food often tastes less flavorful than meals on the ground? At cruising altitude, the dry cabin air and lower air pressure reduce the sensitivity of our taste buds to sweet and salty flavors by up to thirty percent. To compensate, airline chefs rely more heavily on rich umami ingredients such as tomatoes, mushrooms, and miso, whose savory flavors remain strong even ten kilometers above the Earth.' }
        ],
        question: 'How do airline chefs make in-flight meals taste better at high altitudes?',
        options: [
          'By serving meals at much colder temperatures.',
          'By adding extra sugar to every soup and salad.',
          'By using umami-rich ingredients like tomatoes and mushrooms.',
          'By preparing all dishes inside the airplane kitchen.'
        ],
        answer: 2,
        jaScript: '機内食が地上より薄味に感じられる理由を不思議に思ったことはあるだろうか。巡航高度では乾燥した空気と低い気圧により、甘味や塩味に対する味覚の感度が最大30%低下する。これを補うため、航空会社のシェフは高度1万メートルでも風味が落ちにくいトマトやきのこ、味噌などのうま味食材を多く使っている。',
        explanation: '高高度でも風味が保たれやすいトマト・きのこ・味噌などのうま味食材を活用しています。'
      },
      {
        id: 'EL-G2-20', set: 2, part: 'Part 2', partLabel: 'パッセージ',
        turns: [
          { speaker: 'W', text: 'In Norway, a town called Rjukan sits inside a steep mountain valley that blocks direct sunlight for nearly six months every winter. For decades, residents had to ride a cable car up the mountain just to feel the sun on their faces. In 2013, the town installed three giant computer-controlled mirrors on the mountainside. The mirrors track the sun across the sky and reflect warm beams of daylight directly down onto the central town square.' }
        ],
        question: 'How did the town of Rjukan bring sunlight to its central square in winter?',
        options: [
          'By cutting down trees along the top of the mountain.',
          'By hanging bright solar lamps above the main street.',
          'By moving the town square closer to the cable car station.',
          'By installing giant mirrors that reflect sunlight into the valley.'
        ],
        answer: 3,
        jaScript: 'ノルウェーの町リューカンは険しい谷間にあり、冬場はほぼ6か月間直射日光が遮られる。長年、住民は太陽を浴びるためだけにケーブルカーで山へ登っていた。2013年、町は山腹にコンピュータ制御の巨大な鏡を3枚設置した。鏡は太陽の動きを追い、温かい日光を町の中央広場へ直接反射している。',
        explanation: '山腹に設置した巨大な鏡で太陽光を谷の中央広場へ反射させています。'
      }
    ]
  }
};

/* Recorded-audio assignment (Set 1 has recorded MP3s under /eiken/audio/; Set 2 uses Web Speech API cleanly without 404s). */
(function () {
  var bank = window.EIKEN_LISTENING_BANK;
  if (!bank) return;
  Object.keys(bank).forEach(function (g) {
    (bank[g].questions || []).forEach(function (q) {
      if ((q.set || 1) !== 1) return;
      var base = '/eiken/audio/' + String(q.id).toLowerCase();
      (q.turns || []).forEach(function (t, i) { t.audio = base + '-t' + (i + 1) + '.mp3'; });
      q.questionAudio = base + '-q.mp3';
    });
  });
})();
