/* LexSophia TEAP Listening Original Question Bank — Part 1 (1A, 1B, 1C: Q1-Q25)
   Unofficial original practice designed around the TEAP (Standard) Listening structure. */
window.TEAP_LISTENING_CONFIG = {
  exam: 'teap',
  examName: 'TEAP（通常版）',
  officialTotalQuestions: 50,
  officialTimeMinutes: 50,
  answerWindowSeconds: 10,
  parts: [
    { id: '1A', name: 'Part 1A', label: '短い会話', officialCount: 10, previewQuestion: false, desc: '学生同士・教員との短い会話。音声の後に質問が流れます。' },
    { id: '1B', name: 'Part 1B', label: '短い英文', officialCount: 10, previewQuestion: false, desc: '1人の話者による短い説明・講義。音声の後に質問が流れます。' },
    { id: '1C', name: 'Part 1C', label: '図表選択', officialCount: 5, previewQuestion: true, desc: '短い説明を聞き、数値・増減・割合が一致する図表を選びます。' },
    { id: '2A', name: 'Part 2A', label: '長い会話', officialCount: 9, previewQuestion: true, desc: '3素材×各3問。質問と選択肢を先読みして長い会話を聞きます。' },
    { id: '2B', name: 'Part 2B', label: '長い英文（講義）', officialCount: 16, previewQuestion: true, desc: '4素材×各4問（図表付きあり）。講義の論理展開と詳細を捉えます。' }
  ]
};

window.TEAP_LISTENING_P1 = [
  {
    "id": "L-1A-01",
    "num": 1,
    "part": "1A",
    "situation": "学生がコンビニの店員に、宅配便の受け取り日の変更について相談しています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Excuse me, I was supposed to pick up a package here tomorrow, but I have to go out of town. Can I change the pickup day?",
        "audio": "/teap/audio/s6-l-1a-01-t1.mp3"
      },
      {
        "speaker": "M",
        "text": "Of course. We can keep the package here for up to seven days. Which day would you like to come instead?",
        "audio": "/teap/audio/s6-l-1a-01-t2.mp3"
      },
      {
        "speaker": "W",
        "text": "I was thinking of Friday, but I have classes until late that day. Is Saturday morning all right?",
        "audio": "/teap/audio/s6-l-1a-01-t3.mp3"
      },
      {
        "speaker": "M",
        "text": "Saturday is fine. Please bring the pickup number we sent to your phone, and some ID.",
        "audio": "/teap/audio/s6-l-1a-01-t4.mp3"
      },
      {
        "speaker": "W",
        "text": "I have the number saved. Do I need to pay anything extra for the change?",
        "audio": "/teap/audio/s6-l-1a-01-t5.mp3"
      },
      {
        "speaker": "M",
        "text": "No, there is no extra charge. We will keep your package until Saturday morning.",
        "audio": "/teap/audio/s6-l-1a-01-t6.mp3"
      }
    ],
    "question": "When will the woman pick up her package?",
    "options": [
      "Tomorrow",
      "On Saturday morning",
      "On Friday evening",
      "In seven days"
    ],
    "answer": 1,
    "audioQuestion": "/teap/audio/s6-l-1a-01-q.mp3",
    "jaScript": "女：すみません、明日ここで荷物を受け取る予定だったのですが、出かけなければならなくて。受け取り日を変更できますか？\n男：もちろんです。荷物は最大7日間こちらで保管できます。代わりに何曜日にいらっしゃいますか？\n女：金曜日を考えていたのですが、その日は遅くまで授業があって。土曜日の午前中でも大丈夫ですか？\n男：土曜日で大丈夫です。携帯にお送りした受け取り番号と、身分証をお持ちください。\n女：番号は保存してあります。変更に追加料金はかかりますか？\n男：いいえ、追加料金はかかりません。土曜日の午前中まで荷物をお預かりします。",
    "evidence": "We will keep your package until Saturday morning.",
    "explanation": "明日は出かけるため、金曜日は授業が遅くまであり、女性は土曜日の午前中に受け取ることにした。7日は保管期限である。",
    "trapType": "候補日を条件で消していく型"
  },
  {
    "id": "L-1A-02",
    "num": 2,
    "part": "1A",
    "situation": "学生が美術館の受付で年間パスについて聞いています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Hello, I come to this museum quite often. Could you tell me about the annual pass?",
        "audio": "/teap/audio/s6-l-1a-02-t1.mp3"
      },
      {
        "speaker": "W",
        "text": "Certainly. The regular annual pass is 6,000 yen, but students can buy it for 4,000 yen with a student card.",
        "audio": "/teap/audio/s6-l-1a-02-t2.mp3"
      },
      {
        "speaker": "M",
        "text": "That's good. A single ticket is 1,200 yen, so if I come four times, the pass is already cheaper.",
        "audio": "/teap/audio/s6-l-1a-02-t3.mp3"
      },
      {
        "speaker": "W",
        "text": "Exactly. The pass also lets you enter special exhibitions, which normally cost extra.",
        "audio": "/teap/audio/s6-l-1a-02-t4.mp3"
      },
      {
        "speaker": "M",
        "text": "Then I'll buy the student pass. Here is my student card.",
        "audio": "/teap/audio/s6-l-1a-02-t5.mp3"
      },
      {
        "speaker": "W",
        "text": "Thank you. Your pass is valid for one year from today, and you can use it from your next visit.",
        "audio": "/teap/audio/s6-l-1a-02-t6.mp3"
      }
    ],
    "question": "How much will the man pay for the annual pass?",
    "options": [
      "1,200 yen",
      "6,000 yen",
      "4,000 yen",
      "4,800 yen"
    ],
    "answer": 2,
    "audioQuestion": "/teap/audio/s6-l-1a-02-q.mp3",
    "jaScript": "男：こんにちは、この美術館によく来るのですが、年間パスについて教えてください。\n女：かしこまりました。通常の年間パスは6,000円ですが、学生証があれば学生は4,000円で購入できます。\n男：いいですね。1回のチケットが1,200円なので、4回来ればパスの方が安くなりますね。\n女：その通りです。パスがあれば、通常は追加料金のかかる特別展にも入場できます。\n男：では学生パスを買います。学生証です。\n女：ありがとうございます。パスは今日から1年間有効で、次回の来館からお使いいただけます。",
    "evidence": "students can buy it for 4,000 yen with a student card",
    "explanation": "通常6,000円の年間パスが、学生証提示で4,000円になる。1,200円は1回分のチケット料金である。",
    "trapType": "本文に出た金額を区別する型"
  },
  {
    "id": "L-1A-03",
    "num": 3,
    "part": "1A",
    "situation": "学生がスキー用品のレンタル店で相談しています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Hi, I'm going skiing this weekend for the first time. I'd like to rent skis and boots.",
        "audio": "/teap/audio/s6-l-1a-03-t1.mp3"
      },
      {
        "speaker": "M",
        "text": "Welcome. For beginners, we recommend the standard set, which is 3,500 yen a day. The premium set is 5,000 yen, but it is mainly for advanced skiers.",
        "audio": "/teap/audio/s6-l-1a-03-t2.mp3"
      },
      {
        "speaker": "W",
        "text": "I'll take the standard set, then. Do you also rent ski wear?",
        "audio": "/teap/audio/s6-l-1a-03-t3.mp3"
      },
      {
        "speaker": "M",
        "text": "Yes, wear is 2,000 yen a day. But this weekend, if you rent for two days, the wear is half price.",
        "audio": "/teap/audio/s6-l-1a-03-t4.mp3"
      },
      {
        "speaker": "W",
        "text": "I'm only going for one day on Saturday, so I'll just rent the wear at the normal price.",
        "audio": "/teap/audio/s6-l-1a-03-t5.mp3"
      },
      {
        "speaker": "M",
        "text": "Understood. The standard set and wear for Saturday. Please pick them up after eight in the morning.",
        "audio": "/teap/audio/s6-l-1a-03-t6.mp3"
      }
    ],
    "question": "Which set will the woman rent?",
    "options": [
      "The premium set for two days",
      "Only ski wear",
      "The standard set for two days",
      "The standard set for one day"
    ],
    "answer": 3,
    "audioQuestion": "/teap/audio/s6-l-1a-03-q.mp3",
    "jaScript": "女：こんにちは、今週末初めてスキーに行きます。スキー板とブーツを借りたいのですが。\n男：いらっしゃいませ。初心者の方には1日3,500円の標準セットがおすすめです。プレミアムセットは5,000円ですが、主に上級者向けです。\n女：では標準セットにします。スキーウェアも貸していますか？\n男：はい、ウェアは1日2,000円です。ただ今週末は、2日間借りるとウェアが半額になります。\n女：土曜日の1日だけ行くので、ウェアは通常料金で借ります。\n男：承知しました。土曜日に標準セットとウェアですね。朝8時以降に受け取りに来てください。",
    "evidence": "I'm only going for one day on Saturday",
    "explanation": "初心者向けの標準セットを選び、行くのは土曜日の1日だけなので、2日間のウェア半額は使わない。",
    "trapType": "割引条件に当てはまらない型"
  },
  {
    "id": "L-1A-04",
    "num": 4,
    "part": "1A",
    "situation": "学生が電話でピアノの調律を予約しています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Hello, I'd like to have our piano tuned. It hasn't been tuned for three years.",
        "audio": "/teap/audio/s6-l-1a-04-t1.mp3"
      },
      {
        "speaker": "W",
        "text": "Thank you for calling. A regular tuning takes about two hours and costs 12,000 yen. When would be convenient for you?",
        "audio": "/teap/audio/s6-l-1a-04-t2.mp3"
      },
      {
        "speaker": "M",
        "text": "Could you come this Sunday morning? My sister has a recital the following week.",
        "audio": "/teap/audio/s6-l-1a-04-t3.mp3"
      },
      {
        "speaker": "W",
        "text": "I'm afraid Sunday is fully booked. We have an opening on Saturday afternoon, or next Monday morning.",
        "audio": "/teap/audio/s6-l-1a-04-t4.mp3"
      },
      {
        "speaker": "M",
        "text": "Monday is too close to the recital, so Saturday afternoon is better. What time?",
        "audio": "/teap/audio/s6-l-1a-04-t5.mp3"
      },
      {
        "speaker": "W",
        "text": "Our tuner will arrive at two o'clock on Saturday. Please make sure the room is quiet during the tuning.",
        "audio": "/teap/audio/s6-l-1a-04-t6.mp3"
      }
    ],
    "question": "When will the piano be tuned?",
    "options": [
      "On Saturday afternoon",
      "On Sunday morning",
      "Next Monday morning",
      "On the day of the recital"
    ],
    "answer": 0,
    "audioQuestion": "/teap/audio/s6-l-1a-04-q.mp3",
    "jaScript": "男：もしもし、ピアノの調律をお願いしたいのですが。3年間調律していないんです。\n女：お電話ありがとうございます。通常の調律は約2時間で12,000円です。いつがご都合よろしいですか？\n男：今週の日曜日の午前中に来ていただけますか？妹が翌週に発表会があるんです。\n女：申し訳ありません、日曜日は予約でいっぱいです。土曜日の午後か、来週月曜日の午前中に空きがあります。\n男：月曜日は発表会に近すぎるので、土曜日の午後の方がいいです。何時ですか？\n女：土曜日の2時に調律師が伺います。調律中は部屋を静かにしておいてください。",
    "evidence": "Our tuner will arrive at two o'clock on Saturday.",
    "explanation": "希望した日曜日は満員で、月曜日は発表会に近すぎるため、土曜日午後2時に決まった。",
    "trapType": "候補を1つずつ消していく型"
  },
  {
    "id": "L-1A-05",
    "num": 5,
    "part": "1A",
    "situation": "学生がスマホ修理店で画面の修理について相談しています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Excuse me, I dropped my phone and cracked the screen. Can you repair it today?",
        "audio": "/teap/audio/s6-l-1a-05-t1.mp3"
      },
      {
        "speaker": "M",
        "text": "Let me check the model. Yes, we have the part in stock. The repair takes about forty minutes and costs 9,800 yen.",
        "audio": "/teap/audio/s6-l-1a-05-t2.mp3"
      },
      {
        "speaker": "W",
        "text": "Forty minutes is fine. Will my photos and data stay on the phone?",
        "audio": "/teap/audio/s6-l-1a-05-t3.mp3"
      },
      {
        "speaker": "M",
        "text": "In most cases, yes. But to be safe, we recommend making a backup before the repair, if you can.",
        "audio": "/teap/audio/s6-l-1a-05-t4.mp3"
      },
      {
        "speaker": "W",
        "text": "I backed up my phone last night, so that's fine. Please go ahead.",
        "audio": "/teap/audio/s6-l-1a-05-t5.mp3"
      },
      {
        "speaker": "M",
        "text": "Thank you. Please come back in forty minutes. We'll also put on a new protective film for free.",
        "audio": "/teap/audio/s6-l-1a-05-t6.mp3"
      }
    ],
    "question": "What did the woman do last night?",
    "options": [
      "She dropped her phone",
      "She bought a protective film",
      "She backed up her phone",
      "She checked the repair price"
    ],
    "answer": 2,
    "audioQuestion": "/teap/audio/s6-l-1a-05-q.mp3",
    "jaScript": "女：すみません、スマホを落として画面にひびが入ってしまいました。今日修理できますか？\n男：機種を確認しますね。はい、部品の在庫があります。修理は約40分で9,800円です。\n女：40分なら大丈夫です。写真やデータはスマホに残りますか？\n男：ほとんどの場合、残ります。ただ念のため、可能であれば修理前にバックアップを取ることをおすすめします。\n女：昨夜バックアップを取ったので大丈夫です。お願いします。\n男：ありがとうございます。40分後にお戻りください。新しい保護フィルムも無料でお付けします。",
    "evidence": "I backed up my phone last night, so that's fine.",
    "explanation": "修理前にバックアップを勧められ、女性は昨夜すでにバックアップを取ったと答えた。",
    "trapType": "勧めに対する既済の対応を聞き取る型"
  },
  {
    "id": "L-1A-06",
    "num": 6,
    "part": "1A",
    "situation": "学生がヨガ教室に電話で体験レッスンについて聞いています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Hello, I've never done yoga before, but I'd like to try a trial lesson.",
        "audio": "/teap/audio/s6-l-1a-06-t1.mp3"
      },
      {
        "speaker": "W",
        "text": "Welcome. Trial lessons are held on Wednesday evenings and Sunday mornings. The trial fee is 1,000 yen.",
        "audio": "/teap/audio/s6-l-1a-06-t2.mp3"
      },
      {
        "speaker": "M",
        "text": "I work part-time on Wednesday evenings, so Sunday morning would be better. What should I bring?",
        "audio": "/teap/audio/s6-l-1a-06-t3.mp3"
      },
      {
        "speaker": "W",
        "text": "Just comfortable clothes and a towel. We lend yoga mats for free during the trial.",
        "audio": "/teap/audio/s6-l-1a-06-t4.mp3"
      },
      {
        "speaker": "M",
        "text": "That's helpful. If I decide to join after the trial, how much is the monthly fee?",
        "audio": "/teap/audio/s6-l-1a-06-t5.mp3"
      },
      {
        "speaker": "W",
        "text": "It's 7,000 yen a month for unlimited lessons. But please decide after you try it on Sunday.",
        "audio": "/teap/audio/s6-l-1a-06-t6.mp3"
      }
    ],
    "question": "Why does the man choose the Sunday morning lesson?",
    "options": [
      "It is cheaper than the Wednesday lesson",
      "He works part-time on Wednesday evenings",
      "Yoga mats are free only on Sundays",
      "The monthly fee is lower on Sundays"
    ],
    "answer": 1,
    "audioQuestion": "/teap/audio/s6-l-1a-06-q.mp3",
    "jaScript": "男：もしもし、ヨガは初めてなのですが、体験レッスンを受けてみたいです。\n女：いらっしゃいませ。体験レッスンは水曜日の夜と日曜日の朝に行っています。体験料金は1,000円です。\n男：水曜日の夜はアルバイトがあるので、日曜日の朝の方がいいです。何を持って行けばいいですか？\n女：動きやすい服装とタオルだけで大丈夫です。体験中はヨガマットを無料でお貸しします。\n男：助かります。体験の後に決めたら、月会費はいくらですか？\n女：月7,000円でレッスン受け放題です。ただ、日曜日に体験してから決めてくださいね。",
    "evidence": "I work part-time on Wednesday evenings, so Sunday morning would be better.",
    "explanation": "水曜日の夜はアルバイトがあるため、男性は日曜日の朝の体験レッスンを選んだ。",
    "trapType": "曜日を選ぶ理由を聞き取る型"
  },
  {
    "id": "L-1A-07",
    "num": 7,
    "part": "1A",
    "situation": "学生が写真店でプリントの注文について相談しています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Hi, I'd like to print some photos from my trip. I have about fifty photos on my phone.",
        "audio": "/teap/audio/s6-l-1a-07-t1.mp3"
      },
      {
        "speaker": "M",
        "text": "Of course. Standard prints are 40 yen each. If you print fifty or more, the price drops to 30 yen each.",
        "audio": "/teap/audio/s6-l-1a-07-t2.mp3"
      },
      {
        "speaker": "W",
        "text": "Then printing all fifty would be 1,500 yen. How long will it take?",
        "audio": "/teap/audio/s6-l-1a-07-t3.mp3"
      },
      {
        "speaker": "M",
        "text": "For fifty prints, about one hour. You can also order a photo book, but that takes five days.",
        "audio": "/teap/audio/s6-l-1a-07-t4.mp3"
      },
      {
        "speaker": "W",
        "text": "I need them for a party tonight, so I'll just take the prints today. I'll think about the photo book later.",
        "audio": "/teap/audio/s6-l-1a-07-t5.mp3"
      },
      {
        "speaker": "M",
        "text": "Understood. Please choose the photos on that machine, and they'll be ready in one hour.",
        "audio": "/teap/audio/s6-l-1a-07-t6.mp3"
      }
    ],
    "question": "How much will the woman pay for the prints?",
    "options": [
      "1,500 yen",
      "2,000 yen",
      "40 yen",
      "50 yen"
    ],
    "answer": 0,
    "audioQuestion": "/teap/audio/s6-l-1a-07-q.mp3",
    "jaScript": "女：こんにちは、旅行の写真をプリントしたいのですが。スマホに50枚くらいあります。\n男：もちろんです。標準プリントは1枚40円です。50枚以上プリントすると、1枚30円になります。\n女：では50枚全部で1,500円ですね。どのくらい時間がかかりますか？\n男：50枚なら約1時間です。フォトブックも注文できますが、そちらは5日かかります。\n女：今夜のパーティーに必要なので、今日はプリントだけにします。フォトブックはまた考えます。\n男：承知しました。あちらの機械で写真を選んでください。1時間で仕上がります。",
    "evidence": "Then printing all fifty would be 1,500 yen.",
    "explanation": "50枚以上で1枚30円になるため、50枚で1,500円。40円は通常の1枚あたりの価格である。",
    "trapType": "金額の計算型"
  },
  {
    "id": "L-1A-08",
    "num": 8,
    "part": "1A",
    "situation": "学生が駐輪場の管理事務所で定期契約について聞いています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Hello, I ride my bicycle to the station every day. I'd like a monthly contract for this bicycle parking area.",
        "audio": "/teap/audio/s6-l-1a-08-t1.mp3"
      },
      {
        "speaker": "W",
        "text": "Certainly. A monthly contract is 2,000 yen. If you pay for six months at once, it's 10,000 yen, so you save 2,000 yen.",
        "audio": "/teap/audio/s6-l-1a-08-t2.mp3"
      },
      {
        "speaker": "M",
        "text": "That's a good deal, but I'm moving to another city in three months for an exchange program.",
        "audio": "/teap/audio/s6-l-1a-08-t3.mp3"
      },
      {
        "speaker": "W",
        "text": "Then the monthly contract is better for you, because we cannot refund the six-month plan.",
        "audio": "/teap/audio/s6-l-1a-08-t4.mp3"
      },
      {
        "speaker": "M",
        "text": "I'll take the monthly contract for now. What do I need to sign up?",
        "audio": "/teap/audio/s6-l-1a-08-t5.mp3"
      },
      {
        "speaker": "W",
        "text": "Please fill in this form and show me your ID. Your sticker will be ready today.",
        "audio": "/teap/audio/s6-l-1a-08-t6.mp3"
      }
    ],
    "question": "Why does the man choose the monthly contract?",
    "options": [
      "It is cheaper than the six-month plan in total",
      "The six-month plan is sold out",
      "He does not have his ID with him",
      "He will move away in three months"
    ],
    "answer": 3,
    "audioQuestion": "/teap/audio/s6-l-1a-08-q.mp3",
    "jaScript": "男：こんにちは、毎日自転車で駅まで来ています。この駐輪場の定期契約をしたいのですが。\n女：かしこまりました。月額契約は2,000円です。6か月分を一度に払うと10,000円で、2,000円お得になります。\n男：お得ですね。でも3か月後に交換留学で別の都市に引っ越すんです。\n女：それなら月額契約の方がよいです。6か月プランは返金できないからです。\n男：今は月額契約にします。申し込みには何が必要ですか？\n女：こちらの用紙にご記入の上、身分証を見せてください。ステッカーは今日お渡しできます。",
    "evidence": "I'm moving to another city in three months for an exchange program.",
    "explanation": "6か月プランはお得だが返金不可で、男性は3か月後に引っ越すため月額契約を選んだ。",
    "trapType": "割引より条件を優先する型"
  },
  {
    "id": "L-1A-09",
    "num": 9,
    "part": "1A",
    "situation": "学生が大学合唱団の部室でオーディションの申し込みについて聞いています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Hi, I'd like to join the university choir. I heard there is an audition.",
        "audio": "/teap/audio/s6-l-1a-09-t1.mp3"
      },
      {
        "speaker": "M",
        "text": "Yes, auditions are next Tuesday and Thursday. You need to sing one song of your choice, without accompaniment.",
        "audio": "/teap/audio/s6-l-1a-09-t2.mp3"
      },
      {
        "speaker": "W",
        "text": "I have a class on Tuesday evening. Can I come on Thursday instead?",
        "audio": "/teap/audio/s6-l-1a-09-t3.mp3"
      },
      {
        "speaker": "M",
        "text": "Thursday is fine. Please sign up on this sheet and choose a time between five and seven.",
        "audio": "/teap/audio/s6-l-1a-09-t4.mp3"
      },
      {
        "speaker": "W",
        "text": "I'll take six o'clock. Should I bring anything with me?",
        "audio": "/teap/audio/s6-l-1a-09-t5.mp3"
      },
      {
        "speaker": "M",
        "text": "Just your student card. We practice every Monday and Thursday, so please check your schedule before the audition.",
        "audio": "/teap/audio/s6-l-1a-09-t6.mp3"
      }
    ],
    "question": "What must the woman do at the audition?",
    "options": [
      "Play the piano for the choir",
      "Bring a song sheet for everyone",
      "Sing a song without accompaniment",
      "Practice every Monday and Thursday"
    ],
    "answer": 2,
    "audioQuestion": "/teap/audio/s6-l-1a-09-q.mp3",
    "jaScript": "女：こんにちは、大学合唱団に入りたいのですが。オーディションがあると聞きました。\n男：はい、オーディションは来週火曜日と木曜日です。伴奏なしで、好きな曲を1曲歌ってください。\n女：火曜日の夜は授業があるんです。代わりに木曜日に来てもいいですか？\n男：木曜日で大丈夫です。このシートに名前を書いて、5時から7時の間で時間を選んでください。\n女：6時にします。何か持って来るものはありますか？\n男：学生証だけです。練習は毎週月曜日と木曜日なので、オーディション前にスケジュールを確認しておいてください。",
    "evidence": "You need to sing one song of your choice, without accompaniment.",
    "explanation": "オーディションでは伴奏なしで好きな曲を1曲歌う必要がある。月・木は入団後の練習日である。",
    "trapType": "手続きの内容を聞き取る型"
  },
  {
    "id": "L-1A-10",
    "num": 10,
    "part": "1A",
    "situation": "学生が電話で農園の収穫体験を予約しています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Hello, I'd like to book a harvesting experience at your farm this weekend. What can we pick now?",
        "audio": "/teap/audio/s6-l-1a-10-t1.mp3"
      },
      {
        "speaker": "W",
        "text": "Thank you for calling. Strawberries are finished, but tomatoes and cucumbers are ready now. The experience is 1,800 yen per person.",
        "audio": "/teap/audio/s6-l-1a-10-t2.mp3"
      },
      {
        "speaker": "M",
        "text": "My little sister loves tomatoes, so that's perfect. There will be three of us, including my mother.",
        "audio": "/teap/audio/s6-l-1a-10-t3.mp3"
      },
      {
        "speaker": "W",
        "text": "Children under ten are half price. How old is your sister?",
        "audio": "/teap/audio/s6-l-1a-10-t4.mp3"
      },
      {
        "speaker": "M",
        "text": "She is eight, so she is half price. Can we come on Sunday at ten?",
        "audio": "/teap/audio/s6-l-1a-10-t5.mp3"
      },
      {
        "speaker": "W",
        "text": "Sunday at ten is available. Please wear clothes that can get dirty, and bring a bag for the vegetables.",
        "audio": "/teap/audio/s6-l-1a-10-t6.mp3"
      }
    ],
    "question": "What will the family pick at the farm?",
    "options": [
      "Strawberries",
      "Tomatoes and cucumbers",
      "Only cucumbers",
      "Apples"
    ],
    "answer": 1,
    "audioQuestion": "/teap/audio/s6-l-1a-10-q.mp3",
    "jaScript": "男：もしもし、今週末に農園の収穫体験を予約したいのですが。今は何が摘めますか？\n女：お電話ありがとうございます。イチゴは終わりましたが、今はトマトとキュウリが採れます。体験は1人1,800円です。\n男：妹がトマト大好きなので、ちょうどいいです。母を含めて3人です。\n女：10歳未満のお子様は半額です。妹さんは何歳ですか？\n男：8歳なので半額ですね。日曜日の10時に来てもいいですか？\n女：日曜日の10時は空いています。汚れてもよい服装で、野菜を入れる袋をお持ちください。",
    "evidence": "Strawberries are finished, but tomatoes and cucumbers are ready now.",
    "explanation": "イチゴの時期は終わっており、今採れるのはトマトとキュウリだと案内されている。",
    "trapType": "終わった候補と今の候補を区別する型"
  },
  {
    "id": "L-1B-11",
    "num": 11,
    "part": "1B",
    "situation": "地震早期警報の仕組みについての短い講義を聞いています。",
    "turns": [
      {
        "speaker": "M",
        "text": "When an earthquake happens, two kinds of waves travel through the ground. The first wave, called the P-wave, moves quickly but causes only small shaking. The second wave, the S-wave, moves more slowly but brings the strong shaking that damages buildings. Earthquake early warning systems use this difference in speed. Sensors near the center of the earthquake detect the fast P-wave and immediately send an alert by radio, which travels far faster than either wave. This gives people farther away a few seconds, or sometimes tens of seconds, to prepare before the strong shaking arrives. The warning cannot stop the earthquake, but even a few seconds can be enough to stop a train or move away from falling objects.",
        "audio": "/teap/audio/s6-l-1b-11-t1.mp3"
      }
    ],
    "question": "How does the early warning system give people time to prepare?",
    "options": [
      "It detects the fast P-wave and sends an alert by radio",
      "It stops the S-wave before it reaches cities",
      "It predicts earthquakes days in advance",
      "It makes buildings stronger during shaking"
    ],
    "answer": 0,
    "audioQuestion": "/teap/audio/s6-l-1b-11-q.mp3",
    "jaScript": "男：地震が起きると、2種類の波が地面を伝わります。P波と呼ばれる最初の波は速く進みますが、小さな揺れしか起こしません。S波という2番目の波はよりゆっくり進みますが、建物を壊す強い揺れをもたらします。地震早期警報システムはこの速度の違いを利用します。震源近くのセンサーが速いP波を検知し、どちらの波よりもはるかに速い電波で直ちに警報を送ります。これにより、遠くにいる人々は強い揺れが来る前に数秒、時には数十秒の準備時間を得られます。警報は地震を止めることはできませんが、数秒でも電車を止めたり、落下物から離れたりするには十分なことがあります。",
    "evidence": "Sensors near the center of the earthquake detect the fast P-wave and immediately send an alert by radio",
    "explanation": "速いP波を検知して電波で警報を送るため、強いS波が届く前に数秒の猶予が得られると説明されている。",
    "trapType": "仕組みの聞き取り型"
  },
  {
    "id": "L-1B-12",
    "num": 12,
    "part": "1B",
    "situation": "折り紙の歴史についての短い講義を聞いています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Origami, the art of folding paper, developed in Japan over several centuries. Paper was once expensive, so early origami was used mainly for ceremonies and gifts among wealthy families, rather than as a children's game. By the Edo period, cheaper paper allowed ordinary people to enjoy folding, and instruction books showing how to make cranes, boats, and flowers were published. In the twentieth century, a Japanese artist named Akira Yoshizawa created a system of symbols, such as arrows and dotted lines, to show folding steps. Thanks to this system, people anywhere in the world could follow origami instructions without reading Japanese, and origami spread internationally. Today, origami ideas are even used in engineering, for example to fold solar panels on satellites.",
        "audio": "/teap/audio/s6-l-1b-12-t1.mp3"
      }
    ],
    "question": "Why did origami spread around the world in the twentieth century?",
    "options": [
      "Paper became cheaper in the Edo period",
      "Satellites needed folding solar panels",
      "Wealthy families gave origami as gifts",
      "A symbol system made instructions easy to follow"
    ],
    "answer": 3,
    "audioQuestion": "/teap/audio/s6-l-1b-12-q.mp3",
    "jaScript": "女：紙を折る芸術である折り紙は、日本で数世紀かけて発展しました。紙はかつて高価だったため、初期の折り紙は子どもの遊びというより、裕福な家庭の儀式や贈り物に主に使われました。江戸時代になると安い紙により一般の人々も折ることを楽しめるようになり、鶴や船、花の作り方を示す解説書が出版されました。20世紀には、吉澤章という日本の芸術家が、矢印や点線などの記号で折り方の手順を示す体系を作りました。この体系のおかげで、世界中の人々が日本語を読まなくても折り紙の説明に従えるようになり、折り紙は国際的に広がりました。今日では、人工衛星の太陽光パネルを折りたたむなど、工学にも折り紙のアイデアが使われています。",
    "evidence": "people anywhere in the world could follow origami instructions without reading Japanese",
    "explanation": "吉澤章の記号体系により、日本語が読めなくても折り方に従えるようになり、折り紙が国際的に広がった。",
    "trapType": "理由を聞き取る型"
  },
  {
    "id": "L-1B-13",
    "num": 13,
    "part": "1B",
    "situation": "心理学入門の授業紹介を聞いています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Welcome to Introduction to Psychology. In this course, we will ask how the mind works and why people behave the way they do. In the first half of the term, we will study memory, learning, and perception, with simple experiments you can try in class. In the second half, we will look at personality and social psychology, including why people follow groups. Your grade will be based on a midterm report, a final exam, and participation in two online surveys. Please note that the surveys are anonymous, and your answers will never affect your grade. The textbook is available online for free, so you do not need to buy a paper copy unless you prefer one.",
        "audio": "/teap/audio/s6-l-1b-13-t1.mp3"
      }
    ],
    "question": "What does the teacher say about the online surveys?",
    "options": [
      "They replace the final exam",
      "They are anonymous and do not affect grades by their answers",
      "Students must buy them online",
      "They are held in the first half of the term"
    ],
    "answer": 1,
    "audioQuestion": "/teap/audio/s6-l-1b-13-q.mp3",
    "jaScript": "女：心理学入門へようこそ。この授業では、心がどう働くか、なぜ人々がそのように振る舞うかを問います。前半では記憶、学習、知覚を、授業で試せる簡単な実験とともに学びます。後半では性格と社会心理学、人が集団に従う理由を含めて見ていきます。成績は中間レポート、期末試験、そして2回のオンライン調査への参加で決まります。調査は匿名で、回答が成績に影響することは決してありません。教科書はオンラインで無料で入手できるので、希望する場合を除き、紙の本を買う必要はありません。",
    "evidence": "the surveys are anonymous, and your answers will never affect your grade",
    "explanation": "オンライン調査は匿名で、回答内容が成績に影響することはないと説明されている。",
    "trapType": "条件の聞き取り型"
  },
  {
    "id": "L-1B-14",
    "num": 14,
    "part": "1B",
    "situation": "星空観察会の案内を聞いています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Announcement. The university astronomy club will hold a star-watching event on the roof of the science building on Friday, November 14th, from seven to nine in the evening. Club members will set up telescopes so that visitors can see Saturn and its rings, as well as the craters of the moon. Admission is free, and no reservation is needed. However, if the sky is cloudy, the event will be cancelled, and a notice will be posted on the club's social media page by five o'clock. Please wear warm clothes, because the roof is windy at night. Hot drinks will be sold near the entrance for 200 yen.",
        "audio": "/teap/audio/s6-l-1b-14-t1.mp3"
      }
    ],
    "question": "What will happen if the sky is cloudy on the day of the event?",
    "options": [
      "The event will move indoors",
      "Visitors will watch a film about Saturn",
      "The event will be cancelled",
      "Telescopes will be set up in the science building"
    ],
    "answer": 2,
    "audioQuestion": "/teap/audio/s6-l-1b-14-q.mp3",
    "jaScript": "男：お知らせします。大学天文部は11月14日金曜日の午後7時から9時まで、理学部棟の屋上で星空観察会を開きます。部員が望遠鏡を設置し、来場者は土星とその環や、月のクレーターを見ることができます。入場は無料で、予約は不要です。ただし、空が曇っていればイベントは中止され、5時までに部のSNSページに通知が掲載されます。夜の屋上は風が強いので、暖かい服装で来てください。入口近くでは温かい飲み物が200円で販売されます。",
    "evidence": "if the sky is cloudy, the event will be cancelled",
    "explanation": "曇りの場合は観察会は中止され、5時までにSNSに通知が出ると案内されている。",
    "trapType": "条件と結果の聞き取り型"
  },
  {
    "id": "L-1B-15",
    "num": 15,
    "part": "1B",
    "situation": "蜂蜜ができるまでについての短い講義を聞いています。",
    "turns": [
      {
        "speaker": "W",
        "text": "How is honey made? A worker bee flies from flower to flower, collecting a sweet liquid called nectar with its long tongue. The nectar is stored in a special stomach, where enzymes begin to break down its sugars. Back at the hive, the bee passes the nectar to other bees, mouth to mouth, and each time more water is removed. Finally, the bees place the thick liquid into honeycomb cells and fan it with their wings to dry it further. When the water content falls below about twenty percent, the honey is ready, and the bees seal the cell with wax. A single bee produces only about one twelfth of a teaspoon of honey in its whole life, so every spoonful represents the work of many bees.",
        "audio": "/teap/audio/s6-l-1b-15-t1.mp3"
      }
    ],
    "question": "Why do bees fan the honey with their wings?",
    "options": [
      "To dry it further",
      "To cool the hive in summer",
      "To mix the enzymes into it",
      "To seal the cells with wax"
    ],
    "answer": 0,
    "audioQuestion": "/teap/audio/s6-l-1b-15-q.mp3",
    "jaScript": "女：蜂蜜はどう作られるのでしょうか。働き蜂は花から花へ飛び、長い舌で蜜と呼ばれる甘い液体を集めます。蜜は特別な胃に蓄えられ、そこで酵素が糖を分解し始めます。巣に戻ると、蜂は口移しで他の蜂に蜜を渡し、そのたびに水分がさらに除かれます。最後に、蜂たちは濃くなった液体を蜂の巣の部屋に入れ、羽で扇いでさらに乾かします。水分量が約20％以下になると蜂蜜の完成で、蜂たちは部屋を蜜ろうで封をします。1匹の蜂が一生で作る蜂蜜はティースプーンの約12分の1ほどなので、スプーン1杯は多くの蜂の働きの結晶なのです。",
    "evidence": "fan it with their wings to dry it further",
    "explanation": "蜂は羽で扇いで蜂蜜をさらに乾燥させ、水分量を約20％以下にする。",
    "trapType": "目的を聞き取る型"
  },
  {
    "id": "L-1B-16",
    "num": 16,
    "part": "1B",
    "situation": "印刷技術の歴史についての短い講義を聞いています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Before printing, every book had to be copied by hand, so books were rare and extremely expensive. In China, printers carved whole pages into wooden blocks and pressed them onto paper, a method used for centuries. In the fifteenth century, Johannes Gutenberg in Germany developed a system using movable metal letters that could be rearranged to print different pages. This made it possible to print hundreds of copies quickly and cheaply. As books became affordable, ideas spread faster across Europe, and literacy gradually increased. Interestingly, Gutenberg himself did not become rich from his invention; he lost money in a legal dispute. But his printing press changed the way knowledge was shared, in a way that some historians compare to the arrival of the internet.",
        "audio": "/teap/audio/s6-l-1b-16-t1.mp3"
      }
    ],
    "question": "What was new about Gutenberg's printing system?",
    "options": [
      "It carved whole pages into wooden blocks",
      "It copied books by hand more neatly",
      "It printed only in China",
      "It used movable metal letters that could be rearranged"
    ],
    "answer": 3,
    "audioQuestion": "/teap/audio/s6-l-1b-16-q.mp3",
    "jaScript": "男：印刷の前は、すべての本を手で写さなければならなかったため、本は珍しく非常に高価でした。中国では、印刷業者がページ全体を木の版に彫り、紙に押し付けていました。この方法は何世紀も使われました。15世紀、ドイツのヨハネス・グーテンベルクは、並べ替えて異なるページを印刷できる金属の活字を使う方式を開発しました。これにより、何百部も速く安く印刷できるようになりました。本が手頃になると、アイデアはヨーロッパ中に速く広がり、識字率も徐々に上がりました。興味深いことに、グーテンベルク自身は発明で金持ちにはならず、法的な争いでお金を失いました。しかし彼の印刷機は知識の共有の仕方を変え、歴史家の中にはインターネットの登場に例える人もいます。",
    "evidence": "a system using movable metal letters that could be rearranged to print different pages",
    "explanation": "グーテンベルクの新しさは、並べ替え可能な金属活字により異なるページを速く安く印刷できた点である。",
    "trapType": "従来方式との違いを聞き取る型"
  },
  {
    "id": "L-1B-17",
    "num": 17,
    "part": "1B",
    "situation": "発酵食品と健康についての短い講義を聞いています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Fermented foods, such as miso, yogurt, kimchi, and natto, have been eaten for centuries, long before people understood why they were useful. Fermentation happens when helpful bacteria or yeast break down sugars in food, producing acids that prevent harmful bacteria from growing. This is why fermented foods keep longer without refrigeration. Recent research suggests that these helpful bacteria may also support the health of our intestines, where a huge community of bacteria lives. However, scientists warn that the effects differ from person to person, and fermented foods are not medicine. Eating a variety of foods, including fermented ones, is probably more important than relying on any single product.",
        "audio": "/teap/audio/s6-l-1b-17-t1.mp3"
      }
    ],
    "question": "Why do fermented foods keep longer without refrigeration?",
    "options": [
      "They contain a lot of sugar",
      "They are always kept in sealed jars",
      "Acids produced during fermentation stop harmful bacteria",
      "Helpful bacteria eat all the food first"
    ],
    "answer": 2,
    "audioQuestion": "/teap/audio/s6-l-1b-17-q.mp3",
    "jaScript": "女：味噌、ヨーグルト、キムチ、納豆などの発酵食品は、なぜ役立つのか人々が理解するずっと前から、何世紀も食べられてきました。発酵は、有益な細菌や酵母が食品中の糖を分解し、有害な細菌の増殖を防ぐ酸を作るときに起こります。発酵食品が冷蔵なしで長持ちするのはこのためです。最近の研究では、これらの有益な細菌が、巨大な細菌の共同体が住む腸の健康も支える可能性が示唆されています。ただし科学者は、効果は人によって異なり、発酵食品は薬ではないと警告しています。発酵食品を含む多様な食品を食べることが、単一の製品に頼ることよりおそらく重要です。",
    "evidence": "producing acids that prevent harmful bacteria from growing. This is why fermented foods keep longer without refrigeration.",
    "explanation": "発酵で生じる酸が有害な細菌の増殖を防ぐため、発酵食品は冷蔵なしでも長持ちする。",
    "trapType": "理由を聞き取る型"
  },
  {
    "id": "L-1B-18",
    "num": 18,
    "part": "1B",
    "situation": "大学合唱団のコンサート案内を聞いています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Announcement. The university choir will give its annual concert on Sunday, December 7th, at three in the afternoon in the main hall. This year, sixty members will perform songs from Japan, Germany, and Brazil, including a piece written by a student in the music department. Tickets are 800 yen for students and 1,200 yen for the general public, and they can be bought at the student center or at the door. Please note that the doors will open thirty minutes before the concert, and latecomers will be asked to wait until the first song ends. Photography during the performance is not allowed, but the choir will post an official video online the following week.",
        "audio": "/teap/audio/s6-l-1b-18-t1.mp3"
      }
    ],
    "question": "What will happen to people who arrive after the concert starts?",
    "options": [
      "They cannot buy tickets at the door",
      "They must wait until the first song ends",
      "They will be seated in the main hall immediately",
      "They can take photographs from the entrance"
    ],
    "answer": 1,
    "audioQuestion": "/teap/audio/s6-l-1b-18-q.mp3",
    "jaScript": "男：お知らせします。大学合唱団は12月7日日曜日の午後3時に、メインホールで毎年のコンサートを行います。今年は60人の部員が日本、ドイツ、ブラジルの歌を演奏し、音楽学科の学生が書いた曲も含まれます。チケットは学生800円、一般1,200円で、学生センターまたは当日入口で購入できます。開場はコンサートの30分前で、遅れて来た方は最初の曲が終わるまで待つようお願いされます。演奏中の撮影はできませんが、合唱団は翌週に公式動画をオンラインに投稿します。",
    "evidence": "latecomers will be asked to wait until the first song ends",
    "explanation": "遅れて来た人は、最初の曲が終わるまで待つよう案内されている。",
    "trapType": "条件の聞き取り型"
  },
  {
    "id": "L-1B-19",
    "num": 19,
    "part": "1B",
    "situation": "方言研究の授業紹介を聞いています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Welcome to the study of Japanese dialects. Many students think dialects are simply incorrect versions of standard Japanese, but linguists see them differently. Each dialect has its own grammar, sounds, and history, and it preserves words that have disappeared from the standard language. In this course, we will listen to recordings from different regions and compare how the same meaning is expressed. For your final project, you will interview a speaker of a dialect, perhaps a grandparent or a person from your hometown, and analyze one feature of their speech. Please remember to ask for permission before recording anyone. There is no midterm exam; the project and weekly short quizzes will decide your grade.",
        "audio": "/teap/audio/s6-l-1b-19-t1.mp3"
      }
    ],
    "question": "What must students do before recording a dialect speaker?",
    "options": [
      "Take a weekly quiz",
      "Compare recordings from different regions",
      "Write a midterm report",
      "Ask the speaker for permission"
    ],
    "answer": 3,
    "audioQuestion": "/teap/audio/s6-l-1b-19-q.mp3",
    "jaScript": "女：日本語の方言研究へようこそ。多くの学生は方言を標準語の単なる間違った形だと思っていますが、言語学者は違った見方をします。各方言には独自の文法、音、歴史があり、標準語から消えた言葉を残しています。この授業では、異なる地域の録音を聞き、同じ意味がどう表現されるかを比較します。最終プロジェクトでは、祖父母や出身地の人など、方言話者にインタビューし、その話し方の特徴を1つ分析します。録音する前には必ず許可を取ることを忘れないでください。中間試験はなく、プロジェクトと毎週の小テストで成績が決まります。",
    "evidence": "Please remember to ask for permission before recording anyone.",
    "explanation": "最終プロジェクトで方言話者を録音する前に、必ず許可を取るよう注意されている。",
    "trapType": "指示の聞き取り型"
  },
  {
    "id": "L-1B-20",
    "num": 20,
    "part": "1B",
    "situation": "キャンパスの桜マップ配布のお知らせを聞いています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Announcement. To help students and visitors enjoy the cherry blossoms on campus, the university has prepared a free cherry blossom map. The map shows the best viewing spots, including the old trees near the main gate and the quiet path behind the library, as well as the expected flowering dates for each area. Maps are available at the information desk in the main building and at the library entrance from today until the end of April. An online version with photographs can also be downloaded from the university website. Please remember that picnics are allowed on the central lawn, but please take all your trash home with you, and do not climb the trees or break branches.",
        "audio": "/teap/audio/s6-l-1b-20-t1.mp3"
      }
    ],
    "question": "Where can people get the cherry blossom map?",
    "options": [
      "At the information desk and the library entrance",
      "Only on the university website",
      "At the main gate and the central lawn",
      "From students on the quiet path"
    ],
    "answer": 0,
    "audioQuestion": "/teap/audio/s6-l-1b-20-q.mp3",
    "jaScript": "男：お知らせします。学生や来訪者がキャンパスの桜を楽しめるよう、大学は無料の桜マップを用意しました。マップには、正門近くの古木や図書館裏の静かな小道などおすすめの観賞スポットと、各エリアの予想開花日が示されています。マップは今日から4月末まで、本館の案内デスクと図書館入口で入手できます。写真付きのオンライン版も大学ウェブサイトからダウンロードできます。中央の芝生ではピクニックが可能ですが、ごみはすべて持ち帰り、木に登ったり枝を折ったりしないでください。",
    "evidence": "Maps are available at the information desk in the main building and at the library entrance",
    "explanation": "桜マップは本館の案内デスクと図書館入口で配布され、オンライン版もダウンロードできる。",
    "trapType": "場所の聞き取り型"
  },
  {
    "id": "L-1C-21",
    "num": 21,
    "part": "1C",
    "situation": "学生課の担当者がサークル別の予算配分について話しています。グラフを見ながら聞いてください。",
    "turns": [
      {
        "speaker": "W",
        "text": "Let me explain how this year's club budget was divided among four groups of clubs. Sports clubs received the largest share, 1,800,000 yen. Culture clubs came next with 1,400,000 yen. Music clubs received 900,000 yen, and volunteer clubs received the smallest amount, 600,000 yen.",
        "audio": "/teap/audio/s6-l-1c-21-t1.mp3"
      }
    ],
    "question": "Which chart correctly shows the club budget allocation?",
    "options": [
      "Chart A",
      "Chart B",
      "Chart C",
      "Chart D"
    ],
    "chartOptions": [
      {
        "type": "bar",
        "title": "Club Budget Allocation",
        "unit": "yen",
        "max": 2000000,
        "items": [
          {
            "label": "Sports",
            "value": 1400000
          },
          {
            "label": "Culture",
            "value": 1800000
          },
          {
            "label": "Music",
            "value": 900000
          },
          {
            "label": "Volunteer",
            "value": 600000
          }
        ]
      },
      {
        "type": "bar",
        "title": "Club Budget Allocation",
        "unit": "yen",
        "max": 2000000,
        "items": [
          {
            "label": "Sports",
            "value": 1800000
          },
          {
            "label": "Culture",
            "value": 1400000
          },
          {
            "label": "Music",
            "value": 900000
          },
          {
            "label": "Volunteer",
            "value": 600000
          }
        ]
      },
      {
        "type": "bar",
        "title": "Club Budget Allocation",
        "unit": "yen",
        "max": 2000000,
        "items": [
          {
            "label": "Sports",
            "value": 1800000
          },
          {
            "label": "Culture",
            "value": 1400000
          },
          {
            "label": "Music",
            "value": 600000
          },
          {
            "label": "Volunteer",
            "value": 900000
          }
        ]
      },
      {
        "type": "bar",
        "title": "Club Budget Allocation",
        "unit": "yen",
        "max": 2000000,
        "items": [
          {
            "label": "Sports",
            "value": 1800000
          },
          {
            "label": "Culture",
            "value": 900000
          },
          {
            "label": "Music",
            "value": 1400000
          },
          {
            "label": "Volunteer",
            "value": 600000
          }
        ]
      }
    ],
    "answer": 1,
    "jaScript": "女：今年のサークル予算が4つのグループにどう配分されたか説明します。スポーツ系サークルが最も多く180万円を受け取りました。次が文化系サークルで140万円です。音楽系サークルは90万円、ボランティア系サークルは最も少なく60万円でした。",
    "evidence": "Sports clubs received the largest share, 1,800,000 yen. Culture clubs came next with 1,400,000 yen. Music clubs received 900,000 yen, and volunteer clubs received the smallest amount, 600,000 yen.",
    "explanation": "正解は Chart B（Sports 1800000 / Culture 1400000 / Music 900000 / Volunteer 600000）。",
    "trapType": "数値の入れ替え型グラフ"
  },
  {
    "id": "L-1C-22",
    "num": 22,
    "part": "1C",
    "situation": "気象観測担当が月別の平均気温について話しています。グラフを見ながら聞いてください。",
    "turns": [
      {
        "speaker": "M",
        "text": "Here are the average monthly temperatures in our city for the first half of this year. January was the coldest month, at 5 degrees. February rose slightly to 6 degrees, and March reached 10 degrees. April was 15 degrees, May climbed to 20 degrees, and June was the warmest of these months, at 24 degrees.",
        "audio": "/teap/audio/s6-l-1c-22-t1.mp3"
      }
    ],
    "question": "Which chart correctly shows the average monthly temperatures?",
    "options": [
      "Chart A",
      "Chart B",
      "Chart C",
      "Chart D"
    ],
    "chartOptions": [
      {
        "type": "line",
        "title": "Average Monthly Temperature",
        "unit": "degrees Celsius",
        "max": 30,
        "labels": [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun"
        ],
        "values": [
          6,
          5,
          10,
          15,
          20,
          24
        ]
      },
      {
        "type": "line",
        "title": "Average Monthly Temperature",
        "unit": "degrees Celsius",
        "max": 30,
        "labels": [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun"
        ],
        "values": [
          5,
          6,
          15,
          10,
          20,
          24
        ]
      },
      {
        "type": "line",
        "title": "Average Monthly Temperature",
        "unit": "degrees Celsius",
        "max": 30,
        "labels": [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun"
        ],
        "values": [
          5,
          6,
          10,
          15,
          24,
          20
        ]
      },
      {
        "type": "line",
        "title": "Average Monthly Temperature",
        "unit": "degrees Celsius",
        "max": 30,
        "labels": [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun"
        ],
        "values": [
          5,
          6,
          10,
          15,
          20,
          24
        ]
      }
    ],
    "answer": 3,
    "jaScript": "男：今年前半の当市の月別平均気温をお伝えします。1月が最も寒く5度でした。2月は6度と少し上がり、3月は10度に達しました。4月は15度、5月は20度に上がり、6月はこの中で最も暖かく24度でした。",
    "evidence": "January was the coldest month, at 5 degrees. February rose slightly to 6 degrees, and March reached 10 degrees. April was 15 degrees, May climbed to 20 degrees, and June was the warmest of these months, at 24 degrees.",
    "explanation": "正解は Chart D（5 / 6 / 10 / 15 / 20 / 24）。",
    "trapType": "数値の入れ替え型グラフ"
  },
  {
    "id": "L-1C-23",
    "num": 23,
    "part": "1C",
    "situation": "学生食堂の担当者が好きな昼食のアンケート結果について話しています。グラフを見ながら聞いてください。",
    "turns": [
      {
        "speaker": "W",
        "text": "We asked students about their favorite lunch at the cafeteria. Rice bowls were the most popular, chosen by 340 students. Sandwiches came second with 260 students. Pasta was chosen by 210 students, and salads were the least popular choice, with 150 students.",
        "audio": "/teap/audio/s6-l-1c-23-t1.mp3"
      }
    ],
    "question": "Which chart correctly shows the favorite lunch survey results?",
    "options": [
      "Chart A",
      "Chart B",
      "Chart C",
      "Chart D"
    ],
    "chartOptions": [
      {
        "type": "bar",
        "title": "Favorite Lunch Survey",
        "unit": "students",
        "max": 400,
        "items": [
          {
            "label": "Rice Bowls",
            "value": 340
          },
          {
            "label": "Sandwiches",
            "value": 260
          },
          {
            "label": "Pasta",
            "value": 210
          },
          {
            "label": "Salads",
            "value": 150
          }
        ]
      },
      {
        "type": "bar",
        "title": "Favorite Lunch Survey",
        "unit": "students",
        "max": 400,
        "items": [
          {
            "label": "Rice Bowls",
            "value": 260
          },
          {
            "label": "Sandwiches",
            "value": 340
          },
          {
            "label": "Pasta",
            "value": 210
          },
          {
            "label": "Salads",
            "value": 150
          }
        ]
      },
      {
        "type": "bar",
        "title": "Favorite Lunch Survey",
        "unit": "students",
        "max": 400,
        "items": [
          {
            "label": "Rice Bowls",
            "value": 340
          },
          {
            "label": "Sandwiches",
            "value": 210
          },
          {
            "label": "Pasta",
            "value": 260
          },
          {
            "label": "Salads",
            "value": 150
          }
        ]
      },
      {
        "type": "bar",
        "title": "Favorite Lunch Survey",
        "unit": "students",
        "max": 400,
        "items": [
          {
            "label": "Rice Bowls",
            "value": 340
          },
          {
            "label": "Sandwiches",
            "value": 260
          },
          {
            "label": "Pasta",
            "value": 150
          },
          {
            "label": "Salads",
            "value": 210
          }
        ]
      }
    ],
    "answer": 0,
    "jaScript": "女：学生食堂で好きな昼食について学生に聞きました。丼ものが最も人気で、340人の学生に選ばれました。サンドイッチが2番目で260人です。パスタは210人に選ばれ、サラダは最も少なく150人でした。",
    "evidence": "Rice bowls were the most popular, chosen by 340 students. Sandwiches came second with 260 students. Pasta was chosen by 210 students, and salads were the least popular choice, with 150 students.",
    "explanation": "正解は Chart A（Rice Bowls 340 / Sandwiches 260 / Pasta 210 / Salads 150）。",
    "trapType": "数値の入れ替え型グラフ"
  },
  {
    "id": "L-1C-24",
    "num": 24,
    "part": "1C",
    "situation": "図書館の担当者が月別の貸出冊数について話しています。グラフを見ながら聞いてください。",
    "turns": [
      {
        "speaker": "M",
        "text": "Let me report the number of books borrowed from the university library each month this spring. In March, students borrowed 4,800 books. April jumped to 6,200 as the new term began. May was even busier, with 6,900 books. In June, borrowing fell to 5,700, and in July it rose again to 7,400 as students prepared their final reports.",
        "audio": "/teap/audio/s6-l-1c-24-t1.mp3"
      }
    ],
    "question": "Which chart correctly shows the monthly library book loans?",
    "options": [
      "Chart A",
      "Chart B",
      "Chart C",
      "Chart D"
    ],
    "chartOptions": [
      {
        "type": "line",
        "title": "Library Book Loans by Month",
        "unit": "books",
        "max": 8000,
        "labels": [
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul"
        ],
        "values": [
          4800,
          6900,
          6200,
          5700,
          7400
        ]
      },
      {
        "type": "line",
        "title": "Library Book Loans by Month",
        "unit": "books",
        "max": 8000,
        "labels": [
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul"
        ],
        "values": [
          4800,
          6200,
          6900,
          7400,
          5700
        ]
      },
      {
        "type": "line",
        "title": "Library Book Loans by Month",
        "unit": "books",
        "max": 8000,
        "labels": [
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul"
        ],
        "values": [
          4800,
          6200,
          6900,
          5700,
          7400
        ]
      },
      {
        "type": "line",
        "title": "Library Book Loans by Month",
        "unit": "books",
        "max": 8000,
        "labels": [
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul"
        ],
        "values": [
          6200,
          4800,
          6900,
          5700,
          7400
        ]
      }
    ],
    "answer": 2,
    "jaScript": "男：今春、大学図書館から毎月借りられた本の冊数をお伝えします。3月は学生が4,800冊借りました。4月は新学期が始まり6,200冊に跳ね上がりました。5月はさらに忙しく6,900冊でした。6月は5,700冊に減り、7月は学生が最終レポートの準備をしたため7,400冊に再び増えました。",
    "evidence": "In March, students borrowed 4,800 books. April jumped to 6,200 as the new term began. May was even busier, with 6,900 books. In June, borrowing fell to 5,700, and in July it rose again to 7,400 as students prepared their final reports.",
    "explanation": "正解は Chart C（4800 / 6200 / 6900 / 5700 / 7400）。",
    "trapType": "数値の入れ替え型グラフ"
  },
  {
    "id": "L-1C-25",
    "num": 25,
    "part": "1C",
    "situation": "イベント主催者が参加者の年代別割合について話しています。グラフを見ながら聞いてください。",
    "turns": [
      {
        "speaker": "W",
        "text": "Here is the age breakdown of participants at last month's community event. People in their twenties made up the largest group, at 35 percent. Those in their thirties accounted for 28 percent. Participants in their forties were 22 percent, and people aged fifty and over made up the remaining 15 percent.",
        "audio": "/teap/audio/s6-l-1c-25-t1.mp3"
      }
    ],
    "question": "Which chart correctly shows the age breakdown of the participants?",
    "options": [
      "Chart A",
      "Chart B",
      "Chart C",
      "Chart D"
    ],
    "chartOptions": [
      {
        "type": "bar",
        "title": "Event Participants by Age",
        "unit": "percent",
        "max": 50,
        "items": [
          {
            "label": "20s",
            "value": 28
          },
          {
            "label": "30s",
            "value": 35
          },
          {
            "label": "40s",
            "value": 22
          },
          {
            "label": "50+",
            "value": 15
          }
        ]
      },
      {
        "type": "bar",
        "title": "Event Participants by Age",
        "unit": "percent",
        "max": 50,
        "items": [
          {
            "label": "20s",
            "value": 35
          },
          {
            "label": "30s",
            "value": 28
          },
          {
            "label": "40s",
            "value": 22
          },
          {
            "label": "50+",
            "value": 15
          }
        ]
      },
      {
        "type": "bar",
        "title": "Event Participants by Age",
        "unit": "percent",
        "max": 50,
        "items": [
          {
            "label": "20s",
            "value": 35
          },
          {
            "label": "30s",
            "value": 28
          },
          {
            "label": "40s",
            "value": 15
          },
          {
            "label": "50+",
            "value": 22
          }
        ]
      },
      {
        "type": "bar",
        "title": "Event Participants by Age",
        "unit": "percent",
        "max": 50,
        "items": [
          {
            "label": "20s",
            "value": 35
          },
          {
            "label": "30s",
            "value": 22
          },
          {
            "label": "40s",
            "value": 28
          },
          {
            "label": "50+",
            "value": 15
          }
        ]
      }
    ],
    "answer": 1,
    "jaScript": "女：先月の地域イベント参加者の年代別内訳をお伝えします。20代が最も多く35％でした。30代は28％を占めました。40代の参加者は22％で、50歳以上が残りの15％でした。",
    "evidence": "People in their twenties made up the largest group, at 35 percent. Those in their thirties accounted for 28 percent. Participants in their forties were 22 percent, and people aged fifty and over made up the remaining 15 percent.",
    "explanation": "正解は Chart B（20s 35 / 30s 28 / 40s 22 / 50+ 15）。",
    "trapType": "割合の入れ替え型グラフ"
  }
];
