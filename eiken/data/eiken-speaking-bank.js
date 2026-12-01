/* LexSophia Eiken Speaking (Secondary Interview) Original Bank — 4 Sets (Pre-1 x2, Grade 2 x2)
   Unofficial original practice matching Eiken Grade Pre-1 (4-panel narration + Q1–Q4)
   and Grade 2 (Passage reading + No.1–No.4 with 3-panel illustration). */
window.EIKEN_SPEAKING_BANK = [
  {
    setId: 'ES-P1-1',
    grade: 'pre1',
    gradeName: '英検 準1級',
    badge: '4コマ＋Q&A 4問',
    minutes: 8,
    title: '準1級 模擬面接 Set 1：地域図書館のカフェ併設計画',
    summary: '4コマ漫画の2分間ナレーション（1分準備）＋イラスト視点のQ1＋社会性トピックQ2〜Q4',
    storyCard: {
      heading: '4-Panel Story Card（1分準備 → 2分ナレーション）',
      note: 'You have 1 minute to prepare. This is a story about a municipal library director who tried to attract more young visitors. You have 2 minutes to narrate the story. Your story should begin with the following sentence:',
      starter: 'One day, Mr. Sato, the director of a small city library, was worried about declining visitor numbers.',
      panels: [
        {
          num: 1,
          time: 'Day 1',
          scene: '図書館カウンター前',
          icon: 'library',
          caption: '来館者が減り、空席が目立つ閲覧室。佐藤館長が若いスタッフに相談している。',
          bubble: '“We should open a small café corner to attract students!”',
          sub: '若いスタッフが「小さなカフェコーナーを開設しよう」と提案'
        },
        {
          num: 2,
          time: 'Two months later',
          scene: 'カフェ併設のオープン初日',
          icon: 'coffee',
          caption: '窓際にコーヒーカウンターが完成し、高校生や大学生で席が埋まっている。',
          bubble: '“This place feels so welcoming now!”',
          sub: '若者の来館が急増し、館長は笑顔で見守る'
        },
        {
          num: 3,
          time: 'A few weeks later',
          scene: '静かな閲覧エリア付近',
          icon: 'noise',
          caption: 'カフェの話し声やカップの音が響き、読書中の高齢利用者が眉をひそめて苦情を言いに来る。',
          bubble: '“It’s too noisy to concentrate on reading!”',
          sub: '常連の高齢利用者から騒音への苦情が寄せられる'
        },
        {
          num: 4,
          time: 'The following month',
          scene: 'ガラス仕切り設置後の館内',
          icon: 'divider',
          caption: '防音ガラスの仕切りでカフェと静寂エリアを分け、学生も高齢者も快適に過ごしている。',
          bubble: '“Now everyone can enjoy the library in their own way.”',
          sub: 'ゾーニング導入後、館長が安堵した表情で振り返る'
        }
      ]
    },
    parts: [
      {
        part: 'Narration',
        name: '4コマ漫画ナレーション（2分間）',
        badge: '準備60秒 / 発話120秒',
        prepSec: 60,
        speakSec: 120,
        showStoryCard: true,
        instruction: '1分間で4コマの流れを整理し、指定の書き出し文に続けて2分間で過去形を中心にナレーションしてください。',
        prompts: [
          'Now, please begin your narration. Your story should begin with: "One day, Mr. Sato, the director of a small city library, was worried about declining visitor numbers."'
        ],
        checklist: [
          '指定された書き出し文（One day, Mr. Sato...）から自然につなげられた',
          '4コマすべてについて、時間表現（Two months later 等）と過去形を使って描写できた',
          '吹き出しや登場人物の感情・状況の変化（提案→成功→苦情→解決）を盛り込めた',
          '2分以内に途切れすぎず最後まで話し切れた'
        ],
        modelResponse: 'One day, Mr. Sato, the director of a small city library, was worried about declining visitor numbers. A young staff member suggested opening a small café corner inside the library to attract more students. Two months later, the new café corner opened near the window. Many high school and university students began visiting, and they said the library felt much more welcoming. Mr. Sato was pleased to see the seats filled again. However, a few weeks later, an older regular visitor complained to Mr. Sato because the chatting and noise from the café made it difficult to concentrate on reading. The following month, Mr. Sato installed a soundproof glass partition to separate the café from the quiet reading area. As a result, both students and older visitors were able to enjoy the library comfortably, and Mr. Sato felt relieved.',
        modelJa: 'ある日、小さな市立図書館の館長である佐藤さんは来館者数の減少を心配していました。若いスタッフが、もっと学生を呼び込むために館内に小さなカフェコーナーを開くことを提案しました。2か月後、窓際に新しいカフェコーナーがオープンしました。多くの高校生や大学生が訪れるようになり、図書館がとても居心地よくなったと話しました。佐藤さんは席が再び埋まるのを見て喜びました。しかし数週間後、常連の高齢利用者が、カフェの話し声や物音で読書に集中できないと佐藤さんに苦情を言いました。翌月、佐藤さんはカフェと静かな閲覧エリアを分ける防音ガラスの仕切りを設置しました。その結果、学生も高齢の利用者も快適に図書館を楽しめるようになり、佐藤さんは安心しました。',
        phrases: [
          'suggested + -ing（〜することを提案した）',
          'was pleased to see ...（〜を見て喜んだ）',
          'complained that ... / made it difficult to ...（〜と苦情を言った／〜を難しくした）',
          'As a result, both A and B were able to ...（その結果、AもBも〜できた）'
        ]
      },
      {
        part: 'Q1',
        name: 'No.1 イラストの人物の立場での質問',
        badge: '発話目安 30秒',
        prepSec: 0,
        speakSec: 30,
        showStoryCard: true,
        instruction: '4コマ目の佐藤館長の立場になったつもりで、その時の気持ちを英語で答えてください。',
        prompts: [
          'Please look at the fourth picture. If you were Mr. Sato, what would you be thinking?'
        ],
        checklist: [
          'I would be thinking that ... / I would feel ... など仮定法・立場表現で答えられた',
          '「仕切りを入れてよかった」「異なる世代のニーズを両立できた」など絵の内容に即した思考を述べられた',
          '2〜3文で簡潔かつ具体的に話せた'
        ],
        modelResponse: 'I would be thinking that installing the glass partition was the right decision. I would feel relieved that we could keep the library lively for students while still protecting a quiet space for regular readers.',
        modelJa: 'ガラスの仕切りを設置したのは正しい判断だったと考えると思います。学生にとって活気ある図書館を保ちつつ、常連の読書家のための静かな空間も守れたことに安心感を覚えるでしょう。',
        phrases: [
          'I would be thinking that ...（〜と考えるでしょう）',
          'I would feel relieved that ...（〜に安心するでしょう）',
          'balance A while still protecting B（Bを守りつつAとのバランスを取る）'
        ]
      },
      {
        part: 'Q2',
        name: 'No.2 社会トピック質問（公共施設の役割）',
        badge: '発話目安 40秒',
        prepSec: 0,
        speakSec: 40,
        showStoryCard: false,
        instruction: 'ここからはカードを伏せ、社会的なテーマについて自分の意見と理由を2〜3文で述べてください。',
        prompts: [
          'Do you think public libraries will remain important in the digital age?'
        ],
        checklist: [
          'Yes / No の立場を最初に明確に伝えられた',
          '理由と具体例（無料アクセス、地域の居場所、デジタル格差対策など）を2〜3文で展開できた',
          '接続語（First, Also, For example 等）を使って論理的につなげられた'
        ],
        modelResponse: 'Yes, I believe public libraries will remain very important. Even though many people read e-books, not everyone can afford paid subscriptions or quiet study spaces at home. Libraries provide equal access to reliable information and serve as a welcoming community hub for all generations.',
        modelJa: 'はい、公立図書館は今後も非常に重要であり続けると思います。多くの人が電子書籍を読むとはいえ、誰もが有料サービスや静かな自宅学習空間を用意できるわけではありません。図書館は信頼できる情報への平等なアクセスを提供し、あらゆる世代に開かれた地域の拠点として機能します。',
        phrases: [
          'Even though ..., not everyone can afford ...（〜とはいえ、誰もが…を買えるわけではない）',
          'provide equal access to ...（〜への平等なアクセスを提供する）',
          'serve as a community hub（地域の拠点として機能する）'
        ]
      },
      {
        part: 'Q3',
        name: 'No.3 社会トピック質問（地方自治体の予算）',
        badge: '発話目安 40秒',
        prepSec: 0,
        speakSec: 40,
        showStoryCard: false,
        instruction: '質問に対して賛成・反対の立場を示し、理由をわかりやすく説明してください。',
        prompts: [
          'Should local governments spend more money on cultural facilities such as libraries and museums?'
        ],
        checklist: [
          '賛成・反対のどちらかを迷わず選んで立場を明言できた',
          '教育効果や地域活性化、あるいは他分野との優先順位など具体的な根拠を述べられた',
          '文の途中で止まらず、最後まで言い切れた'
        ],
        modelResponse: 'Yes, I think they should invest more in cultural facilities. Museums and libraries enrich education for children and also attract visitors from outside the area, which supports local shops and restaurants. In the long run, cultural investment makes a town more attractive to live in.',
        modelJa: 'はい、文化施設にもっと投資すべきだと思います。博物館や図書館は子どもたちの教育を豊かにし、地域外からの来訪者も呼び込むため、地元の商店や飲食店の支援にもなります。長期的には、文化への投資が町をより住みやすく魅力的なものにします。',
        phrases: [
          'invest more in ...（〜にもっと投資する）',
          'enrich education for ...（〜の教育を豊かにする）',
          'In the long run, ...（長期的には〜）'
        ]
      },
      {
        part: 'Q4',
        name: 'No.4 社会トピック質問（世代間の共生）',
        badge: '発話目安 40秒',
        prepSec: 0,
        speakSec: 40,
        showStoryCard: false,
        instruction: '最後の質問です。社会全体の視点から、自分の考えを理由つきで答えてください。',
        prompts: [
          'Do you think different generations in Japan have enough opportunities to interact with one another today?'
        ],
        checklist: [
          '現状に対する自分の見解（Yes / No）を最初に述べられた',
          '核家族化やオンライン中心の生活などの背景、または地域イベントの例を挙げられた',
          '聞き取りやすいスピードと声量で回答できた'
        ],
        modelResponse: 'No, I do not think they have enough opportunities. Today, more young people live apart from older relatives, and each generation tends to use different media and social spaces. Creating shared community programs, such as volunteer projects or local workshops, could help different age groups understand each other better.',
        modelJa: 'いいえ、十分な機会があるとは思いません。今日、高齢の親族と離れて暮らす若者が増えており、世代ごとに異なるメディアや交流の場を使う傾向があります。ボランティア活動や地域のワークショップのような共通の地域プログラムを作ることで、異なる年齢層が互いをよりよく理解できるでしょう。',
        phrases: [
          'live apart from ...（〜と離れて暮らす）',
          'tend to use different ...（異なる〜を使う傾向がある）',
          'help different age groups understand each other better（異なる年齢層が互いをより理解する助けになる）'
        ]
      }
    ]
  },
  {
    setId: 'ES-P1-2',
    grade: 'pre1',
    gradeName: '英検 準1級',
    badge: '4コマ＋Q&A 4問',
    minutes: 8,
    title: '準1級 模擬面接 Set 2：職場の週4日勤務トライアル',
    summary: '4コマ漫画の2分間ナレーション（1分準備）＋イラスト視点のQ1＋働き方・生産性トピックQ2〜Q4',
    storyCard: {
      heading: '4-Panel Story Card（1分準備 → 2分ナレーション）',
      note: 'You have 1 minute to prepare. This is a story about a company manager who introduced a four-day workweek trial. You have 2 minutes to narrate the story. Your story should begin with the following sentence:',
      starter: 'One day, Ms. Tanaka, a manager at a design firm, noticed that her team looked exhausted.',
      panels: [
        {
          num: 1,
          time: 'Monday morning',
          scene: 'オフィス会議室',
          icon: 'office',
          caption: '疲れた表情の社員たちを見て、田中部長が「試験的に週4日勤務を導入しよう」と発表する。',
          bubble: '“Let’s try a four-day workweek for three months!”',
          sub: '3か月間の週4日勤務トライアルを提案'
        },
        {
          num: 2,
          time: 'One month later',
          scene: '集中して働くオフィス',
          icon: 'focus',
          caption: '不要な会議が減り、社員たちは笑顔で効率よく作業を進めている。',
          bubble: '“Cutting long meetings gave us much more focus.”',
          sub: '生産性が上がり、社員の表情も明るくなる'
        },
        {
          num: 3,
          time: 'Two months later',
          scene: '金曜日の電話対応',
          icon: 'phone',
          caption: '休みの金曜日にクライアントから急ぎの連絡が入り、週明けに苦情を受ける。',
          bubble: '“We couldn’t reach anyone on Friday afternoon!”',
          sub: '金曜日に連絡がつかず、取引先から不満が出る'
        },
        {
          num: 4,
          time: 'Three months later',
          scene: 'シフト表を確認するチーム',
          icon: 'calendar',
          caption: '社員の休みを水曜組と金曜組に分けるローテーション制を導入し、取引先も満足している。',
          bubble: '“With staggered days off, we’re always reachable.”',
          sub: '交代休みの導入で社員の休養と顧客対応を両立'
        }
      ]
    },
    parts: [
      {
        part: 'Narration',
        name: '4コマ漫画ナレーション（2分間）',
        badge: '準備60秒 / 発話120秒',
        prepSec: 60,
        speakSec: 120,
        showStoryCard: true,
        instruction: '1分間で展開を整理し、指定の書き出し文から2分間でストーリー全体を過去形で説明してください。',
        prompts: [
          'Now, please begin your narration. Your story should begin with: "One day, Ms. Tanaka, a manager at a design firm, noticed that her team looked exhausted."'
        ],
        checklist: [
          '書き出し文に続けて、4コマの因果関係（提案→効果→課題→改善）を順序立てて説明できた',
          '時間経過（One month later / Two months later / Three months later）を明確に入れられた',
          '「交代休み（taking turns / rotating days off）」などの解決策を英語で言い換えられた',
          '時制を過去形で統一し、2分以内にまとめられた'
        ],
        modelResponse: 'One day, Ms. Tanaka, a manager at a design firm, noticed that her team looked exhausted. To improve their work-life balance, she proposed trying a four-day workweek for three months. One month later, the employees had cut unnecessary meetings and were working with much greater focus, so the mood in the office became much brighter. However, two months later, an important client called with an urgent request on Friday afternoon, when everyone was off. On Monday, the client complained that no one had been reachable. Three months later, Ms. Tanaka introduced a rotation system in which some staff took Wednesdays off while others took Fridays off. Thanks to this adjustment, the team kept their four-day schedule while still responding quickly to clients.',
        modelJa: 'ある日、デザイン会社の部長である田中さんは、チームが疲れ切っていることに気づきました。ワークライフバランスを改善するため、彼女は3か月間の週4日勤務を試すことを提案しました。1か月後、社員たちは不要な会議を減らし、より高い集中力で働くようになり、職場の雰囲気はぐっと明るくなりました。しかし2か月後、全員が休んでいた金曜の午後に重要な取引先から急ぎの連絡が入りました。月曜日、取引先は誰にも連絡がつかなかったと苦情を言いました。3か月後、田中さんは水曜日に休む社員と金曜日に休む社員を分けるローテーション制を導入しました。この調整のおかげで、チームは週4日勤務を維持しながら取引先にも迅速に対応できるようになりました。',
        phrases: [
          'proposed trying ...（〜を試すことを提案した）',
          'cut unnecessary meetings（不要な会議を減らした）',
          'introduced a rotation system in which ...（〜というローテーション制を導入した）',
          'Thanks to this adjustment, ...（この調整のおかげで〜）'
        ]
      },
      {
        part: 'Q1',
        name: 'No.1 イラストの人物の立場での質問',
        badge: '発話目安 30秒',
        prepSec: 0,
        speakSec: 30,
        showStoryCard: true,
        instruction: '3コマ目の田中部長の立場になったつもりで、その時の考えを答えてください。',
        prompts: [
          'Please look at the third picture. If you were Ms. Tanaka, what would you be thinking?'
        ],
        checklist: [
          '3コマ目の状況（取引先からの苦情）を正確に踏まえて答えられた',
          '反省点と次の改善策への意識を2文以上で述べられた',
          '仮定法（I would be thinking / I should have ...）を自然に使えた'
        ],
        modelResponse: 'I would be thinking that we should have prepared a better system for client communication before starting the trial. I would want to find a flexible schedule so that at least part of the team is always available on weekdays.',
        modelJa: 'トライアルを始める前に、取引先との連絡体制をもっと整えておくべきだったと考えると思います。平日は常にチームの一部が対応できるような柔軟なスケジュールを見つけたいと思うでしょう。',
        phrases: [
          'should have + 過去分詞（〜しておくべきだった）',
          'at least part of the team is always available（少なくともチームの一部が常に対応可能である）'
        ]
      },
      {
        part: 'Q2',
        name: 'No.2 社会トピック質問（週4日勤務の普及）',
        badge: '発話目安 40秒',
        prepSec: 0,
        speakSec: 40,
        showStoryCard: false,
        instruction: 'カードを伏せて、働き方に関する質問に意見と理由を述べてください。',
        prompts: [
          'Do you think more Japanese companies should adopt a four-day workweek?'
        ],
        checklist: [
          '立場を明示し、理由を少なくとも2点または具体例つきで述べられた',
          '生産性・育児/介護・人材確保・業種差などの視点を取り入れられた'
        ],
        modelResponse: 'Yes, I think more companies should adopt it where possible. Having an extra day off reduces burnout and gives employees time for family care or learning new skills. It can also help companies attract talented workers in a shrinking labor market.',
        modelJa: 'はい、可能な範囲でもっと多くの企業が導入すべきだと思います。休日が1日増えることで燃え尽き症候群を防ぎ、社員に家族のケアや新しいスキル習得の時間を与えられます。また、労働市場が縮小する中で優秀な人材を引きつける助けにもなります。',
        phrases: [
          'where possible（可能な範囲で）',
          'reduce burnout（燃え尽き症候群を減らす）',
          'in a shrinking labor market（縮小する労働市場の中で）'
        ]
      },
      {
        part: 'Q3',
        name: 'No.3 社会トピック質問（AIと職場の生産性）',
        badge: '発話目安 40秒',
        prepSec: 0,
        speakSec: 40,
        showStoryCard: false,
        instruction: 'テクノロジーと仕事の関係について意見を述べてください。',
        prompts: [
          'Will artificial intelligence reduce the number of hours people need to work in the future?'
        ],
        checklist: [
          'Yes / No の見解を最初に伝えられた',
          '定型業務の自動化など具体的な働き方の変化に言及できた'
        ],
        modelResponse: 'Yes, I think AI will gradually reduce working hours for many jobs. Routine tasks such as drafting basic reports, translating documents, and scheduling meetings can already be handled much faster with AI tools. This allows workers to focus on creative decisions and finish their work earlier.',
        modelJa: 'はい、AIは多くの職種で徐々に労働時間を減らすと思います。基本的な報告書作成や文書翻訳、会議調整といった定型業務はすでにAIツールでずっと速く処理できます。これにより労働者は創造的な判断に集中し、仕事を早く終えられるようになります。',
        phrases: [
          'Routine tasks such as ...（〜のような定型業務）',
          'allow workers to focus on ...（労働者が〜に集中できるようにする）'
        ]
      },
      {
        part: 'Q4',
        name: 'No.4 社会トピック質問（仕事と私生活のバランス）',
        badge: '発話目安 40秒',
        prepSec: 0,
        speakSec: 40,
        showStoryCard: false,
        instruction: '最後の質問です。理由を添えて自分の考えを述べてください。',
        prompts: [
          'Is it the responsibility of companies or individual workers to maintain a healthy work-life balance?'
        ],
        checklist: [
          'どちらか一方、あるいは双方の役割を明確に示して説明できた',
          '具体例（業務量管理・休暇制度・個人の時間管理など）を1つ以上入れられた'
        ],
        modelResponse: 'I believe it is primarily the responsibility of companies, although individuals also play a role. Even if workers try to manage their time well, they cannot rest properly when deadlines are unrealistic or overtime is expected. Companies must set healthy workloads and create a culture where taking leave is encouraged.',
        modelJa: '個人にも役割はあるものの、主に企業の責任だと考えます。たとえ労働者が時間をうまく管理しようとしても、締切が非現実的だったり残業が当然視されていたりすれば適切に休めません。企業は健全な業務量を設定し、休暇取得が奨励される文化を作る必要があります。',
        phrases: [
          'primarily the responsibility of ...（主に〜の責任）',
          'create a culture where ... is encouraged（〜が奨励される文化を作る）'
        ]
      }
    ]
  },
  {
    setId: 'ES-G2-1',
    grade: '2',
    gradeName: '英検 2級',
    badge: '音読＋3コマ＋Q&A',
    minutes: 7,
    title: '2級 模擬面接 Set 1：コミュニティ・バイクシェアリング',
    summary: 'パッセージ音読（20秒黙読）＋No.1本文質問＋No.2 3コマ展開説明＋No.3/No.4意見質問',
    passageCard: {
      title: 'Community Bike-Sharing Programs',
      body: 'In recent years, many cities have introduced community bike-sharing programs to make short trips easier and cleaner. By using a smartphone app, residents and tourists can rent a bicycle at one station and return it at another. These programs help reduce traffic jams and air pollution, while also encouraging people to get more exercise. As a result, more local governments are adding new docking stations near train stations and parks.'
    },
    storyCard: {
      heading: '3-Panel Illustration Card（No.2 イラスト展開説明）',
      note: 'Please look at the picture and describe the situation. You have 20 seconds to prepare. Your story should begin with the following sentence:',
      starter: 'One day, Ken and his mother were talking about how to commute to the station.',
      panels: [
        {
          num: 1,
          time: 'Morning',
          scene: '自宅リビング',
          icon: 'bike',
          caption: 'ケンが母親に「駅までバスを待つより、新しいシェアサイクルを使ってみようかな」と話す。',
          bubble: '“Why don’t I try the new bike-sharing service?”',
          sub: 'ケンがシェアサイクルの利用を思いつく'
        },
        {
          num: 2,
          time: 'The next morning',
          scene: '家の近くのサイクルポート',
          icon: 'phone',
          caption: 'ケンがスマートフォンを自転車のロックにかざして借りようとしている。',
          bubble: '“It’s so easy to unlock with the app!”',
          sub: 'スマホアプリで自転車のロックを解除する'
        },
        {
          num: 3,
          time: 'Ten minutes later',
          scene: '駅前のサイクルポート',
          icon: 'station',
          caption: 'ケンが駅前ポートに自転車を返却し、余裕をもって改札へ向かっている。',
          bubble: '“I arrived ten minutes early!”',
          sub: '渋滞に巻き込まれず駅へ早めに到着して喜ぶ'
        }
      ]
    },
    parts: [
      {
        part: 'Reading & No.1',
        name: 'パッセージ音読 ＆ No.1 本文質問',
        badge: '黙読20秒 / 音読＋質問',
        prepSec: 20,
        speakSec: 45,
        showPassageCard: true,
        instruction: '20秒間黙読したあと、タイトルから声に出して音読してください。その後、面接官のNo.1の質問にパッセージの内容を使って答えてください。',
        prompts: [
          'First, please read the passage silently for 20 seconds. Now, please read it aloud.',
          'Question No. 1: According to the passage, how do community bike-sharing programs help cities?'
        ],
        checklist: [
          'タイトルから落ち着いて、コンマや意味のまとまりで区切って音読できた',
          'No.1では本文中の根拠（reduce traffic jams and air pollution / get more exercise）を正しく抜き出せた',
          'By ... や They help ... のように完全な英語の文で答えられた'
        ],
        modelResponse: 'They help cities by reducing traffic jams and air pollution, while also encouraging people to get more exercise.',
        modelJa: '渋滞や大気汚染を減らすと同時に、人々がより多く運動することを促すことで都市の助けになっています。',
        phrases: [
          'By + -ing, ...（〜することによって）',
          'They help ... by reducing ...（〜を減らすことで…を助ける）'
        ]
      },
      {
        part: 'No.2',
        name: 'No.2 3コマのイラスト展開説明',
        badge: '準備20秒 / 発話45秒',
        prepSec: 20,
        speakSec: 45,
        showStoryCard: true,
        instruction: '3コマのイラストを時系列に沿って、指定の書き出し文から過去形を中心に説明してください。',
        prompts: [
          'Now, please look at the picture and describe the situation. Your story should begin with: "One day, Ken and his mother were talking about how to commute to the station."'
        ],
        checklist: [
          '指定の書き出し文から自然につなげられた',
          '3コマすべてについて登場人物の行動と結果を過去形で説明できた',
          'The next morning / Ten minutes later などの時間表現を使えた'
        ],
        modelResponse: 'One day, Ken and his mother were talking about how to commute to the station. Ken suggested trying the new bike-sharing service instead of waiting for the bus. The next morning, he went to a bike station near his house and unlocked a bicycle easily using his smartphone app. Ten minutes later, he returned the bicycle at the station in front of the train station and was happy because he arrived ten minutes early.',
        modelJa: 'ある日、ケンと母親は駅までの通勤・通学方法について話していました。ケンはバスを待つ代わりに新しいシェアサイクルを試してみようと提案しました。翌朝、彼は家の近くのサイクルポートへ行き、スマホアプリを使って簡単に自転車のロックを解除しました。10分後、彼は駅前のポートに自転車を返却し、10分早く到着できたことを喜びました。',
        phrases: [
          'instead of waiting for the bus（バスを待つ代わりに）',
          'unlocked a bicycle using his smartphone app（スマホアプリで自転車の鍵を開けた）',
          'was happy because he arrived early（早く着いて喜んだ）'
        ]
      },
      {
        part: 'No.3',
        name: 'No.3 カード関連トピック質問',
        badge: '発話目安 30秒',
        prepSec: 0,
        speakSec: 30,
        showStoryCard: false,
        instruction: 'カードを伏せて、自転車や環境に関する質問に自分の意見と理由を答えてください。',
        prompts: [
          'Some people say that cities should build more bicycle lanes even if car lanes become narrower. What do you think about that?'
        ],
        checklist: [
          'I agree / I disagree を最初に明確に伝えられた',
          '理由を2文程度でわかりやすく説明できた'
        ],
        modelResponse: 'I agree with that idea. Dedicated bicycle lanes make cycling much safer for students and commuters, which encourages more people to choose bikes over cars. In addition, having fewer cars on the road helps protect the environment.',
        modelJa: 'その考えに賛成です。専用の自転車レーンがあれば学生や通勤者にとってずっと安全になり、車より自転車を選ぶ人が増えます。さらに、道路上の車が減ることで環境保護にもつながります。',
        phrases: [
          'I agree with that idea.（その考えに賛成です）',
          'make cycling much safer for ...（〜にとって自転車をずっと安全にする）'
        ]
      },
      {
        part: 'No.4',
        name: 'No.4 身近な社会テーマ質問',
        badge: '発話目安 30秒',
        prepSec: 0,
        speakSec: 30,
        showStoryCard: false,
        instruction: '最後の質問です。Yes/No のあとに理由を2文ほど加えて答えてください。',
        prompts: [
          'Today, many people use smartphone apps for transportation and shopping. Do you think relying on smartphones has more benefits than drawbacks?'
        ],
        checklist: [
          'Yes / No を明示し、Why? / Why not? に対する理由を述べられた',
          '具体例（チケット予約、キャッシュレス決済、バッテリー切れなど）を1つ入れられた'
        ],
        modelResponse: 'Yes, I think it has more benefits than drawbacks. Smartphones save a lot of time because we can check train schedules, pay for items, and rent bicycles with a single device. Although battery problems can happen, the convenience makes daily life much easier.',
        modelJa: 'はい、欠点より利点の方が大きいと思います。スマートフォンは1台で電車の時刻確認や支払い、自転車のレンタルまでできるため、多くの時間を節約できます。バッテリーの問題は起こり得ますが、その便利さによって日常生活がずっと楽になります。',
        phrases: [
          'has more benefits than drawbacks（欠点より利点が多い）',
          'save a lot of time because ...（〜なので多くの時間を節約できる）'
        ]
      }
    ]
  },
  {
    setId: 'ES-G2-2',
    grade: '2',
    gradeName: '英検 2級',
    badge: '音読＋3コマ＋Q&A',
    minutes: 7,
    title: '2級 模擬面接 Set 2：学食の食品ロス削減メニュー',
    summary: 'パッセージ音読（20秒黙読）＋No.1本文質問＋No.2 3コマ展開説明＋No.3/No.4意見質問',
    passageCard: {
      title: 'Reducing Food Waste at School Cafeterias',
      body: 'Every day, large amounts of edible food are thrown away at school and company cafeterias. One reason is that fixed portion sizes are sometimes too large for certain diners. To solve this problem, some cafeterias now let customers choose between small, regular, and large servings at different prices. This simple change helps people save money and significantly reduces leftover food.'
    },
    storyCard: {
      heading: '3-Panel Illustration Card（No.2 イラスト展開説明）',
      note: 'Please look at the picture and describe the situation. You have 20 seconds to prepare. Your story should begin with the following sentence:',
      starter: 'One day, Mika noticed that many students were leaving food on their trays at the school cafeteria.',
      panels: [
        {
          num: 1,
          time: 'Lunchtime',
          scene: '高校の学食カウンター',
          icon: 'food',
          caption: 'ミカが返却口で食べ残しが多いことに気づき、学食のスタッフに「小盛りサイズ」を提案する。',
          bubble: '“Could we offer a small-size option for students?”',
          sub: 'ミカが小盛りメニューの導入を提案する'
        },
        {
          num: 2,
          time: 'Two weeks later',
          scene: 'メニューボード前',
          icon: 'menu',
          caption: '学食に「S / M / L」のサイズ選択ボードが登場し、生徒たちが自分に合った量を選んでいる。',
          bubble: '“A small bowl is just right for me!”',
          sub: 'サイズ選択制が始まり生徒たちに好評'
        },
        {
          num: 3,
          time: 'One month later',
          scene: '食器返却口',
          icon: 'eco',
          caption: '返却されたトレイのお皿がきれいに空になっており、生ごみ箱がずっと軽くなっている。',
          bubble: '“Our food waste dropped by half!”',
          sub: '食べ残しが半減し、ミカとスタッフが喜ぶ'
        }
      ]
    },
    parts: [
      {
        part: 'Reading & No.1',
        name: 'パッセージ音読 ＆ No.1 本文質問',
        badge: '黙読20秒 / 音読＋質問',
        prepSec: 20,
        speakSec: 45,
        showPassageCard: true,
        instruction: '20秒間黙読したあと声に出して音読し、続けて面接官のNo.1の質問に本文の内容を使って答えてください。',
        prompts: [
          'First, please read the passage silently for 20 seconds. Now, please read it aloud.',
          'Question No. 1: According to the passage, why do some cafeterias let customers choose different serving sizes?'
        ],
        checklist: [
          '発音・区切りを意識してタイトルから最後まで音読できた',
          'No.1に対して Because ... / To ... の形で本文の理由を正確に答えられた'
        ],
        modelResponse: 'Because fixed portion sizes are sometimes too large, and letting customers choose serving sizes helps them save money and reduces leftover food.',
        modelJa: '決まった量が一部の利用者には大きすぎることがあり、サイズを選べるようにすることで節約になり、食べ残しも減らせるからです。',
        phrases: [
          'Because ... , and letting customers choose ... helps ...（〜であり、客に選ばせることは…に役立つから）'
        ]
      },
      {
        part: 'No.2',
        name: 'No.2 3コマのイラスト展開説明',
        badge: '準備20秒 / 発話45秒',
        prepSec: 20,
        speakSec: 45,
        showStoryCard: true,
        instruction: '3コマの展開を指定の書き出し文から過去形で説明してください。',
        prompts: [
          'Now, please look at the picture and describe the situation. Your story should begin with: "One day, Mika noticed that many students were leaving food on their trays at the school cafeteria."'
        ],
        checklist: [
          'ミカの提案 → サイズ選択の導入 → 食べ残し半減の3ステップを順序よく話せた',
          '過去形と時間表現（Two weeks later / One month later）を正しく使えた'
        ],
        modelResponse: 'One day, Mika noticed that many students were leaving food on their trays at the school cafeteria. She talked to a cafeteria staff member and suggested offering a small-size option. Two weeks later, the cafeteria started letting students choose small, medium, or large servings, and many students were glad to pick the right amount for themselves. One month later, most returned trays were completely empty, and the staff happily told Mika that food waste had dropped by half.',
        modelJa: 'ある日、ミカは学食で多くの生徒がトレイに食べ物を残していることに気づきました。彼女は学食スタッフに話しかけ、小盛りサイズの選択肢を用意することを提案しました。2週間後、学食は生徒がS・M・Lサイズを選べるようにし、多くの生徒が自分にちょうどいい量を選べて喜びました。1か月後、返却されたトレイのほとんどが空になり、スタッフは食品ロスが半減したと嬉しそうにミカに伝えました。',
        phrases: [
          'suggested offering ...（〜を提供することを提案した）',
          'pick the right amount for themselves（自分にちょうどいい量を選ぶ）',
          'dropped by half（半分に減った）'
        ]
      },
      {
        part: 'No.3',
        name: 'No.3 カード関連トピック質問',
        badge: '発話目安 30秒',
        prepSec: 0,
        speakSec: 30,
        showStoryCard: false,
        instruction: '食品ロスに関する質問に対して、賛否と理由を2〜3文で述べてください。',
        prompts: [
          'Some people say that supermarkets should discount food earlier in the day to reduce food waste. What do you think about that?'
        ],
        checklist: [
          'I agree / I disagree を明言し、理由をわかりやすく述べられた',
          '消費者とお店双方の視点に触れられた'
        ],
        modelResponse: 'I agree with that idea. Discounting food earlier encourages shoppers to buy items that are close to their expiration dates instead of letting them go to waste. It also helps families save money on daily groceries.',
        modelJa: 'その考えに賛成です。早めに値引きすることで、賞味期限が近い商品を廃棄する代わりに買い物客が購入するよう促せます。また、家庭が日々の食費を節約する助けにもなります。',
        phrases: [
          'close to their expiration dates（賞味期限が近い）',
          'instead of letting them go to waste（それらを無駄にする代わりに）'
        ]
      },
      {
        part: 'No.4',
        name: 'No.4 身近な社会テーマ質問',
        badge: '発話目安 30秒',
        prepSec: 0,
        speakSec: 30,
        showStoryCard: false,
        instruction: '最後の質問です。Yes/No の立場と理由を2〜3文で答えてください。',
        prompts: [
          'Do you think schools should teach students more about environmental problems?'
        ],
        checklist: [
          '立場を明言し、学校教育で扱う意義を理由つきで話せた',
          '具体例（リサイクル、省エネ、食品ロスなど）を1つ挙げられた'
        ],
        modelResponse: 'Yes, I think schools should teach more about environmental problems. Young people will face climate change and resource shortages in the future, so learning practical habits like recycling and reducing waste early is very valuable. Students can also share what they learn with their families at home.',
        modelJa: 'はい、学校は環境問題についてもっと教えるべきだと思います。若い世代は将来、気候変動や資源不足に直面するため、リサイクルやごみ削減のような実践的な習慣を早くから学ぶことは非常に価値があります。また、生徒は学んだことを家庭で家族にも共有できます。',
        phrases: [
          'learning practical habits like ... is very valuable（〜のような実践的習慣を学ぶことは非常に価値がある）',
          'share what they learn with their families（学んだことを家族と共有する）'
        ]
      }
    ]
  }
];
