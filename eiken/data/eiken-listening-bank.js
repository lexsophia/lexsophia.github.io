/* LexSophia Eiken (Grade Pre-1 & Grade 2) Original Listening Bank — 100 Questions (5 Sets x 10 Qs per grade)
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
      },
      {
        "answer": 1,
        "explanation": "男性が木曜までにデータ分析を、女性が金曜に要約を担当すると提案し、女性が「Let us tell our manager about this plan」と同意したため、仕事を分担して上司に伝えることが正解である。",
        "id": "EL-P1-21",
        "jaScript": "男：やあ、サラ。こんなことを頼むのは心苦しいのですが、金曜の午後に姉の結婚式のリハーサルがあって、出席しなければなりません。問題は、クライアント向けの報告書の締め切りが月曜の朝一番だということです。\n女：それは厳しいスケジュールね、ダニエル。調査の大部分は終わっているけれど、データ分析と要約はまだかなりの作業が必要です。どちらか一人では、月曜までに両方を仕上げるのは無理だと思うわ。\n男：まさに僕もそう思いました。そこで提案なのですが、僕が出かける前の木曜の夜までにデータ分析を終わらせますので、金曜に僕の数字を使って要約を書いてもらえませんか。\n女：それでいいわ。それに、月曜の朝、送る前に報告書全体を私が校正することもできるし。この計画については今日の午後に上司に伝えておきましょう。後で驚かれないようにね。",
        "options": [
          "Ask the client to extend the deadline until Tuesday afternoon.",
          "Divide the remaining work between them and tell their manager about the plan.",
          "Cancel the family event and work together all weekend.",
          "Hand the entire report over to another team in their department."
        ],
        "part": "Part 1",
        "partLabel": "会話",
        "question": "What do the two colleagues agree to do?",
        "questionAudio": "/eiken/audio/el-p1-21-q.mp3",
        "set": 3,
        "turns": [
          {
            "audio": "/eiken/audio/el-p1-21-t1.mp3",
            "speaker": "M",
            "text": "Hi, Sarah. I hate to ask this, but my sister’s wedding rehearsal is on Friday afternoon, and I have to be there. The problem is that our client report is due first thing on Monday morning."
          },
          {
            "audio": "/eiken/audio/el-p1-21-t2.mp3",
            "speaker": "W",
            "text": "That is a tight schedule, Daniel. Most of the research is finished, but the data analysis and the executive summary still need a lot of work. I doubt either of us could complete both parts alone by Monday."
          },
          {
            "audio": "/eiken/audio/el-p1-21-t3.mp3",
            "speaker": "M",
            "text": "That is exactly what I thought. So here is my suggestion: I will finish the data analysis by Thursday evening before I leave, and you could draft the executive summary on Friday using my figures."
          },
          {
            "audio": "/eiken/audio/el-p1-21-t4.mp3",
            "speaker": "W",
            "text": "That works for me, and I can also proofread the whole report on Monday morning before we send it. Let us tell our manager about this plan this afternoon, so there are no surprises later."
          }
        ]
      },
      {
        "answer": 3,
        "explanation": "教授が「submit a draft of your proposal to our department office … for an internal review」と述べているため、まず草案を学部事務室へ提出して学内審査を受けることが正解である。",
        "id": "EL-P1-22",
        "jaScript": "女：山田先生、国の研究助成金への申請を準備しているのですが、締め切りを確認させてください。2月末でしょうか。また、すべてを財団へ直接提出するのでしょうか。\n男：財団の最終締め切りは2月20日で、申請には詳細な予算書と推薦状2通が必要です。ただし、本学には申請者がまず従わなければならない独自の学内手続きがあります。\n女：なるほど。推薦状はすでに2人の先生にお願いしていて、予算書もほぼ完成しています。最終締め切りの前に、ほかに準備すべきことはありますか。\n男：はい。1月25日までに、研究計画書の草案を学部事務室に提出して、学内審査を受けなければなりません。委員会からフィードバックをもらって、初めて最終版を提出できるのです。",
        "options": [
          "Submit the final application directly to the foundation right away.",
          "Request an extension of the foundation’s February deadline.",
          "Find another student to apply for the grant jointly with her.",
          "Submit a draft of her proposal to the department office for an internal review."
        ],
        "part": "Part 1",
        "partLabel": "会話",
        "question": "What does the professor recommend that the student do first?",
        "questionAudio": "/eiken/audio/el-p1-22-q.mp3",
        "set": 3,
        "turns": [
          {
            "audio": "/eiken/audio/el-p1-22-t1.mp3",
            "speaker": "W",
            "text": "Professor Yamada, I am preparing my application for the national research grant, and I wanted to confirm the deadline. Is it the end of February, and do I submit everything directly to the foundation?"
          },
          {
            "audio": "/eiken/audio/el-p1-22-t2.mp3",
            "speaker": "M",
            "text": "The foundation’s final deadline is February twentieth, and the application requires a detailed budget statement and two letters of recommendation. However, our university has its own internal procedure that applicants must follow first."
          },
          {
            "audio": "/eiken/audio/el-p1-22-t3.mp3",
            "speaker": "W",
            "text": "I see. I have already asked two professors for recommendation letters, and my budget statement is nearly complete. Is there anything else I should prepare before the final deadline?"
          },
          {
            "audio": "/eiken/audio/el-p1-22-t4.mp3",
            "speaker": "M",
            "text": "Yes. You must submit a draft of your proposal to our department office by January twenty-fifth for an internal review. The committee will give you feedback, and only then can you file the final version."
          }
        ]
      },
      {
        "answer": 0,
        "explanation": "修理は木曜10時で、それまで大家が「I will reimburse the admission fees」と銭湯代を負担すると約束しているため、その取り決めが正解である。",
        "id": "EL-P1-23",
        "jaScript": "男：こんにちは、305号室の森健二です。昨夜、給湯器が動かなくなって、それ以来お湯が出ません。ブレーカーはすでに確認したのですが、どうにもなりません。\n女：それは大変申し訳ありません、森さん。今朝、配管業者に連絡したのですが、交換部品を先に注文しなければならないため、来てもらえるのは早くても木曜の10時だそうです。\n男：木曜というと、まだ2日もありますね。少し不便です。水のシャワーで我慢することもできますが、修理が終わるまでの一時的な代わりになるものはありませんか。\n女：もちろんです。2本通り向こうの銭湯を毎晩ご利用ください。領収書を取っておいてくださいね。入浴料は全額お返ししますし、配管業者は木曜の朝に必ず伺います。",
        "options": [
          "The plumber will come on Thursday, and the landlord will cover the tenant’s public bath fees until then.",
          "The plumber will come this evening, and the tenant will stay in a hotel at the landlord’s expense.",
          "The tenant will buy a new water heater himself and deduct the cost from next month’s rent.",
          "The landlord will lend the tenant a portable heater and postpone the repair until next week."
        ],
        "part": "Part 1",
        "partLabel": "会話",
        "question": "What arrangement do the tenant and the landlord make?",
        "questionAudio": "/eiken/audio/el-p1-23-q.mp3",
        "set": 3,
        "turns": [
          {
            "audio": "/eiken/audio/el-p1-23-t1.mp3",
            "speaker": "M",
            "text": "Hello, this is Kenji Mori from apartment 305. My water heater stopped working last night, and I have had no hot water since then. I have already checked the breaker, but nothing seems to help."
          },
          {
            "audio": "/eiken/audio/el-p1-23-t2.mp3",
            "speaker": "W",
            "text": "I am very sorry about that, Mr. Mori. I called a plumber this morning, but the earliest he can visit is Thursday at ten o’clock, because a replacement part has to be ordered first."
          },
          {
            "audio": "/eiken/audio/el-p1-23-t3.mp3",
            "speaker": "M",
            "text": "Thursday is still two days away, which is rather inconvenient. I suppose I could manage with cold showers, but is there any temporary alternative you could suggest until the repair is done?"
          },
          {
            "audio": "/eiken/audio/el-p1-23-t4.mp3",
            "speaker": "W",
            "text": "Of course. Please use the public bath two streets away each evening, and keep the receipts. I will reimburse the admission fees in full, and the plumber will definitely come on Thursday morning."
          }
        ]
      },
      {
        "answer": 2,
        "explanation": "係員が「a larger room at our partner hotel … with a free shuttle service」と割引券を提示し、客が「We accept your offer」と受け入れたため、提携ホテルの部屋とシャトル、割引券が正解である。",
        "id": "EL-P1-24",
        "jaScript": "女：こんばんは。残念なお知らせをしなければなりません。コンピューターのエラーのため、今夜当ホテルは過剰予約の状態で、ご予約のお部屋をご用意できないのです。\n男：それはとても残念です。結婚記念日のために3か月前に予約して、ここまで4時間運転してきたばかりなのです。これからどうすればいいのでしょうか。\n女：心よりお詫び申し上げます。車で5分の提携ホテルに広めのお部屋をご用意しました。無料シャトルもございますし、今夜の料金の割引券もお渡しいたします。\n男：シャトルに荷物も載せられるなら、それで結構です。そのご提案を受けます。ただ、提携ホテルには私たちが特別な日を祝っていることが伝わっているといいのですが。",
        "options": [
          "A full refund so that he can look for another hotel by himself.",
          "A place on a waiting list in case another guest cancels tonight.",
          "A room at a partner hotel with a free shuttle and a discount voucher.",
          "A smaller room in the same hotel at the regular full price."
        ],
        "part": "Part 1",
        "partLabel": "会話",
        "question": "What does the guest accept from the hotel clerk?",
        "questionAudio": "/eiken/audio/el-p1-24-q.mp3",
        "set": 3,
        "turns": [
          {
            "audio": "/eiken/audio/el-p1-24-t1.mp3",
            "speaker": "W",
            "text": "Good evening, sir. I am afraid I have some unfortunate news. Due to a computer error, our hotel is fully overbooked tonight, and the room you reserved is unfortunately not available."
          },
          {
            "audio": "/eiken/audio/el-p1-24-t2.mp3",
            "speaker": "M",
            "text": "That is very disappointing. I made this reservation three months ago for our wedding anniversary, and we have just driven for four hours to get here. What are we supposed to do now?"
          },
          {
            "audio": "/eiken/audio/el-p1-24-t3.mp3",
            "speaker": "W",
            "text": "Please accept my sincere apologies. We have arranged a larger room at our partner hotel five minutes away, with a free shuttle service, and we will also give you a discount voucher for tonight’s rate."
          },
          {
            "audio": "/eiken/audio/el-p1-24-t4.mp3",
            "speaker": "M",
            "text": "Well, that sounds reasonable, as long as the shuttle can take our luggage as well. We accept your offer, but I hope the partner hotel knows we are celebrating a special occasion."
          }
        ]
      },
      {
        "answer": 1,
        "explanation": "主催者が「you must obtain a food-handling certificate … and submit a copy」と述べているため、食品衛生の資格証を取得して写しを提出することが正解である。",
        "id": "EL-P1-25",
        "jaScript": "男：おはようございます。手作りのジャムと漬物を作っているのですが、この春、地元のファーマーズマーケットに出店を申し込みたいと思っています。申し込みの流れを教えていただけますか。\n女：もちろんです。出店料は1日3,000円で、申し込みは月に一度、選考委員会が審査します。商品の品質や独創性、似た商品がすでに売られていないかが考慮されます。\n男：分かりました。料金はなんとかなりそうですし、私のレシピはすべて代々伝わる独自のものです。来月、委員会が私の申し込みを審査する前に、特に準備しなければならない書類はありますか。\n女：はい、欠かせない書類が1つあります。加工食品を販売されるので、保健所で食品衛生責任者の資格証を取得し、その写しを申込書と一緒に提出しなければなりません。",
        "options": [
          "Pay the stall fees for the entire spring season in advance.",
          "Obtain a food-handling certificate and submit a copy with his application.",
          "Rent a commercial kitchen for at least one full year.",
          "Let regular customers taste his products and vote for his stall."
        ],
        "part": "Part 1",
        "partLabel": "会話",
        "question": "What must the man do before his application can be approved?",
        "questionAudio": "/eiken/audio/el-p1-25-q.mp3",
        "set": 3,
        "turns": [
          {
            "audio": "/eiken/audio/el-p1-25-t1.mp3",
            "speaker": "M",
            "text": "Good morning. I make homemade jams and pickles, and I would like to apply for a stall at the local farmers market this spring. Could you explain how the application process works?"
          },
          {
            "audio": "/eiken/audio/el-p1-25-t2.mp3",
            "speaker": "W",
            "text": "Certainly. The stall fee is three thousand yen per day, and applications are reviewed by our selection committee once a month. They consider product quality, originality, and whether similar goods are already being sold."
          },
          {
            "audio": "/eiken/audio/el-p1-25-t3.mp3",
            "speaker": "M",
            "text": "I understand. The fee sounds manageable, and my recipes are all original family recipes. Do I need to prepare any particular documents before the committee reviews my application next month?"
          },
          {
            "audio": "/eiken/audio/el-p1-25-t4.mp3",
            "speaker": "W",
            "text": "Yes, one document is essential. Because you sell processed food, you must obtain a food-handling certificate from the public health center and submit a copy of it together with your application form."
          }
        ]
      },
      {
        "answer": 3,
        "explanation": "受付が前回の対面検診から14か月経っているため「patients must visit once a year」と説明し、まず検診予約が必要だと述べているので、対面検診の予約が正解である。",
        "id": "EL-P1-26",
        "jaScript": "女：こんにちは、田中由紀です。血圧の薬を常用しているのですが、処方がもうすぐ切れてしまいます。今月はどのように更新すればよいか教えていただけますか。\n男：こんにちは、田中さん。通常の更新であれば、当クリニックのスマートフォンアプリからリクエストを送るだけで、2営業日以内にいつもの薬局へ処方が送られます。\n女：それはとても便利ですね。アプリはすでに携帯にインストールしてあります。では今回は、クリニックに直接行かなくても、自宅ですべて済ませられるということですね。\n男：実は、今回はそうはいきません。記録によりますと、最後に対面で検診を受けてから14か月が経っており、患者様には年に一度ご来院いただく決まりなのです。まず検診の予約をお取りください。そうすれば更新を承認できます。",
        "options": [
          "Change her regular pharmacy to one chosen by the clinic.",
          "Bring a paper prescription to the clinic every month from now on.",
          "Stop using the clinic’s app and request renewals only by phone.",
          "Book an in-person checkup because her last one was more than a year ago."
        ],
        "part": "Part 1",
        "partLabel": "会話",
        "question": "What does the woman learn that she must do?",
        "questionAudio": "/eiken/audio/el-p1-26-q.mp3",
        "set": 3,
        "turns": [
          {
            "audio": "/eiken/audio/el-p1-26-t1.mp3",
            "speaker": "W",
            "text": "Hello, this is Yuki Tanaka. I take regular medication for my blood pressure, and my prescription is about to run out. Could you tell me how I can renew it this month?"
          },
          {
            "audio": "/eiken/audio/el-p1-26-t2.mp3",
            "speaker": "M",
            "text": "Hello, Ms. Tanaka. For routine renewals, you can simply send a request through our clinic’s smartphone app, and the prescription will be sent to your usual pharmacy within two working days."
          },
          {
            "audio": "/eiken/audio/el-p1-26-t3.mp3",
            "speaker": "W",
            "text": "That sounds very convenient, and I have already installed the app on my phone. So I can complete everything from home this time without coming to the clinic in person, correct?"
          },
          {
            "audio": "/eiken/audio/el-p1-26-t4.mp3",
            "speaker": "M",
            "text": "Actually, not this time. Our records show your last in-person checkup was fourteen months ago, and patients must visit once a year. Please book a checkup appointment first, and then we can approve the renewal."
          }
        ]
      },
      {
        "answer": 0,
        "explanation": "宮脇方式の小さな森は密集した樹冠が周囲の空気を冷やし、鳥や昆虫に餌と住処を提供すると述べられているためである。",
        "id": "EL-P1-27",
        "jaScript": "多くの都市では、日本の植物学者である宮脇昭氏が開発した手法を用いて、小さな土地が小さな森へと変えられつつある。在来の樹木や低木が、テニスコートほどの広さしかない場所に最大で30種も、非常に密集して植えられる。植物同士が光を奪い合うため、通常の植林よりも最大で10倍速く成長する。数年のうちに、密集した樹冠が周囲の空気を冷やし、騒音やほこりを吸収し、鳥や昆虫に餌と住処を提供する。支持者によれば、こうした自立した森は、最初の2、3年を過ぎればほとんど手入れを必要としない。",
        "options": [
          "They cool the surrounding air while supporting birds and insects.",
          "They require daily watering and pruning for many years.",
          "They consist mainly of imported species chosen for their appearance.",
          "They grow more slowly than conventional plantations."
        ],
        "part": "Part 2",
        "partLabel": "パッセージ",
        "question": "According to the passage, what is one benefit of tiny forests created with the Miyawaki method?",
        "questionAudio": "/eiken/audio/el-p1-27-q.mp3",
        "set": 3,
        "turns": [
          {
            "audio": "/eiken/audio/el-p1-27-t1.mp3",
            "speaker": "M",
            "text": "In many cities, small patches of land are being turned into tiny forests using a method developed by Japanese botanist Akira Miyawaki. Native trees and shrubs are planted very close together, sometimes with as many as thirty species in an area no larger than a tennis court. Because the plants compete for light, they grow up to ten times faster than in a conventional plantation. Within a few years, the dense canopy cools the surrounding air, absorbs noise and dust, and provides food and shelter for birds and insects. Supporters say these self-sustaining forests need little care after the first two or three years."
          }
        ]
      },
      {
        "answer": 2,
        "explanation": "ボランティアが持ち主と一緒に修理し、手順を説明して技術を伝えていると述べられているためである。",
        "id": "EL-P1-28",
        "jaScript": "リペアカフェはオランダで初めて登場し、その後ヨーロッパ各地に広がった。公民館や図書館で開かれるこれらの無料イベントには、物の修理方法を知っているボランティアと、トースターやランプから破れた衣類や自転車まで、壊れた家庭用品を持ってくる来訪者が集まる。ボランティアは、誰かのために物をただ直すのではなく、持ち主と一緒に作業し、一つひとつの手順を説明することで、技術が受け継がれるようにしている。修理できない物は、部品取りに使われることもある。主催者によれば、カフェの目的は、埋立地へ送られる廃棄物の量を減らすだけでなく、買い替えるのではなく修理することが当たり前の選択となる文化を再構築することでもある。",
        "options": [
          "Visitors pay specialists to repair items while they wait.",
          "Broken items are collected and sent to factories for recycling.",
          "Volunteers help visitors repair items and teach them how to do it.",
          "Volunteers sell repaired second-hand goods to raise money."
        ],
        "part": "Part 2",
        "partLabel": "パッセージ",
        "question": "According to the passage, what happens at repair cafés?",
        "questionAudio": "/eiken/audio/el-p1-28-q.mp3",
        "set": 3,
        "turns": [
          {
            "audio": "/eiken/audio/el-p1-28-t1.mp3",
            "speaker": "W",
            "text": "Repair cafés first appeared in the Netherlands and have since spread across Europe. Held in community halls or libraries, these free events bring together volunteers who know how to mend things and visitors carrying broken household items, from toasters and lamps to torn clothing and bicycles. Instead of simply fixing an object for someone, volunteers work alongside the owner, explaining each step so that the skill is passed on. Items that cannot be repaired are sometimes used for spare parts. Organizers say the cafés aim not only to reduce the amount of waste sent to landfill, but also to rebuild a culture in which repairing, rather than replacing, is the normal choice."
          }
        ]
      },
      {
        "answer": 1,
        "explanation": "思春期に概日リズムが後ろへずれ、メラトニンの分泌が遅くなることが原因だと説明されているためである。",
        "id": "EL-P1-29",
        "jaScript": "多くの10代の若者は、夜11時前に眠りにつくのが難しく、学校のために早く起きるのはさらに難しいと感じている。研究によれば、これは単なる怠惰ではない。思春期には、睡眠を調節する体内時計である概日リズムが後ろへずれる。脳は、眠気を引き起こすホルモンであるメラトニンを夜遅くに分泌し始め、朝遅くまで分泌し続ける。その結果、10代の若者は生物学的に、夜更かしをして朝寝坊をするようにプログラムされている。この発見は学校の時間割をめぐる議論を活発化させており、一部の専門家は、授業開始時刻を遅らせれば生徒の健康、集中力、学業成績が向上すると主張している。",
        "options": [
          "They spend too much time on smartphones before bed.",
          "Their circadian rhythm shifts, causing melatonin to be released later.",
          "Their bodies need much less sleep than adults do.",
          "Schools require them to study late into the night."
        ],
        "part": "Part 2",
        "partLabel": "パッセージ",
        "question": "According to the passage, why do teenagers tend to stay up late?",
        "questionAudio": "/eiken/audio/el-p1-29-q.mp3",
        "set": 3,
        "turns": [
          {
            "audio": "/eiken/audio/el-p1-29-t1.mp3",
            "speaker": "M",
            "text": "Many teenagers find it hard to fall asleep before eleven at night and even harder to wake up early for school. Research suggests this is not simply laziness. During adolescence, a person’s circadian rhythm, the internal clock that regulates sleep, shifts later. The brain begins releasing melatonin, the hormone that causes sleepiness, later in the evening and continues releasing it later into the morning. As a result, teenagers are biologically programmed to stay up late and sleep in. This finding has fueled debate about school schedules, with some experts arguing that starting classes later would improve students’ health, concentration, and academic performance."
          }
        ]
      },
      {
        "answer": 3,
        "explanation": "デンソーウェーブが製造過程で自動車部品を追跡するためにQRコードを開発したと述べられているためである。",
        "id": "EL-P1-30",
        "jaScript": "QRコードは1994年、日本の企業であるデンソーウェーブによって発明された。同社は製造過程で自動車部品を追跡する、より良い方法を必要としていた。通常のバーコードは少量の情報しか保持できず、特定の方向から読み取る必要があった。これに対し、新しい二次元コードははるかに多くのデータを保存でき、一部が汚れたり破損したりしていても、あらゆる角度から素早く読み取れるように設計された。その名称は、その速さを反映した「Quick Response」に由来する。デンソーウェーブは特許を保有していたものの、その権利を行使しないことを選び、コードが世界中で自由に使えるようにした。",
        "options": [
          "To replace cash payments in shops and restaurants.",
          "To allow customers to access websites from advertisements.",
          "To protect car parts from being copied illegally.",
          "To track car parts more effectively during manufacturing."
        ],
        "part": "Part 2",
        "partLabel": "パッセージ",
        "question": "According to the passage, why was the QR code created?",
        "questionAudio": "/eiken/audio/el-p1-30-q.mp3",
        "set": 3,
        "turns": [
          {
            "audio": "/eiken/audio/el-p1-30-t1.mp3",
            "speaker": "W",
            "text": "The QR code was invented in 1994 by the Japanese company Denso Wave, which needed a better way to track car parts during manufacturing. Ordinary barcodes could hold only a small amount of information and had to be scanned from a specific direction. The new two-dimensional code, by contrast, could store far more data and was designed to be read quickly from any angle, even if part of it was dirty or damaged. Its name comes from “Quick Response,” reflecting that speed. Although Denso Wave held the patent, it chose not to exercise its rights, allowing the code to be used freely around the world."
          }
        ]
      },
      {
        "id": "EL-P1-31",
        "set": 4,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "W",
            "text": "The product meeting scheduled for Thursday has been moved to Friday morning. A major client is visiting from Osaka on Thursday, and the sales director wants us to attend the reception.",
            "audio": "/eiken/audio/el-p1-31-t1.mp3"
          },
          {
            "speaker": "M",
            "text": "I see. Then we should prepare the sample products before Thursday, not after the meeting as we planned.",
            "audio": "/eiken/audio/el-p1-31-t2.mp3"
          },
          {
            "speaker": "W",
            "text": "Exactly. Could you check the samples by Wednesday afternoon? I’ll revise the presentation slides in the meantime.",
            "audio": "/eiken/audio/el-p1-31-t3.mp3"
          },
          {
            "speaker": "M",
            "text": "No problem. I’ll also inform the design team about the new schedule today.",
            "audio": "/eiken/audio/el-p1-31-t4.mp3"
          }
        ],
        "question": "Why was the product meeting moved to Friday?",
        "options": [
          "Because the presentation slides were not ready.",
          "Because the sales director will be away on Friday.",
          "Because a major client is visiting on Thursday.",
          "Because the design team asked for more time."
        ],
        "answer": 2,
        "jaScript": "女：木曜日に予定されていた製品会議が金曜日の午前に変更になりました。木曜日は大阪から大口の顧客が来社し、営業部長が私たちにも歓迎会に出席してほしいそうなのです。\n男：分かりました。では、サンプル製品は会議の後ではなく、木曜日より前に準備すべきですね。\n女：その通りです。水曜日の午後までにサンプルを確認してもらえますか？その間に私はプレゼンのスライドを修正します。\n男：問題ありません。デザインチームにも今日中に新しいスケジュールを伝えておきます。",
        "explanation": "木曜日に大口の顧客が来社するため会議が金曜日に移されたと冒頭で述べられているため、3番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-31-q.mp3"
      },
      {
        "id": "EL-P1-32",
        "set": 4,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "Thank you for calling. How may I help you today?",
            "audio": "/eiken/audio/el-p1-32-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "I’d like to change my flight to Fukuoka next Tuesday to an earlier one. A typhoon is expected to reach the area that evening.",
            "audio": "/eiken/audio/el-p1-32-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "Certainly. There’s a seat on the morning flight. Normally there is a change fee, but for weather-related changes, we do not charge it.",
            "audio": "/eiken/audio/el-p1-32-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "That’s a relief. Please change my booking to the morning flight, then.",
            "audio": "/eiken/audio/el-p1-32-t4.mp3"
          }
        ],
        "question": "Why does the woman not have to pay a change fee?",
        "options": [
          "Because her change is related to the weather.",
          "Because she is a member of the airline.",
          "Because she booked her ticket early.",
          "Because the evening flight was canceled."
        ],
        "answer": 0,
        "jaScript": "男：お電話ありがとうございます。本日はどのようなご用件でしょうか。\n女：来週火曜日の福岡行きの便を、もっと早い便に変更したいのです。その日の夕方に台風がその地域に近づく予報なのです。\n男：かしこまりました。午前の便にお席があります。通常は変更手数料がかかりますが、天候に関わる変更の場合はいただいておりません。\n女：助かります。では、予約を午前の便に変更してください。",
        "explanation": "天候に関わる変更には手数料がかからないと係員が説明しているため、1番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-32-q.mp3"
      },
      {
        "id": "EL-P1-33",
        "set": 4,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "Since we started sharing this apartment, I’ve been having trouble sleeping. You often watch videos late at night, and the sound carries into my room.",
            "audio": "/eiken/audio/el-p1-33-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "I’m sorry, I didn’t realize it was that loud. I usually study until midnight, but I can use headphones from tonight.",
            "audio": "/eiken/audio/el-p1-33-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "Thanks. I have to get up at five for my early shift, so could we also agree to keep the living room quiet after eleven?",
            "audio": "/eiken/audio/el-p1-33-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "Of course. Let’s make that a house rule — quiet after eleven, and headphones for videos and music.",
            "audio": "/eiken/audio/el-p1-33-t4.mp3"
          }
        ],
        "question": "What do the roommates agree to do?",
        "options": [
          "Take turns cleaning the living room every week.",
          "Move to a larger apartment next month.",
          "Stop watching videos in the apartment.",
          "Keep the apartment quiet after eleven at night."
        ],
        "answer": 3,
        "jaScript": "男：このアパートで一緒に暮らし始めてから、眠れなくて困っているんだ。君はよく夜遅くに動画を見るけど、その音が僕の部屋まで聞こえてくるんだよ。\n女：ごめんなさい、そんなに大きい音だとは思わなかった。たいてい深夜まで勉強しているけど、今夜からヘッドホンを使うようにするね。\n男：ありがとう。僕は早番のために5時に起きなきゃいけないんだ。だから、リビングは11時以降静かにするという約束もできないかな。\n女：もちろん。11時以降は静かにする、動画や音楽にはヘッドホンを使う、というのを家のルールにしよう。",
        "explanation": "二人は11時以降は静かにすることを家のルールとして合意しているため、4番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-33-q.mp3"
      },
      {
        "id": "EL-P1-34",
        "set": 4,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "W",
            "text": "Excuse me. I bought this jacket here last week, but the zipper broke the second time I wore it. I’d like a refund, please.",
            "audio": "/eiken/audio/el-p1-34-t1.mp3"
          },
          {
            "speaker": "M",
            "text": "I’m very sorry about that. Unfortunately, we can’t offer a refund for this item, but we can repair the zipper free of charge.",
            "audio": "/eiken/audio/el-p1-34-t2.mp3"
          },
          {
            "speaker": "W",
            "text": "A repair is fine, as long as it’s free. But how long will it take? I need the jacket for a trip next month.",
            "audio": "/eiken/audio/el-p1-34-t3.mp3"
          },
          {
            "speaker": "M",
            "text": "It will be ready in ten days, well before your trip. We’ll call you as soon as it’s finished.",
            "audio": "/eiken/audio/el-p1-34-t4.mp3"
          }
        ],
        "question": "What does the store offer to do?",
        "options": [
          "Give the woman a full refund.",
          "Repair the zipper without charge.",
          "Exchange the jacket for a new one.",
          "Give the woman a discount on her next purchase."
        ],
        "answer": 1,
        "jaScript": "女：すみません。このジャケットを先週こちらで買ったのですが、2回目に着たときにファスナーが壊れてしまいました。返金をお願いしたいのですが。\n男：大変申し訳ございません。あいにくこの商品は返金ができないのですが、ファスナーは無料で修理いたします。\n女：修理で構いません。無料なら。でも、どのくらいかかりますか？来月、旅行でジャケットが必要なのです。\n男：10日で出来上がります。ご旅行には十分間に合います。仕上がりましたらお電話いたします。",
        "explanation": "店は返金はできないが、ファスナーを無料で修理すると提案しているため、2番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-34-q.mp3"
      },
      {
        "id": "EL-P1-35",
        "set": 4,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "Hello, I’m planning to move to a new apartment at the end of March, and I’d like to ask about your moving service.",
            "audio": "/eiken/audio/el-p1-35-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "Thank you for calling. I’m afraid all our weekend slots in March are already fully booked. Weekdays are still available, though.",
            "audio": "/eiken/audio/el-p1-35-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "Then I’ll move on a weekday. I hear weekday moves are cheaper — is that true?",
            "audio": "/eiken/audio/el-p1-35-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "Yes, about twenty percent cheaper than weekend ones. Shall I reserve the last Wednesday of March for you?",
            "audio": "/eiken/audio/el-p1-35-t4.mp3"
          }
        ],
        "question": "Why does the man choose to move on a weekday?",
        "options": [
          "Because his new apartment is only available on weekdays.",
          "Because his company gives him a day off in March.",
          "Because weekend slots are full and weekdays are cheaper.",
          "Because the moving company recommended the last Wednesday."
        ],
        "answer": 2,
        "jaScript": "男：こんにちは。3月末に新しいアパートへ引っ越す予定で、御社の引っ越しサービスについてお聞きしたいのですが。\n女：お電話ありがとうございます。申し訳ございませんが、3月の週末の枠はすべて埋まっております。平日でしたらまだ空きがございます。\n男：では、平日に引っ越します。平日の引っ越しは安いと聞いたのですが、本当ですか？\n女：はい、週末より約2割お安くなります。3月最後の水曜日を予約いたしましょうか。",
        "explanation": "週末の枠が埋まっており、平日は約2割安いため男性は平日を選んでいるため、3番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-35-q.mp3"
      },
      {
        "id": "EL-P1-36",
        "set": 4,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "W",
            "text": "Our company is going to try a four-day workweek starting next month. Employees will work longer hours on the other four days, so total working hours stay the same.",
            "audio": "/eiken/audio/el-p1-36-t1.mp3"
          },
          {
            "speaker": "M",
            "text": "I’m a little worried about productivity. Some of our clients may need us on Fridays.",
            "audio": "/eiken/audio/el-p1-36-t2.mp3"
          },
          {
            "speaker": "W",
            "text": "A small team will take turns covering Fridays, so clients can always reach someone. The trial will run for three months first.",
            "audio": "/eiken/audio/el-p1-36-t3.mp3"
          },
          {
            "speaker": "M",
            "text": "Three months sounds reasonable. If the results are good, the company may make it permanent.",
            "audio": "/eiken/audio/el-p1-36-t4.mp3"
          }
        ],
        "question": "How long will the four-day workweek trial last?",
        "options": [
          "Three months.",
          "One month.",
          "Six months.",
          "One year."
        ],
        "answer": 0,
        "jaScript": "女：当社では来月から週4日勤務制を試行します。従業員は他の4日間に長く働くので、総労働時間は変わりません。\n男：生産性が少し心配です。金曜日に私たちを必要とする顧客もいるかもしれません。\n女：少人数のチームが交代で金曜日を担当するので、顧客はいつでも誰かに連絡が取れます。試行期間はまず3か月間です。\n男：3か月なら妥当ですね。結果が良ければ、会社は恒久化するかもしれません。",
        "explanation": "試行はまず3か月間行われると女性が述べているため、1番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-36-q.mp3"
      },
      {
        "id": "EL-P1-37",
        "set": 4,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "M",
            "text": "A growing number of travelers are visiting remote towns not for famous sights, but for darkness. As cities become brighter at night, truly dark skies are becoming rare. In response, some towns have begun reducing outdoor lighting, replacing bright street lamps with dimmer ones that point downward. These places, sometimes called dark sky towns, attract visitors who want to see the Milky Way with their own eyes. Local inns and restaurants benefit from the new tourists, who often stay overnight. For small towns losing population, the night sky — once taken for granted — has become a valuable resource.",
            "audio": "/eiken/audio/el-p1-37-t1.mp3"
          }
        ],
        "question": "What have some towns done to attract visitors interested in the night sky?",
        "options": [
          "They have built large new observatories.",
          "They have organized night festivals every weekend.",
          "They have banned tourists from using cameras.",
          "They have reduced outdoor lighting at night."
        ],
        "answer": 3,
        "jaScript": "増え続ける旅行者が、有名な観光地のためではなく、暗さを求めて人里離れた町を訪れています。都市の夜が明るくなるにつれて、本当に暗い空は珍しくなってきました。これに応じて、屋外の照明を減らし始めた町もあります。明るい街灯を、下向きの暗めのものに替えるのです。「ダークスカイタウン」と呼ばれることもあるこうした場所は、天の川を自分の目で見たい訪問者を引きつけます。地元の旅館やレストランは、たいてい宿泊する新しい観光客の恩恵を受けます。人口が減りつつある小さな町にとって、かつては当たり前だった夜空が、貴重な資源となったのです。",
        "explanation": "町が屋外の照明を減らして、暗い空を求める訪問者を集めていると本文にあるため、4番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-37-q.mp3"
      },
      {
        "id": "EL-P1-38",
        "set": 4,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "W",
            "text": "Many students now take notes on laptops, but research suggests that writing by hand may be better for learning. In several studies, students who typed their notes wrote down more words, yet they remembered less than students who wrote by hand. Typing is so fast that students can copy the teacher’s words without thinking about them. Writing by hand is slower, so students must choose the most important points and express them in their own words. This process of selecting and summarizing seems to help the brain store information more deeply.",
            "audio": "/eiken/audio/el-p1-38-t1.mp3"
          }
        ],
        "question": "According to the passage, what is one benefit of writing notes by hand?",
        "options": [
          "It allows students to write down more words.",
          "It helps students remember information better.",
          "It makes classes finish earlier.",
          "It improves students’ typing speed."
        ],
        "answer": 1,
        "jaScript": "今では多くの学生がノートパソコンでノートを取りますが、手書きの方が学習に良い可能性を示す研究があります。いくつかの研究では、タイピングでノートを取った学生はより多くの言葉を書き留めたものの、手書きの学生より覚えている量は少なかったのです。タイピングはとても速いので、学生は教師の言葉を考えることなくそのまま写せてしまいます。手書きは遅いため、学生は最も重要な点を選び、自分の言葉で表さなければなりません。この「選んで要約する」という過程が、脳が情報をより深く蓄える助けになるようです。",
        "explanation": "手書きでは重要な点を選んで自分の言葉で要約する過程が働き、情報をよりよく覚えられると本文が述べているため、2番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-38-q.mp3"
      },
      {
        "id": "EL-P1-39",
        "set": 4,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "M",
            "text": "Urban planners in several countries are promoting an idea known as the “15-minute city.” Under this concept, residents should be able to reach everything they need for daily life — schools, clinics, grocery stores, parks, and workplaces — within a fifteen-minute walk or bicycle ride from home. Supporters say this design reduces traffic and air pollution, because people drive less. It may also strengthen local communities, since neighbors meet more often in nearby shops and parks. Critics, however, argue that the idea is difficult to apply to large cities that have already been built around cars.",
            "audio": "/eiken/audio/el-p1-39-t1.mp3"
          }
        ],
        "question": "What is the main idea of a “15-minute city”?",
        "options": [
          "Residents should work from home at least fifteen minutes a day.",
          "All public transportation should arrive every fifteen minutes.",
          "Cars should be banned from city centers within fifteen years.",
          "Daily necessities should be reachable within a short walk or ride."
        ],
        "answer": 3,
        "jaScript": "いくつかの国の都市計画家たちは、「15分都市」として知られる考え方を推進しています。この概念のもとでは、住民は日常生活に必要なすべて——学校、診療所、食料品店、公園、職場——に、自宅から徒歩または自転車で15分以内にたどり着けるべきだとされます。支持者たちは、この設計により人々の運転が減るため、交通量と大気汚染が減ると言います。近所の店や公園で隣人同士が顔を合わせる機会が増えるため、地域のつながりも強まるかもしれません。一方で批判者たちは、すでに車を中心に造られた大都市にこの考え方を適用するのは難しいと主張しています。",
        "explanation": "日常生活に必要なものへ徒歩または自転車で短時間に到達できることが、「15分都市」の中心的な考え方であると本文にあるため、4番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-39-q.mp3"
      },
      {
        "id": "EL-P1-40",
        "set": 4,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "W",
            "text": "An increasing number of companies are removing university degrees from their job requirements. In the past, a degree was used as a quick way to judge whether an applicant could do the job. However, employers have found that a degree does not always predict actual performance. By focusing on skills instead — through practical tests and work samples — companies can choose from a wider pool of applicants, including people who learned through experience or online courses. Some experts caution that interviews and tests must be carefully designed, or the new system may simply create different kinds of unfairness.",
            "audio": "/eiken/audio/el-p1-40-t1.mp3"
          }
        ],
        "question": "Why are some companies removing degree requirements?",
        "options": [
          "To judge applicants by their skills and widen the pool of candidates.",
          "Because universities have stopped issuing degrees.",
          "Because practical tests are cheaper than interviews.",
          "To reduce the number of people who apply."
        ],
        "answer": 0,
        "jaScript": "学位を採用条件から外す企業が増えています。かつて学位は、応募者がその仕事をこなせるかを判断する手早い方法として使われていました。しかし雇用主たちは、学位が実際の業績を必ずしも予測しないことに気づきました。代わりに実技試験や成果物を通してスキルに注目することで、企業は、経験やオンライン講座で学んだ人を含め、より幅広い応募者の中から選ぶことができます。一部の専門家は、面接や試験が慎重に設計されなければ、新しい制度は単に別の形の不公平を生むだけかもしれないと注意を促しています。",
        "explanation": "スキルで判断することで、経験やオンライン講座で学んだ人を含め、応募者の幅が広がると本文が述べているため、1番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-40-q.mp3"
      },
      {
        "id": "EL-P1-41",
        "set": 5,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "W",
            "text": "Our department will start using the new accounting software next month. All staff need to attend one of the training sessions.",
            "audio": "/eiken/audio/el-p1-41-t1.mp3"
          },
          {
            "speaker": "M",
            "text": "I saw the schedule. There are sessions on Tuesday morning and Thursday afternoon. Thursday is difficult for me because of a client meeting.",
            "audio": "/eiken/audio/el-p1-41-t2.mp3"
          },
          {
            "speaker": "W",
            "text": "Then take the Tuesday session. Please also read the online manual before you attend, as the trainer will not explain the basics.",
            "audio": "/eiken/audio/el-p1-41-t3.mp3"
          },
          {
            "speaker": "M",
            "text": "Understood. I’ll register for the Tuesday morning session today.",
            "audio": "/eiken/audio/el-p1-41-t4.mp3"
          }
        ],
        "question": "What will the man do on Tuesday morning?",
        "options": [
          "Meet a client.",
          "Read the online manual.",
          "Explain the basics to other staff members.",
          "Attend a training session."
        ],
        "answer": 3,
        "jaScript": "女：私たちの部署では来月から新しい会計ソフトを使い始めます。全スタッフが研修会のいずれかに参加する必要があります。\n男：スケジュールを見ました。火曜日の午前と木曜日の午後の回があります。木曜日は顧客との会議があるので難しいです。\n女：では火曜日の回を受けてください。講師は基本操作を説明しないので、参加前にオンラインマニュアルも読んでおいてください。\n男：承知しました。今日中に火曜日午前の回に申し込みます。",
        "explanation": "木曜日は顧客との会議があるため、男性は火曜日午前の研修に参加することになっているため、4番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-41-q.mp3"
      },
      {
        "id": "EL-P1-42",
        "set": 5,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "Hello, this is the Hotel Seaside. How may I help you?",
            "audio": "/eiken/audio/el-p1-42-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "Hello. I have a reservation for this Friday. Your check-in time is three o’clock, but my flight arrives at ten in the morning. Could I check in earlier?",
            "audio": "/eiken/audio/el-p1-42-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "Early check-in from noon is available for an additional fee of two thousand yen. Before noon, I’m afraid the rooms are still being cleaned.",
            "audio": "/eiken/audio/el-p1-42-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "Noon is fine. Please add the early check-in to my reservation.",
            "audio": "/eiken/audio/el-p1-42-t4.mp3"
          }
        ],
        "question": "What does the woman decide to do?",
        "options": [
          "Pay an extra fee to check in at noon.",
          "Change her flight to the afternoon.",
          "Cancel her reservation.",
          "Wait at the airport until three o’clock."
        ],
        "answer": 0,
        "jaScript": "男：もしもし、ホテル・シーサイドです。どのようなご用件でしょうか？\n女：もしもし。今週の金曜日に予約をしています。チェックインは3時ですが、私の飛行機は午前10時に着くのです。もっと早くチェックインできますか？\n男：正午からの早期チェックインは、追加料金2,000円でご利用いただけます。正午より前は、あいにくお部屋の清掃中です。\n女：正午で大丈夫です。予約に早期チェックインを追加してください。",
        "explanation": "女性は追加料金を払って正午に早期チェックインすることを受け入れているため、1番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-42-q.mp3"
      },
      {
        "id": "EL-P1-43",
        "set": 5,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "I’ve been comparing the two cars. The new one is reliable, but it’s nearly twice the price of the used one.",
            "audio": "/eiken/audio/el-p1-43-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "The used car is only three years old, and it has been driven less than twenty thousand kilometers. It seems to be in good condition.",
            "audio": "/eiken/audio/el-p1-43-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "I was worried about repair costs, but the dealer offers a two-year warranty on it.",
            "audio": "/eiken/audio/el-p1-43-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "Then let’s go with the used one. We can use the money we save for our trip next year.",
            "audio": "/eiken/audio/el-p1-43-t4.mp3"
          }
        ],
        "question": "Why do the speakers choose the used car?",
        "options": [
          "Because it is newer than the other car.",
          "Because it comes with a free trip.",
          "Because it is cheaper and in good condition.",
          "Because the dealer recommended it strongly."
        ],
        "answer": 2,
        "jaScript": "男：2台の車を比べてみたよ。新車は信頼できるけど、中古車のほぼ2倍の値段だね。\n女：中古車はまだ3年しか経っていないし、走行距離も2万キロ未満だよ。状態は良さそうだね。\n男：修理代が心配だったけど、販売店が2年間の保証を付けてくれるそうだ。\n女：じゃあ、中古車にしよう。浮いたお金は来年の旅行に使えるね。",
        "explanation": "中古車は新車のほぼ半額で状態も良く、二人はそれを選んでいるため、3番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-43-q.mp3"
      },
      {
        "id": "EL-P1-44",
        "set": 5,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "W",
            "text": "I’m interested in your Hokkaido tour. I see you have tours in January and February. Which do you recommend?",
            "audio": "/eiken/audio/el-p1-44-t1.mp3"
          },
          {
            "speaker": "M",
            "text": "January is cheaper, but it is extremely cold. February costs a little more, but you can enjoy the Sapporo Snow Festival during the tour.",
            "audio": "/eiken/audio/el-p1-44-t2.mp3"
          },
          {
            "speaker": "W",
            "text": "The snow festival is exactly what I want to see. I’ll take the February tour, then.",
            "audio": "/eiken/audio/el-p1-44-t3.mp3"
          },
          {
            "speaker": "M",
            "text": "Good choice. The February tour is popular, so I suggest booking by the end of this week.",
            "audio": "/eiken/audio/el-p1-44-t4.mp3"
          }
        ],
        "question": "Why does the woman choose the February tour?",
        "options": [
          "Because it is the cheapest tour.",
          "Because she wants to see the snow festival.",
          "Because the January tours are fully booked.",
          "Because the weather in February is warmer."
        ],
        "answer": 1,
        "jaScript": "女：御社の北海道ツアーに興味があります。1月と2月のツアーがありますが、どちらがおすすめですか？\n男：1月の方がお安いですが、非常に寒いです。2月は少し高くなりますが、ツアー中にさっぽろ雪まつりを楽しめます。\n女：雪まつりこそ私が見たいものです。では、2月のツアーにします。\n男：良い選択ですね。2月のツアーは人気ですので、今週末までの予約をおすすめします。",
        "explanation": "女性はさっぽろ雪まつりを見るために2月のツアーを選んでいるため、2番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-44-q.mp3"
      },
      {
        "id": "EL-P1-45",
        "set": 5,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "Excuse me, Ms. Hayashi. I’d like to ask about working from home. My train commute takes almost two hours each way, and it’s been affecting my sleep.",
            "audio": "/eiken/audio/el-p1-45-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "I understand. Company policy allows remote work up to two days a week, but your team has a lot of client meetings.",
            "audio": "/eiken/audio/el-p1-45-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "Most of my meetings are online already. I could come to the office whenever a client visits.",
            "audio": "/eiken/audio/el-p1-45-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "All right. Let’s try it for one month — two days a week from home — and review the results together afterward.",
            "audio": "/eiken/audio/el-p1-45-t4.mp3"
          }
        ],
        "question": "What does the manager agree to?",
        "options": [
          "Let the man try working from home two days a week for a month.",
          "Move the man’s desk to another office.",
          "Change the man’s working hours permanently.",
          "Give the man a day off every week."
        ],
        "answer": 0,
        "jaScript": "男：すみません、林さん。在宅勤務について相談したいのですが。電車通勤に片道ほぼ2時間かかり、睡眠にも影響が出ています。\n女：わかります。会社の方針では週2日まで在宅勤務が認められていますが、あなたのチームは顧客との会議が多いですからね。\n男：私の会議のほとんどはすでにオンラインです。顧客が来社するときはいつでも出社します。\n女：わかりました。では1か月間、週2日の在宅勤務を試してみて、その後で一緒に結果を見直しましょう。",
        "explanation": "上司が、週2日の在宅勤務を1か月間試し、その後結果を見直すことに同意しているため、1番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-45-q.mp3"
      },
      {
        "id": "EL-P1-46",
        "set": 5,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "W",
            "text": "For our hiking trip next month, I found two courses on Mount Rokko. The advanced course takes six hours, and the beginner course takes three.",
            "audio": "/eiken/audio/el-p1-46-t1.mp3"
          },
          {
            "speaker": "M",
            "text": "Six hours sounds tough for us. We’ve never climbed a mountain together before.",
            "audio": "/eiken/audio/el-p1-46-t2.mp3"
          },
          {
            "speaker": "W",
            "text": "There’s another idea. We can take the cable car halfway up and walk the rest of the way. That way we can enjoy the view without getting too tired.",
            "audio": "/eiken/audio/el-p1-46-t3.mp3"
          },
          {
            "speaker": "M",
            "text": "That sounds perfect. Let’s take the cable car and walk from the middle station.",
            "audio": "/eiken/audio/el-p1-46-t4.mp3"
          }
        ],
        "question": "How will the speakers go up the mountain?",
        "options": [
          "They will walk the advanced course.",
          "They will take a bus to the top.",
          "They will climb from the bottom on the beginner course.",
          "They will ride the cable car halfway and then walk."
        ],
        "answer": 3,
        "jaScript": "女：来月のハイキング旅行のために、六甲山の2つのコースを見つけたよ。上級コースは6時間、初心者コースは3時間かかるよ。\n男：6時間は私たちにはきつそうだね。一緒に山に登るのは初めてだし。\n女：もう一つ案があるよ。ケーブルカーで中腹まで行って、残りを歩くことができるよ。そうすれば、疲れすぎずに景色を楽しめるよ。\n男：それは完璧だね。ケーブルカーに乗って、中間の駅から歩こう。",
        "explanation": "二人はケーブルカーで中腹まで行き、そこから歩くことに決めているため、4番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-46-q.mp3"
      },
      {
        "id": "EL-P1-47",
        "set": 5,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "M",
            "text": "In the middle of large cities, vegetables are now being grown inside buildings. This method, called vertical farming, grows plants on stacked shelves under LED lights instead of sunlight. Because the temperature and water are carefully controlled, vegetables grow quickly and can be harvested throughout the year, whatever the weather outside. Vertical farms also use far less water than traditional farming and need no chemicals to protect plants from insects. However, the electricity for the lights is expensive, so the vegetables often cost more than those grown in open fields.",
            "audio": "/eiken/audio/el-p1-47-t1.mp3"
          }
        ],
        "question": "What is one advantage of vertical farming?",
        "options": [
          "It makes vegetables much cheaper.",
          "Vegetables can be harvested all year round.",
          "It does not require any electricity.",
          "It produces larger vegetables than fields."
        ],
        "answer": 1,
        "jaScript": "大都市の真ん中で、今や野菜が建物の中で栽培されています。垂直農法と呼ばれるこの方法では、植物は太陽光の代わりにLEDライトの下で、積み重ねられた棚の上で育ちます。温度と水が丁寧に管理されるため、野菜は速く育ち、屋外の天候がどうであれ、一年を通して収穫できます。垂直農場は従来の農業よりはるかに少ない水しか使わず、虫から植物を守る化学薬品も必要ありません。しかし、照明の電気代が高くつくため、野菜は畑で育ったものより高くなることが多いのです。",
        "explanation": "温度と水が管理されるため、屋外の天候にかかわらず一年中収穫できると本文にあるため、2番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-47-q.mp3"
      },
      {
        "id": "EL-P1-48",
        "set": 5,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "W",
            "text": "Spending time in a forest, known in Japan as shinrin-yoku or “forest bathing,” has attracted attention from medical researchers. In several studies, people who walked slowly through forests showed lower blood pressure and reduced levels of stress hormones than people who walked in cities. Natural sounds, such as birdsong and running water, and the scent of trees are believed to contribute to these effects. Some companies now include forest trips in their health programs for employees. Researchers caution, however, that forest bathing is not a replacement for proper medical treatment.",
            "audio": "/eiken/audio/el-p1-48-t1.mp3"
          }
        ],
        "question": "According to the studies mentioned, what effect can walking in forests have?",
        "options": [
          "It raises people’s blood pressure.",
          "It helps people memorize information.",
          "It can lower stress hormone levels.",
          "It cures serious illnesses."
        ],
        "answer": 2,
        "jaScript": "日本では森林浴として知られる、森の中で時間を過ごすことが、医学研究者の注目を集めています。いくつかの研究では、森の中をゆっくり歩いた人は、都市を歩いた人よりも血圧が低く、ストレスホルモンの値も低下していました。鳥のさえずりや水の流れる音といった自然の音や、木々の香りが、こうした効果に寄与していると考えられています。今では、従業員向けの健康プログラムに森林への小旅行を取り入れる企業もあります。ただし研究者は、森林浴は適切な医療の代わりにはならないと注意を促しています。",
        "explanation": "森を歩いた人は都市を歩いた人よりストレスホルモンの値が低かったと研究結果が述べられているため、3番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-48-q.mp3"
      },
      {
        "id": "EL-P1-49",
        "set": 5,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "M",
            "text": "The slow food movement began in Italy in 1986, when a fast-food restaurant was about to open near a famous square in Rome. A journalist named Carlo Petrini believed that food should be enjoyed slowly, using local ingredients and traditional recipes. His idea spread, and slow food groups were formed in many countries. Supporters argue that fast food culture weakens local food traditions and encourages people to eat without thinking. The movement also promotes protecting rare local foods and supporting small farmers who produce them. Today, the movement has members in more than one hundred sixty countries around the world.",
            "audio": "/eiken/audio/el-p1-49-t1.mp3"
          }
        ],
        "question": "Where did the slow food movement begin?",
        "options": [
          "In Italy.",
          "In France.",
          "In the United States.",
          "In Japan."
        ],
        "answer": 0,
        "jaScript": "スローフード運動は1986年、ローマの有名な広場の近くにファストフード店が開店しようとしたときに、イタリアで始まりました。カルロ・ペトリーニというジャーナリストは、食事は地元の食材と伝統的なレシピを使ってゆっくり楽しむべきだと考えました。彼の考えは広がり、多くの国にスローフードの団体ができました。支持者たちは、ファストフード文化が地域の食の伝統を弱め、人々が何も考えずに食べることを促すと主張します。この運動はまた、珍しい地元の食品を守り、それらを作る小規模な農家を支援することも推進しています。今日、この運動には世界160か国以上の会員がいます。",
        "explanation": "スローフード運動は1986年にイタリアで始まったと本文冒頭にあるため、1番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-49-q.mp3"
      },
      {
        "id": "EL-P1-50",
        "set": 5,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "W",
            "text": "Researchers have identified several regions of the world where people live unusually long and healthy lives. These places, sometimes called “blue zones,” include Okinawa in Japan, Sardinia in Italy, and a peninsula in Costa Rica. Studies suggest that the residents share certain habits. They eat mostly vegetables and beans, stay physically active through daily work rather than formal exercise, and maintain strong connections with family and neighbors. Scientists believe that no single factor explains their long lives; rather, it is the combination of diet, movement, and social ties. Their example has attracted worldwide attention.",
            "audio": "/eiken/audio/el-p1-50-t1.mp3"
          }
        ],
        "question": "What do the residents of blue zones have in common?",
        "options": [
          "They all work as farmers.",
          "They exercise at gyms every day.",
          "They eat mostly meat and fish.",
          "They have strong social connections."
        ],
        "answer": 3,
        "jaScript": "研究者たちは、人々が並外れて長く健康に暮らす世界のいくつかの地域を特定しています。「ブルーゾーン」と呼ばれることもあるこれらの場所には、日本の沖縄、イタリアのサルデーニャ、コスタリカのある半島が含まれます。研究によれば、住民には共通する習慣があります。彼らは主に野菜と豆類を食べ、形式的な運動ではなく日常の仕事を通して身体を活発に動かし続け、家族や隣人との強いつながりを保っています。科学者たちは、彼らの長寿を説明する単一の要因はなく、食事・運動・社会的なつながりの組み合わせによるものだと考えています。その実例は世界中の注目を集めています。",
        "explanation": "ブルーゾーンの住民は家族や隣人との強いつながりを保っていることが共通点として本文に挙げられているため、4番が正解です。",
        "questionAudio": "/eiken/audio/el-p1-50-q.mp3"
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
      },
      {
        "id": "EL-G2-21",
        "set": 3,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "W",
            "text": "Dad, I got a message from my teacher. We have to meet at the station at seven thirty tomorrow, not eight, because the train schedule changed.",
            "audio": "/eiken/audio/el-g2-21-t1.mp3"
          },
          {
            "speaker": "M",
            "text": "Oh, that’s earlier than we planned. Then you’ll have to leave home by six forty-five to get there on time.",
            "audio": "/eiken/audio/el-g2-21-t2.mp3"
          },
          {
            "speaker": "W",
            "text": "Six forty-five? I thought leaving at seven would be fine. The station is only twenty minutes away by bus.",
            "audio": "/eiken/audio/el-g2-21-t3.mp3"
          },
          {
            "speaker": "M",
            "text": "The first bus is often crowded, so leaving at six forty-five is safer. I’ll make breakfast a little earlier for you.",
            "audio": "/eiken/audio/el-g2-21-t4.mp3"
          }
        ],
        "question": "What time will the girl leave home tomorrow?",
        "options": [
          "At seven thirty.",
          "At eight o’clock.",
          "At six forty-five.",
          "At seven o’clock."
        ],
        "answer": 2,
        "jaScript": "女：お父さん、先生から連絡があったよ。電車の時刻が変わったから、明日は8時じゃなくて7時30分に駅に集合しなきゃいけないの。\n男：おや、それは予定より早いな。じゃあ、間に合うように6時45分までに家を出なきゃいけないね。\n女：6時45分？7時に出れば大丈夫だと思ってた。駅まではバスで20分しかかからないよ。\n男：最初のバスは混んでいることが多いから、6時45分に出る方が安全だよ。朝ごはんを少し早めに作るからね。",
        "explanation": "父親が「leave home by six forty-five」と言い、混雑を理由に6時45分に出る方が安全だと決めているため。",
        "questionAudio": "/eiken/audio/el-g2-21-q.mp3"
      },
      {
        "id": "EL-G2-22",
        "set": 3,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "Hello, this is Ken Sato. I have a dental appointment this Saturday at two, but I have a piano recital that day. Could I change it?",
            "audio": "/eiken/audio/el-g2-22-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "Of course. We have an opening this Sunday at ten in the morning, or next Wednesday at four in the afternoon. Which is better for you?",
            "audio": "/eiken/audio/el-g2-22-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "Sunday morning is perfect. My recital is only on Saturday, so I’ll come on Sunday at ten.",
            "audio": "/eiken/audio/el-g2-22-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "All right, Mr. Sato. Your new appointment is this Sunday at ten. Please bring your health insurance card with you.",
            "audio": "/eiken/audio/el-g2-22-t4.mp3"
          }
        ],
        "question": "When is the boy’s new appointment?",
        "options": [
          "This Sunday at ten in the morning.",
          "This Saturday at two in the afternoon.",
          "Next Wednesday at four in the afternoon.",
          "Next Sunday at ten in the morning."
        ],
        "answer": 0,
        "jaScript": "男：こんにちは、佐藤健です。今週の土曜日の2時に歯医者の予約があるのですが、その日はピアノの発表会があるんです。変更できますか？\n女：もちろんです。今週の日曜日の午前10時か、来週の水曜日の午後4時に空きがあります。どちらがよろしいですか？\n男：日曜日の午前がぴったりです。発表会は土曜日だけなので、日曜日の10時に来ます。\n女：かしこまりました、佐藤さん。新しいご予約は今週の日曜日の10時です。健康保険証をお持ちください。",
        "explanation": "受付の女性が「Your new appointment is this Sunday at ten」と確認しているため。",
        "questionAudio": "/eiken/audio/el-g2-22-q.mp3"
      },
      {
        "id": "EL-G2-23",
        "set": 3,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "W",
            "text": "I still haven’t bought a birthday present for my mother. Flowers are beautiful, but they only last about a week.",
            "audio": "/eiken/audio/el-g2-23-t1.mp3"
          },
          {
            "speaker": "M",
            "text": "What about a box of chocolates? Your mother likes sweet things, doesn’t she?",
            "audio": "/eiken/audio/el-g2-23-t2.mp3"
          },
          {
            "speaker": "W",
            "text": "She does, but she’s trying not to eat too much sugar now. How about this light blue scarf? She can use it every day.",
            "audio": "/eiken/audio/el-g2-23-t3.mp3"
          },
          {
            "speaker": "M",
            "text": "That’s a good idea. It’s practical, and the color will look nice on her. Let’s get the scarf.",
            "audio": "/eiken/audio/el-g2-23-t4.mp3"
          }
        ],
        "question": "Why do they decide to buy a scarf for the woman’s mother?",
        "options": [
          "Because flowers are too expensive for them.",
          "Because her mother loves sweet things.",
          "Because her mother asked for a scarf.",
          "Because she can use it every day."
        ],
        "answer": 3,
        "jaScript": "女：お母さんの誕生日プレゼントをまだ買っていないの。花はきれいだけど、1週間くらいしかもたないし。\n男：チョコレート1箱はどう？お母さんは甘いものが好きだよね？\n女：好きだけど、今は砂糖をあまり取らないようにしているの。この水色のスカーフはどう？毎日使えるよ。\n男：いい考えだね。実用的だし、その色はお母さんによく似合うと思う。スカーフにしよう。",
        "explanation": "女性がスカーフについて「She can use it every day」と実用性を理由に挙げ、男性も同意しているため。",
        "questionAudio": "/eiken/audio/el-g2-23-q.mp3"
      },
      {
        "id": "EL-G2-24",
        "set": 3,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "Excuse me, I’m a new student and I’d like to join the brass band. Do I have to buy my own trumpet?",
            "audio": "/eiken/audio/el-g2-24-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "Not at all. The school lends instruments to new members, so you can rent one for free during your first year.",
            "audio": "/eiken/audio/el-g2-24-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "That’s great. I was worried because a new trumpet is very expensive. I’ll rent one from the school, then.",
            "audio": "/eiken/audio/el-g2-24-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "Good. Come to the music room after school on Monday, and our teacher will help you choose an instrument.",
            "audio": "/eiken/audio/el-g2-24-t4.mp3"
          }
        ],
        "question": "What will the boy do to get an instrument?",
        "options": [
          "Buy a new trumpet himself.",
          "Rent an instrument from the school.",
          "Borrow an instrument from a friend.",
          "Join a different club instead."
        ],
        "answer": 1,
        "jaScript": "男：すみません、新入生で吹奏楽部に入りたいのですが、自分のトランペットを買わなければいけませんか？\n女：まったくそんなことはないよ。学校は新入部員に楽器を貸していて、1年生の間は無料で借りられるの。\n男：それはよかったです。新しいトランペットはとても高いので心配していました。じゃあ、学校から借ります。\n女：いいよ。月曜日の放課後に音楽室に来てね。先生が楽器を選ぶのを手伝ってくれるから。",
        "explanation": "先輩が学校から借りられると説明し、少年も「I’ll rent one from the school」と答えているため。",
        "questionAudio": "/eiken/audio/el-g2-24-q.mp3"
      },
      {
        "id": "EL-G2-25",
        "set": 3,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "W",
            "text": "Did you see the weather forecast? It’s changed, and it’s going to rain all day on Sunday, so we can’t have our picnic in the park.",
            "audio": "/eiken/audio/el-g2-25-t1.mp3"
          },
          {
            "speaker": "M",
            "text": "Oh no, I’ve already bought food for sandwiches. Should we postpone the picnic to next weekend?",
            "audio": "/eiken/audio/el-g2-25-t2.mp3"
          },
          {
            "speaker": "W",
            "text": "My cousin works on weekends next month, so postponing is difficult. Let’s book a room at the community center and have the picnic indoors.",
            "audio": "/eiken/audio/el-g2-25-t3.mp3"
          },
          {
            "speaker": "M",
            "text": "That sounds good. I’ll call the community center today and ask if a room is available for Sunday.",
            "audio": "/eiken/audio/el-g2-25-t4.mp3"
          }
        ],
        "question": "What do the friends decide to do about the picnic?",
        "options": [
          "Have it in the park as planned.",
          "Postpone it to next weekend.",
          "Hold it indoors at the community center.",
          "Cancel it completely."
        ],
        "answer": 2,
        "jaScript": "女：天気予報見た？変わっていて、日曜日は一日中雨になるみたいだから、公園でピクニックはできないよ。\n男：ええ、もうサンドイッチの材料を買っちゃったよ。ピクニックを来週末に延期する？\n女：いとこは来月は週末に仕事があるから、延期は難しいの。公民館の部屋を予約して、室内でピクニックをしよう。\n男：いいね。今日公民館に電話して、日曜日に部屋が空いているか聞いてみるよ。",
        "explanation": "女性が「book a room at the community center and have the picnic indoors」と提案し、男性も同意しているため。",
        "questionAudio": "/eiken/audio/el-g2-25-q.mp3"
      },
      {
        "id": "EL-G2-26",
        "set": 3,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "Thank you for meeting me today. I’d like to work here after school and on weekends if possible.",
            "audio": "/eiken/audio/el-g2-26-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "We need staff for the evening shift, from five to nine. You could work three days a week to start. Does that sound okay?",
            "audio": "/eiken/audio/el-g2-26-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "Yes, that’s fine. My school finishes at four, so I can arrive here by five.",
            "audio": "/eiken/audio/el-g2-26-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "Good. Next time you come, please bring the permission form from your school. We can’t start your training without it.",
            "audio": "/eiken/audio/el-g2-26-t4.mp3"
          }
        ],
        "question": "What must the boy bring next time?",
        "options": [
          "The permission form from his school.",
          "His school uniform.",
          "A letter from his parents.",
          "His lunch box for the shift."
        ],
        "answer": 0,
        "jaScript": "男：今日は面接していただきありがとうございます。できれば放課後と週末にここで働きたいです。\n女：夕方のシフト、5時から9時までのスタッフが必要です。最初は週3日働けますよ。それで大丈夫ですか？\n男：はい、大丈夫です。学校は4時に終わるので、5時までにはここに着けます。\n女：よかった。次に来るときは、学校の許可証を持ってきてください。それがないと研修を始められません。",
        "explanation": "店長が「please bring the permission form from your school」と言い、それなしでは研修を始められないと説明しているため。",
        "questionAudio": "/eiken/audio/el-g2-26-q.mp3"
      },
      {
        "answer": 1,
        "explanation": "ワッグルダンスが花の方向と距離を伝えることが本文で説明されているため、2番が正解です。",
        "id": "EL-G2-27",
        "jaScript": "ミツバチが良い花の群れを見つけると、巣に戻り、巣板の上で特別なダンスをします。ワッグルダンスと呼ばれるこの動きは、花の方向と距離の両方を他のミツバチに伝えます。ミツバチは8の字の形に動き、まっすぐな部分の角度が太陽と比較した方向を示します。体を揺らす時間の長さは、花がどれほど遠くにあるかを示します。他のミツバチはこのダンスを注意深く見ることで、たとえ数キロメートル離れていても、食料のある場所へまっすぐ飛んでいくことができます。",
        "options": [
          "By leaving a sweet smell on the flowers they find.",
          "By performing a dance that shows direction and distance.",
          "By making louder sounds when the food is far away.",
          "By leading a small group of bees to the flowers one by one."
        ],
        "part": "Part 2",
        "partLabel": "パッセージ",
        "question": "How do honeybees share the location of flowers?",
        "questionAudio": "/eiken/audio/el-g2-27-q.mp3",
        "set": 3,
        "turns": [
          {
            "audio": "/eiken/audio/el-g2-27-t1.mp3",
            "speaker": "W",
            "text": "When a honeybee finds a good patch of flowers, it returns to the hive and performs a special dance on the honeycomb. This movement, called the waggle dance, tells the other bees both the direction and the distance of the flowers. The bee moves in a figure-eight pattern, and the angle of the straight part shows the direction compared with the sun. The length of time it waggles shows how far away the flowers are. By watching this dance carefully, the other bees can fly straight to the food source, even if it is several kilometers away."
          }
        ]
      },
      {
        "answer": 3,
        "explanation": "正式な訓練では縁石で止まることや気を散らすものを無視することを学ぶと述べられているため、4番が正解です。",
        "id": "EL-G2-28",
        "jaScript": "盲導犬は目の不自由な人が安全に移動するのを助けますが、仕事を始める前に長い訓練が必要です。子犬の頃は約1年間ボランティアの家庭で暮らし、そこで基本的なマナーを教わり、バスや店、にぎやかな通りを経験します。その後、犬たちは専門の訓練士による正式な訓練を始めます。そこでは、縁石で止まること、障害物を避けて歩くこと、他の動物や自分を呼ぶ人などの気を散らすものを無視することといった技能を学びます。すべてのテストに合格した犬だけが目の不自由なパートナーと組になり、そのペアはその後数週間一緒に訓練します。",
        "options": [
          "How to live quietly with volunteer families.",
          "How to choose their blind partner by themselves.",
          "How to find food for their partner in busy streets.",
          "How to stop at curbs and ignore distractions."
        ],
        "part": "Part 2",
        "partLabel": "パッセージ",
        "question": "What do guide dogs learn during their formal training?",
        "questionAudio": "/eiken/audio/el-g2-28-q.mp3",
        "set": 3,
        "turns": [
          {
            "audio": "/eiken/audio/el-g2-28-t1.mp3",
            "speaker": "M",
            "text": "Guide dogs help blind people move around safely, but they need long training before they can start work. As puppies, they live for about a year with volunteer families, who teach them basic manners and let them experience buses, shops, and busy streets. After that, the dogs begin formal training with professional instructors. There, they learn skills such as stopping at curbs, walking around obstacles, and ignoring distractions like other animals or people calling them. Only dogs that pass all the tests are matched with a blind partner, and the pair then trains together for several weeks."
          }
        ]
      },
      {
        "answer": 0,
        "explanation": "プールは6月22日月曜日の午前9時に再開すると案内されているため、1番が正解です。",
        "id": "EL-G2-29",
        "jaScript": "グリーンフィールド・コミュニティ・プールをご利用いただきありがとうございます。プールは清掃と更衣室の修理のため、6月8日月曜日から6月21日日曜日までの2週間、休業することをお知らせします。この期間中、水泳レッスンは中止にはなりません。代わりに、すべてのレッスンはバスで約10分のリバーサイド・プールで行われます。会員はこの変更に追加料金を支払う必要はありません。さらに、すべての会員のパスは無料で1か月延長されます。プールは6月22日月曜日、通常通り午前9時に再開します。",
        "options": [
          "On Monday, June 22.",
          "On Sunday, June 21.",
          "On Monday, June 8.",
          "On Tuesday, June 23."
        ],
        "part": "Part 2",
        "partLabel": "パッセージ",
        "question": "When will Greenfield Community Pool reopen?",
        "questionAudio": "/eiken/audio/el-g2-29-q.mp3",
        "set": 3,
        "turns": [
          {
            "audio": "/eiken/audio/el-g2-29-t1.mp3",
            "speaker": "W",
            "text": "Thank you for visiting Greenfield Community Pool. We would like to announce that the pool will be closed for two weeks, from Monday, June eighth, until Sunday, June twenty-first, for cleaning and repairs to the changing rooms. During this time, swimming lessons will not be cancelled. Instead, all lessons will be held at Riverside Pool, about ten minutes away by bus. Members do not need to pay extra for this change. In addition, every member’s pass will be extended by one month at no cost. The pool will reopen on Monday, June twenty-second, at the usual time of nine in the morning."
          }
        ]
      },
      {
        "answer": 2,
        "explanation": "兵士がマラトンからアテネへ勝利の知らせを運んで走った伝説が名前の由来であるため、3番が正解です。",
        "id": "EL-G2-30",
        "jaScript": "マラソンは約42キロメートルの長距離走のレースで、その名前はギリシャのある場所に由来します。有名な伝説によると、フェイディピデスという名のギリシャの兵士が、戦いの勝利の知らせを伝えるため、マラトンの町からアテネまでずっと走りました。彼はメッセージを伝えた後、疲れ果てて倒れて死んだと言われています。最初の近代オリンピックのマラソンは、この話をたたえて1896年に開催されました。その後、公式の距離は42.195キロメートルに定められ、これが今日世界中のレースで使われる標準となっています。",
        "options": [
          "Because it was first held in Athens in 1896.",
          "Because the word means “forty-two kilometers” in Greek.",
          "Because a soldier ran from Marathon to Athens with news of a victory.",
          "Because Pheidippides won the first Olympic running race."
        ],
        "part": "Part 2",
        "partLabel": "パッセージ",
        "question": "Why is the long race called a marathon?",
        "questionAudio": "/eiken/audio/el-g2-30-q.mp3",
        "set": 3,
        "turns": [
          {
            "audio": "/eiken/audio/el-g2-30-t1.mp3",
            "speaker": "M",
            "text": "The marathon is a long running race of about forty-two kilometers, and its name comes from a place in Greece. According to a famous legend, a Greek soldier named Pheidippides ran all the way from the town of Marathon to Athens to bring news of a victory in battle. After delivering his message, he is said to have fallen down and died from exhaustion. The first modern Olympic marathon was held in eighteen ninety-six to honor this story. Later, the official distance was set at forty-two point one nine five kilometers, which is the standard used in races around the world today."
          }
        ]
      },
      {
        "id": "EL-G2-31",
        "set": 4,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "Hello. I borrowed a book from the library two weeks ago, and I have to return it today. But I have soccer practice after school, so I can’t go.",
            "audio": "/eiken/audio/el-g2-31-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "I see. If you use the library’s website, you can renew the book one time. Then you can keep it for two more weeks.",
            "audio": "/eiken/audio/el-g2-31-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "Really? I didn’t know that. Can I do it with my smartphone?",
            "audio": "/eiken/audio/el-g2-31-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "Yes. Just log in with your library card number. But please remember, you can only renew it once.",
            "audio": "/eiken/audio/el-g2-31-t4.mp3"
          }
        ],
        "question": "What will the boy do today?",
        "options": [
          "Go to the library after soccer practice.",
          "Renew the book on the library’s website.",
          "Ask his friend to return the book.",
          "Buy a copy of the book."
        ],
        "answer": 1,
        "jaScript": "男：こんにちは。本を2週間前に図書館で借りたのですが、今日返さなければなりません。でも放課後にサッカーの練習があるので、行けないんです。\n女：そうですか。図書館のウェブサイトを使えば、本を1回だけ延長できますよ。そうすれば、さらに2週間借りられます。\n男：本当ですか？知りませんでした。スマートフォンでもできますか？\n女：はい。図書館カードの番号でログインするだけです。ただし、延長できるのは1回だけですので、覚えておいてください。",
        "explanation": "司書がウェブサイトで1回だけ延長できると説明し、少年はスマホで手続きできる流れになっているため、2番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-31-q.mp3"
      },
      {
        "id": "EL-G2-32",
        "set": 4,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "W",
            "text": "Excuse me. I’m looking for running shoes. I usually wear size twenty-four, but these feel a little small.",
            "audio": "/eiken/audio/el-g2-32-t1.mp3"
          },
          {
            "speaker": "M",
            "text": "Then let’s try size twenty-five. We have that size in black and in blue. Please wait a moment.",
            "audio": "/eiken/audio/el-g2-32-t2.mp3"
          },
          {
            "speaker": "W",
            "text": "Thank you. The blue ones look nice. Oh, this size feels much better than the smaller one. I’ll take the blue ones in this size.",
            "audio": "/eiken/audio/el-g2-32-t3.mp3"
          },
          {
            "speaker": "M",
            "text": "Thank you very much. Please pay at the counter over there. We are also giving a free pair of socks to shoe buyers today.",
            "audio": "/eiken/audio/el-g2-32-t4.mp3"
          }
        ],
        "question": "Which shoes will the girl buy?",
        "options": [
          "The black ones in size twenty-four.",
          "The black ones in size twenty-five.",
          "The blue ones in size twenty-five.",
          "The blue ones in size twenty-four."
        ],
        "answer": 2,
        "jaScript": "女：すみません。ランニングシューズを探しています。いつもは24センチを履くのですが、これは少し小さい気がします。\n男：では、25センチを試してみましょう。そのサイズには黒と青があります。少々お待ちください。\n女：ありがとうございます。青いのが素敵ですね。あ、このサイズは小さい方よりずっと履き心地がいいです。この青いのをこのサイズでいただきます。\n男：ありがとうございます。お支払いはあちらのカウンターでお願いいたします。本日は靴をお買い上げの方に靴下を1足無料で差し上げています。",
        "explanation": "女性は25センチの青いシューズを気に入り、それを買うと決めているため、3番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-32-q.mp3"
      },
      {
        "id": "EL-G2-33",
        "set": 4,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "We have to finish the poster for the school festival by Friday. Can you draw the picture for it?",
            "audio": "/eiken/audio/el-g2-33-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "Sure, I like drawing. But I’m busy on weekdays. I can paint it at home this Saturday.",
            "audio": "/eiken/audio/el-g2-33-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "That’s fine. Then I’ll write the words for the poster tonight. Our class play starts at ten, right?",
            "audio": "/eiken/audio/el-g2-33-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "Yes, at ten in the gym. Please write the time and place in big letters so everyone can see them.",
            "audio": "/eiken/audio/el-g2-33-t4.mp3"
          }
        ],
        "question": "What will the girl do this Saturday?",
        "options": [
          "Paint the picture for the poster.",
          "Write the words for the poster.",
          "Practice the class play in the gym.",
          "Buy paints at the store."
        ],
        "answer": 0,
        "jaScript": "男：学校祭のポスターを金曜日までに仕上げなきゃいけないんだ。絵を描いてくれる？\n女：いいよ、絵を描くのは好きだから。でも平日は忙しいの。土曜日に家で描くことができるよ。\n男：それで大丈夫。じゃあ、僕は今夜ポスターの文字を書くよ。クラスの劇は10時からだよね？\n女：うん、体育館で10時から。みんなに見えるように、時間と場所を大きな字で書いてね。",
        "explanation": "女性は土曜日に家でポスターの絵を描くと答えているため、1番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-33-q.mp3"
      },
      {
        "id": "EL-G2-34",
        "set": 4,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "W",
            "text": "I checked the weather for this weekend. It will rain all day on Saturday at the campsite.",
            "audio": "/eiken/audio/el-g2-34-t1.mp3"
          },
          {
            "speaker": "M",
            "text": "Oh, no. We planned to leave on Saturday morning. Should we cancel the trip?",
            "audio": "/eiken/audio/el-g2-34-t2.mp3"
          },
          {
            "speaker": "W",
            "text": "The rain will stop on Saturday night, and Sunday will be sunny. Let’s leave early on Sunday morning instead.",
            "audio": "/eiken/audio/el-g2-34-t3.mp3"
          },
          {
            "speaker": "M",
            "text": "Good idea. Then we can still enjoy one full day of camping. I’ll tell the children tonight.",
            "audio": "/eiken/audio/el-g2-34-t4.mp3"
          }
        ],
        "question": "When will the family leave for the campsite?",
        "options": [
          "On Saturday morning.",
          "On Saturday night.",
          "Next weekend.",
          "Early on Sunday morning."
        ],
        "answer": 3,
        "jaScript": "女：今週末の天気を調べたわ。キャンプ場は土曜日、一日中雨みたいよ。\n男：ええ。土曜日の朝に出発する予定だったのに。旅行は中止にした方がいいかな？\n女：雨は土曜日の夜にはやんで、日曜日は晴れるみたい。代わりに日曜日の朝早く出発しましょう。\n男：いい考えだね。それならキャンプを丸一日楽しめる。今夜、子どもたちに伝えるよ。",
        "explanation": "雨のため、出発を日曜日の朝早くに変更することで二人が合意しているため、4番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-34-q.mp3"
      },
      {
        "id": "EL-G2-35",
        "set": 4,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "Hello, how can I help you today?",
            "audio": "/eiken/audio/el-g2-35-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "I’d like to send this package to my friend in Canada. How long will it take by air mail?",
            "audio": "/eiken/audio/el-g2-35-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "By air, about one week. By ship is much cheaper, but it takes about two months.",
            "audio": "/eiken/audio/el-g2-35-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "It’s a birthday present, so one week is better. I’ll send it by air, please.",
            "audio": "/eiken/audio/el-g2-35-t4.mp3"
          }
        ],
        "question": "How will the woman send the package?",
        "options": [
          "By ship, because it is cheaper.",
          "By air, because it is faster.",
          "By train, because her friend lives nearby.",
          "By air, because ships do not go to Canada."
        ],
        "answer": 1,
        "jaScript": "男：いらっしゃいませ。本日はどのようなご用件でしょうか？\n女：この荷物をカナダの友人に送りたいのですが。航空便だとどのくらいかかりますか？\n男：航空便ですと約1週間です。船便はもっと安いのですが、約2か月かかります。\n女：誕生日プレゼントなので、1週間の方がいいです。航空便でお願いします。",
        "explanation": "女性は誕生日プレゼントなので、より速い航空便を選んでいるため、2番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-35-q.mp3"
      },
      {
        "id": "EL-G2-36",
        "set": 4,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "Excuse me. My bicycle has a flat tire. Can you fix it today?",
            "audio": "/eiken/audio/el-g2-36-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "Let me see. The tire is fine, but the tube inside is broken. I need to change it to a new one.",
            "audio": "/eiken/audio/el-g2-36-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "How long will it take? I need the bicycle to go to school tomorrow.",
            "audio": "/eiken/audio/el-g2-36-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "About two hours. You can come back at five o’clock and pick it up.",
            "audio": "/eiken/audio/el-g2-36-t4.mp3"
          }
        ],
        "question": "When can the boy pick up his bicycle?",
        "options": [
          "Tomorrow morning.",
          "In two days.",
          "At five o’clock today.",
          "After school tomorrow."
        ],
        "answer": 2,
        "jaScript": "男：すみません。自転車のタイヤがパンクしてしまいました。今日直してもらえますか？\n女：見てみましょう。タイヤは大丈夫ですが、中のチューブが壊れています。新しいものに交換する必要がありますね。\n男：どのくらい時間がかかりますか？明日学校に行くのに自転車が必要なんです。\n女：2時間ほどです。5時にもう一度来ていただければ、お渡しできますよ。",
        "explanation": "修理には約2時間かかり、5時に取りに来るよう言われているため、3番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-36-q.mp3"
      },
      {
        "id": "EL-G2-37",
        "set": 4,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "W",
            "text": "Have you ever noticed that when you see someone yawn, you want to yawn, too? Yawning is still a mystery to scientists, but they have some ideas. One idea is that yawning helps cool the brain. When we are tired or bored, our brain becomes a little warmer. Taking in a lot of air through a yawn may lower its temperature and help us stay awake. Yawning also seems to be connected to feelings for others. We yawn more easily when close friends or family members yawn than when strangers do. So, a yawn may be the body’s quiet way of communicating.",
            "audio": "/eiken/audio/el-g2-37-t1.mp3"
          }
        ],
        "question": "According to the passage, how may yawning help the brain?",
        "options": [
          "By cooling it down.",
          "By making it warmer.",
          "By helping it grow bigger.",
          "By stopping it from working."
        ],
        "answer": 0,
        "jaScript": "誰かがあくびをするのを見ると、自分もあくびをしたくなることに気づいたことはありますか。あくびは今でも科学者にとって謎ですが、いくつかの考えがあります。一つは、あくびが脳を冷やすのに役立つという考えです。疲れていたり退屈していたりすると、脳は少し温かくなります。あくびでたくさんの空気を取り入れることで、脳の温度が下がり、目覚めた状態を保つのに役立つのかもしれません。あくびは他者への感情とも関係しているようです。親しい友人や家族があくびをすると、知らない人のときよりもあくびが移りやすいのです。つまり、あくびは体が静かに気持ちを伝える方法なのかもしれません。",
        "explanation": "あくびが脳の温度を下げ、目覚めた状態を保つ助けになる可能性が本文で述べられているため、1番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-37-q.mp3"
      },
      {
        "id": "EL-G2-38",
        "set": 4,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "M",
            "text": "School lunches in Japan have a long history. They first began in 1889, when a school in Yamagata gave free lunches to poor children. After World War II, lunches of bread and milk were served in many schools to improve children’s health. At that time, rice was not common in school lunches. This changed in the 1970s, when rice began to appear on lunch menus. Today, many schools also serve local foods, so students can learn about the food culture of their own area while they eat. For many students, lunch is one of the most enjoyable times of the school day.",
            "audio": "/eiken/audio/el-g2-38-t1.mp3"
          }
        ],
        "question": "What changed about school lunches in the 1970s?",
        "options": [
          "Bread and milk were served for the first time.",
          "Free lunches were given to poor children.",
          "Local foods began to be served in all schools.",
          "Rice began to appear on lunch menus."
        ],
        "answer": 3,
        "jaScript": "日本の学校給食には長い歴史があります。給食は1889年、山形のある学校が貧しい子どもたちに無料の昼食を提供したことから始まりました。第二次世界大戦後、子どもたちの健康を改善するため、多くの学校でパンと牛乳の給食が出されるようになりました。当時、給食に米が出ることは一般的ではありませんでした。これが変わったのは1970年代で、米が給食のメニューに登場し始めたのです。今日では、多くの学校が地元の食材も提供しているので、生徒は食事をしながら自分の地域の食文化を学ぶことができます。多くの生徒にとって、給食は学校生活の中で最も楽しい時間の一つです。",
        "explanation": "1970年代に米が給食のメニューに登場し始めたと本文にあるため、4番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-38-q.mp3"
      },
      {
        "id": "EL-G2-39",
        "set": 4,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "W",
            "text": "Beavers are famous for building dams in rivers, but their work helps many other animals, too. When beavers cut down trees and block a river with wood and mud, the water behind the dam becomes a quiet pond. Fish, frogs, and birds can live in and around this pond. Plants that need a lot of water also grow there. In dry seasons, the pond still holds water, so animals can come to drink. Because beavers change their environment in ways that create homes for so many living things, scientists call them “ecosystem engineers.”",
            "audio": "/eiken/audio/el-g2-39-t1.mp3"
          }
        ],
        "question": "How do beavers help other animals?",
        "options": [
          "They carry water to dry forests.",
          "Their dams create ponds where other animals can live.",
          "They protect small animals from hunters.",
          "They plant new trees along rivers."
        ],
        "answer": 1,
        "jaScript": "ビーバーは川にダムを作ることで有名ですが、その働きは他の多くの動物の役にも立っています。ビーバーが木を切り倒し、木と泥で川をせき止めると、ダムの後ろの水は静かな池になります。魚やカエル、鳥がこの池の中や周りで暮らすことができます。水をたくさん必要とする植物もそこに育ちます。乾いた季節でも池には水が残っているので、動物たちは水を飲みに来ることができます。ビーバーはこのように、多くの生き物のすみかを作る形で環境を変えるため、科学者はビーバーを「生態系のエンジニア」と呼んでいます。",
        "explanation": "ビーバーのダムが池を作り、他の動物のすみかになると本文で説明されているため、2番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-39-q.mp3"
      },
      {
        "id": "EL-G2-40",
        "set": 4,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "M",
            "text": "Many words used in Japanese every day actually came from other languages long ago. For example, the Japanese word “pan,” meaning bread, came from the Portuguese word for bread in the sixteenth century, when Portuguese traders and missionaries visited Japan. The word “tempura,” now famous around the world as a Japanese dish, is also believed to have come from Portuguese. Later, words arrived from Dutch, English, and German. The Japanese word for part-time work, “arubaito,” came from the German word “Arbeit.” Language shows us that countries have been connected for hundreds of years.",
            "audio": "/eiken/audio/el-g2-40-t1.mp3"
          }
        ],
        "question": "Where did the Japanese word “pan” come from?",
        "options": [
          "From the German language.",
          "From the Dutch language.",
          "From the Portuguese language.",
          "From the English language."
        ],
        "answer": 2,
        "jaScript": "日本語で毎日使われている言葉の多くは、実は昔、他の言語から入ってきたものです。たとえば、「パン」という日本語は、ポルトガル人の商人や宣教師が日本を訪れた16世紀に、パンを意味するポルトガル語から入ってきました。今や日本の料理として世界中で有名な「天ぷら」という言葉も、ポルトガル語から来たと考えられています。その後、オランダ語、英語、ドイツ語からも言葉が入ってきました。アルバイトという日本語は、ドイツ語の「Arbeit」から来ています。言語は、国々が何百年も前からつながってきたことを私たちに示しています。",
        "explanation": "「パン」は16世紀にポルトガル語から入ってきたと本文にあるため、3番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-40-q.mp3"
      },
      {
        "id": "EL-G2-41",
        "set": 5,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "Excuse me, Ms. Carter. I have a problem with my science homework. My plant experiment didn’t grow well, and my report isn’t finished.",
            "audio": "/eiken/audio/el-g2-41-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "I see. The report is due tomorrow, but growing plants takes time. What happened to your plant?",
            "audio": "/eiken/audio/el-g2-41-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "I forgot to water it last week. I started a new one yesterday, but it needs a few more days.",
            "audio": "/eiken/audio/el-g2-41-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "Then you may hand in your report on Monday. But next time, please tell me earlier.",
            "audio": "/eiken/audio/el-g2-41-t4.mp3"
          }
        ],
        "question": "What does the teacher allow the boy to do?",
        "options": [
          "Hand in a different report tomorrow.",
          "Give his report to her on Monday.",
          "Start the experiment again next month.",
          "Ask another student to finish his report."
        ],
        "answer": 1,
        "jaScript": "男：すみません、カーター先生。理科の宿題で困っていることがあります。植物の実験がうまく育たなくて、レポートが終わっていないんです。\n女：そうですか。レポートの締め切りは明日ですが、植物を育てるには時間がかかりますね。あなたの植物に何があったのですか？\n男：先週、水をあげるのを忘れてしまったんです。昨日新しいのを始めたのですが、あと数日必要なのです。\n女：では、レポートは月曜日に提出してもいいですよ。でも次回は、もっと早く言ってくださいね。",
        "explanation": "教師が月曜日にレポートを提出してよいと許可しているため、2番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-41-q.mp3"
      },
      {
        "id": "EL-G2-42",
        "set": 5,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "W",
            "text": "Excuse me. Could you tell me how to get to the City Museum from here?",
            "audio": "/eiken/audio/el-g2-42-t1.mp3"
          },
          {
            "speaker": "M",
            "text": "Sure. You can take the number three bus. The bus stop is across the street, next to the post office.",
            "audio": "/eiken/audio/el-g2-42-t2.mp3"
          },
          {
            "speaker": "W",
            "text": "How long does it take by bus?",
            "audio": "/eiken/audio/el-g2-42-t3.mp3"
          },
          {
            "speaker": "M",
            "text": "About fifteen minutes. The museum is the fifth stop. Walking takes about forty minutes, so the bus is better.",
            "audio": "/eiken/audio/el-g2-42-t4.mp3"
          }
        ],
        "question": "How will the woman get to the City Museum?",
        "options": [
          "She will walk for forty minutes.",
          "She will take a taxi.",
          "She will take the number three bus.",
          "She will go by train."
        ],
        "answer": 2,
        "jaScript": "女：すみません。ここから市立博物館へはどう行けばよいか教えていただけますか？\n男：はい。3番のバスに乗ることができます。バス停は通りの向かい側、郵便局の隣です。\n女：バスだとどのくらいかかりますか？\n男：15分ほどです。博物館は5つ目の停留所です。歩くと40分ほどかかるので、バスの方がいいですよ。",
        "explanation": "男性が3番のバスを勧め、女性もバスで行く流れになっているため、3番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-42-q.mp3"
      },
      {
        "id": "EL-G2-43",
        "set": 5,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "Let’s watch a movie this Sunday. The new action movie starts at two.",
            "audio": "/eiken/audio/el-g2-43-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "I checked online, but all the tickets for the two o’clock show are sold out.",
            "audio": "/eiken/audio/el-g2-43-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "That’s too bad. Is there anything else? How about the comedy at four?",
            "audio": "/eiken/audio/el-g2-43-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "That sounds good. My sister said it was very funny. Let’s buy tickets for the comedy online tonight.",
            "audio": "/eiken/audio/el-g2-43-t4.mp3"
          }
        ],
        "question": "Which movie will they watch on Sunday?",
        "options": [
          "The comedy movie at four.",
          "The action movie at two.",
          "The action movie at four.",
          "A movie at home."
        ],
        "answer": 0,
        "jaScript": "男：今度の日曜日に映画を見ようよ。新しいアクション映画は2時からだよ。\n女：オンラインで調べたけど、2時の回のチケットは全部売り切れていたよ。\n男：それは残念だね。他には何かある？4時のコメディはどう？\n女：それはよさそう。姉がとても面白かったと言っていたよ。今夜オンラインでコメディのチケットを買おう。",
        "explanation": "アクション映画のチケットが売り切れのため、二人は4時のコメディを見ることに決めているため、1番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-43-q.mp3"
      },
      {
        "id": "EL-G2-44",
        "set": 5,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "W",
            "text": "Excuse me. I have a bad cold. Can you recommend some medicine?",
            "audio": "/eiken/audio/el-g2-44-t1.mp3"
          },
          {
            "speaker": "M",
            "text": "This one works well for colds. But it may make you sleepy, so please don’t drive after taking it.",
            "audio": "/eiken/audio/el-g2-44-t2.mp3"
          },
          {
            "speaker": "W",
            "text": "I see. I was going to drive to my parents’ house this afternoon. I’ll take the train instead.",
            "audio": "/eiken/audio/el-g2-44-t3.mp3"
          },
          {
            "speaker": "M",
            "text": "That’s a good idea. Please take one tablet after each meal, and drink plenty of water.",
            "audio": "/eiken/audio/el-g2-44-t4.mp3"
          }
        ],
        "question": "Why will the woman take the train this afternoon?",
        "options": [
          "Because her car is broken.",
          "Because the drugstore is far from her house.",
          "Because the train is faster than her car.",
          "Because the medicine may make her sleepy."
        ],
        "answer": 3,
        "jaScript": "女：すみません。ひどい風邪をひいてしまいました。何か薬をおすすめしてもらえますか？\n男：この薬は風邪によく効きます。ただ、眠くなることがあるので、服用後は車の運転をしないでください。\n女：わかりました。今日の午後、実家まで車で行くつもりでした。代わりに電車で行きます。\n男：それがいいですね。毎食後に1錠飲んで、水分をたっぷり取ってください。",
        "explanation": "薬を飲むと眠くなることがあるため、女性は車ではなく電車で行くと決めているため、4番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-44-q.mp3"
      },
      {
        "id": "EL-G2-45",
        "set": 5,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "M",
            "text": "Excuse me. I think I left my umbrella on the train this morning.",
            "audio": "/eiken/audio/el-g2-45-t1.mp3"
          },
          {
            "speaker": "W",
            "text": "What does it look like? And which train were you on?",
            "audio": "/eiken/audio/el-g2-45-t2.mp3"
          },
          {
            "speaker": "M",
            "text": "It’s a dark blue umbrella. I got off the eight o’clock train from Sakura Station.",
            "audio": "/eiken/audio/el-g2-45-t3.mp3"
          },
          {
            "speaker": "W",
            "text": "Please check the lost and found office on the second floor. Items from the morning trains are taken there.",
            "audio": "/eiken/audio/el-g2-45-t4.mp3"
          }
        ],
        "question": "Where will the man look for his umbrella?",
        "options": [
          "At Sakura Station.",
          "At the lost and found office.",
          "On the eight o’clock train tomorrow.",
          "In the station shop."
        ],
        "answer": 1,
        "jaScript": "男：すみません。今朝、電車に傘を置き忘れたと思うのですが。\n女：どのような傘ですか？それと、どの電車に乗っていたのですか？\n男：濃い青色の傘です。さくら駅から来た8時の電車で降りました。\n女：2階のお忘れ物センターで確認してください。午前中の電車からの忘れ物はそこに届けられます。",
        "explanation": "駅員が2階のお忘れ物センターで確認するよう案内しているため、2番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-45-q.mp3"
      },
      {
        "id": "EL-G2-46",
        "set": 5,
        "part": "Part 1",
        "partLabel": "会話",
        "turns": [
          {
            "speaker": "W",
            "text": "Hello, this is Restaurant Sakura. How may I help you?",
            "audio": "/eiken/audio/el-g2-46-t1.mp3"
          },
          {
            "speaker": "M",
            "text": "Hello. I’d like to reserve a table for this Saturday evening. There will be six of us.",
            "audio": "/eiken/audio/el-g2-46-t2.mp3"
          },
          {
            "speaker": "W",
            "text": "Saturday at what time? We have tables at five-thirty and at eight, but seven is fully booked.",
            "audio": "/eiken/audio/el-g2-46-t3.mp3"
          },
          {
            "speaker": "M",
            "text": "Then five-thirty is fine. My name is Kato. We’ll also order a birthday cake.",
            "audio": "/eiken/audio/el-g2-46-t4.mp3"
          }
        ],
        "question": "When will the man have dinner at the restaurant?",
        "options": [
          "At seven on Saturday.",
          "At eight on Saturday.",
          "At five-thirty on Saturday.",
          "At five-thirty on Sunday."
        ],
        "answer": 2,
        "jaScript": "女：もしもし、レストランさくらです。どのようなご用件でしょうか？\n男：もしもし。今週の土曜日の夜に席を予約したいのですが。6名です。\n女：土曜日の何時でしょうか？5時30分と8時には空きがありますが、7時は満席です。\n男：では、5時30分で大丈夫です。名前はカトウです。バースデーケーキも注文します。",
        "explanation": "7時は満席で、男性は5時30分の席を選んでいるため、3番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-46-q.mp3"
      },
      {
        "id": "EL-G2-47",
        "set": 5,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "W",
            "text": "Anyone who has a cat knows that cats spend much of the day asleep. In fact, cats sleep for about fifteen hours a day. One reason is that cats are hunters by nature. In the wild, cats must catch other animals for food, and hunting uses a great deal of energy in a short time. Sleeping for long hours helps them save energy for the next hunt. Even pet cats that are given food every day keep this habit from their wild ancestors. Also, cats are most active in the early morning and evening, when their prey is active, too.",
            "audio": "/eiken/audio/el-g2-47-t1.mp3"
          }
        ],
        "question": "According to the passage, why do cats sleep for many hours?",
        "options": [
          "To save energy for hunting.",
          "Because they are usually sick.",
          "To avoid people during the day.",
          "Because they cannot see at night."
        ],
        "answer": 0,
        "jaScript": "猫を飼っている人なら誰でも知っているように、猫は一日の大半を眠って過ごします。実際、猫は1日に約15時間眠ります。その理由の一つは、猫が本来、狩りをする動物だからです。野生では、猫は食料として他の動物を捕まえなければならず、狩りには短時間に多くのエネルギーを使います。長く眠ることで、次の狩りのためにエネルギーを節約できるのです。毎日餌をもらえる飼い猫でさえ、野生の祖先からのこの習性を保っています。また、猫は獲物も活動する早朝と夕方に最も活発になります。",
        "explanation": "長時間の睡眠が、狩りのためにエネルギーを節約する助けになると本文で述べられているため、1番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-47-q.mp3"
      },
      {
        "id": "EL-G2-48",
        "set": 5,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "M",
            "text": "The Olympic torch relay is now a famous part of the Olympic Games, but it is not very old. The relay was first held at the 1936 Olympics in Berlin. A flame was lit in Olympia, Greece, the home of the ancient Games, and runners carried it to Berlin. Since then, the relay has been held at every Summer Olympics. In recent years, the flame has traveled not only by runners but also by ship, airplane, and even into space. For many people along the way, watching the flame pass is a special moment.",
            "audio": "/eiken/audio/el-g2-48-t1.mp3"
          }
        ],
        "question": "When was the Olympic torch relay first held?",
        "options": [
          "At the ancient Olympic Games.",
          "In 1896.",
          "After World War II.",
          "In 1936."
        ],
        "answer": 3,
        "jaScript": "オリンピックの聖火リレーは今やオリンピックの有名な一部ですが、それほど古いものではありません。リレーが初めて行われたのは、1936年のベルリン・オリンピックでした。古代オリンピックの故郷であるギリシャのオリンピアで火が灯され、走者たちがそれをベルリンまで運んだのです。それ以来、リレーは夏季オリンピックのたびに行われてきました。近年では、聖火は走者だけでなく、船や飛行機、さらには宇宙へも旅しました。沿道の多くの人々にとって、聖火が通り過ぎるのを見ることは特別な瞬間です。",
        "explanation": "聖火リレーは1936年のベルリン大会で初めて行われたと本文にあるため、4番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-48-q.mp3"
      },
      {
        "id": "EL-G2-49",
        "set": 5,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "W",
            "text": "Mangroves are special trees that grow along tropical coasts, with their roots in seawater. Their thick roots slow down ocean waves before the waves reach the land. Because of this, mangroves protect coastal towns from storms and high waves. Their roots also give small fish and crabs a safe place to live and grow. In addition, mangroves take in large amounts of carbon dioxide, which helps fight climate change. Sadly, many mangrove forests have been cut down to build shrimp farms and hotels, and protecting the remaining forests has become an important task.",
            "audio": "/eiken/audio/el-g2-49-t1.mp3"
          }
        ],
        "question": "How do mangroves protect coastal towns?",
        "options": [
          "They stop rain from falling on the towns.",
          "They provide wood for building houses.",
          "Their roots weaken the power of waves.",
          "They keep fish away from the coast."
        ],
        "answer": 2,
        "jaScript": "マングローブは、熱帯の海岸沿いに育ち、根を海水に浸している特別な木です。その太い根は、波が陸に到達する前に波を弱めます。このため、マングローブは沿岸の町を嵐や高波から守ります。根はまた、小さな魚やカニに安全に暮らし、育つ場所を与えます。さらに、マングローブは大量の二酸化炭素を取り込むため、気候変動への対策にも役立ちます。悲しいことに、多くのマングローブ林がエビの養殖場やホテルを建てるために伐採されてきており、残された森を守ることが重要な課題になっています。",
        "explanation": "マングローブの太い根が波の力を弱めて沿岸の町を守ると本文で説明されているため、3番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-49-q.mp3"
      },
      {
        "id": "EL-G2-50",
        "set": 5,
        "part": "Part 2",
        "partLabel": "パッセージ",
        "turns": [
          {
            "speaker": "M",
            "text": "Ekiden is a long-distance relay race that began in Japan. The first ekiden was held in 1917, when runners ran from Kyoto to Tokyo over three days. In an ekiden, each runner runs one section of the course and then passes a cloth sash, called a tasuki, to the next runner. The tasuki is a symbol of the team’s effort and feelings, so dropping it is considered very serious. Today, the Hakone Ekiden, a race for university students held every January, is one of the most popular sporting events in Japan.",
            "audio": "/eiken/audio/el-g2-50-t1.mp3"
          }
        ],
        "question": "What do ekiden runners pass to the next runner?",
        "options": [
          "A baton.",
          "A cloth sash.",
          "A flag.",
          "A towel."
        ],
        "answer": 1,
        "jaScript": "駅伝は日本で始まった長距離リレー競走です。最初の駅伝は1917年に行われ、走者たちは3日間かけて京都から東京まで走りました。駅伝では、各走者がコースの一区間を走り、たすきと呼ばれる布の帯を次の走者に渡します。たすきはチームの努力と気持ちの象徴であり、落とすことは非常に重大なことと考えられています。今日では、毎年1月に開かれる大学生のレースである箱根駅伝が、日本で最も人気のあるスポーツイベントの一つです。",
        "explanation": "駅伝では布のたすきを次の走者へ渡すと本文にあるため、2番が正解です。",
        "questionAudio": "/eiken/audio/el-g2-50-q.mp3"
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
