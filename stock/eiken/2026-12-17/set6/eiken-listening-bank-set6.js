/* LexSophia Eiken Listening Bank — SET 6 STOCK (authored 2026-12-17, NOT published).
   Merge: append each grade's questions to window.EIKEN_LISTENING_BANK[grade].questions
   in /eiken/data/eiken-listening-bank.js, copy audio/*.mp3 to the repo's /eiken/audio/.
   Every entry carries inline turn.audio / questionAudio fields. */
window.EIKEN_LISTENING_SET6 = {
 "2": {
  "gradeId": "2",
  "gradeName": "英検 2級",
  "questions": [
   {
    "id": "EL-G2-51",
    "set": 6,
    "part": "Part 1",
    "partLabel": "会話",
    "turns": [
     {
      "speaker": "W",
      "text": "Excuse me. I'd like to borrow a video camera for my class project this weekend.",
      "audio": "/eiken/audio/el-g2-51-t1.mp3"
     },
     {
      "speaker": "M",
      "text": "I'm sorry, but all of our cameras are being used until Wednesday. Another class is making short films.",
      "audio": "/eiken/audio/el-g2-51-t2.mp3"
     },
     {
      "speaker": "W",
      "text": "Oh, that's a problem. My group needs to film on Thursday afternoon. Can I reserve one for then?",
      "audio": "/eiken/audio/el-g2-51-t3.mp3"
     },
     {
      "speaker": "M",
      "text": "Yes. I'll put your name down for Thursday. Please come to this desk at lunchtime to pick it up.",
      "audio": "/eiken/audio/el-g2-51-t4.mp3"
     }
    ],
    "question": "What will the woman do on Thursday?",
    "options": [
     "Return a camera she borrowed.",
     "Make a short film in class.",
     "Pick up a reserved camera at lunchtime.",
     "Use a camera this weekend."
    ],
    "answer": 2,
    "jaScript": "女：すみません。今週末、授業のプロジェクトのためにビデオカメラを借りたいのですが。\n男：申し訳ありませんが、カメラはすべて水曜日まで使用中です。別のクラスが短編映画を作っているのです。\n女：それは困りました。私のグループは木曜日の午後に撮影する必要があります。その時に予約できますか？\n男：はい。木曜日にあなたの名前を入れておきます。昼休みにこのカウンターへ受け取りに来てください。",
    "explanation": "カメラは水曜日まで貸出中のため、女性は木曜日の昼休みに予約したカメラを受け取ることになっているため、3番が正解です。",
    "questionAudio": "/eiken/audio/el-g2-51-q.mp3"
   },
   {
    "id": "EL-G2-52",
    "set": 6,
    "part": "Part 1",
    "partLabel": "会話",
    "turns": [
     {
      "speaker": "M",
      "text": "Hello. I ordered a birthday cake for Saturday morning, but I'd like to change the pick-up time.",
      "audio": "/eiken/audio/el-g2-52-t1.mp3"
     },
     {
      "speaker": "W",
      "text": "Of course. What time would you prefer instead?",
      "audio": "/eiken/audio/el-g2-52-t2.mp3"
     },
     {
      "speaker": "M",
      "text": "The party will start at three in the afternoon, and our refrigerator is too small for a big cake. Could I pick it up at two?",
      "audio": "/eiken/audio/el-g2-52-t3.mp3"
     },
     {
      "speaker": "W",
      "text": "Certainly. We'll have it ready at two o'clock on Saturday. Just give your name at the counter.",
      "audio": "/eiken/audio/el-g2-52-t4.mp3"
     }
    ],
    "question": "Why does the man want to pick up the cake later?",
    "options": [
     "His refrigerator is too small to store it.",
     "The bakery opens late on Saturday.",
     "The party was moved to Sunday.",
     "He has to work in the morning."
    ],
    "answer": 0,
    "jaScript": "男：こんにちは。土曜日の朝に受け取る誕生日ケーキを注文したのですが、受け取り時間を変更したいのです。\n女：もちろんです。代わりに何時がよろしいですか？\n男：パーティーは午後3時に始まりますが、うちの冷蔵庫は大きなケーキを入れるには小さすぎるんです。2時に受け取れますか？\n女：かしこまりました。土曜日の2時に用意しておきます。カウンターでお名前をおっしゃってください。",
    "explanation": "冷蔵庫が小さく大きなケーキを保管できないため、男性は受け取りを午後に遅らせたいため、1番が正解です。",
    "questionAudio": "/eiken/audio/el-g2-52-q.mp3"
   },
   {
    "id": "EL-G2-53",
    "set": 6,
    "part": "Part 1",
    "partLabel": "会話",
    "turns": [
     {
      "speaker": "W",
      "text": "Ken, are we still studying together at the library on Sunday morning?",
      "audio": "/eiken/audio/el-g2-53-t1.mp3"
     },
     {
      "speaker": "M",
      "text": "I checked the library website. It will be closed on Sunday for repairs to the air conditioning.",
      "audio": "/eiken/audio/el-g2-53-t2.mp3"
     },
     {
      "speaker": "W",
      "text": "Then how about the community center near the station? It has quiet study rooms, and we don't need to book one.",
      "audio": "/eiken/audio/el-g2-53-t3.mp3"
     },
     {
      "speaker": "M",
      "text": "Good idea. Let's meet there at ten. I'll bring the practice tests, and you bring your notes.",
      "audio": "/eiken/audio/el-g2-53-t4.mp3"
     }
    ],
    "question": "Where will the two students study on Sunday?",
    "options": [
     "At the school library.",
     "Near the station entrance.",
     "At Ken's house.",
     "At the community center."
    ],
    "answer": 3,
    "jaScript": "女：ケン、日曜日の午前中に図書館で一緒に勉強する予定はそのまま？\n男：図書館のウェブサイトを確認したよ。日曜日はエアコンの修理で休館だって。\n女：じゃあ、駅の近くの公民館はどう？静かな学習室があって、予約もいらないよ。\n男：いいね。10時にそこで会おう。僕が練習問題を持っていくから、君はノートを持ってきて。",
    "explanation": "図書館が日曜日に休館するため、二人は駅近くの公民館で勉強することに決めたため、4番が正解です。",
    "questionAudio": "/eiken/audio/el-g2-53-q.mp3"
   },
   {
    "id": "EL-G2-54",
    "set": 6,
    "part": "Part 1",
    "partLabel": "会話",
    "turns": [
     {
      "speaker": "M",
      "text": "Good afternoon. I dropped my glasses yesterday, and one lens is badly scratched.",
      "audio": "/eiken/audio/el-g2-54-t1.mp3"
     },
     {
      "speaker": "W",
      "text": "Let me check. The frame is fine, so we only need to replace the scratched lens.",
      "audio": "/eiken/audio/el-g2-54-t2.mp3"
     },
     {
      "speaker": "M",
      "text": "How long will that take? I need them for driving.",
      "audio": "/eiken/audio/el-g2-54-t3.mp3"
     },
     {
      "speaker": "W",
      "text": "The new lens will be ready on Friday. Until then, please wear your old pair, especially when you drive.",
      "audio": "/eiken/audio/el-g2-54-t4.mp3"
     }
    ],
    "question": "What does the woman tell the man to do until Friday?",
    "options": [
     "Stop driving completely.",
     "Wear his old glasses.",
     "Buy a new frame.",
     "Leave his glasses at the shop."
    ],
    "answer": 1,
    "jaScript": "男：こんにちは。昨日眼鏡を落としてしまって、片方のレンズにひどい傷がついたんです。\n女：確認しますね。フレームは大丈夫なので、傷ついたレンズだけ交換すればよいです。\n男：どのくらいかかりますか？運転に必要なんです。\n女：新しいレンズは金曜日にできます。それまでは、特に運転するときは古い眼鏡をかけてください。",
    "explanation": "新しいレンズが金曜日にできるまで、古い眼鏡をかけるよう言われているため、2番が正解です。",
    "questionAudio": "/eiken/audio/el-g2-54-q.mp3"
   },
   {
    "id": "EL-G2-55",
    "set": 6,
    "part": "Part 1",
    "partLabel": "会話",
    "turns": [
     {
      "speaker": "W",
      "text": "Are you joining the beach clean-up this Saturday? Volunteers meet at the station at eight.",
      "audio": "/eiken/audio/el-g2-55-t1.mp3"
     },
     {
      "speaker": "M",
      "text": "Yes, I signed up yesterday. The notice said bags would be provided. Should I bring anything else?",
      "audio": "/eiken/audio/el-g2-55-t2.mp3"
     },
     {
      "speaker": "W",
      "text": "Please bring your own gloves. The group has only a few pairs, and they may run out.",
      "audio": "/eiken/audio/el-g2-55-t3.mp3"
     },
     {
      "speaker": "M",
      "text": "All right. I'll bring gloves and a water bottle. If it rains, I'll check the group's website before leaving.",
      "audio": "/eiken/audio/el-g2-55-t4.mp3"
     }
    ],
    "question": "What does the woman ask the man to bring?",
    "options": [
     "Plastic bags for trash.",
     "A sign-up form.",
     "His own gloves.",
     "A raincoat."
    ],
    "answer": 2,
    "jaScript": "女：今週土曜日の海岸清掃に参加しますか？ボランティアは8時に駅に集合します。\n男：はい、昨日申し込みました。お知らせには袋は用意されるとありました。他に何か持っていくべきですか？\n女：自分の手袋を持ってきてください。団体には数組しかなく、足りなくなるかもしれません。\n男：分かりました。手袋と水筒を持っていきます。雨が降ったら、出かける前に団体のウェブサイトを確認します。",
    "explanation": "団体の手袋が少ないため、女性は男性に自分の手袋を持ってくるよう頼んでいるため、3番が正解です。",
    "questionAudio": "/eiken/audio/el-g2-55-q.mp3"
   },
   {
    "id": "EL-G2-56",
    "set": 6,
    "part": "Part 1",
    "partLabel": "会話",
    "turns": [
     {
      "speaker": "M",
      "text": "Hello. I'd like to join the Saturday morning yoga class at this gym.",
      "audio": "/eiken/audio/el-g2-56-t1.mp3"
     },
     {
      "speaker": "W",
      "text": "I'm sorry, but that class is already full. We have a waiting list of five people.",
      "audio": "/eiken/audio/el-g2-56-t2.mp3"
     },
     {
      "speaker": "M",
      "text": "I see. Is there another class on Saturday? I want to exercise before work.",
      "audio": "/eiken/audio/el-g2-56-t3.mp3"
     },
     {
      "speaker": "W",
      "text": "There's a stretching class at nine. It still has places, so I can sign you up for that one today.",
      "audio": "/eiken/audio/el-g2-56-t4.mp3"
     }
    ],
    "question": "What will the man do?",
    "options": [
     "Sign up for the stretching class.",
     "Join the waiting list for yoga.",
     "Work at the gym on Saturday.",
     "Take a class on Sunday morning."
    ],
    "answer": 0,
    "jaScript": "男：こんにちは。このジムの土曜日の朝のヨガクラスに参加したいのですが。\n女：申し訳ありませんが、そのクラスはすでに満員です。5人のキャンセル待ちがいます。\n男：そうですか。土曜日に別のクラスはありますか？仕事の前に運動したいんです。\n女：9時からストレッチクラスがあります。まだ空きがあるので、今日そちらに申し込めますよ。",
    "explanation": "ヨガクラスが満員で、男性は空きのある9時のストレッチクラスに申し込む流れになっているため、1番が正解です。",
    "questionAudio": "/eiken/audio/el-g2-56-q.mp3"
   },
   {
    "id": "EL-G2-57",
    "set": 6,
    "part": "Part 2",
    "partLabel": "パッセージ",
    "turns": [
     {
      "speaker": "M",
      "text": "In autumn, the green leaves of many trees turn yellow, orange, or red. This happens because the days become shorter and the air becomes colder. Trees stop making a green substance called chlorophyll, which helps them use sunlight to make food. As the green color fades, yellow and orange colors that were hidden in the leaves all summer begin to show. Some trees also make a red color at this time. Finally, the leaves fall to the ground, which helps the tree save water during the cold winter months each year.",
      "audio": "/eiken/audio/el-g2-57-t1.mp3"
     }
    ],
    "question": "Why do leaves change color in autumn?",
    "options": [
     "Trees make more chlorophyll in cold air.",
     "The green substance in leaves decreases.",
     "Rain washes the green color away.",
     "Animals eat the green parts of leaves."
    ],
    "answer": 1,
    "jaScript": "秋になると、多くの木の緑の葉は黄色やオレンジ、赤に変わります。これは日が短くなり、空気が冷たくなるためです。木は、太陽光を使って養分を作るのに役立つクロロフィルという緑色の物質を作るのをやめます。緑色が薄れるにつれて、夏の間ずっと葉の中に隠れていた黄色やオレンジ色が見え始めます。一部の木はこの時期に赤色も作ります。最後に葉は地面に落ち、それが寒い冬の間、毎年木が水を節約するのに役立ちます。",
    "explanation": "秋にクロロフィルが作られなくなり緑色が薄れるため、隠れていた色が見えるようになると述べられているため、2番が正解です。",
    "questionAudio": "/eiken/audio/el-g2-57-q.mp3"
   },
   {
    "id": "EL-G2-58",
    "set": 6,
    "part": "Part 2",
    "partLabel": "パッセージ",
    "turns": [
     {
      "speaker": "W",
      "text": "An octopus is one of the most surprising animals in the sea. It has three hearts and blue blood. Two of its hearts send blood to its gills, where it takes in oxygen from the water, and the third heart sends blood to the rest of its body. An octopus is also very intelligent. It can open jars to get food, remember solutions to problems, and even escape from tanks by squeezing its soft body through very small holes. Because it has no bones, it can hide in narrow spaces between rocks.",
      "audio": "/eiken/audio/el-g2-58-t1.mp3"
     }
    ],
    "question": "According to the passage, what can an octopus do?",
    "options": [
     "Live for a long time without water.",
     "Make sounds like other sea animals.",
     "Change the color of its blood.",
     "Open jars to reach food inside."
    ],
    "answer": 3,
    "jaScript": "タコは海で最も驚くべき動物の一つです。心臓が3つあり、血は青色です。心臓のうち2つは、水から酸素を取り込むえらへ血を送り、3つ目の心臓は体の他の部分へ血を送ります。タコはとても賢くもあります。餌を取るために瓶を開けたり、問題の解き方を覚えたり、柔らかい体をとても小さな穴に押し込んで水槽から逃げ出したりもできます。骨がないため、岩の間の狭い隙間に隠れることができます。",
    "explanation": "タコは餌を取るために瓶を開けることができると本文で述べられているため、4番が正解です。",
    "questionAudio": "/eiken/audio/el-g2-58-q.mp3"
   },
   {
    "id": "EL-G2-59",
    "set": 6,
    "part": "Part 2",
    "partLabel": "パッセージ",
    "turns": [
     {
      "speaker": "M",
      "text": "People first flew in a hot-air balloon in France in 1783. The balloon was made by two brothers, Joseph and Jacques Montgolfier, who noticed that smoke from a fire rose into the air. They built a large paper balloon and filled it with hot air from a fire below. Their first passengers were not people but a sheep, a duck, and a chicken. The animals flew safely for about eight minutes. Soon after, two men made the first human flight, showing that people could travel safely through the sky above the ground.",
      "audio": "/eiken/audio/el-g2-59-t1.mp3"
     }
    ],
    "question": "Who were the first passengers in the Montgolfier brothers' balloon?",
    "options": [
     "A sheep, a duck, and a chicken.",
     "Two brothers from France.",
     "Two men who wanted to travel.",
     "A pilot and a scientist."
    ],
    "answer": 0,
    "jaScript": "人々が初めて熱気球で飛んだのは、1783年のフランスでした。その気球はジョゼフとジャックのモンゴルフィエ兄弟によって作られました。彼らは火の煙が空へ上がっていくことに気づきました。大きな紙の気球を作り、下の火からの熱い空気で満たしました。最初の乗客は人間ではなく、羊とアヒルと鶏でした。動物たちは約8分間安全に飛びました。そのすぐ後、2人の男性が人類初の飛行を行い、人間が地上の上の空を安全に旅できることを示しました。",
    "explanation": "最初の乗客は羊とアヒルと鶏だったと本文にあるため、1番が正解です。",
    "questionAudio": "/eiken/audio/el-g2-59-q.mp3"
   },
   {
    "id": "EL-G2-60",
    "set": 6,
    "part": "Part 2",
    "partLabel": "パッセージ",
    "turns": [
     {
      "speaker": "W",
      "text": "When you cut an onion, your eyes often fill with tears. This happens because cutting breaks the onion's cells and releases a gas into the air. When the gas reaches your eyes, it mixes with the water on their surface and forms a weak acid. Your eyes react by making tears to wash the acid away. To cry less, you can chill the onion in a refrigerator before cutting it, because cold onions release less gas. Cutting the onion under running water also helps, although it can be a little difficult.",
      "audio": "/eiken/audio/el-g2-60-t1.mp3"
     }
    ],
    "question": "Why do onions make people cry?",
    "options": [
     "Their strong smell damages the nose.",
     "A gas from them forms acid in the eyes.",
     "They are usually cut with dirty knives.",
     "Cold air from refrigerators hurts the eyes."
    ],
    "answer": 2,
    "jaScript": "玉ねぎを切ると、目に涙がたまることがよくあります。これは、切ることで玉ねぎの細胞が壊れ、気体が空気中に放出されるためです。その気体が目に届くと、目の表面の水と混ざって弱い酸を作ります。目はその酸を洗い流すために涙を作って反応します。涙を減らすには、切る前に玉ねぎを冷蔵庫で冷やすとよいです。冷たい玉ねぎは気体をあまり放出しないからです。流水の下で切るのも効果がありますが、少し難しいかもしれません。",
    "explanation": "玉ねぎから出る気体が目の水と混ざって酸を作るため、涙が出ると述べられているため、3番が正解です。",
    "questionAudio": "/eiken/audio/el-g2-60-q.mp3"
   }
  ]
 },
 "pre1": {
  "gradeId": "pre1",
  "gradeName": "英検 準1級",
  "questions": [
   {
    "id": "EL-P1-51",
    "set": 6,
    "part": "Part 1",
    "partLabel": "会話",
    "turns": [
     {
      "speaker": "M",
      "text": "The supplier just informed us that the shipment of circuit boards will be delayed by two weeks.",
      "audio": "/eiken/audio/el-p1-51-t1.mp3"
     },
     {
      "speaker": "W",
      "text": "That would force us to postpone the product launch. Do we have an alternative source?",
      "audio": "/eiken/audio/el-p1-51-t2.mp3"
     },
     {
      "speaker": "M",
      "text": "A domestic supplier can deliver a smaller quantity within five days, although the unit cost is about fifteen percent higher.",
      "audio": "/eiken/audio/el-p1-51-t3.mp3"
     },
     {
      "speaker": "W",
      "text": "Let's order enough from them to cover the launch, and negotiate a discount on the delayed shipment.",
      "audio": "/eiken/audio/el-p1-51-t4.mp3"
     }
    ],
    "question": "What does the woman decide to do?",
    "options": [
     "Postpone the product launch by two weeks.",
     "Cancel the order with the first supplier.",
     "Raise the price of the new product.",
     "Buy a smaller quantity from a domestic supplier."
    ],
    "answer": 3,
    "jaScript": "男：仕入先から、回路基板の出荷が2週間遅れると連絡がありました。\n女：それでは製品の発売を延期せざるを得ません。代わりの調達先はありますか？\n男：国内の仕入先が5日以内に少量を納品できますが、単価は約15パーセント高くなります。\n女：発売分をまかなえる量をそちらに注文して、遅れた出荷分については値引き交渉をしましょう。",
    "explanation": "発売を延期しないよう、国内仕入先から発売分を調達することに決めているため、4番が正解です。",
    "questionAudio": "/eiken/audio/el-p1-51-q.mp3"
   },
   {
    "id": "EL-P1-52",
    "set": 6,
    "part": "Part 1",
    "partLabel": "会話",
    "turns": [
     {
      "speaker": "W",
      "text": "Professor, another research group has booked the electron microscope for the whole of next week.",
      "audio": "/eiken/audio/el-p1-52-t1.mp3"
     },
     {
      "speaker": "M",
      "text": "Our samples will deteriorate if we wait that long. Have you asked whether they could share the equipment?",
      "audio": "/eiken/audio/el-p1-52-t2.mp3"
     },
     {
      "speaker": "W",
      "text": "They need it in the mornings, but they offered us the afternoons on Tuesday and Thursday.",
      "audio": "/eiken/audio/el-p1-52-t3.mp3"
     },
     {
      "speaker": "M",
      "text": "That should be sufficient. Reserve those afternoons, and prepare the samples on Monday so we can start immediately.",
      "audio": "/eiken/audio/el-p1-52-t4.mp3"
     }
    ],
    "question": "What arrangement does the woman describe?",
    "options": [
     "Waiting until the following week.",
     "Using the microscope on two afternoons.",
     "Buying new samples for the experiment.",
     "Sharing samples with another group."
    ],
    "answer": 1,
    "jaScript": "女：先生、別の研究グループが来週いっぱい電子顕微鏡を予約しています。\n男：それほど待つと試料が劣化してしまいます。装置を共有できないか聞きましたか？\n女：彼らは午前中に必要だそうですが、火曜日と木曜日の午後なら使わせてくれるそうです。\n男：それで十分でしょう。その午後を予約して、すぐに始められるよう月曜日に試料を準備してください。",
    "explanation": "火曜日と木曜日の午後に顕微鏡を使える取り決めが述べられているため、2番が正解です。",
    "questionAudio": "/eiken/audio/el-p1-52-q.mp3"
   },
   {
    "id": "EL-P1-53",
    "set": 6,
    "part": "Part 1",
    "partLabel": "会話",
    "turns": [
     {
      "speaker": "M",
      "text": "I'm calling about renewing my apartment lease. The notice says the rent will increase by eight percent.",
      "audio": "/eiken/audio/el-p1-53-t1.mp3"
     },
     {
      "speaker": "W",
      "text": "That's because property taxes and maintenance costs have risen. However, we can offer a smaller increase for a two-year contract.",
      "audio": "/eiken/audio/el-p1-53-t2.mp3"
     },
     {
      "speaker": "M",
      "text": "How much smaller? I was planning to move next year, but a stable rent might change my mind.",
      "audio": "/eiken/audio/el-p1-53-t3.mp3"
     },
     {
      "speaker": "W",
      "text": "For two years, the increase would be only three percent, and the rent would stay fixed for the whole period.",
      "audio": "/eiken/audio/el-p1-53-t4.mp3"
     }
    ],
    "question": "Why might the man sign a two-year contract?",
    "options": [
     "The rent increase would be smaller and fixed.",
     "The landlord will pay his property taxes.",
     "He wants to move to a larger apartment.",
     "Maintenance will be free for two years."
    ],
    "answer": 0,
    "jaScript": "男：アパートの賃貸契約の更新について電話しています。通知では家賃が8パーセント上がるそうです。\n女：固定資産税と維持費が上がったためです。ただし、2年契約であれば値上げ幅を小さくできます。\n男：どのくらい小さくなりますか？来年引っ越すつもりでしたが、家賃が安定するなら考えが変わるかもしれません。\n女：2年契約なら値上げは3パーセントだけで、期間中ずっと家賃は固定されます。",
    "explanation": "2年契約では値上げ幅が小さく期間中固定されるため、男性が契約を検討しているため、1番が正解です。",
    "questionAudio": "/eiken/audio/el-p1-53-q.mp3"
   },
   {
    "id": "EL-P1-54",
    "set": 6,
    "part": "Part 1",
    "partLabel": "会話",
    "turns": [
     {
      "speaker": "W",
      "text": "Your conference presentation is scheduled for fifteen minutes, but your slides look like a forty-minute talk.",
      "audio": "/eiken/audio/el-p1-54-t1.mp3"
     },
     {
      "speaker": "M",
      "text": "I included all the background research. Which parts should I cut?",
      "audio": "/eiken/audio/el-p1-54-t2.mp3"
     },
     {
      "speaker": "W",
      "text": "Keep the method and the main results. Move the detailed tables to a poster, where interested people can examine them.",
      "audio": "/eiken/audio/el-p1-54-t3.mp3"
     },
     {
      "speaker": "M",
      "text": "That makes sense. I'll shorten the talk and prepare a poster for the afternoon session.",
      "audio": "/eiken/audio/el-p1-54-t4.mp3"
     }
    ],
    "question": "What does the woman suggest the man do?",
    "options": [
     "Cancel his conference presentation.",
     "Ask for a forty-minute slot.",
     "Put detailed tables on a poster.",
     "Remove the main results from his talk."
    ],
    "answer": 2,
    "jaScript": "女：学会発表は15分の予定ですが、あなたのスライドは40分の講演のようですね。\n男：背景研究をすべて入れてしまいました。どの部分を削るべきでしょうか？\n女：方法と主な結果を残してください。詳しい表はポスターに移せば、関心のある人がじっくり見ることができます。\n男：なるほど。講演を短くして、午後のセッション用にポスターを用意します。",
    "explanation": "詳しい表をポスターに移すよう提案されているため、3番が正解です。",
    "questionAudio": "/eiken/audio/el-p1-54-q.mp3"
   },
   {
    "id": "EL-P1-55",
    "set": 6,
    "part": "Part 1",
    "partLabel": "会話",
    "turns": [
     {
      "speaker": "M",
      "text": "I'd like to take a data-analysis course at the university this autumn. It meets on Friday evenings.",
      "audio": "/eiken/audio/el-p1-55-t1.mp3"
     },
     {
      "speaker": "W",
      "text": "That could benefit the whole department. What support are you requesting from the company?",
      "audio": "/eiken/audio/el-p1-55-t2.mp3"
     },
     {
      "speaker": "M",
      "text": "The fee is quite high. I was hoping the company might cover part of it.",
      "audio": "/eiken/audio/el-p1-55-t3.mp3"
     },
     {
      "speaker": "W",
      "text": "We can pay half the fee, provided you give a presentation on what you learn to your colleagues afterward.",
      "audio": "/eiken/audio/el-p1-55-t4.mp3"
     }
    ],
    "question": "On what condition will the company pay half the fee?",
    "options": [
     "The man works on Friday evenings.",
     "The man pays the university in advance.",
     "The man teaches the course next year.",
     "The man shares what he learns with colleagues."
    ],
    "answer": 3,
    "jaScript": "男：この秋、大学でデータ分析の講座を受けたいのです。金曜日の夜に開講されます。\n女：それは部署全体の役に立つかもしれません。会社にどんな支援を求めていますか？\n男：受講料がかなり高いのです。会社に一部を負担してもらえないかと思っていました。\n女：学んだことを後で同僚に発表してくれるなら、受講料の半分を払えます。",
    "explanation": "学んだことを同僚に発表することが、会社が受講料の半分を払う条件のため、4番が正解です。",
    "questionAudio": "/eiken/audio/el-p1-55-q.mp3"
   },
   {
    "id": "EL-P1-56",
    "set": 6,
    "part": "Part 1",
    "partLabel": "会話",
    "turns": [
     {
      "speaker": "W",
      "text": "I bought these headphones here last month, but the sound in the left ear stopped working.",
      "audio": "/eiken/audio/el-p1-56-t1.mp3"
     },
     {
      "speaker": "M",
      "text": "I'm sorry about that. Do you have the receipt? The warranty covers repairs for one year.",
      "audio": "/eiken/audio/el-p1-56-t2.mp3"
     },
     {
      "speaker": "W",
      "text": "Here it is. I'd rather not wait weeks for a repair, though, since I use them every day.",
      "audio": "/eiken/audio/el-p1-56-t3.mp3"
     },
     {
      "speaker": "M",
      "text": "In that case, we can exchange them for a new pair of the same model right away.",
      "audio": "/eiken/audio/el-p1-56-t4.mp3"
     }
    ],
    "question": "What will the woman receive?",
    "options": [
     "A refund in cash.",
     "A new pair of the same headphones.",
     "A repaired pair in a few weeks.",
     "A different model at a discount."
    ],
    "answer": 1,
    "jaScript": "女：先月ここでこのヘッドホンを買ったのですが、左耳の音が出なくなりました。\n男：申し訳ありません。レシートはお持ちですか？保証で1年間修理が受けられます。\n女：こちらです。ただ、毎日使っているので、修理に何週間も待ちたくないんです。\n男：それでしたら、すぐに同じモデルの新しいものと交換できます。",
    "explanation": "修理を待たずに同じモデルの新品と交換できるため、2番が正解です。",
    "questionAudio": "/eiken/audio/el-p1-56-q.mp3"
   },
   {
    "id": "EL-P1-57",
    "set": 6,
    "part": "Part 2",
    "partLabel": "パッセージ",
    "turns": [
     {
      "speaker": "W",
      "text": "Cities are often several degrees warmer than the countryside around them, a phenomenon known as the urban heat island effect. Concrete and asphalt absorb heat during the day and release it slowly at night, while tall buildings block cooling winds. To reduce this effect, some cities are planting more trees, which provide shade and cool the air as water evaporates from their leaves. Others require new buildings to have light-colored or plant-covered roofs that reflect sunlight instead of absorbing it. Such measures can lower temperatures and reduce the energy needed for air conditioning.",
      "audio": "/eiken/audio/el-p1-57-t1.mp3"
     }
    ],
    "question": "How do trees help cool cities, according to the passage?",
    "options": [
     "They provide shade and release water vapor.",
     "They block heat from concrete roads.",
     "They absorb noise from tall buildings.",
     "They reflect sunlight like light roofs."
    ],
    "answer": 0,
    "jaScript": "都市は周囲の田舎より数度暖かいことが多く、この現象はヒートアイランド現象として知られています。コンクリートやアスファルトは日中に熱を吸収し、夜にゆっくり放出します。一方、高層ビルは涼しい風を遮ります。この影響を減らすため、一部の都市では木を増やしています。木は日陰を作り、葉から水が蒸発する際に空気を冷やします。他の都市では、新しい建物に、太陽光を吸収せず反射する明るい色の屋根や植物で覆われた屋根を義務づけています。こうした対策は気温を下げ、冷房に必要なエネルギーを減らすことができます。",
    "explanation": "木は日陰を作り、葉からの蒸発で空気を冷やすと述べられているため、1番が正解です。",
    "questionAudio": "/eiken/audio/el-p1-57-q.mp3"
   },
   {
    "id": "EL-P1-58",
    "set": 6,
    "part": "Part 2",
    "partLabel": "パッセージ",
    "turns": [
     {
      "speaker": "M",
      "text": "Antibiotics have saved millions of lives, but their effectiveness is threatened by antibiotic resistance. When antibiotics are used too often, or when patients stop taking them before finishing the prescribed course, some bacteria survive and multiply. These resistant bacteria can then spread to other people, making infections harder and more expensive to treat. Doctors now emphasize that antibiotics do not work against viruses such as the common cold, so they should not be prescribed for viral illnesses. Using these medicines only when truly necessary helps preserve their power for future patients.",
      "audio": "/eiken/audio/el-p1-58-t1.mp3"
     }
    ],
    "question": "What contributes to antibiotic resistance?",
    "options": [
     "Finishing the prescribed course.",
     "Washing hands in hospitals.",
     "Taking antibiotics for viral illnesses.",
     "Developing new types of antibiotics."
    ],
    "answer": 2,
    "jaScript": "抗生物質は何百万もの命を救ってきましたが、その効果は薬剤耐性によって脅かされています。抗生物質が頻繁に使われすぎたり、患者が処方された期間を終える前に服用をやめたりすると、一部の細菌が生き残って増殖します。こうした耐性菌は他の人へ広がり、感染症の治療をより難しく高額にします。医師は今、抗生物質は風邪のようなウイルスには効かないため、ウイルス性の病気に処方すべきではないと強調しています。本当に必要なときだけこれらの薬を使うことが、将来の患者のためにその力を保つのに役立ちます。",
    "explanation": "ウイルス性の病気への処方など不必要な使用が耐性菌を生むと述べられているため、3番が正解です。",
    "questionAudio": "/eiken/audio/el-p1-58-q.mp3"
   },
   {
    "id": "EL-P1-59",
    "set": 6,
    "part": "Part 2",
    "partLabel": "パッセージ",
    "turns": [
     {
      "speaker": "W",
      "text": "Deep beneath the ocean, where no sunlight can reach, strange communities of animals thrive around hydrothermal vents. These vents release water heated by magma below the sea floor, rich in chemicals such as hydrogen sulfide. Instead of depending on sunlight for energy, bacteria around the vents convert these chemicals into food through a process called chemosynthesis. Tube worms, crabs, and shrimp feed on these bacteria or on each other. The discovery of such ecosystems in the late 1970s changed scientists' understanding of where life can exist, suggesting it might also survive in dark oceans on other planets.",
      "audio": "/eiken/audio/el-p1-59-t1.mp3"
     }
    ],
    "question": "How do bacteria near hydrothermal vents produce food?",
    "options": [
     "By using sunlight that reaches the sea floor.",
     "By eating tube worms and shrimp.",
     "By absorbing heat from magma directly.",
     "By converting chemicals from the vents."
    ],
    "answer": 3,
    "jaScript": "太陽光が届かない海の深い底では、熱水噴出孔の周りに奇妙な動物の群集が繁栄しています。これらの噴出孔は、海底の下のマグマで熱せられ、硫化水素などの化学物質を豊富に含む水を放出します。噴出孔の周りの細菌は、エネルギー源として太陽光に頼るのではなく、化学合成と呼ばれる過程でこれらの化学物質を食物に変換します。チューブワームやカニ、エビはこれらの細菌や互いを食べます。1970年代後半のこうした生態系の発見は、生命が存在できる場所についての科学者の理解を変え、他の惑星の暗い海でも生き延びられる可能性を示唆しました。",
    "explanation": "細菌は噴出孔の化学物質を化学合成で食物に変換すると述べられているため、4番が正解です。",
    "questionAudio": "/eiken/audio/el-p1-59-q.mp3"
   },
   {
    "id": "EL-P1-60",
    "set": 6,
    "part": "Part 2",
    "partLabel": "パッセージ",
    "turns": [
     {
      "speaker": "M",
      "text": "Governments increasingly use small design choices, known as nudges, to influence people's behavior without restricting their freedom. One powerful nudge is the default option: what happens if a person makes no active choice. For example, when employees are automatically enrolled in a retirement savings plan unless they opt out, far more people save than when they must sign up themselves. Similarly, countries where citizens are presumed to consent to organ donation unless they refuse tend to have higher donation rates. Critics, however, argue that such designs must be transparent so people understand how they are being influenced.",
      "audio": "/eiken/audio/el-p1-60-t1.mp3"
     }
    ],
    "question": "What is one example of a nudge mentioned in the passage?",
    "options": [
     "Banning unhealthy food in schools.",
     "Automatically enrolling employees in a savings plan.",
     "Forcing citizens to donate organs.",
     "Charging people who do not save money."
    ],
    "answer": 1,
    "jaScript": "政府は、人々の自由を制限することなく行動に影響を与えるため、「ナッジ」として知られる小さな設計上の工夫をますます利用しています。強力なナッジの一つがデフォルトの選択肢、つまり人が積極的に選ばなかった場合にどうなるかです。例えば、従業員が辞退しない限り自動的に退職貯蓄プランに加入する場合、自分で申し込まなければならない場合よりはるかに多くの人が貯蓄します。同様に、拒否しない限り市民が臓器提供に同意したとみなされる国では、提供率が高い傾向があります。ただし批判者は、人々がどのように影響を受けているか理解できるよう、こうした設計は透明でなければならないと主張しています。",
    "explanation": "従業員を自動的に貯蓄プランに加入させることがナッジの例として挙げられているため、2番が正解です。",
    "questionAudio": "/eiken/audio/el-p1-60-q.mp3"
   }
  ]
 }
};
