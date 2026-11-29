/* LexSophia Eiken (Grade Pre-1 & Grade 2) Original Listening Bank — 20 Questions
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
          'She wanted to have lunch with the man before leaving.',
          'Her meeting in Osaka was moved to the afternoon.',
          'She was charged an extra fee for the early train.'
        ],
        answer: 2,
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
          'Paying takes a long time during busy lunch hours.',
          'The prices are higher than the regular cafeteria menu.',
          'It closes before twelve-fifteen on weekdays.'
        ],
        answer: 1,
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
          'She will work at the water station with David’s brother.',
          'She prefers sitting at the registration desk due to an injury.',
          'She canceled her volunteer shift for Saturday’s run.',
          'She is organizing the entire charity run schedule.'
        ],
        answer: 1,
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
          'It made maps faster to update and affordable for more people.',
          'It required thicker copper plates to print colorful coastlines.',
          'It replaced printed atlases with hand-drawn travel guides.',
          'It limited map ownership to universities and royal libraries.'
        ],
        answer: 0,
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
          'They are usually recorded at a faster tempo than instrumental music.',
          'Their words compete with the brain areas used for language.',
          'Headphones cannot block train noise when vocals are playing.',
          'Listeners spend too much time choosing songs on their phones.'
        ],
        answer: 1,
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
          'They collect fresh water without needing electrical power.',
          'They prevent ocean fog from reaching coastal farms.',
          'They purify salty seawater using solar-powered pumps.',
          'They can generate rainfall during dry winter months.'
        ],
        answer: 0,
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
          'By limiting display periods and providing digital viewing options.',
          'By keeping galleries completely dark except on weekends.',
          'By lending original volumes only to university libraries.'
        ],
        answer: 1,
        jaScript: '美術館が脆い中世写本を収蔵すると、明るい照明下での展示はジレンマになる。光はインクを退色させ羊皮紙を弱めるためだ。公開と長期保存を両立するため、多くの学芸員は原本の展示を一度に3か月に限り、数週間ごとにページをめくりつつ、来館者が年間を通じて全ページを見られる高精細デジタルビューアを提供している。',
        explanation: '展示期間を3か月に制限し、高精細デジタルビューアを併用する方法が述べられています。'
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
          'Get a refund because the lamp is too bright.',
          'Exchange a broken lamp for a working one.',
          'Buy a spare light bulb from the back room.',
          'Ask the clerk how to assemble the lamp.'
        ],
        answer: 1,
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
          'To a sports shop near the station.',
          'To the school office to renew her student ID.',
          'To a shoe repair shop downtown.'
        ],
        answer: 1,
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
          'He saw that heavy rain is expected soon.',
          'The woman already watered them this morning.',
          'The herb pots were already inside the kitchen.'
        ],
        answer: 1,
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
          'Stay on Route 12 and get off after the park.',
          'Cross the street and take Route 18 from Platform B.',
          'Walk fifteen minutes straight down the main road.',
          'Wait at the same platform for a weekend express bus.'
        ],
        answer: 1,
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
          'A neighbor’s dog kept him awake late at night.',
          'He had four difficult classes in the morning.',
          'He could not find a quiet seat in the library.'
        ],
        answer: 1,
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
          'To remove unpleasant odors inside a refrigerator.',
          'To keep freshly brewed coffee warm for longer.',
          'To polish stainless-steel bowls and spoons.',
          'To stop vegetables from freezing in winter.'
        ],
        answer: 0,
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
          'At the individual desks on the third floor.',
          'Inside the book return room near the entrance.',
          'Nowhere, because the entire library is closed.'
        ],
        answer: 1,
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
          'They eat sea urchins that would otherwise destroy the kelp.',
          'They chase away large fish that feed on crabs.',
          'They carry shells that protect kelp from strong waves.'
        ],
        answer: 1,
        jaScript: 'ラッコは仰向けで貝を食べる姿で有名だが、海の森を守る重要な役割も担っている。ラッコは巨大な海藻（ケルプ）を食べるウニを好んで食べる。ラッコが減るとウニが爆発的に増えてケルプの森を食い尽くし、魚やカニが住処を失う。そのため海洋生物学者はラッコを生態系のバランスを保つ「キーストーン種」と呼ぶ。',
        explanation: 'ケルプを食べ尽くすウニをラッコが食べて抑えるため、海の森が守られます。'
      }
    ]
  }
};

/* Recorded-audio assignment (added 2026-11-29): each turn and question carries a recorded MP3 path under /eiken/audio/. The engine plays the recordings first and falls back to speech synthesis per segment. */
(function () {
  var bank = window.EIKEN_LISTENING_BANK;
  if (!bank) return;
  Object.keys(bank).forEach(function (g) {
    (bank[g].questions || []).forEach(function (q) {
      var base = '/eiken/audio/' + String(q.id).toLowerCase();
      (q.turns || []).forEach(function (t, i) { t.audio = base + '-t' + (i + 1) + '.mp3'; });
      q.questionAudio = base + '-q.mp3';
    });
  });
})();
