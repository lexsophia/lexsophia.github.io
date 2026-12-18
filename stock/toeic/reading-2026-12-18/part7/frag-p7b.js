/* Part 7 fragment B: p7-369 - p7-398 (reading-2026-12-18) */
const STOCK_P7B_PASSAGES = {
  "p7_password_r2": {
    part: 7, type: "memo",
    header: "MEMORANDUM\nTo: All Employees\nFrom: Information Technology Department\nSubject: Password Change Required by January 15",
    body: "To protect company data, all employees must change their passwords for the internal computer system by Friday, January 15. Your new password must be at least twelve characters long, and you cannot reuse any of your last three passwords. You can change your password by selecting \"Account Settings\" after logging in to the company portal. If you do not change your password by January 15, your account will be locked, and you will need to contact the help desk to restore access. For assistance, call the help desk at extension 4520 between 8:00 A.M. and 6:00 P.M. on weekdays."
  },
  "p7_pethotel_r2": {
    part: 7, type: "advertisement",
    header: "Happy Paws Pet Hotel — A Comfortable Stay for Your Pet",
    body: "Going away? Leave your pet with Happy Paws Pet Hotel, where trained staff care for dogs and cats day and night. Overnight stays cost $35 per night for dogs and $25 per night for cats. When two pets from the same family stay together, the second pet receives a 20 percent discount. Every stay includes two walks a day for dogs, fresh food and water, and access to a webcam so you can check on your pet from your phone. Grooming is available for an additional $20. Pets can be dropped off or picked up between 8:00 A.M. and 6:00 P.M. every day. Please book at least one week in advance during holiday periods."
  },
  "p7_busroute_r2": {
    part: 7, type: "article",
    header: "New Bus Route Connects Station, Hospital, and University",
    body: "A new bus service, Route 12, began operating on April 1, connecting Central Station with the city hospital and Northfield University. Buses run every fifteen minutes on weekdays and every thirty minutes on weekends. The fare is $1.50 for a single ride, and passengers can ride free of charge during the first week of service. Local residents welcomed the new route. \"I used to walk twenty minutes to the hospital, but now the bus stops right outside my apartment,\" said one resident. A university student added that the route would make it easier to reach the station for weekend trips home. The city plans to review passenger numbers after three months and decide whether to add evening services."
  },
  "p7_meetingroom_r2": {
    part: 7, type: "email",
    header: "From: Harborview Business Center\nTo: Ms. Laura Bennett\nSubject: Confirmation: Meeting Room B on May 9",
    body: "Dear Ms. Bennett,\nThank you for your reservation. Meeting Room B is confirmed for your team meeting on Thursday, May 9, from 2:00 P.M. to 4:00 P.M. The room seats up to twelve people and includes a projector, a whiteboard, and free Wi-Fi. You may enter the room from 1:45 P.M. to set up your materials. If you would like coffee and sandwiches served during the meeting, please place your catering order by May 7. To cancel or change your reservation, please contact us at least one day in advance.\nWe look forward to welcoming you."
  },
  "p7_apartment_r2": {
    part: 7, type: "notice",
    header: "Notice to Residents — Lobby Renovation Work",
    body: "Renovation work in the lobby of Greenhill Apartments will take place from June 3 to June 14. During this period, noisy work such as drilling will be carried out on weekdays between 9:00 A.M. and 12:00 P.M. and between 1:00 P.M. and 4:00 P.M. No work will be done on weekends. On June 5 and 6, the main entrance will be closed, so please use the side entrance on Oak Street instead. The elevators will operate as usual throughout the renovation. We apologize for the inconvenience and thank you for your understanding. Questions should be directed to the management office."
  },
  "p7_restaurant_r2": {
    part: 7, type: "double passage",
    sections: [
      { header: "Olive Terrace Restaurant — Banquet Plans",
        body: "Celebrate with us at Olive Terrace Restaurant. Our Standard Plan costs $28 per person and our Deluxe Plan costs $36 per person, for groups of twenty or more. Both plans include a three-course meal and soft drinks. A drinks package with wine and beer can be added for $12 per person. For groups of thirty or more, our private dining room is provided free of charge; smaller groups pay a room fee of $100. A celebration cake can be ordered for $40. Please reserve at least two weeks in advance." },
      { header: "E-mail from Mr. David Kim to Olive Terrace Restaurant — May 28",
        body: "Dear Olive Terrace Restaurant,\nI am planning a company party for forty people on the evening of June 20. We would like the Deluxe Plan with the drinks package. Could you tell me the total cost for our group? Also, one of our employees will bring a homemade cake, so we will not need to order one. Would that be acceptable? Finally, we would like to use a microphone for short speeches. Is one available?\nDavid Kim" }
    ]
  },
  "p7_tour_r2": {
    part: 7, type: "double passage",
    sections: [
      { header: "Blue Trail Travel — Lakeside Day Tour, May 18",
        body: "Join our guided day tour to Lake Serenity on Saturday, May 18. Please meet at the east entrance of Central Station by 8:15 A.M.; the bus departs at 8:30 A.M. and returns to the station at about 6:00 P.M. The tour fee of $75 per person includes bus transportation, a boat ride on the lake, and lunch at a lakeside restaurant. Please bring comfortable walking shoes and a water bottle. Cancellations made by May 11 are free of charge; after that date, a cancellation fee of 50 percent of the tour fee applies." },
      { header: "E-mail from Mrs. Anna Ford to Blue Trail Travel — May 6",
        body: "Dear Blue Trail Travel,\nI have booked two seats on the Lakeside Day Tour on May 18 for my husband and me. My husband does not eat meat, so could a vegetarian lunch be arranged for him? Also, we live near the city museum, which the bus passes on its way to the lake. Would it be possible for us to join the tour there instead of at the station? If not, we will of course go to the station as instructed.\nAnna Ford" }
    ]
  },
  "p7_seminar_r2": {
    part: 7, type: "triple passage",
    sections: [
      { header: "Customer Service Skills Seminar — June 10",
        body: "Brightpath Training will hold a one-day Customer Service Skills Seminar on Monday, June 10, from 9:00 A.M. to 4:00 P.M. at the Harbor Conference Center. The seminar fee is $120 per person, including lunch and course materials. Participants who register by May 20 receive an early-bird price of $100 per person. The seminar is limited to thirty participants, and seats are filled in the order registrations are received." },
      { header: "E-mail from Ms. Rachel Moore to Brightpath Training — May 15",
        body: "Dear Brightpath Training,\nI would like to register two employees from our company for the Customer Service Skills Seminar. Could you please send us an invoice for the total fee? Also, one of the employees uses a wheelchair, so please let me know whether the venue is wheelchair accessible.\nRachel Moore" },
      { header: "Reply from Brightpath Training — May 16",
        body: "Dear Ms. Moore,\nThank you for your registration. Two seats have been reserved for your employees, and an invoice will be sent to you shortly. Because you registered before May 20, the early-bird price applies, so the total fee is $200. We are pleased to confirm that the Harbor Conference Center is fully wheelchair accessible. However, we must inform you that the seminar date has been changed from June 10 to June 17 because the venue is unavailable on the original date. If the new date does not work for your employees, please contact us by May 23 for a full refund. With your registration, twenty-eight of the thirty seats are now filled." }
    ]
  }
};

const STOCK_P7B_QUESTIONS = [
  { id: "p7-369", part: 7, passageId: "p7_password_r2", focus: "purpose", skill: "reading", difficulty: "easy",
    text: "What is the main purpose of the memo?",
    choices: ["To announce a new computer system", "To introduce new help desk staff", "To tell employees to change their passwords by a deadline", "To explain how to use the company portal"], answer: 2 },
  { id: "p7-370", part: 7, passageId: "p7_password_r2", focus: "detail", skill: "reading", difficulty: "easy",
    text: "By when must employees change their passwords?",
    choices: ["January 15", "January 5", "January 20", "January 31"], answer: 0 },
  { id: "p7-371", part: 7, passageId: "p7_password_r2", focus: "negative", skill: "reading", difficulty: "medium",
    text: "What is NOT stated about the new password?",
    choices: ["It must be at least twelve characters long", "It cannot be one of the last three passwords", "It can be changed through the company portal", "It must contain at least one symbol"], answer: 3 },
  { id: "p7-372", part: 7, passageId: "p7_pethotel_r2", focus: "detail", skill: "reading", difficulty: "easy",
    text: "How much does an overnight stay for a dog cost?",
    choices: ["$20", "$35", "$25", "$45"], answer: 1 },
  { id: "p7-373", part: 7, passageId: "p7_pethotel_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "What is included in every stay at the pet hotel?",
    choices: ["Grooming service", "A free health check", "Transportation to the hotel", "Two walks a day for dogs"], answer: 3 },
  { id: "p7-374", part: 7, passageId: "p7_pethotel_r2", focus: "detail", skill: "reading", difficulty: "hard",
    text: "How much would it cost per night for two dogs from the same family to stay together?",
    choices: ["$63", "$70", "$56", "$60"], answer: 0 },
  { id: "p7-375", part: 7, passageId: "p7_busroute_r2", focus: "detail", skill: "reading", difficulty: "easy",
    text: "When did Route 12 begin operating?",
    choices: ["March 1", "March 15", "April 1", "April 15"], answer: 2 },
  { id: "p7-376", part: 7, passageId: "p7_busroute_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "How often do the buses run on weekends?",
    choices: ["Every fifteen minutes", "Every thirty minutes", "Every hour", "Twice a day"], answer: 1 },
  { id: "p7-377", part: 7, passageId: "p7_busroute_r2", focus: "inference", skill: "reading", difficulty: "medium",
    text: "How have local people reacted to the new bus route?",
    choices: ["They have welcomed it", "They have complained about the fare", "They have asked for it to be canceled", "They have not used it yet"], answer: 0 },
  { id: "p7-378", part: 7, passageId: "p7_meetingroom_r2", focus: "detail", skill: "reading", difficulty: "easy",
    text: "What time does Ms. Bennett's meeting start?",
    choices: ["1:45 P.M.", "12:00 P.M.", "4:00 P.M.", "2:00 P.M."], answer: 3 },
  { id: "p7-379", part: 7, passageId: "p7_meetingroom_r2", focus: "negative", skill: "reading", difficulty: "medium",
    text: "What is NOT mentioned as being included in Meeting Room B?",
    choices: ["A projector", "Video conferencing equipment", "A whiteboard", "Free Wi-Fi"], answer: 1 },
  { id: "p7-380", part: 7, passageId: "p7_meetingroom_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "By when must Ms. Bennett order catering if she wants it?",
    choices: ["May 8", "May 9", "May 7", "May 1"], answer: 2 },
  { id: "p7-381", part: 7, passageId: "p7_apartment_r2", focus: "purpose", skill: "reading", difficulty: "easy",
    text: "What is the purpose of the notice?",
    choices: ["To inform residents about lobby renovation work", "To announce a change in management", "To invite residents to a meeting", "To explain new elevator rules"], answer: 0 },
  { id: "p7-382", part: 7, passageId: "p7_apartment_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "During which hours will noisy work be carried out on weekdays?",
    choices: ["8:00 A.M. to 12:00 P.M. only", "9:00 A.M. to 5:00 P.M. without a break", "1:00 P.M. to 6:00 P.M. only", "9:00 A.M. to 12:00 P.M. and 1:00 P.M. to 4:00 P.M."], answer: 3 },
  { id: "p7-383", part: 7, passageId: "p7_apartment_r2", focus: "inference", skill: "reading", difficulty: "medium",
    text: "What can residents expect on weekends during the renovation period?",
    choices: ["The main entrance will be closed", "No renovation work will be done", "The elevators will not operate", "Noisy work will continue all day"], answer: 1 },
  { id: "p7-384", part: 7, passageId: "p7_restaurant_r2", focus: "detail", skill: "reading", difficulty: "hard",
    text: "What would be the total cost of Mr. Kim's party?",
    choices: ["$1,440", "$1,760", "$1,920", "$2,040"], answer: 2 },
  { id: "p7-385", part: 7, passageId: "p7_restaurant_r2", focus: "inference", skill: "reading", difficulty: "medium",
    text: "What can be inferred about the private dining room for Mr. Kim's group?",
    choices: ["It will be provided free of charge", "It will cost an additional $100", "It is too small for the group", "It must be reserved a month in advance"], answer: 0 },
  { id: "p7-386", part: 7, passageId: "p7_restaurant_r2", focus: "detail", skill: "reading", difficulty: "easy",
    text: "What is the minimum group size for the banquet plans?",
    choices: ["Ten people", "Fifteen people", "Thirty people", "Twenty people"], answer: 3 },
  { id: "p7-387", part: 7, passageId: "p7_restaurant_r2", focus: "purpose", skill: "reading", difficulty: "medium",
    text: "Why did Mr. Kim write to the restaurant?",
    choices: ["To cancel a previous reservation", "To ask about a company party he is planning", "To complain about a meal", "To apply for a job"], answer: 1 },
  { id: "p7-388", part: 7, passageId: "p7_restaurant_r2", focus: "negative", skill: "reading", difficulty: "medium",
    text: "What is NOT stated in the banquet plan information?",
    choices: ["The price of the Standard Plan", "That soft drinks are included", "Whether a microphone is available", "How far in advance to reserve"], answer: 2 },
  { id: "p7-389", part: 7, passageId: "p7_tour_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "Where are tour participants asked to meet?",
    choices: ["At the east entrance of Central Station", "At the city museum", "At a lakeside restaurant", "At the Blue Trail Travel office"], answer: 0 },
  { id: "p7-390", part: 7, passageId: "p7_tour_r2", focus: "inference", skill: "reading", difficulty: "hard",
    text: "If Mrs. Ford canceled both seats on May 14, how much would the cancellation fee be in total?",
    choices: ["There would be no fee", "$37.50", "$150", "$75"], answer: 3 },
  { id: "p7-391", part: 7, passageId: "p7_tour_r2", focus: "detail", skill: "reading", difficulty: "easy",
    text: "What are participants asked to bring on the tour?",
    choices: ["A packed lunch", "Comfortable walking shoes and a water bottle", "A swimsuit and a towel", "A map of the lake area"], answer: 1 },
  { id: "p7-392", part: 7, passageId: "p7_tour_r2", focus: "purpose", skill: "reading", difficulty: "medium",
    text: "Why did Mrs. Ford write to Blue Trail Travel?",
    choices: ["To cancel her booking", "To ask for a refund", "To make requests about lunch and the meeting point", "To book seats for two more people"], answer: 2 },
  { id: "p7-393", part: 7, passageId: "p7_tour_r2", focus: "inference", skill: "reading", difficulty: "medium",
    text: "Why does Mrs. Ford mention that her husband does not eat meat?",
    choices: ["He wants to skip lunch entirely", "He would like to bring his own food", "He is allergic to lake fish", "Lunch is included in the tour fee, so she wants a vegetarian option"], answer: 3 },
  { id: "p7-394", part: 7, passageId: "p7_seminar_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "Why was the seminar date changed?",
    choices: ["The venue is unavailable on the original date", "Too few people registered", "The instructor became ill", "Lunch could not be arranged"], answer: 0 },
  { id: "p7-395", part: 7, passageId: "p7_seminar_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "Why is the total fee for Ms. Moore's employees $200 rather than $240?",
    choices: ["Lunch is not included for them", "One employee received a discount", "She registered before the early-bird deadline", "The date change reduced the fee"], answer: 2 },
  { id: "p7-396", part: 7, passageId: "p7_seminar_r2", focus: "detail", skill: "reading", difficulty: "hard",
    text: "How many seats remain available for the seminar after Ms. Moore's registration?",
    choices: ["None", "Two", "Twenty-eight", "Thirty"], answer: 1 },
  { id: "p7-397", part: 7, passageId: "p7_seminar_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "What should Ms. Moore do if June 17 does not work for her employees?",
    choices: ["Contact Brightpath Training by May 23 for a full refund", "Send different employees instead", "Pay an additional fee to change the date", "Wait for the next seminar in July"], answer: 0 },
  { id: "p7-398", part: 7, passageId: "p7_seminar_r2", focus: "inference", skill: "reading", difficulty: "medium",
    text: "What can be inferred about the seminar venue?",
    choices: ["It cannot be reached by wheelchair users", "It is located inside Brightpath Training's office", "It provides lunch at an extra charge", "It can accommodate wheelchair users"], answer: 3 }
];

const STOCK_P7B_TRANSLATIONS = {
  "p7-369": { text: "このメモの主な目的は何ですか。", choices: ["新しいコンピューターシステムを発表すること", "新しいヘルプデスクのスタッフを紹介すること", "従業員に期限までにパスワードを変更するよう伝えること", "会社ポータルの使い方を説明すること"], explanation: "" },
  "p7-370": { text: "従業員はいつまでにパスワードを変更しなければなりませんか。", choices: ["1月15日", "1月5日", "1月20日", "1月31日"], explanation: "" },
  "p7-371": { text: "新しいパスワードについて述べられていないのは何ですか。", choices: ["少なくとも12文字の長さでなければならない", "直近3つのパスワードのいずれでもあってはならない", "会社ポータルから変更できる", "少なくとも1つの記号を含まなければならない"], explanation: "" },
  "p7-372": { text: "犬の1泊の宿泊はいくらですか。", choices: ["20ドル", "35ドル", "25ドル", "45ドル"], explanation: "" },
  "p7-373": { text: "ペットホテルのすべての宿泊に含まれているのは何ですか。", choices: ["グルーミングサービス", "無料の健康チェック", "ホテルまでの送迎", "犬の1日2回の散歩"], explanation: "" },
  "p7-374": { text: "同じ家族の犬2匹が一緒に泊まる場合、1泊あたりいくらかかりますか。", choices: ["63ドル", "70ドル", "56ドル", "60ドル"], explanation: "" },
  "p7-375": { text: "12番路線はいつ運行を開始しましたか。", choices: ["3月1日", "3月15日", "4月1日", "4月15日"], explanation: "" },
  "p7-376": { text: "週末、バスはどのくらいの頻度で運行しますか。", choices: ["15分ごと", "30分ごと", "1時間ごと", "1日2回"], explanation: "" },
  "p7-377": { text: "地元の人々は新しいバス路線にどのように反応していますか。", choices: ["歓迎している", "運賃について苦情を言っている", "廃止を求めている", "まだ利用していない"], explanation: "" },
  "p7-378": { text: "Bennettさんの会議は何時に始まりますか。", choices: ["午後1時45分", "午後12時", "午後4時", "午後2時"], explanation: "" },
  "p7-379": { text: "会議室Bに含まれると述べられていないのは何ですか。", choices: ["プロジェクター", "ビデオ会議用機器", "ホワイトボード", "無料Wi-Fi"], explanation: "" },
  "p7-380": { text: "ケータリングを希望する場合、Bennettさんはいつまでに注文しなければなりませんか。", choices: ["5月8日", "5月9日", "5月7日", "5月1日"], explanation: "" },
  "p7-381": { text: "この通知の目的は何ですか。", choices: ["住民にロビーの改修工事を知らせること", "管理会社の変更を発表すること", "住民を会議に招待すること", "エレベーターの新しいルールを説明すること"], explanation: "" },
  "p7-382": { text: "平日、騒音の出る作業はどの時間帯に行われますか。", choices: ["午前8時から正午までだけ", "休憩なしで午前9時から午後5時まで", "午後1時から午後6時までだけ", "午前9時から正午までと午後1時から午後4時まで"], explanation: "" },
  "p7-383": { text: "改修期間中の週末、住民は何を期待できますか。", choices: ["正面入口が閉鎖される", "改修作業は行われない", "エレベーターが運行しない", "騒音の出る作業が一日中続く"], explanation: "" },
  "p7-384": { text: "Kimさんのパーティーの総額はいくらになりますか。", choices: ["1,440ドル", "1,760ドル", "1,920ドル", "2,040ドル"], explanation: "" },
  "p7-385": { text: "Kimさんのグループの個室について何が推測できますか。", choices: ["無料で提供される", "追加で100ドルかかる", "グループには小さすぎる", "1か月前に予約しなければならない"], explanation: "" },
  "p7-386": { text: "宴会プランの最小グループ人数は何人ですか。", choices: ["10人", "15人", "30人", "20人"], explanation: "" },
  "p7-387": { text: "なぜKimさんはレストランにメールを書きましたか。", choices: ["以前の予約をキャンセルするため", "計画中の会社のパーティーについて尋ねるため", "食事について苦情を言うため", "仕事に応募するため"], explanation: "" },
  "p7-388": { text: "宴会プランの情報に述べられていないのは何ですか。", choices: ["スタンダードプランの価格", "ソフトドリンクが含まれていること", "マイクが利用できるかどうか", "どのくらい前に予約すべきか"], explanation: "" },
  "p7-389": { text: "ツアー参加者はどこに集合するよう求められていますか。", choices: ["中央駅の東口", "市立博物館", "湖畔のレストラン", "Blue Trail Travelのオフィス"], explanation: "" },
  "p7-390": { text: "Fordさんが5月14日に2席ともキャンセルした場合、キャンセル料の合計はいくらになりますか。", choices: ["料金はかからない", "37.50ドル", "150ドル", "75ドル"], explanation: "" },
  "p7-391": { text: "参加者はツアーに何を持ってくるよう求められていますか。", choices: ["お弁当", "歩きやすい靴と水筒", "水着とタオル", "湖周辺の地図"], explanation: "" },
  "p7-392": { text: "なぜFordさんはBlue Trail Travelにメールを書きましたか。", choices: ["予約をキャンセルするため", "返金を求めるため", "昼食と集合場所について要望を伝えるため", "さらに2人分の席を予約するため"], explanation: "" },
  "p7-393": { text: "なぜFordさんは夫が肉を食べないと述べていますか。", choices: ["夫は昼食を完全に抜きたいため", "夫は自分の食べ物を持ってきたいため", "夫は湖の魚にアレルギーがあるため", "昼食がツアー料金に含まれているため、ベジタリアンの選択肢が欲しいため"], explanation: "" },
  "p7-394": { text: "なぜセミナーの日程が変更されましたか。", choices: ["当初の日程では会場が利用できないため", "登録者が少なすぎたため", "講師が病気になったため", "昼食を手配できなかったため"], explanation: "" },
  "p7-395": { text: "Mooreさんの従業員の総額が240ドルではなく200ドルなのはなぜですか。", choices: ["彼らには昼食が含まれていないため", "1人の従業員が割引を受けたため", "早割の期限前に登録したため", "日程変更で料金が下がったため"], explanation: "" },
  "p7-396": { text: "Mooreさんの登録後、セミナーの空席はいくつ残っていますか。", choices: ["0席", "2席", "28席", "30席"], explanation: "" },
  "p7-397": { text: "6月17日が従業員の都合に合わない場合、Mooreさんは何をすべきですか。", choices: ["全額返金のために5月23日までにBrightpath Trainingに連絡する", "代わりに別の従業員を送る", "日程変更のために追加料金を支払う", "7月の次のセミナーを待つ"], explanation: "" },
  "p7-398": { text: "セミナー会場について何が推測できますか。", choices: ["車椅子利用者は到達できない", "Brightpath Trainingのオフィス内にある", "追加料金で昼食を提供する", "車椅子利用者を受け入れられる"], explanation: "" }
};

const STOCK_P7B_PASSAGE_TRANSLATIONS = {
  "p7_password_r2": { sections: [{ header: "メモ\n宛先: 全従業員\n差出人: 情報技術部\n件名: 1月15日までにパスワード変更が必要です", body: "会社のデータを守るため、全従業員は1月15日（金）までに社内コンピューターシステムのパスワードを変更しなければなりません。新しいパスワードは少なくとも12文字の長さでなければならず、直近3つのパスワードのいずれも再利用できません。会社ポータルにログインした後、「アカウント設定」を選択することでパスワードを変更できます。1月15日までにパスワードを変更しない場合、アカウントはロックされ、アクセスを回復するにはヘルプデスクに連絡する必要があります。支援が必要な場合は、平日の午前8時から午後6時の間に、内線4520でヘルプデスクにお電話ください。" }] },
  "p7_pethotel_r2": { sections: [{ header: "Happy Paws Pet Hotel — あなたのペットに快適な滞在を", body: "お出かけですか。訓練を受けたスタッフが昼夜を問わず犬と猫のお世話をする Happy Paws Pet Hotel にペットをお預けください。1泊の宿泊は犬が35ドル、猫が25ドルです。同じ家族の2匹のペットが一緒に泊まる場合、2匹目は20パーセントの割引を受けられます。すべての宿泊には、犬の1日2回の散歩、新鮮な食事と水、そしてスマートフォンからペットの様子を確認できるウェブカメラへのアクセスが含まれます。グルーミングは追加20ドルで利用できます。ペットの預け入れと引き取りは、毎日午前8時から午後6時の間に行えます。休暇期間中は少なくとも1週間前にご予約ください。" }] },
  "p7_busroute_r2": { sections: [{ header: "新しいバス路線、駅と病院と大学を結ぶ", body: "新しいバスサービスである12番路線が4月1日に運行を開始し、中央駅と市立病院、Northfield Universityを結んでいます。バスは平日に15分ごと、週末に30分ごとに運行します。運賃は片道1.50ドルで、乗客は運行開始から最初の1週間は無料で乗車できます。地元の住民は新しい路線を歓迎しました。「以前は病院まで20分歩いていましたが、今はバスがアパートのすぐ外に停まります」とある住民は言いました。ある大学生は、この路線によって週末に実家へ帰るための駅へのアクセスが楽になると付け加えました。市は3か月後に乗客数を確認し、夕方の運行を追加するかどうかを決定する予定です。" }] },
  "p7_meetingroom_r2": { sections: [{ header: "差出人: Harborview Business Center\n宛先: Laura Bennett様\n件名: 確認: 5月9日の会議室Bについて", body: "Bennett様\nご予約ありがとうございます。会議室Bは、5月9日（木）午後2時から午後4時までのチーム会議用に確定しました。この部屋は最大12人まで収容でき、プロジェクター、ホワイトボード、無料Wi-Fiが含まれます。資料を準備するため、午後1時45分から入室できます。会議中にコーヒーとサンドイッチの提供をご希望の場合は、5月7日までにケータリングをご注文ください。ご予約のキャンセルや変更は、少なくとも1日前までにご連絡ください。\nお越しいただけるのを楽しみにしております。" }] },
  "p7_apartment_r2": { sections: [{ header: "住民の皆様へのお知らせ — ロビー改修工事", body: "Greenhill Apartmentsのロビーの改修工事は、6月3日から6月14日まで行われます。この期間中、ドリル作業のような騒音の出る作業は、平日の午前9時から正午までと、午後1時から午後4時まで行われます。週末には作業は行われません。6月5日と6日は正面入口が閉鎖されますので、代わりにOak Street沿いの側面入口をご利用ください。エレベーターは改修期間中も通常どおり運行します。ご不便をおかけして申し訳ありません。ご理解ありがとうございます。ご質問は管理事務所までお願いいたします。" }] },
  "p7_restaurant_r2": { sections: [
    { header: "Olive Terrace Restaurant — 宴会プラン", body: "Olive Terrace Restaurantでお祝いしましょう。当店のスタンダードプランは1人28ドル、デラックスプランは1人36ドルで、20人以上のグループが対象です。どちらのプランにも3品のコース料理とソフトドリンクが含まれます。ワインとビールのドリンクパッケージは1人12ドルで追加できます。30人以上のグループには個室が無料で提供されます。それより小さいグループは100ドルの部屋代がかかります。お祝いのケーキは40ドルで注文できます。少なくとも2週間前にご予約ください。" },
    { header: "David KimからOlive Terrace Restaurantへのメール — 5月28日", body: "Olive Terrace Restaurantご担当者様\n6月20日の夜に、40人の会社のパーティーを計画しています。ドリンクパッケージ付きのデラックスプランを希望します。グループの総額を教えていただけますか。また、従業員の1人が手作りのケーキを持ってくるので、ケーキを注文する必要はありません。それでよろしいでしょうか。最後に、短いスピーチのためにマイクを使いたいのですが、利用できますか。\nDavid Kim" }
  ] },
  "p7_tour_r2": { sections: [
    { header: "Blue Trail Travel — 湖畔日帰りツアー、5月18日", body: "5月18日（土）のLake Serenityへのガイド付き日帰りツアーにご参加ください。午前8時15分までに中央駅の東口に集合してください。バスは午前8時30分に出発し、午後6時頃に駅に戻ります。1人75ドルのツアー料金には、バスの交通費、湖でのボート遊覧、湖畔のレストランでの昼食が含まれます。歩きやすい靴と水筒をお持ちください。5月11日までのキャンセルは無料です。その日を過ぎると、ツアー料金の50パーセントのキャンセル料がかかります。" },
    { header: "Anna FordからBlue Trail Travelへのメール — 5月6日", body: "Blue Trail Travelご担当者様\n5月18日の湖畔日帰りツアーに、夫と私の2席を予約しました。夫は肉を食べないので、彼のためにベジタリアンの昼食を手配していただけますか。また、私たちは市立博物館の近くに住んでいて、バスは湖へ向かう途中でそこを通ります。駅ではなく、そこでツアーに合流することは可能でしょうか。もし不可能であれば、もちろん指示どおり駅へ行きます。\nAnna Ford" }
  ] },
  "p7_seminar_r2": { sections: [
    { header: "カスタマーサービススキルセミナー — 6月10日", body: "Brightpath Trainingは、6月10日（月）午前9時から午後4時まで、Harbor Conference Centerで1日間のカスタマーサービススキルセミナーを開催します。セミナー料金は1人120ドルで、昼食とコース資料が含まれます。5月20日までに登録した参加者は、1人100ドルの早割価格を受けられます。セミナーは30人の参加者に限定され、席は登録を受けた順に埋まります。" },
    { header: "Rachel MooreからBrightpath Trainingへのメール — 5月15日", body: "Brightpath Trainingご担当者様\n当社の従業員2人をカスタマーサービススキルセミナーに登録したいと思います。総額の請求書を送っていただけますか。また、従業員の1人は車椅子を使用しているので、会場が車椅子でアクセス可能かどうかを教えてください。\nRachel Moore" },
    { header: "Brightpath Trainingからの返信 — 5月16日", body: "Moore様\nご登録ありがとうございます。従業員の方々の2席が予約され、請求書はまもなく送られます。5月20日より前に登録されたため早割価格が適用され、総額は200ドルです。Harbor Conference Centerは完全に車椅子でアクセス可能であることを確認できて嬉しく思います。しかし、当初の日程では会場が利用できないため、セミナーの日程が6月10日から6月17日に変更されたことをお知らせしなければなりません。新しい日程が従業員の方々の都合に合わない場合は、全額返金のために5月23日までにご連絡ください。あなたの登録により、30席のうち28席が埋まりました。" }
  ] }
};

const STOCK_P7B_EXPLANATIONS = {
  "p7-369": "件名が Password Change Required by January 15 で、本文も期限までの変更を求めているため、目的はパスワード変更の指示です。",
  "p7-370": "must change their passwords ... by Friday, January 15 と明記されています。",
  "p7-371": "12文字以上、直近3つの再利用不可、ポータルの Account Settings での変更は書かれていますが、記号を含める条件には触れていません。",
  "p7-372": "Overnight stays cost $35 per night for dogs と明記されています。$25 は猫の料金です。",
  "p7-373": "Every stay includes two walks a day for dogs と書かれています。グルーミングは追加 $20 です。",
  "p7-374": "1匹目は $35、2匹目は20パーセント割引で $35 × 0.8 = $28、合計 $63 です。",
  "p7-375": "began operating on April 1 と明記されています。",
  "p7-376": "every thirty minutes on weekends と書かれています。15分ごとは平日です。",
  "p7-377": "Local residents welcomed the new route とあり、住民や学生の肯定的な声も紹介されています。",
  "p7-378": "会議は from 2:00 P.M. to 4:00 P.M. です。1:45 P.M. は入室可能時刻です。",
  "p7-379": "プロジェクター、ホワイトボード、無料Wi-Fiは書かれていますが、ビデオ会議用機器には触れていません。",
  "p7-380": "please place your catering order by May 7 と明記されています。",
  "p7-381": "ロビーの改修工事の期間・騒音時間帯・入口の変更を知らせる通知です。",
  "p7-382": "between 9:00 A.M. and 12:00 P.M. and between 1:00 P.M. and 4:00 P.M. と明記されています。",
  "p7-383": "No work will be done on weekends とあるため、週末は工事が行われません。",
  "p7-384": "文書間照合問題。デラックス $36＋ドリンク $12＝1人 $48 で、40人分は $48 × 40 = $1,920 です。ケーキは注文しないため含めません。",
  "p7-385": "文書間照合問題。30人以上のグループは個室が無料で、Kimさんのグループは40人のため無料になります。",
  "p7-386": "for groups of twenty or more と明記されています。30人は個室無料の条件です。",
  "p7-387": "40人の会社パーティーの総額、ケーキの持ち込み、マイクの有無を尋ねるメールです。",
  "p7-388": "プラン情報には価格、ソフトドリンク、予約時期が書かれていますが、マイクの有無には触れていません（Kimさんが尋ねています）。",
  "p7-389": "meet at the east entrance of Central Station by 8:15 A.M. と明記されています。博物館はFordさんの希望です。",
  "p7-390": "文書間照合問題。5月11日を過ぎたキャンセルは50パーセントで、1人 $75 × 0.5 = $37.50、2人分で $75 です。",
  "p7-391": "Please bring comfortable walking shoes and a water bottle と明記されています。昼食は料金に含まれます。",
  "p7-392": "ベジタリアンの昼食と、博物館での合流が可能かを尋ねるメールです。",
  "p7-393": "文書間照合問題。ツアー料金に昼食が含まれるため、肉を食べない夫のためにベジタリアンの昼食を依頼しています。",
  "p7-394": "the venue is unavailable on the original date と、会場が使えないことが理由として書かれています。",
  "p7-395": "文書間照合問題。5月20日までの登録は早割 $100 で、Mooreさんは5月15日に登録したため $100 × 2 = $200 です。",
  "p7-396": "文書間照合問題。定員30席のうち28席が埋まったとあるため、残りは2席です。",
  "p7-397": "please contact us by May 23 for a full refund と明記されています。",
  "p7-398": "the Harbor Conference Center is fully wheelchair accessible と確認されているため、車椅子利用者を受け入れられます。"
};
