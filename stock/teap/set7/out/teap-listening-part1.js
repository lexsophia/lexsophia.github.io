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
    "situation": "学生が靴の修理店で靴の修理について相談しています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Hello, the heel of my shoe came off on my way here. Can you repair it today?",
        "audio": "/teap/audio/s7-l-1a-01-t1.mp3"
      },
      {
        "speaker": "M",
        "text": "Let me see. The heel can be glued back, but the sole is also worn thin. Replacing the whole sole would take three days and cost 4,500 yen.",
        "audio": "/teap/audio/s7-l-1a-01-t2.mp3"
      },
      {
        "speaker": "W",
        "text": "I need these shoes for a presentation tomorrow, so three days is too long.",
        "audio": "/teap/audio/s7-l-1a-01-t3.mp3"
      },
      {
        "speaker": "M",
        "text": "Then we can just fix the heel today for 1,200 yen. It will be ready in one hour, but the sole will still be thin.",
        "audio": "/teap/audio/s7-l-1a-01-t4.mp3"
      },
      {
        "speaker": "W",
        "text": "That works. I'll have the sole replaced next week when I have more time.",
        "audio": "/teap/audio/s7-l-1a-01-t5.mp3"
      },
      {
        "speaker": "M",
        "text": "Certainly. Please come back at four o'clock to pick them up.",
        "audio": "/teap/audio/s7-l-1a-01-t6.mp3"
      }
    ],
    "question": "What will the woman have done today?",
    "options": [
      "Only the heel will be fixed",
      "The whole sole will be replaced",
      "Both the heel and the sole will be replaced",
      "She will buy a new pair of shoes"
    ],
    "answer": 0,
    "audioQuestion": "/teap/audio/s7-l-1a-01-q.mp3",
    "jaScript": "女：こんにちは、来る途中で靴のかかとが取れてしまいました。今日修理できますか？\n男：拝見します。かかとは接着できますが、靴底も薄くなっています。靴底全体を交換すると3日かかり、4,500円です。\n女：明日発表でこの靴が必要なので、3日は長すぎます。\n男：では今日はかかとだけ1,200円で直しましょう。1時間で仕上がりますが、靴底は薄いままです。\n女：それでお願いします。靴底の交換は、時間のある来週にします。\n男：承知しました。4時にお受け取りにお越しください。",
    "evidence": "Then we can just fix the heel today for 1,200 yen.",
    "explanation": "靴底の交換は3日かかり明日の発表に間に合わないため、今日はかかとの修理だけを頼み、靴底は来週にすることにした。",
    "trapType": "期限のために範囲を絞る型"
  },
  {
    "id": "L-1A-02",
    "num": 2,
    "part": "1A",
    "situation": "学生が旅行代理店で列車の旅について相談しています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Hello, I'd like to travel around Kyushu by train next month. Is there a pass I can use for several days?",
        "audio": "/teap/audio/s7-l-1a-02-t1.mp3"
      },
      {
        "speaker": "W",
        "text": "Yes. We have a three-day pass for 12,000 yen and a five-day pass for 16,000 yen. Both cover most local and express trains.",
        "audio": "/teap/audio/s7-l-1a-02-t2.mp3"
      },
      {
        "speaker": "M",
        "text": "My trip is four days, but on the last day I'll just stay in the city and walk around.",
        "audio": "/teap/audio/s7-l-1a-02-t3.mp3"
      },
      {
        "speaker": "W",
        "text": "Then the three-day pass should be enough, and you can use it on your first three days of travel.",
        "audio": "/teap/audio/s7-l-1a-02-t4.mp3"
      },
      {
        "speaker": "M",
        "text": "That saves money. Can I also reserve seats with the pass?",
        "audio": "/teap/audio/s7-l-1a-02-t5.mp3"
      },
      {
        "speaker": "W",
        "text": "Yes, you can reserve up to six seats for free at any station ticket office.",
        "audio": "/teap/audio/s7-l-1a-02-t6.mp3"
      }
    ],
    "question": "Why does the man choose the three-day pass?",
    "options": [
      "The five-day pass is sold out",
      "He will not use trains on the last day",
      "His trip is only three days long",
      "The three-day pass includes free seat reservations"
    ],
    "answer": 1,
    "audioQuestion": "/teap/audio/s7-l-1a-02-q.mp3",
    "jaScript": "男：こんにちは、来月列車で九州を回りたいのですが、数日使えるパスはありますか？\n女：はい。3日間12,000円と5日間16,000円のパスがあります。どちらもほとんどの普通列車と特急が使えます。\n男：旅行は4日間ですが、最終日は市内にいて歩いて回るだけです。\n女：でしたら3日間パスで十分で、最初の3日間に使えます。\n男：節約になりますね。パスで座席の予約もできますか？\n女：はい、どの駅のみどりの窓口でも無料で6回まで指定席を予約できます。",
    "evidence": "on the last day I'll just stay in the city and walk around",
    "explanation": "旅行は4日間だが最終日は列車を使わないため、3日間パスで足りると判断した。座席予約はどちらのパスでも可能。",
    "trapType": "日程の内訳から選択が決まる型"
  },
  {
    "id": "L-1A-03",
    "num": 3,
    "part": "1A",
    "situation": "学生がスポーツジムの受付で入会について聞いています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Excuse me, I'm thinking of joining this gym. What membership plans do you have?",
        "audio": "/teap/audio/s7-l-1a-03-t1.mp3"
      },
      {
        "speaker": "M",
        "text": "We have a full plan for 8,000 yen a month, which you can use any time. There is also a weekday daytime plan for 5,500 yen, but it cannot be used after six in the evening or on weekends.",
        "audio": "/teap/audio/s7-l-1a-03-t2.mp3"
      },
      {
        "speaker": "W",
        "text": "My classes finish at three, so I could come in the afternoon on weekdays. But I also want to swim on Sunday mornings.",
        "audio": "/teap/audio/s7-l-1a-03-t3.mp3"
      },
      {
        "speaker": "M",
        "text": "In that case, the daytime plan would not cover Sundays. The full plan would be better for you.",
        "audio": "/teap/audio/s7-l-1a-03-t4.mp3"
      },
      {
        "speaker": "W",
        "text": "You're right. I'll take the full plan, then. Is there an entrance fee?",
        "audio": "/teap/audio/s7-l-1a-03-t5.mp3"
      },
      {
        "speaker": "M",
        "text": "Normally it is 5,000 yen, but this month it is free for students. Please show me your student card.",
        "audio": "/teap/audio/s7-l-1a-03-t6.mp3"
      }
    ],
    "question": "Why does the woman choose the full plan?",
    "options": [
      "Her classes finish late in the evening",
      "The daytime plan has an entrance fee",
      "She wants to use the gym on Sundays",
      "The full plan is cheaper this month"
    ],
    "answer": 2,
    "audioQuestion": "/teap/audio/s7-l-1a-03-q.mp3",
    "jaScript": "女：すみません、このジムへの入会を考えています。どんな会員プランがありますか？\n男：いつでも使える月8,000円のフルプランがあります。平日昼間のプランは5,500円ですが、夕方6時以降と週末は使えません。\n女：授業は3時に終わるので平日の午後は来られます。でも日曜の朝に泳ぎたいんです。\n男：その場合、昼間プランでは日曜日が使えません。フルプランのほうがよいでしょう。\n女：そうですね。ではフルプランにします。入会金はありますか？\n男：通常5,000円ですが、今月は学生は無料です。学生証を見せてください。",
    "evidence": "But I also want to swim on Sunday mornings.",
    "explanation": "平日昼間プランは週末に使えないため、日曜朝に泳ぎたい女性はフルプランを選んだ。",
    "trapType": "利用条件の制約で希望が変わる型"
  },
  {
    "id": "L-1A-04",
    "num": 4,
    "part": "1A",
    "situation": "学生が英会話スクールに電話で体験レッスンの予約をしています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Hello, I'd like to book a free trial lesson. I'm available on Saturday afternoon.",
        "audio": "/teap/audio/s7-l-1a-04-t1.mp3"
      },
      {
        "speaker": "W",
        "text": "Thank you. On Saturday we have group lessons at two and at four. There is also a private lesson at five, but the trial for private lessons costs 1,000 yen.",
        "audio": "/teap/audio/s7-l-1a-04-t2.mp3"
      },
      {
        "speaker": "M",
        "text": "I'd rather try a group lesson for free. Which level is the two o'clock class?",
        "audio": "/teap/audio/s7-l-1a-04-t3.mp3"
      },
      {
        "speaker": "W",
        "text": "The two o'clock class is for beginners, and the four o'clock class is for intermediate students.",
        "audio": "/teap/audio/s7-l-1a-04-t4.mp3"
      },
      {
        "speaker": "M",
        "text": "I studied abroad for a year, so the intermediate class at four sounds right for me.",
        "audio": "/teap/audio/s7-l-1a-04-t5.mp3"
      },
      {
        "speaker": "W",
        "text": "Then I'll book you for the four o'clock group lesson on Saturday. Please arrive ten minutes early.",
        "audio": "/teap/audio/s7-l-1a-04-t6.mp3"
      }
    ],
    "question": "Which trial lesson will the man take?",
    "options": [
      "The beginners' group lesson at two",
      "The private lesson at five",
      "The intermediate lesson on Sunday",
      "The intermediate group lesson at four"
    ],
    "answer": 3,
    "audioQuestion": "/teap/audio/s7-l-1a-04-q.mp3",
    "jaScript": "男：もしもし、無料体験レッスンを予約したいのですが。土曜日の午後が空いています。\n女：ありがとうございます。土曜日は2時と4時にグループレッスンがあります。5時に個人レッスンもありますが、個人レッスンの体験は1,000円かかります。\n男：無料のグループレッスンを試したいです。2時のクラスはどのレベルですか？\n女：2時のクラスは初級、4時のクラスは中級です。\n男：1年間留学していたので、4時の中級クラスが合っていると思います。\n女：では土曜日の4時のグループレッスンで予約します。10分前にお越しください。",
    "evidence": "the intermediate class at four sounds right for me",
    "explanation": "留学経験があるため初級ではなく中級を選び、無料のグループレッスンである土曜4時の回を予約した。",
    "trapType": "レベルと料金で候補を消す型"
  },
  {
    "id": "L-1A-05",
    "num": 5,
    "part": "1A",
    "situation": "学生が家電店に電話で洗濯機の配送日時を変更しています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Hello, I'm supposed to have a washing machine delivered this Friday morning, but I have to go to university then. Can I change the time?",
        "audio": "/teap/audio/s7-l-1a-05-t1.mp3"
      },
      {
        "speaker": "M",
        "text": "Of course. On Friday we also have a slot between two and four in the afternoon. Would that work?",
        "audio": "/teap/audio/s7-l-1a-05-t2.mp3"
      },
      {
        "speaker": "W",
        "text": "My class ends at three thirty, so I might not be home by two. Is there anything later?",
        "audio": "/teap/audio/s7-l-1a-05-t3.mp3"
      },
      {
        "speaker": "M",
        "text": "On Saturday morning we can deliver between nine and eleven. That is the next available slot.",
        "audio": "/teap/audio/s7-l-1a-05-t4.mp3"
      },
      {
        "speaker": "W",
        "text": "Saturday morning is fine. I'll be at home all morning.",
        "audio": "/teap/audio/s7-l-1a-05-t5.mp3"
      },
      {
        "speaker": "M",
        "text": "Then I'll change your delivery to Saturday between nine and eleven. We will call you thirty minutes before we arrive.",
        "audio": "/teap/audio/s7-l-1a-05-t6.mp3"
      }
    ],
    "question": "When will the washing machine be delivered?",
    "options": [
      "On Saturday morning",
      "On Friday morning",
      "On Friday afternoon",
      "On Saturday afternoon"
    ],
    "answer": 0,
    "audioQuestion": "/teap/audio/s7-l-1a-05-q.mp3",
    "jaScript": "女：もしもし、今週金曜日の午前中に洗濯機の配送予定なのですが、その時間は大学に行かなくてはなりません。時間を変更できますか？\n男：もちろんです。金曜日は午後2時から4時の枠もあります。いかがですか？\n女：授業が3時半に終わるので、2時には帰れないかもしれません。もっと遅い時間はありますか？\n男：土曜日の午前9時から11時なら配送できます。それが次の空き枠です。\n女：土曜日の午前で大丈夫です。午前中はずっと家にいます。\n男：では配送を土曜日の9時から11時に変更します。到着の30分前にお電話します。",
    "evidence": "I'll change your delivery to Saturday between nine and eleven.",
    "explanation": "金曜午前は大学、金曜午後も授業で間に合わない可能性があるため、土曜午前9時から11時に変更した。",
    "trapType": "候補を1つずつ消していく型"
  },
  {
    "id": "L-1A-06",
    "num": 6,
    "part": "1A",
    "situation": "学生が劇場の窓口でチケットの払い戻しについて相談しています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Excuse me, I bought two tickets for tonight's play, but my friend is sick. Can I get a refund for one ticket?",
        "audio": "/teap/audio/s7-l-1a-06-t1.mp3"
      },
      {
        "speaker": "W",
        "text": "I'm sorry, we cannot refund tickets on the day of the performance. But you can exchange a ticket for another date for a fee of 500 yen.",
        "audio": "/teap/audio/s7-l-1a-06-t2.mp3"
      },
      {
        "speaker": "M",
        "text": "Another date? The play runs until Sunday, right? Could I move both tickets to Sunday?",
        "audio": "/teap/audio/s7-l-1a-06-t3.mp3"
      },
      {
        "speaker": "W",
        "text": "Sunday is almost sold out, but there are two seats together in the back row.",
        "audio": "/teap/audio/s7-l-1a-06-t4.mp3"
      },
      {
        "speaker": "M",
        "text": "The back row is fine if my friend can come. Let's move both tickets to Sunday.",
        "audio": "/teap/audio/s7-l-1a-06-t5.mp3"
      },
      {
        "speaker": "W",
        "text": "Certainly. The exchange fee is 500 yen per ticket, so 1,000 yen in total.",
        "audio": "/teap/audio/s7-l-1a-06-t6.mp3"
      }
    ],
    "question": "What does the man decide to do?",
    "options": [
      "Get a refund for both tickets",
      "Exchange both tickets for Sunday",
      "Watch the play alone tonight",
      "Exchange one ticket for Sunday"
    ],
    "answer": 1,
    "audioQuestion": "/teap/audio/s7-l-1a-06-q.mp3",
    "jaScript": "男：すみません、今夜の演劇のチケットを2枚買ったのですが、友人が病気になってしまいました。1枚だけ払い戻しできますか？\n女：申し訳ありません、当日のチケットは払い戻しできません。ただし、500円の手数料で別の日に変更できます。\n男：別の日ですか？公演は日曜日までですよね。2枚とも日曜日に変更できますか？\n女：日曜日はほぼ満席ですが、後列に並びの席が2つあります。\n男：友人が来られるなら後列で大丈夫です。2枚とも日曜日に変更してください。\n女：承知しました。変更手数料は1枚500円で、合計1,000円です。",
    "evidence": "Let's move both tickets to Sunday.",
    "explanation": "当日の払い戻しはできないため、友人と一緒に見られるよう2枚とも日曜日に変更した。",
    "trapType": "払い戻し不可から変更に切り替える型"
  },
  {
    "id": "L-1A-07",
    "num": 7,
    "part": "1A",
    "situation": "学生が農家民泊に電話で予約をしています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Hello, I'd like to stay at your farm guesthouse for two nights in August. Do you have a room for two people?",
        "audio": "/teap/audio/s7-l-1a-07-t1.mp3"
      },
      {
        "speaker": "M",
        "text": "Thank you. We have a room with a shared bathroom for 6,000 yen per person per night, including dinner and breakfast. A room with a private bathroom is 8,000 yen.",
        "audio": "/teap/audio/s7-l-1a-07-t2.mp3"
      },
      {
        "speaker": "W",
        "text": "We are students, so the cheaper room is fine. Can we also try picking vegetables in the morning?",
        "audio": "/teap/audio/s7-l-1a-07-t3.mp3"
      },
      {
        "speaker": "M",
        "text": "Yes, guests can join the morning harvest for free. We start at six, before breakfast. Please bring clothes you don't mind getting dirty.",
        "audio": "/teap/audio/s7-l-1a-07-t4.mp3"
      },
      {
        "speaker": "W",
        "text": "Six is early, but it sounds fun. We'll join on the second morning.",
        "audio": "/teap/audio/s7-l-1a-07-t5.mp3"
      },
      {
        "speaker": "M",
        "text": "Great. Then I'll reserve the shared-bathroom room for two nights. Dinner is at six thirty, so please arrive by six.",
        "audio": "/teap/audio/s7-l-1a-07-t6.mp3"
      }
    ],
    "question": "Which room will the woman stay in?",
    "options": [
      "A room without meals",
      "A room with a private bathroom",
      "A room with a shared bathroom",
      "A room for one person"
    ],
    "answer": 2,
    "audioQuestion": "/teap/audio/s7-l-1a-07-q.mp3",
    "jaScript": "女：もしもし、8月に2泊、農家民泊に泊まりたいのですが。2名の部屋はありますか？\n男：ありがとうございます。共同浴室の部屋は夕食と朝食付きで1人1泊6,000円です。専用浴室の部屋は8,000円です。\n女：学生なので安い部屋で大丈夫です。朝に野菜の収穫体験もできますか？\n男：はい、宿泊者は無料で朝の収穫に参加できます。朝食前の6時に始めます。汚れてもよい服装をお持ちください。\n女：6時は早いですが、楽しそうです。2日目の朝に参加します。\n男：承知しました。では共同浴室の部屋を2泊で予約します。夕食は6時半なので、6時までにお越しください。",
    "evidence": "We are students, so the cheaper room is fine.",
    "explanation": "学生で予算を抑えたいため、専用浴室の8,000円ではなく共同浴室の6,000円の部屋を選んだ。",
    "trapType": "料金で部屋を選ぶ型"
  },
  {
    "id": "L-1A-08",
    "num": 8,
    "part": "1A",
    "situation": "学生が自転車店で自転車の購入について相談しています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Hello, I'm looking for a bicycle for commuting to university. It's about five kilometers each way.",
        "audio": "/teap/audio/s7-l-1a-08-t1.mp3"
      },
      {
        "speaker": "W",
        "text": "For that distance, a city bike with gears would be comfortable. This model is 38,000 yen. We also have an electric model for 95,000 yen.",
        "audio": "/teap/audio/s7-l-1a-08-t2.mp3"
      },
      {
        "speaker": "M",
        "text": "The electric one is over my budget. But there is a steep hill near my apartment. Will the city bike be all right?",
        "audio": "/teap/audio/s7-l-1a-08-t3.mp3"
      },
      {
        "speaker": "W",
        "text": "It has seven gears, so the hill should be manageable. Many students use this model on that hill.",
        "audio": "/teap/audio/s7-l-1a-08-t4.mp3"
      },
      {
        "speaker": "M",
        "text": "Then I'll take the city bike. Can I pick it up today?",
        "audio": "/teap/audio/s7-l-1a-08-t5.mp3"
      },
      {
        "speaker": "W",
        "text": "We need to adjust it and register it for theft prevention, so it will be ready tomorrow afternoon.",
        "audio": "/teap/audio/s7-l-1a-08-t6.mp3"
      }
    ],
    "question": "Why does the man not buy the electric bicycle?",
    "options": [
      "It has no gears for hills",
      "It is too heavy for commuting",
      "It will not be ready until tomorrow",
      "It costs more than his budget"
    ],
    "answer": 3,
    "audioQuestion": "/teap/audio/s7-l-1a-08-q.mp3",
    "jaScript": "男：こんにちは、大学への通学用の自転車を探しています。片道約5キロです。\n女：その距離なら、ギア付きのシティバイクが快適です。このモデルは38,000円です。電動モデルは95,000円です。\n男：電動は予算オーバーです。でもアパートの近くに急な坂があります。シティバイクで大丈夫ですか？\n女：7段ギアなので、坂も何とかなるはずです。多くの学生がその坂でこのモデルを使っています。\n男：ではシティバイクにします。今日受け取れますか？\n女：調整と防犯登録が必要なので、明日の午後に仕上がります。",
    "evidence": "The electric one is over my budget.",
    "explanation": "電動モデルは95,000円で予算を超えるため、38,000円のギア付きシティバイクを選んだ。",
    "trapType": "予算を理由に希望を変更する型"
  },
  {
    "id": "L-1A-09",
    "num": 9,
    "part": "1A",
    "situation": "学生が乗馬クラブに電話で乗馬体験の申し込みをしています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Hello, I'd like to try horse riding for the first time. Do you have a lesson for beginners?",
        "audio": "/teap/audio/s7-l-1a-09-t1.mp3"
      },
      {
        "speaker": "M",
        "text": "Yes, we have a thirty-minute trial lesson for 4,000 yen and a sixty-minute lesson for 7,000 yen. Both include a helmet and boots.",
        "audio": "/teap/audio/s7-l-1a-09-t2.mp3"
      },
      {
        "speaker": "W",
        "text": "I'm a little nervous, so thirty minutes sounds safer for the first time.",
        "audio": "/teap/audio/s7-l-1a-09-t3.mp3"
      },
      {
        "speaker": "M",
        "text": "That's a good choice. The thirty-minute lessons are at ten in the morning and two in the afternoon on weekends.",
        "audio": "/teap/audio/s7-l-1a-09-t4.mp3"
      },
      {
        "speaker": "W",
        "text": "Two in the afternoon on Sunday, please. What should I wear?",
        "audio": "/teap/audio/s7-l-1a-09-t5.mp3"
      },
      {
        "speaker": "M",
        "text": "Please wear long pants. We will lend you everything else. Please arrive twenty minutes early to meet your horse.",
        "audio": "/teap/audio/s7-l-1a-09-t6.mp3"
      }
    ],
    "question": "Why does the woman choose the thirty-minute lesson?",
    "options": [
      "She feels nervous about riding for the first time",
      "The sixty-minute lesson is full on Sunday",
      "She cannot arrive twenty minutes early",
      "She does not have long pants"
    ],
    "answer": 0,
    "audioQuestion": "/teap/audio/s7-l-1a-09-q.mp3",
    "jaScript": "女：もしもし、初めて乗馬を体験したいのですが。初心者向けのレッスンはありますか？\n男：はい、30分の体験レッスンが4,000円、60分が7,000円です。どちらもヘルメットとブーツが含まれます。\n女：少し不安なので、初めては30分のほうが安心そうです。\n男：よい選択です。30分レッスンは週末の午前10時と午後2時です。\n女：日曜日の午後2時でお願いします。服装はどうすればいいですか？\n男：長ズボンをはいてきてください。他はすべてお貸しします。馬と顔合わせするため、20分前にお越しください。",
    "evidence": "I'm a little nervous, so thirty minutes sounds safer for the first time.",
    "explanation": "初めてで不安なため、60分ではなく30分の体験レッスンを選んだ。",
    "trapType": "理由を聞き取る型"
  },
  {
    "id": "L-1A-10",
    "num": 10,
    "part": "1A",
    "situation": "学生が楽器店でバイオリンの弦の交換について相談しています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Hello, one of the strings on my violin broke. Could you replace it?",
        "audio": "/teap/audio/s7-l-1a-10-t1.mp3"
      },
      {
        "speaker": "W",
        "text": "Of course. A single string costs 1,800 yen, including the work. But the other strings look quite old. Replacing all four would be 6,000 yen.",
        "audio": "/teap/audio/s7-l-1a-10-t2.mp3"
      },
      {
        "speaker": "M",
        "text": "I have a concert next month. Would new strings sound different at first?",
        "audio": "/teap/audio/s7-l-1a-10-t3.mp3"
      },
      {
        "speaker": "W",
        "text": "Yes, new strings need about a week to settle, and their pitch changes easily during that time. If you replace all four now, they will be stable well before the concert.",
        "audio": "/teap/audio/s7-l-1a-10-t4.mp3"
      },
      {
        "speaker": "M",
        "text": "Then replacing all four now makes sense. Please do that.",
        "audio": "/teap/audio/s7-l-1a-10-t5.mp3"
      },
      {
        "speaker": "W",
        "text": "Certainly. It will take about thirty minutes. You can wait in the shop.",
        "audio": "/teap/audio/s7-l-1a-10-t6.mp3"
      }
    ],
    "question": "What will the woman do to the man's violin?",
    "options": [
      "Replace only the broken string",
      "Replace all four strings",
      "Repair the body of the violin",
      "Tune the violin for the concert"
    ],
    "answer": 1,
    "audioQuestion": "/teap/audio/s7-l-1a-10-q.mp3",
    "jaScript": "男：こんにちは、バイオリンの弦が1本切れてしまいました。交換していただけますか？\n女：もちろんです。1本の交換は作業込みで1,800円です。ただ、他の弦もかなり古そうです。4本全部交換すると6,000円です。\n男：来月コンサートがあります。新しい弦は最初、音が変わりますか？\n女：はい、新しい弦は落ち着くまで約1週間かかり、その間は音程が変わりやすいです。今4本全部交換すれば、コンサートのずっと前に安定します。\n男：では今4本全部交換するのがよさそうです。お願いします。\n女：承知しました。約30分かかります。店内でお待ちいただけます。",
    "evidence": "Then replacing all four now makes sense. Please do that.",
    "explanation": "他の弦も古く、新しい弦が安定するまで1週間かかるため、来月のコンサートに備えて4本全部交換することにした。",
    "trapType": "将来の予定から範囲を広げる型"
  },
  {
    "id": "L-1B-11",
    "num": 11,
    "part": "1B",
    "situation": "海流の仕組みについての短い講義を聞いています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Ocean currents are like huge rivers flowing through the sea. The main cause of surface currents is the wind. Winds that blow steadily in the same direction push the surface water along, and the rotation of the Earth bends these currents to the right in the Northern Hemisphere and to the left in the Southern Hemisphere. Warm currents carry heat from the equator toward the poles, while cold currents bring cold water back. This movement helps keep the Earth's climate mild. For example, a warm current flows past Japan and brings warm, moist air that affects the country's weather and fishing grounds. Deep below the surface, there are also slow currents driven by differences in water temperature and saltiness, and a complete journey around the world can take a thousand years.",
        "audio": "/teap/audio/s7-l-1b-11-t1.mp3"
      }
    ],
    "question": "What is the main cause of surface ocean currents?",
    "options": [
      "Differences in saltiness",
      "The wind",
      "The rotation of the Earth alone",
      "Warm air from the equator"
    ],
    "answer": 1,
    "audioQuestion": "/teap/audio/s7-l-1b-11-q.mp3",
    "jaScript": "男：海流は海の中を流れる巨大な川のようなものです。表層流の主な原因は風です。同じ方向に絶えず吹く風が表層の水を押し、地球の自転によって北半球では右に、南半球では左に曲げられます。暖流は赤道から極へ熱を運び、寒流は冷たい水を戻します。この動きが地球の気候を穏やかに保つのに役立ちます。例えば、日本のそばを流れる暖流は暖かく湿った空気をもたらし、日本の天気や漁場に影響します。深海には水温と塩分の違いによって動くゆっくりした流れもあり、世界を一周するのに千年かかることがあります。",
    "evidence": "The main cause of surface currents is the wind.",
    "explanation": "表層流の主な原因は風であり、地球の自転は流れの向きを曲げる働きをすると説明されている。",
    "trapType": "原因と付随要因を区別する型"
  },
  {
    "id": "L-1B-12",
    "num": 12,
    "part": "1B",
    "situation": "考古学入門の授業紹介を聞いています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Welcome to Introduction to Archaeology. In this course, we will learn how archaeologists reconstruct the lives of people in the past from objects they left behind, such as pottery, tools, and buildings. In the first half of the term, we will study methods of excavation and dating. In the second half, we will look at case studies from Japan and other countries. There will be one field trip to a museum in November, and attendance is required. Your grade will be based on a midterm report, a final exam, and short weekly comments. No previous knowledge of history is necessary, but please bring a notebook to the first class, because we will practice recording observations from the very beginning.",
        "audio": "/teap/audio/s7-l-1b-12-t1.mp3"
      }
    ],
    "question": "What is required in this course in November?",
    "options": [
      "A final exam at a museum",
      "A report about pottery",
      "Attendance on a field trip to a museum",
      "Weekly comments about excavations"
    ],
    "answer": 2,
    "audioQuestion": "/teap/audio/s7-l-1b-12-q.mp3",
    "jaScript": "女：考古学入門へようこそ。この授業では、土器や道具、建物など、過去の人々が残した物から彼らの生活をどう復元するかを学びます。前半では発掘と年代測定の方法を学び、後半では日本や他国の事例を見ます。11月に博物館へのフィールドトリップが1回あり、出席が必須です。成績は中間レポート、期末試験、毎週の短いコメントで決まります。歴史の予備知識は不要ですが、初回から観察の記録を練習するので、ノートを持ってきてください。",
    "evidence": "There will be one field trip to a museum in November, and attendance is required.",
    "explanation": "11月に博物館へのフィールドトリップがあり、出席が必須だと説明されている。",
    "trapType": "必須事項の聞き取り型"
  },
  {
    "id": "L-1B-13",
    "num": 13,
    "part": "1B",
    "situation": "植物園の特別展示の案内を聞いています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Announcement. The university botanical garden will hold a special exhibition of alpine plants from May 10th to May 25th in the glasshouse. Alpine plants grow high in the mountains, where the wind is strong and the growing season is short, so many of them are small and grow close to the ground. About eighty kinds of plants will be displayed, including some that rarely flower in lowland gardens. Admission to the exhibition is 300 yen for students, and a guided tour will be held every Sunday at eleven. Please note that the glasshouse will close at four thirty during the exhibition, thirty minutes earlier than usual, because the plants need careful temperature control in the evening.",
        "audio": "/teap/audio/s7-l-1b-13-t1.mp3"
      }
    ],
    "question": "Why will the glasshouse close earlier during the exhibition?",
    "options": [
      "The plants need temperature control in the evening",
      "The guided tour ends at four thirty",
      "Alpine plants only flower in the morning",
      "Students must leave before the garden closes"
    ],
    "answer": 0,
    "audioQuestion": "/teap/audio/s7-l-1b-13-q.mp3",
    "jaScript": "女：お知らせします。大学植物園は5月10日から25日まで、温室で高山植物の特別展示を開きます。高山植物は風が強く生育期間が短い山の高い場所に育つため、多くは小さく地面に張りつくように育ちます。平地の庭ではめったに咲かないものを含め、約80種類が展示されます。学生の入場料は300円で、毎週日曜日11時にガイドツアーがあります。なお、展示期間中は植物の夕方の温度管理が必要なため、温室は通常より30分早い4時半に閉まります。",
    "evidence": "the glasshouse will close at four thirty during the exhibition, thirty minutes earlier than usual, because the plants need careful temperature control in the evening",
    "explanation": "展示期間中は夕方の温度管理が必要なため、温室が通常より30分早く閉まると案内されている。",
    "trapType": "例外的な日程の理由を聞き取る型"
  },
  {
    "id": "L-1B-14",
    "num": 14,
    "part": "1B",
    "situation": "郵便の歴史についての短い講義を聞いています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Before modern postal systems, sending a letter was expensive and uncertain. In many countries, the person who received the letter had to pay, and the price depended on the distance and the number of pages. Because of this, people often refused to accept letters. A major change came in Britain in 1840, when the first postage stamp was introduced. Now the sender paid a fixed low price in advance, and the stamp proved that payment had been made. This simple idea spread around the world within a few decades. Railways and steamships then made delivery much faster, and by the early twentieth century, a letter could cross an ocean in about a week.",
        "audio": "/teap/audio/s7-l-1b-14-t1.mp3"
      }
    ],
    "question": "How did the postage stamp change the postal system?",
    "options": [
      "Letters became free to send",
      "Receivers paid a fixed price",
      "Railways began to carry letters",
      "Senders paid a fixed price in advance"
    ],
    "answer": 3,
    "audioQuestion": "/teap/audio/s7-l-1b-14-q.mp3",
    "jaScript": "男：近代的な郵便制度の前は、手紙を送るのは高価で不確実でした。多くの国では受け取る人が料金を払い、価格は距離とページ数で決まりました。そのため人々は手紙の受け取りを断ることも多かったのです。大きな変化は1840年のイギリスで、最初の郵便切手が導入されたときに訪れました。今や差出人が固定の安い料金を前払いし、切手が支払いの証明になりました。この単純なアイデアは数十年で世界に広がりました。鉄道と蒸気船が配達をはるかに速くし、20世紀初めには手紙が約1週間で海を渡れるようになりました。",
    "evidence": "Now the sender paid a fixed low price in advance, and the stamp proved that payment had been made.",
    "explanation": "切手の導入により、受け取る人ではなく差出人が固定料金を前払いする仕組みになった。",
    "trapType": "前後の仕組みを区別する型"
  },
  {
    "id": "L-1B-15",
    "num": 15,
    "part": "1B",
    "situation": "脳と音楽についての短い講義を聞いています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Listening to music activates many parts of the brain at the same time. Areas that process sound work together with areas involved in memory and emotion, which is why a song can suddenly bring back a vivid memory from years ago. Interestingly, when people listen to a familiar piece, their brains predict what note will come next. If the music surprises them, the brain reacts strongly, and this surprise is part of the pleasure of music. Some studies also suggest that learning to play an instrument in childhood can improve attention and language skills, although researchers warn that the effect is modest and should not be exaggerated. Music, in short, is both an art and a kind of exercise for the brain.",
        "audio": "/teap/audio/s7-l-1b-15-t1.mp3"
      }
    ],
    "question": "According to the lecture, why can a song bring back an old memory?",
    "options": [
      "Music makes people predict the next note",
      "Areas for sound, memory, and emotion work together",
      "Childhood music lessons improve language skills",
      "Surprise is part of the pleasure of music"
    ],
    "answer": 1,
    "audioQuestion": "/teap/audio/s7-l-1b-15-q.mp3",
    "jaScript": "女：音楽を聴くと脳の多くの部分が同時に活性化します。音を処理する領域が記憶や感情に関わる領域と連携するため、歌が何年も前の鮮明な記憶を突然呼び戻すことがあります。興味深いことに、なじみのある曲を聴くとき、脳は次に来る音を予測します。音楽が予測を裏切ると脳は強く反応し、この驚きが音楽の楽しみの一部です。子どもの頃に楽器を習うことが注意や言語能力を高める可能性を示す研究もありますが、研究者は効果は控えめで誇張すべきでないと警告しています。要するに音楽は芸術であると同時に、脳の運動のようなものです。",
    "evidence": "Areas that process sound work together with areas involved in memory and emotion, which is why a song can suddenly bring back a vivid memory from years ago.",
    "explanation": "音・記憶・感情の領域が連携するため、歌が昔の記憶を呼び戻すことがあると説明されている。",
    "trapType": "理由を聞き取る型"
  },
  {
    "id": "L-1B-16",
    "num": 16,
    "part": "1B",
    "situation": "気象観測ボランティア募集のお知らせを聞いています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Announcement. The city weather office is looking for volunteers to help observe rainfall and temperature in local neighborhoods. Volunteers will receive a simple rain gauge and will record the amount of rain once a day, in the morning. The records will be sent through a smartphone app and will help the office make more detailed flood warnings. No special knowledge is necessary, and training will be provided online in June. We are especially looking for volunteers in the northern part of the city, where there are few observation points. If you are interested, please apply on the city website by May 31st. Volunteers who continue for one year will receive a certificate from the mayor.",
        "audio": "/teap/audio/s7-l-1b-16-t1.mp3"
      }
    ],
    "question": "What will volunteers be asked to do?",
    "options": [
      "Make flood warnings for the city",
      "Train new volunteers online",
      "Record the amount of rain once a day",
      "Repair rain gauges in the north"
    ],
    "answer": 2,
    "audioQuestion": "/teap/audio/s7-l-1b-16-q.mp3",
    "jaScript": "男：お知らせします。市の気象部門は、地域の雨量と気温の観測を手伝うボランティアを募集しています。ボランティアには簡易な雨量計が渡され、1日1回、朝に雨量を記録します。記録はスマートフォンアプリで送られ、より詳細な洪水警報の作成に役立ちます。特別な知識は不要で、6月にオンラインで研修があります。特に、観測点が少ない市の北部でボランティアを求めています。関心のある方は5月31日までに市のウェブサイトで応募してください。1年間続けたボランティアには市長からの証明書が贈られます。",
    "evidence": "Volunteers will receive a simple rain gauge and will record the amount of rain once a day, in the morning.",
    "explanation": "ボランティアは雨量計を受け取り、毎朝1日1回雨量を記録してアプリで送る。",
    "trapType": "役割の聞き取り型"
  },
  {
    "id": "L-1B-17",
    "num": 17,
    "part": "1B",
    "situation": "デザイン入門の授業紹介を聞いています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Welcome to Introduction to Design. This course is not only for students who want to become designers. We will learn how design affects everyday life, from the shape of a chair to the layout of a smartphone screen. Each week, we will look at one theme, such as color, typography, or usability, and discuss real examples. There is no final exam. Instead, you will create a small design project of your own, such as a poster or a package, and present it in the last class. Drawing skill is not required; what matters is how clearly you can explain your ideas. Materials for the project will be provided in the studio, so you do not need to buy anything in advance.",
        "audio": "/teap/audio/s7-l-1b-17-t1.mp3"
      }
    ],
    "question": "What matters most in the design project?",
    "options": [
      "Explaining ideas clearly",
      "Drawing skill",
      "Buying good materials",
      "Choosing a popular theme"
    ],
    "answer": 0,
    "audioQuestion": "/teap/audio/s7-l-1b-17-q.mp3",
    "jaScript": "女：デザイン入門へようこそ。この授業はデザイナーを目指す学生だけのものではありません。椅子の形からスマートフォン画面のレイアウトまで、デザインが日常生活にどう影響するかを学びます。毎週、色やタイポグラフィ、使いやすさなどのテーマを1つ取り上げ、実際の例を議論します。期末試験はありません。代わりに、ポスターやパッケージなどの小さなデザインプロジェクトを自分で作り、最後の授業で発表します。描画の技術は不要で、大切なのは考えをどれだけ明確に説明できるかです。プロジェクトの材料はスタジオで用意されるので、事前に買う必要はありません。",
    "evidence": "Drawing skill is not required; what matters is how clearly you can explain your ideas.",
    "explanation": "描画技術は不要で、考えを明確に説明できることが大切だと説明されている。",
    "trapType": "否定表現の聞き取り型"
  },
  {
    "id": "L-1B-18",
    "num": 18,
    "part": "1B",
    "situation": "竹細工ワークショップの案内を聞いています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Announcement. A bamboo craft workshop will be held at the community center on Sunday, June 15th, from ten in the morning to three in the afternoon. A local craftsman will teach participants how to weave a small basket from thin strips of bamboo. The fee is 2,000 yen, including materials and lunch. The workshop is open to anyone aged twelve and over, but children under sixteen must be accompanied by an adult. Places are limited to fifteen people, so please register at the community center office by June 8th. Please wear clothes with long sleeves, because the edges of the bamboo strips can be sharp. Finished baskets can be taken home on the day.",
        "audio": "/teap/audio/s7-l-1b-18-t1.mp3"
      }
    ],
    "question": "What condition applies to participants under sixteen?",
    "options": [
      "They must pay an extra fee",
      "They must bring their own bamboo",
      "They must wear long sleeves",
      "They must come with an adult"
    ],
    "answer": 3,
    "audioQuestion": "/teap/audio/s7-l-1b-18-q.mp3",
    "jaScript": "男：お知らせします。6月15日日曜日、午前10時から午後3時まで、コミュニティセンターで竹細工ワークショップが開かれます。地元の職人が、細い竹ひごから小さなかごを編む方法を教えます。参加費は材料と昼食込みで2,000円です。12歳以上なら誰でも参加できますが、16歳未満は大人の同伴が必要です。定員は15名のため、6月8日までにコミュニティセンターの事務室で登録してください。竹ひごの端は鋭いことがあるので、長袖の服を着てください。完成したかごは当日持ち帰れます。",
    "evidence": "children under sixteen must be accompanied by an adult",
    "explanation": "12歳以上が対象だが、16歳未満は大人の同伴が必要と案内されている。",
    "trapType": "条件の聞き取り型"
  },
  {
    "id": "L-1B-19",
    "num": 19,
    "part": "1B",
    "situation": "宇宙ステーションでの生活についての短い講義を聞いています。",
    "turns": [
      {
        "speaker": "W",
        "text": "Life on a space station is very different from life on Earth. Because there is almost no gravity, astronauts float, and even sleeping requires a special bag attached to the wall so that they do not drift around. Water does not pour into a glass, so drinks are kept in sealed bags with straws. One of the biggest challenges is exercise. Without gravity, muscles and bones become weak quickly, so astronauts must exercise for about two hours every day using special machines. They also see a sunrise about every ninety minutes, because the station circles the Earth sixteen times a day. For this reason, windows are covered during sleep time to keep a regular daily rhythm.",
        "audio": "/teap/audio/s7-l-1b-19-t1.mp3"
      }
    ],
    "question": "Why must astronauts exercise every day?",
    "options": [
      "To sleep well in a special bag",
      "Because muscles and bones become weak without gravity",
      "Because the station circles the Earth quickly",
      "To prepare for drinking from sealed bags"
    ],
    "answer": 1,
    "audioQuestion": "/teap/audio/s7-l-1b-19-q.mp3",
    "jaScript": "女：宇宙ステーションでの生活は地球での生活と大きく異なります。重力がほとんどないため宇宙飛行士は浮かび、眠るときでさえ漂わないよう壁に固定した特別な袋が必要です。水はグラスに注げないため、飲み物はストロー付きの密閉袋に入っています。最大の課題の1つは運動です。重力がないと筋肉と骨がすぐに弱るため、宇宙飛行士は特別な機械を使って毎日約2時間運動しなければなりません。ステーションは1日に16回地球を周るため、約90分ごとに日の出を見ます。そのため、規則正しい生活リズムを保つよう、睡眠時間には窓が覆われます。",
    "evidence": "Without gravity, muscles and bones become weak quickly, so astronauts must exercise for about two hours every day",
    "explanation": "重力がないと筋肉と骨が弱るため、毎日約2時間の運動が必要だと説明されている。",
    "trapType": "理由を聞き取る型"
  },
  {
    "id": "L-1B-20",
    "num": 20,
    "part": "1B",
    "situation": "大学農場の直売所の案内を聞いています。",
    "turns": [
      {
        "speaker": "M",
        "text": "Announcement. The university farm will open its direct sales shop every Saturday from April to November, from nine in the morning until one in the afternoon. Vegetables, eggs, and flowers grown by students will be sold at reasonable prices. This year, the shop will also sell jam made from fruit grown on the farm. Please bring your own shopping bag, because plastic bags will not be provided. The shop is located next to the main gate of the farm, and parking is limited, so visitors are asked to come by bus or bicycle if possible. On rainy days, the shop will open inside the greenhouse instead of outdoors, so please check the farm's website before you come.",
        "audio": "/teap/audio/s7-l-1b-20-t1.mp3"
      }
    ],
    "question": "What should visitors bring to the farm shop?",
    "options": [
      "A parking ticket",
      "Flowers grown by students",
      "Their own shopping bag",
      "Jam made from farm fruit"
    ],
    "answer": 2,
    "audioQuestion": "/teap/audio/s7-l-1b-20-q.mp3",
    "jaScript": "男：お知らせします。大学農場は4月から11月まで毎週土曜日、午前9時から午後1時まで直売所を開きます。学生が育てた野菜、卵、花が手頃な価格で販売されます。今年は農場で育てた果物から作ったジャムも販売します。プラスチック袋は用意されないので、買い物袋を持ってきてください。直売所は農場の正門の隣にあり、駐車場は限られているため、可能であればバスか自転車で来てください。雨の日は屋外ではなく温室内で開くので、来る前に農場のウェブサイトを確認してください。",
    "evidence": "Please bring your own shopping bag, because plastic bags will not be provided.",
    "explanation": "プラスチック袋が用意されないため、買い物袋を持参するよう案内されている。",
    "trapType": "持ち物の聞き取り型"
  },
  {
    "id": "L-1C-21",
    "num": 21,
    "part": "1C",
    "situation": "カフェの店長が時間帯別の来客数について話しています。グラフを見ながら聞いてください。",
    "turns": [
      {
        "speaker": "W",
        "text": "Let me share the number of customers at our cafe by time of day last Saturday. In the morning, from eight to eleven, we had 120 customers. The lunch hours, from eleven to two, were the busiest, with 260 customers. In the afternoon, from two to five, the number fell to 150. In the evening, from five to eight, we had 90 customers.",
        "audio": "/teap/audio/s7-l-1c-21-t1.mp3"
      }
    ],
    "question": "Which chart correctly shows the number of customers by time of day?",
    "options": [
      "Chart A",
      "Chart B",
      "Chart C",
      "Chart D"
    ],
    "chartOptions": [
      {
        "type": "bar",
        "title": "Cafe Customers by Time of Day",
        "unit": "customers",
        "max": 300,
        "items": [
          {
            "label": "8-11",
            "value": 120
          },
          {
            "label": "11-2",
            "value": 150
          },
          {
            "label": "2-5",
            "value": 260
          },
          {
            "label": "5-8",
            "value": 90
          }
        ]
      },
      {
        "type": "bar",
        "title": "Cafe Customers by Time of Day",
        "unit": "customers",
        "max": 300,
        "items": [
          {
            "label": "8-11",
            "value": 120
          },
          {
            "label": "11-2",
            "value": 260
          },
          {
            "label": "2-5",
            "value": 150
          },
          {
            "label": "5-8",
            "value": 190
          }
        ]
      },
      {
        "type": "bar",
        "title": "Cafe Customers by Time of Day",
        "unit": "customers",
        "max": 300,
        "items": [
          {
            "label": "8-11",
            "value": 120
          },
          {
            "label": "11-2",
            "value": 260
          },
          {
            "label": "2-5",
            "value": 150
          },
          {
            "label": "5-8",
            "value": 90
          }
        ]
      },
      {
        "type": "bar",
        "title": "Cafe Customers by Time of Day",
        "unit": "customers",
        "max": 300,
        "items": [
          {
            "label": "8-11",
            "value": 260
          },
          {
            "label": "11-2",
            "value": 120
          },
          {
            "label": "2-5",
            "value": 150
          },
          {
            "label": "5-8",
            "value": 90
          }
        ]
      }
    ],
    "answer": 2,
    "jaScript": "女：先週土曜日の当カフェの時間帯別来客数をお伝えします。朝8時から11時は120人でした。11時から2時のランチ時間帯が最も忙しく260人でした。午後2時から5時は150人に減りました。夕方5時から8時は90人でした。",
    "evidence": "In the morning, from eight to eleven, we had 120 customers. The lunch hours, from eleven to two, were the busiest, with 260 customers. In the afternoon, from two to five, the number fell to 150. In the evening, from five to eight, we had 90 customers.",
    "explanation": "正解は Chart C（8-11時 120 / 11-2時 260 / 2-5時 150 / 5-8時 90）。",
    "trapType": "数値の入れ替え型グラフ"
  },
  {
    "id": "L-1C-22",
    "num": 22,
    "part": "1C",
    "situation": "サークルの部長が部員数の推移について話しています。グラフを見ながら聞いてください。",
    "turns": [
      {
        "speaker": "M",
        "text": "Here is how the number of members in our club has changed over the past five years. In 2021, we had 35 members. The number rose to 48 in 2022, then fell slightly to 42 in 2023. In 2024, it increased again to 57, and this year, 2025, we reached 70 members, our largest number ever.",
        "audio": "/teap/audio/s7-l-1c-22-t1.mp3"
      }
    ],
    "question": "Which chart correctly shows the change in club members?",
    "options": [
      "Chart A",
      "Chart B",
      "Chart C",
      "Chart D"
    ],
    "chartOptions": [
      {
        "type": "line",
        "title": "Number of Club Members",
        "unit": "members",
        "max": 80,
        "labels": [
          "2021",
          "2022",
          "2023",
          "2024",
          "2025"
        ],
        "values": [
          35,
          48,
          42,
          57,
          70
        ]
      },
      {
        "type": "line",
        "title": "Number of Club Members",
        "unit": "members",
        "max": 80,
        "labels": [
          "2021",
          "2022",
          "2023",
          "2024",
          "2025"
        ],
        "values": [
          35,
          42,
          48,
          57,
          70
        ]
      },
      {
        "type": "line",
        "title": "Number of Club Members",
        "unit": "members",
        "max": 80,
        "labels": [
          "2021",
          "2022",
          "2023",
          "2024",
          "2025"
        ],
        "values": [
          35,
          48,
          42,
          70,
          57
        ]
      },
      {
        "type": "line",
        "title": "Number of Club Members",
        "unit": "members",
        "max": 80,
        "labels": [
          "2021",
          "2022",
          "2023",
          "2024",
          "2025"
        ],
        "values": [
          48,
          35,
          42,
          57,
          70
        ]
      }
    ],
    "answer": 0,
    "jaScript": "男：過去5年間の当サークルの部員数の変化をお伝えします。2021年は35人でした。2022年には48人に増え、2023年には42人と少し減りました。2024年には再び57人に増え、今年2025年には過去最多の70人に達しました。",
    "evidence": "In 2021, we had 35 members. The number rose to 48 in 2022, then fell slightly to 42 in 2023. In 2024, it increased again to 57, and this year, 2025, we reached 70 members, our largest number ever.",
    "explanation": "正解は Chart A（35 / 48 / 42 / 57 / 70）。",
    "trapType": "数値の入れ替え型グラフ"
  },
  {
    "id": "L-1C-23",
    "num": 23,
    "part": "1C",
    "situation": "学生課の担当者が好きな運動のアンケート結果について話しています。グラフを見ながら聞いてください。",
    "turns": [
      {
        "speaker": "W",
        "text": "We asked five hundred students about their favorite form of exercise. Running was the most popular, chosen by 32 percent of students. Walking came second at 26 percent. Swimming was chosen by 18 percent, and cycling by 14 percent. The remaining 10 percent chose other activities.",
        "audio": "/teap/audio/s7-l-1c-23-t1.mp3"
      }
    ],
    "question": "Which chart correctly shows the survey results about favorite exercise?",
    "options": [
      "Chart A",
      "Chart B",
      "Chart C",
      "Chart D"
    ],
    "chartOptions": [
      {
        "type": "bar",
        "title": "Favorite Exercise",
        "unit": "percent of students",
        "max": 40,
        "items": [
          {
            "label": "Running",
            "value": 26
          },
          {
            "label": "Walking",
            "value": 32
          },
          {
            "label": "Swimming",
            "value": 18
          },
          {
            "label": "Cycling",
            "value": 14
          },
          {
            "label": "Other",
            "value": 10
          }
        ]
      },
      {
        "type": "bar",
        "title": "Favorite Exercise",
        "unit": "percent of students",
        "max": 40,
        "items": [
          {
            "label": "Running",
            "value": 32
          },
          {
            "label": "Walking",
            "value": 26
          },
          {
            "label": "Swimming",
            "value": 14
          },
          {
            "label": "Cycling",
            "value": 18
          },
          {
            "label": "Other",
            "value": 10
          }
        ]
      },
      {
        "type": "bar",
        "title": "Favorite Exercise",
        "unit": "percent of students",
        "max": 40,
        "items": [
          {
            "label": "Running",
            "value": 32
          },
          {
            "label": "Walking",
            "value": 26
          },
          {
            "label": "Swimming",
            "value": 18
          },
          {
            "label": "Cycling",
            "value": 10
          },
          {
            "label": "Other",
            "value": 14
          }
        ]
      },
      {
        "type": "bar",
        "title": "Favorite Exercise",
        "unit": "percent of students",
        "max": 40,
        "items": [
          {
            "label": "Running",
            "value": 32
          },
          {
            "label": "Walking",
            "value": 26
          },
          {
            "label": "Swimming",
            "value": 18
          },
          {
            "label": "Cycling",
            "value": 14
          },
          {
            "label": "Other",
            "value": 10
          }
        ]
      }
    ],
    "answer": 3,
    "jaScript": "女：学生500人に好きな運動を尋ねました。ランニングが最も人気で32％の学生に選ばれました。ウォーキングが26％で2番目でした。水泳は18％、サイクリングは14％に選ばれました。残りの10％はその他の活動を選びました。",
    "evidence": "Running was the most popular, chosen by 32 percent of students. Walking came second at 26 percent. Swimming was chosen by 18 percent, and cycling by 14 percent. The remaining 10 percent chose other activities.",
    "explanation": "正解は Chart D（Running 32 / Walking 26 / Swimming 18 / Cycling 14 / Other 10）。",
    "trapType": "割合の入れ替え型グラフ"
  },
  {
    "id": "L-1C-24",
    "num": 24,
    "part": "1C",
    "situation": "映画館の担当者が曜日別の来場者数について話しています。グラフを見ながら聞いてください。",
    "turns": [
      {
        "speaker": "M",
        "text": "Let me report the number of visitors to our cinema last week. Monday was quiet, with 420 visitors. Tuesday increased slightly to 480. Wednesday was our discount day, so visitors jumped to 750. Thursday fell back to 510. Friday rose to 680 as the weekend approached.",
        "audio": "/teap/audio/s7-l-1c-24-t1.mp3"
      }
    ],
    "question": "Which chart correctly shows the number of cinema visitors?",
    "options": [
      "Chart A",
      "Chart B",
      "Chart C",
      "Chart D"
    ],
    "chartOptions": [
      {
        "type": "line",
        "title": "Cinema Visitors by Day",
        "unit": "visitors",
        "max": 800,
        "labels": [
          "Mon",
          "Tue",
          "Wed",
          "Thu",
          "Fri"
        ],
        "values": [
          420,
          480,
          750,
          680,
          510
        ]
      },
      {
        "type": "line",
        "title": "Cinema Visitors by Day",
        "unit": "visitors",
        "max": 800,
        "labels": [
          "Mon",
          "Tue",
          "Wed",
          "Thu",
          "Fri"
        ],
        "values": [
          420,
          480,
          750,
          510,
          680
        ]
      },
      {
        "type": "line",
        "title": "Cinema Visitors by Day",
        "unit": "visitors",
        "max": 800,
        "labels": [
          "Mon",
          "Tue",
          "Wed",
          "Thu",
          "Fri"
        ],
        "values": [
          480,
          420,
          750,
          510,
          680
        ]
      },
      {
        "type": "line",
        "title": "Cinema Visitors by Day",
        "unit": "visitors",
        "max": 800,
        "labels": [
          "Mon",
          "Tue",
          "Wed",
          "Thu",
          "Fri"
        ],
        "values": [
          420,
          750,
          480,
          510,
          680
        ]
      }
    ],
    "answer": 1,
    "jaScript": "男：先週の当映画館の来場者数をお伝えします。月曜日は静かで420人でした。火曜日は480人と少し増えました。水曜日は割引デーだったので750人に跳ね上がりました。木曜日は510人に戻りました。金曜日は週末が近づき680人に増えました。",
    "evidence": "Monday was quiet, with 420 visitors. Tuesday increased slightly to 480. Wednesday was our discount day, so visitors jumped to 750. Thursday fell back to 510. Friday rose to 680 as the weekend approached.",
    "explanation": "正解は Chart B（420 / 480 / 750 / 510 / 680）。",
    "trapType": "数値の入れ替え型グラフ"
  },
  {
    "id": "L-1C-25",
    "num": 25,
    "part": "1C",
    "situation": "図書館の担当者が利用目的のアンケート結果について話しています。グラフを見ながら聞いてください。",
    "turns": [
      {
        "speaker": "W",
        "text": "The library surveyed students about the main purpose of their visits. The largest group, 44 percent, said they come to study for classes. Twenty-three percent come to borrow books. Students who use the library for group work made up 19 percent, and the remaining 14 percent come to read newspapers and magazines.",
        "audio": "/teap/audio/s7-l-1c-25-t1.mp3"
      }
    ],
    "question": "Which chart correctly shows the survey results about library use?",
    "options": [
      "Chart A",
      "Chart B",
      "Chart C",
      "Chart D"
    ],
    "chartOptions": [
      {
        "type": "bar",
        "title": "Purpose of Library Visits",
        "unit": "percent of students",
        "max": 50,
        "items": [
          {
            "label": "Studying",
            "value": 44
          },
          {
            "label": "Borrowing Books",
            "value": 19
          },
          {
            "label": "Group Work",
            "value": 23
          },
          {
            "label": "Reading Papers",
            "value": 14
          }
        ]
      },
      {
        "type": "bar",
        "title": "Purpose of Library Visits",
        "unit": "percent of students",
        "max": 50,
        "items": [
          {
            "label": "Studying",
            "value": 23
          },
          {
            "label": "Borrowing Books",
            "value": 44
          },
          {
            "label": "Group Work",
            "value": 19
          },
          {
            "label": "Reading Papers",
            "value": 14
          }
        ]
      },
      {
        "type": "bar",
        "title": "Purpose of Library Visits",
        "unit": "percent of students",
        "max": 50,
        "items": [
          {
            "label": "Studying",
            "value": 44
          },
          {
            "label": "Borrowing Books",
            "value": 23
          },
          {
            "label": "Group Work",
            "value": 14
          },
          {
            "label": "Reading Papers",
            "value": 19
          }
        ]
      },
      {
        "type": "bar",
        "title": "Purpose of Library Visits",
        "unit": "percent of students",
        "max": 50,
        "items": [
          {
            "label": "Studying",
            "value": 44
          },
          {
            "label": "Borrowing Books",
            "value": 23
          },
          {
            "label": "Group Work",
            "value": 19
          },
          {
            "label": "Reading Papers",
            "value": 14
          }
        ]
      }
    ],
    "answer": 3,
    "jaScript": "女：図書館は学生に来館の主な目的を調査しました。最も多い44％が授業の勉強のために来ると答えました。23％は本を借りに来ます。グループワークのために図書館を使う学生は19％で、残りの14％は新聞や雑誌を読みに来ます。",
    "evidence": "The largest group, 44 percent, said they come to study for classes. Twenty-three percent come to borrow books. Students who use the library for group work made up 19 percent, and the remaining 14 percent come to read newspapers and magazines.",
    "explanation": "正解は Chart D（Studying 44 / Borrowing Books 23 / Group Work 19 / Reading Papers 14）。",
    "trapType": "割合の入れ替え型グラフ"
  }
];
