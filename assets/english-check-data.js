// Each question has one correct answer. The interface shuffles its position.
const englishChecks = (() => {
  const q = (skill, prompt, answer, b, c, tip, clip) =>
    ({ skill, prompt, answer, choices: [answer, b, c], tip, clip });

  const listening = [
    q('質問の意図','何を尋ねていますか？','予定表の送付時期','予定表の送り先','予定を変えた理由','冒頭の When と最後の be sent をつなげて聞きます。',0),
    q('質問の意図','話し手は何を頼んでいますか？','椅子を動かすこと','椅子を買うこと','席を取ること','Could you help me の後の動詞が具体的な依頼です。',2),
    q('質問の意図','何を知りたがっていますか？','セミナー延期の理由','次のセミナーの日時','セミナーの参加人数','Why で理由を尋ね、postponed で延期を表します。',3),
    q('会話の要点','どんな問題が起きましたか？','映写機が動かない','顧客の到着が遅れる','会議室が予約できない','顧客の到着予定に続く、機器の不具合が問題です。',6),
    q('会話の要点','何を提案していますか？','研修室から機材を持ってくる','研修室に会議を移す','新しい機材を注文する','from は機材の持ち出し元を示します。',7),
    q('会話の要点','早めに準備をしたい理由は？','資料のスライドを点検したい','顧客を駅まで迎えに行きたい','会場の写真を撮りたい','時刻の後に続く、顧客が来る前にしたいことに注目です。',8),
    q('数字と条件','予約したい人数は？','6人','7人','5人','テーブルの人数と、予約時刻の7時を区別します。',9),
    q('数字と条件','乗客はどこで待つように言われましたか？','18番ゲート','12番ゲート','20番ゲート','変更前の12番から変更後の18番へ。20は遅れの分数です。',10),
    q('数字と条件','代わりの椅子が必要なら、まず何をしますか？','今日の4時までに電話する','木曜に倉庫へ行く','月曜に店へ電話する','金曜の受け取りを希望する場合の連絡期限が最後に出てきます。',11)
  ];

  const grammar = [
    q('動詞・時制','My brother ___ to work by bike every morning.','goes','go','going','主語が三人称単数で、毎日の習慣を表す現在形なので goes。'),
    q('語形・比較','Could you speak more ___, please?','slowly','slower','slowness','標準的な書き言葉で動詞 speak を修飾する副詞は slowly。'),
    q('前置詞・接続詞','The movie starts ___ six o’clock.','at','in','on','時刻の前には at。曜日には on、月には in を使います。'),
    q('文の構造','This is the artist ___ painted our sign.','who','whose','whom','後ろの painted の主語となる、人を表す関係代名詞は who。'),
    q('動詞・時制','We ___ in this house since 2018 and still live here.','have lived','are living','live','過去から今まで続く状態は since と現在完了で表せます。'),
    q('語形・比較','This route is much ___ than the old one.','safer','safest','safely','than が比較の目印です。much は比較級を強調します。'),
    q('前置詞・接続詞','___ the heavy rain, the game continued.','Despite','Although','Even though','the heavy rain は名詞句。後ろに節を取る Although は使えません。'),
    q('文の構造','I look forward to ___ you next week.','seeing','see','saw','look forward to の to は前置詞なので、後ろに動名詞を置きます。'),
    q('動詞・時制','By the time I arrived yesterday, the train ___ already left.','had','has','will have','昨日到着した時点より前の出発を、過去完了 had left で示します。'),
    q('語形・比較','The new policy led to a significant ___ in waste.','reduction','reduce','reduced','冠詞 a と形容詞 significant に続く名詞は reduction です。'),
    q('前置詞・接続詞','You cannot enter the building ___ you show your pass.','unless','despite','during','unless は「〜しない限り」。後ろに主語と動詞が続きます。'),
    q('文の構造','If I had checked the map, I ___ the turn yesterday.','would not have missed','would not miss','will not miss','過去の事実と異なる仮定には、主節で would have ＋過去分詞を使います。')
  ];

  const reading = [
    {
      title: '街の図書館',
      text: `Maya used to visit the library every Saturday. When she started a new job at a bakery, she had to work on weekends. On weekdays, the library closed before she could get there. She missed reading new books on the train.

One morning, Maya saw a notice at the station. The library had put a row of green lockers near the ticket office. Readers could choose books online and collect them at the station. The service was free, but readers had to bring their own library cards.

That evening, Maya chose a book about gardens. The next day, she received a message saying that her book was ready. On her way home, she opened a locker with her card. Inside, she found the book and a small map of local gardens. Now she had an idea for her next day off.`,
      questions: [
        q('理由','以前のように土曜に通えない理由は？','週末に働くため','図書館が移転したため','電車が運休したため','work on weekends が理由です。'),
        q('場所','本を受け取った場所は？','駅','パン屋','庭園','駅の切符売り場の近くに受け取り用のロッカーがあります。'),
        q('細部','本と一緒に何が入っていましたか？','庭園の地図','新しい利用カード','電車の切符','最後の段落の a small map of local gardens を確認しましょう。')
      ]
    },
    {
      title: '市場の小さな実験',
      text: `At the end of each market day, vendors in Brook Street often had boxes of vegetables left over. A nearby kitchen wanted the vegetables for its evening meals, but its volunteers rarely knew how much food to expect. Some days they brought a large van for a single bag.

In June, a student suggested a simple experiment. An hour before closing, each vendor would put a yellow flag beside any box available for donation. A volunteer would walk through the market, count the flags and call the kitchen. The kitchen could then send either a bicycle with a trailer or a van.

The first week was difficult. Customers sometimes took vegetables from the marked boxes because they thought the flags indicated a special price. The vendors added a short explanation to each flag. By the end of the month, the kitchen was making fewer trips by van, even though the amount of food it collected had grown.`,
      questions: [
        q('目的','黄色い旗は何の印ですか？','寄付に回せる箱','値引き商品','予約済みの商品','available for donation が旗の本来の意味です。'),
        q('手順','旗を数えた後、誰に連絡しましたか？','調理施設','市場の客','学生','count the flags and call the kitchen が手順を示します。'),
        q('変化','月末までにどうなりましたか？','車の出動は減り、回収量は増えた','車の出動も回収量も増えた','回収量が減った','even though の前後で逆方向の変化が述べられます。')
      ]
    },
    {
      title: '静かなオフィス',
      text: `When a design firm moved into a larger office, it reserved a quiet room for people who needed to concentrate. Staff could book the room for an hour at a time. After two months, the booking calendar was almost always full, yet the office manager often found the room empty.

A short survey revealed an unexpected problem. Most employees booked the room early in the week, before they knew when their meetings would take place. If a meeting later conflicted with a reservation, they usually forgot to cancel the reservation. Meanwhile, colleagues who needed a quiet place at short notice had stopped checking the calendar.

Rather than build another room, the manager changed the booking system. Employees now receive a reminder fifteen minutes before a reservation begins. Unless they confirm that they still need the room, it becomes available again.

The following month, the total number of advance bookings fell slightly. However, more people actually used the room. The manager decided to track hours of actual use alongside reservations when planning future office space.`,
      questions: [
        q('問題','予約表と実態にはどんな差がありましたか？','予約済みでも空室が多かった','空き表示でも満室だった','予約数は少ないのに常に満室だった','最初の段落の yet が対比を示します。'),
        q('原因','予約を取り消し忘れるきっかけは？','後から会議が重なった','社員証を紛失した','部屋が増えた','conflicted with a reservation は時間が重なったという意味です。'),
        q('条件','確認操作をしないとどうなりますか？','ほかの人が予約できる','予約が延長される','会議が中止される','Unless で始まる文の it becomes available again が根拠です。')
      ]
    }
  ];
  return { listening, grammar, reading };
})();
