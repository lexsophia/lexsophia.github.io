/* Part 7 fragment B: p7-426 - p7-452 (reading-2026-12-18-batch2) */
const STOCK_P7B_PASSAGES = {
  "p7_salon_r3": {
    part: 7, type: "advertisement",
    header: "Luna Hair Studio — Book Your Visit",
    body: "Luna Hair Studio is open Tuesday through Sunday from 9:00 A.M. to 7:00 P.M. and is closed on Mondays. A haircut costs $45, hair coloring costs $80, and a haircut and coloring together cost $110. First-time customers receive a 10 percent discount on any service. Please make a reservation online or by phone at least two days in advance. If you need to cancel, please contact us at least 24 hours before your appointment; otherwise, a cancellation fee of $20 will be charged. A complimentary drink is served during your visit, and free parking is available behind the studio."
  },
  "p7_delivery_r3": {
    part: 7, type: "email",
    header: "From: SwiftParcel Delivery Service\nTo: Mr. Daniel Reed\nSubject: We Missed You — Please Arrange Redelivery",
    body: "Dear Mr. Reed,\nWe attempted to deliver a package to your home on December 11, but no one was available to receive it. To arrange redelivery, please visit our website and enter your tracking number, SP-48291, and choose one of the following time slots: 9:00 A.M. to 12:00 P.M., 12:00 P.M. to 3:00 P.M., 3:00 P.M. to 6:00 P.M., or 6:00 P.M. to 9:00 P.M. You may also ask us to leave the package with a neighbor or at the building reception desk. We will hold your package at our local office until December 18. If we do not receive a redelivery request by that date, the package will be returned to the sender.\nThank you for using SwiftParcel."
  },
  "p7_cooking_r3": {
    part: 7, type: "advertisement",
    header: "Sunny Kitchen — Italian Cooking Class Every Saturday",
    body: "Learn to make fresh pasta and classic Italian sauces at Sunny Kitchen. Our Italian cooking class is held every Saturday from 10:00 A.M. to 1:00 P.M. The fee is $60 per person and includes all ingredients, the use of an apron, and printed recipes to take home. Please bring a container so that you can take home any food you do not finish. Each class is limited to twelve participants, so please register by the Wednesday before the class. A vegetarian menu is available if you let us know when you register. Children aged ten and older may join if they are accompanied by an adult."
  },
  "p7_museum_r3": {
    part: 7, type: "article",
    header: "Special Exhibition Brings the Ocean to Riverbend Museum",
    body: "A special exhibition, \"Life Under the Sea,\" opened at Riverbend Museum on October 5 and will run until January 12. The exhibition features 120 photographs of ocean life taken by photographers from fifteen countries, as well as a large model of a blue whale. Admission is $15 for adults and $8 for students, and admission is free for everyone on the first Sunday of each month. Guided tours are offered on Saturdays at 11:00 A.M. and 2:00 P.M. at no extra charge. Visitors may take photographs in most areas, but photography is not permitted in the room displaying rare deep-sea specimens. The museum expects the exhibition to attract many families during the winter holidays."
  },
  "p7_coworking_r3": {
    part: 7, type: "double passage",
    sections: [
      { header: "Northgate Coworking Space — Membership Plans",
        body: "Northgate Coworking Space offers two monthly plans. The Flex Plan costs $150 per month and includes use of a shared desk on any ten days each month; additional days cost $20 per day. The Unlimited Plan costs $240 per month and includes use of a shared desk every day we are open. Meeting rooms cost $20 per hour, but Flex Plan members receive two free meeting-room hours each month and Unlimited Plan members receive five free hours. A personal locker can be rented for $15 per month. We are open from 7:00 A.M. to 10:00 P.M. on weekdays and from 9:00 A.M. to 6:00 P.M. on Saturdays, and we are closed on Sundays. A one-day trial costs $25, and this amount will be deducted from your first monthly fee if you join within one week of your trial." },
      { header: "E-mail from Ms. Sofia Lane to Northgate Coworking Space — March 3",
        body: "Dear Northgate Coworking Space,\nI am a freelance designer and I am considering joining your space from April. I expect to work there about fifteen days a month, and I will need a meeting room for about four hours a month to meet clients. I would also like to rent a personal locker. Could you tell me which plan would be cheaper for me, and what my total monthly cost would be? I would also like to try the space for one day next week before I decide.\nSofia Lane" }
    ]
  },
  "p7_training_r3": {
    part: 7, type: "double passage",
    sections: [
      { header: "New Manager Training Program — March 4 and 5",
        body: "Hillcrest Consulting will hold a New Manager Training Program on March 4 and 5, from 9:00 A.M. to 4:00 P.M. each day, at the Westfield Training Center. The fee is $300 per person and includes course materials and lunch on both days. Please register by February 20; the program is limited to twenty participants. Before the program, all participants must complete two hours of online pre-work by March 1. The link for the pre-work will be sent to registered participants on February 24. Participants are asked to bring a notebook and arrive by 8:45 A.M. on March 4 for registration." },
      { header: "E-mail from Mr. Kenji Mori to Hillcrest Consulting — February 18",
        body: "Dear Hillcrest Consulting,\nI have just registered for the New Manager Training Program on March 4 and 5. I have two questions. First, I do not eat meat, so could a vegetarian lunch be arranged for me on both days? Second, will participants receive a certificate after completing the program? My company asks employees to submit certificates for training courses they attend.\nThank you for your help.\nKenji Mori" }
    ]
  },
  "p7_theatre_r3": {
    part: 7, type: "triple passage",
    sections: [
      { header: "Riverside Theatre Presents \"The Glass Garden\"",
        body: "Riverside Theatre will present the play \"The Glass Garden\" from April 12 to April 14. Performances are at 7:00 P.M. on Friday, April 12, at 2:00 P.M. and 7:00 P.M. on Saturday, April 13, and at 2:00 P.M. on Sunday, April 14. Tickets cost $40 for adults and $25 for students. Groups of ten or more people receive a 10 percent discount. Tickets can be booked through the theatre website or at the box office, which is open from 10:00 A.M. to 6:00 P.M. daily." },
      { header: "E-mail from Mrs. Elena Brooks to Riverside Theatre — March 28",
        body: "Dear Riverside Theatre,\nI would like to book four tickets for the performance on Saturday, April 13, at 2:00 P.M.: two adult tickets and two student tickets for my daughters. My mother will join us, and she uses a wheelchair, so could we have seats that are easy for her to reach? Please let me know the total cost and whether I can pay by credit card.\nElena Brooks" },
      { header: "Reply from Riverside Theatre — March 29",
        body: "Dear Mrs. Brooks,\nThank you for your e-mail. Unfortunately, the performance on Saturday, April 13, at 2:00 P.M. is sold out. However, seats are still available for Saturday, April 13, at 7:00 P.M. and for Sunday, April 14, at 2:00 P.M. Wheelchair-accessible seats are available at both of these performances. The total cost for two adult tickets and two student tickets would be $130, and you can pay by credit card through our website. Please note that student tickets require a student ID card to be shown at the door. If you would like us to hold seats for either performance, please reply by April 5.\nRiverside Theatre Box Office" }
    ]
  }
};

const STOCK_P7B_QUESTIONS = [
  { id: "p7-426", part: 7, passageId: "p7_salon_r3", focus: "purpose", skill: "reading", difficulty: "easy",
    text: "What is the main purpose of the advertisement?",
    choices: ["To inform customers about services, prices, and reservations", "To recruit new hair stylists", "To announce that the studio is closing", "To sell hair care products online"], answer: 0 },
  { id: "p7-427", part: 7, passageId: "p7_salon_r3", focus: "detail", skill: "reading", difficulty: "easy",
    text: "How much does a haircut and coloring together cost?",
    choices: ["$100", "$110", "$125", "$135"], answer: 1 },
  { id: "p7-428", part: 7, passageId: "p7_salon_r3", focus: "negative", skill: "reading", difficulty: "medium",
    text: "What is NOT stated in the advertisement?",
    choices: ["The studio is closed on Mondays", "First-time customers receive a discount", "Students receive a special discount", "Free parking is available behind the studio"], answer: 2 },
  { id: "p7-429", part: 7, passageId: "p7_delivery_r3", focus: "detail", skill: "reading", difficulty: "easy",
    text: "Until when will SwiftParcel hold Mr. Reed's package?",
    choices: ["December 11", "December 14", "December 21", "December 18"], answer: 3 },
  { id: "p7-430", part: 7, passageId: "p7_delivery_r3", focus: "detail", skill: "reading", difficulty: "medium",
    text: "What must Mr. Reed enter on the website to arrange redelivery?",
    choices: ["His tracking number", "His credit card number", "The sender's address", "A new delivery address"], answer: 0 },
  { id: "p7-431", part: 7, passageId: "p7_delivery_r3", focus: "detail", skill: "reading", difficulty: "medium",
    text: "What will happen if Mr. Reed does not request redelivery by December 18?",
    choices: ["The package will be left at reception", "The package will be returned to the sender", "He will have to pay a storage fee", "The package will be delivered on December 19"], answer: 1 },
  { id: "p7-432", part: 7, passageId: "p7_cooking_r3", focus: "detail", skill: "reading", difficulty: "easy",
    text: "What is included in the $60 fee for the cooking class?",
    choices: ["A cooking knife to take home", "Transportation to Sunny Kitchen", "All ingredients and printed recipes", "A free class the following week"], answer: 2 },
  { id: "p7-433", part: 7, passageId: "p7_cooking_r3", focus: "detail", skill: "reading", difficulty: "easy",
    text: "What are participants asked to bring to the class?",
    choices: ["Their own apron", "Fresh ingredients", "A printed recipe book", "A container for leftover food"], answer: 3 },
  { id: "p7-434", part: 7, passageId: "p7_cooking_r3", focus: "detail", skill: "reading", difficulty: "medium",
    text: "Under what condition may a ten-year-old child join the class?",
    choices: ["If the child is accompanied by an adult", "If the child has cooked pasta before", "If the child registers by Monday", "If the child brings a vegetarian menu"], answer: 0 },
  { id: "p7-435", part: 7, passageId: "p7_museum_r3", focus: "detail", skill: "reading", difficulty: "easy",
    text: "When will the special exhibition end?",
    choices: ["October 5", "January 12", "December 31", "January 31"], answer: 1 },
  { id: "p7-436", part: 7, passageId: "p7_museum_r3", focus: "detail", skill: "reading", difficulty: "medium",
    text: "How much would admission cost for two adults and one student on a regular day?",
    choices: ["$30", "$45", "$38", "$23"], answer: 2 },
  { id: "p7-437", part: 7, passageId: "p7_museum_r3", focus: "negative", skill: "reading", difficulty: "medium",
    text: "What is NOT true about the exhibition?",
    choices: ["It includes photographs from fifteen countries", "Guided tours are offered on Saturdays", "Admission is free on the first Sunday of each month", "Photography is permitted in every room"], answer: 3 },
  { id: "p7-438", part: 7, passageId: "p7_coworking_r3", focus: "detail", skill: "reading", difficulty: "hard",
    text: "If Ms. Lane chooses the Unlimited Plan with a locker and uses a meeting room four hours a month, what will her total monthly cost be?",
    choices: ["$255", "$240", "$335", "$270"], answer: 0 },
  { id: "p7-439", part: 7, passageId: "p7_coworking_r3", focus: "inference", skill: "reading", difficulty: "hard",
    text: "Why would the Unlimited Plan be cheaper than the Flex Plan for Ms. Lane?",
    choices: ["The Flex Plan does not allow meeting rooms", "She plans to work fifteen days, so extra days and meeting-room fees would make the Flex Plan cost more", "Lockers are free with the Unlimited Plan", "The Unlimited Plan is open on Sundays"], answer: 1 },
  { id: "p7-440", part: 7, passageId: "p7_coworking_r3", focus: "detail", skill: "reading", difficulty: "easy",
    text: "On which day is Northgate Coworking Space closed?",
    choices: ["Saturday", "Monday", "Sunday", "Friday"], answer: 2 },
  { id: "p7-441", part: 7, passageId: "p7_coworking_r3", focus: "purpose", skill: "reading", difficulty: "medium",
    text: "Why did Ms. Lane write to Northgate Coworking Space?",
    choices: ["To cancel her membership", "To book a meeting room for next week", "To complain about the opening hours", "To ask which plan suits her and to arrange a trial day"], answer: 3 },
  { id: "p7-442", part: 7, passageId: "p7_coworking_r3", focus: "inference", skill: "reading", difficulty: "medium",
    text: "What will happen if Ms. Lane joins within one week of her trial day?",
    choices: ["The $25 trial fee will be deducted from her first monthly fee", "Her first month will be completely free", "She will receive a free locker", "She will get five extra meeting-room hours"], answer: 0 },
  { id: "p7-443", part: 7, passageId: "p7_training_r3", focus: "detail", skill: "reading", difficulty: "easy",
    text: "When will the New Manager Training Program be held?",
    choices: ["February 20 and 21", "March 4 and 5", "March 1 and 2", "February 24 and 25"], answer: 1 },
  { id: "p7-444", part: 7, passageId: "p7_training_r3", focus: "detail", skill: "reading", difficulty: "medium",
    text: "What must Mr. Mori do by March 1?",
    choices: ["Register for the program", "Submit a certificate to his company", "Complete two hours of online pre-work", "Pay an additional fee for lunch"], answer: 2 },
  { id: "p7-445", part: 7, passageId: "p7_training_r3", focus: "purpose", skill: "reading", difficulty: "medium",
    text: "Why did Mr. Mori write to Hillcrest Consulting?",
    choices: ["To cancel his registration", "To ask for a refund of the fee", "To request a change of venue", "To ask about a vegetarian lunch and a certificate"], answer: 3 },
  { id: "p7-446", part: 7, passageId: "p7_training_r3", focus: "inference", skill: "reading", difficulty: "medium",
    text: "Why does Mr. Mori ask about a vegetarian lunch?",
    choices: ["Lunch on both days is included in the program fee, and he does not eat meat", "Lunch is not provided, so he must bring his own", "The training center has no restaurant nearby", "He wants to eat lunch outside the venue"], answer: 0 },
  { id: "p7-447", part: 7, passageId: "p7_training_r3", focus: "negative", skill: "reading", difficulty: "medium",
    text: "What is NOT stated in the training program information?",
    choices: ["The fee includes course materials", "Whether participants receive a certificate", "The program is limited to twenty participants", "Participants should arrive by 8:45 A.M. on March 4"], answer: 1 },
  { id: "p7-448", part: 7, passageId: "p7_theatre_r3", focus: "detail", skill: "reading", difficulty: "medium",
    text: "Why did Riverside Theatre offer Mrs. Brooks different performance times?",
    choices: ["The Saturday afternoon performance was canceled", "Wheelchair-accessible seats are unavailable on Saturday", "The performance she requested is sold out", "Student tickets are not sold on Saturday"], answer: 2 },
  { id: "p7-449", part: 7, passageId: "p7_theatre_r3", focus: "detail", skill: "reading", difficulty: "medium",
    text: "What is the total cost of the tickets Mrs. Brooks wants to book?",
    choices: ["$160", "$100", "$117", "$130"], answer: 3 },
  { id: "p7-450", part: 7, passageId: "p7_theatre_r3", focus: "detail", skill: "reading", difficulty: "easy",
    text: "What must Mrs. Brooks's daughters show at the door?",
    choices: ["Their student ID cards", "A credit card", "Their booking confirmation e-mail", "Proof of their age"], answer: 0 },
  { id: "p7-451", part: 7, passageId: "p7_theatre_r3", focus: "detail", skill: "reading", difficulty: "easy",
    text: "By when should Mrs. Brooks reply if she wants seats held for her?",
    choices: ["March 29", "April 5", "April 12", "April 14"], answer: 1 },
  { id: "p7-452", part: 7, passageId: "p7_theatre_r3", focus: "inference", skill: "reading", difficulty: "medium",
    text: "What can be inferred about the alternative performances offered to Mrs. Brooks?",
    choices: ["They do not offer student tickets", "They cost more than the Saturday afternoon performance", "Both have wheelchair-accessible seats available", "They are also sold out"], answer: 2 }
];

const STOCK_P7B_TRANSLATIONS = {
  "p7-426": { text: "この広告の主な目的は何ですか。", choices: ["サービス、料金、予約について客に知らせること", "新しい美容師を募集すること", "スタジオが閉店することを発表すること", "ヘアケア製品をオンラインで販売すること"], explanation: "" },
  "p7-427": { text: "カットとカラーリングを合わせるといくらですか。", choices: ["100ドル", "110ドル", "125ドル", "135ドル"], explanation: "" },
  "p7-428": { text: "広告に述べられていないのは何ですか。", choices: ["スタジオは月曜日に休みである", "初回の客は割引を受けられる", "学生は特別割引を受けられる", "スタジオの裏に無料駐車場がある"], explanation: "" },
  "p7-429": { text: "SwiftParcelはいつまでReedさんの荷物を保管しますか。", choices: ["12月11日", "12月14日", "12月21日", "12月18日"], explanation: "" },
  "p7-430": { text: "再配達を手配するために、Reedさんはウェブサイトに何を入力しなければなりませんか。", choices: ["追跡番号", "クレジットカード番号", "送り主の住所", "新しい配達先住所"], explanation: "" },
  "p7-431": { text: "Reedさんが12月18日までに再配達を依頼しない場合、何が起こりますか。", choices: ["荷物は受付に置かれる", "荷物は送り主に返送される", "保管料を支払わなければならない", "荷物は12月19日に配達される"], explanation: "" },
  "p7-432": { text: "料理教室の60ドルの料金に含まれているのは何ですか。", choices: ["持ち帰れる包丁", "Sunny Kitchenまでの交通費", "すべての食材と印刷されたレシピ", "翌週の無料クラス"], explanation: "" },
  "p7-433": { text: "参加者はクラスに何を持ってくるよう求められていますか。", choices: ["自分のエプロン", "新鮮な食材", "印刷されたレシピ本", "残った食べ物用の容器"], explanation: "" },
  "p7-434": { text: "10歳の子どもはどのような条件でクラスに参加できますか。", choices: ["大人が同伴する場合", "以前にパスタを作ったことがある場合", "月曜日までに登録する場合", "ベジタリアンメニューを持ってくる場合"], explanation: "" },
  "p7-435": { text: "特別展はいつ終了しますか。", choices: ["10月5日", "1月12日", "12月31日", "1月31日"], explanation: "" },
  "p7-436": { text: "通常日に大人2人と学生1人の入場料はいくらになりますか。", choices: ["30ドル", "45ドル", "38ドル", "23ドル"], explanation: "" },
  "p7-437": { text: "展覧会について正しくないのは何ですか。", choices: ["15か国の写真が含まれている", "土曜日にガイドツアーが提供される", "毎月第1日曜日は入場無料である", "すべての部屋で写真撮影が許可されている"], explanation: "" },
  "p7-438": { text: "Laneさんがロッカー付きのUnlimited Planを選び、月に4時間会議室を使う場合、月額の合計はいくらになりますか。", choices: ["255ドル", "240ドル", "335ドル", "270ドル"], explanation: "" },
  "p7-439": { text: "なぜLaneさんにとってUnlimited Planの方がFlex Planより安くなりますか。", choices: ["Flex Planでは会議室を使えないため", "月に15日働く予定なので、追加日と会議室料金でFlex Planの方が高くなるため", "Unlimited Planではロッカーが無料のため", "Unlimited Planは日曜日も開いているため"], explanation: "" },
  "p7-440": { text: "Northgate Coworking Spaceはどの曜日に休みですか。", choices: ["土曜日", "月曜日", "日曜日", "金曜日"], explanation: "" },
  "p7-441": { text: "なぜLaneさんはNorthgate Coworking Spaceにメールを書きましたか。", choices: ["会員を解約するため", "来週の会議室を予約するため", "営業時間について苦情を言うため", "どのプランが合うか尋ね、体験日を手配するため"], explanation: "" },
  "p7-442": { text: "Laneさんが体験日から1週間以内に入会した場合、何が起こりますか。", choices: ["25ドルの体験料が初月の料金から差し引かれる", "初月が完全に無料になる", "無料のロッカーを受け取る", "会議室を5時間追加で使える"], explanation: "" },
  "p7-443": { text: "新任マネージャー研修プログラムはいつ開催されますか。", choices: ["2月20日と21日", "3月4日と5日", "3月1日と2日", "2月24日と25日"], explanation: "" },
  "p7-444": { text: "Moriさんは3月1日までに何をしなければなりませんか。", choices: ["プログラムに登録する", "会社に証明書を提出する", "2時間のオンライン事前課題を完了する", "昼食の追加料金を支払う"], explanation: "" },
  "p7-445": { text: "なぜMoriさんはHillcrest Consultingにメールを書きましたか。", choices: ["登録をキャンセルするため", "料金の返金を求めるため", "会場の変更を依頼するため", "ベジタリアンの昼食と証明書について尋ねるため"], explanation: "" },
  "p7-446": { text: "なぜMoriさんはベジタリアンの昼食について尋ねていますか。", choices: ["両日の昼食がプログラム料金に含まれていて、彼は肉を食べないため", "昼食が提供されないので自分で持ってこなければならないため", "研修センターの近くにレストランがないため", "会場の外で昼食を食べたいため"], explanation: "" },
  "p7-447": { text: "研修プログラムの情報に述べられていないのは何ですか。", choices: ["料金にはコース資料が含まれる", "参加者が証明書を受け取るかどうか", "プログラムは20人の参加者に限定される", "参加者は3月4日午前8時45分までに到着すべきである"], explanation: "" },
  "p7-448": { text: "なぜRiverside TheatreはBrooksさんに別の公演時間を提案しましたか。", choices: ["土曜午後の公演が中止されたため", "土曜日は車椅子対応席が利用できないため", "彼女が希望した公演が売り切れているため", "土曜日は学生チケットが販売されないため"], explanation: "" },
  "p7-449": { text: "Brooksさんが予約したいチケットの総額はいくらですか。", choices: ["160ドル", "100ドル", "117ドル", "130ドル"], explanation: "" },
  "p7-450": { text: "Brooksさんの娘たちは入口で何を見せなければなりませんか。", choices: ["学生証", "クレジットカード", "予約確認メール", "年齢の証明"], explanation: "" },
  "p7-451": { text: "席を確保してほしい場合、Brooksさんはいつまでに返信すべきですか。", choices: ["3月29日", "4月5日", "4月12日", "4月14日"], explanation: "" },
  "p7-452": { text: "Brooksさんに提案された代替公演について何が推測できますか。", choices: ["学生チケットを提供していない", "土曜午後の公演より料金が高い", "どちらも車椅子対応席が利用できる", "どちらも売り切れている"], explanation: "" }
};

const STOCK_P7B_PASSAGE_TRANSLATIONS = {
  "p7_salon_r3": { sections: [{ header: "Luna Hair Studio — ご来店のご予約を", body: "Luna Hair Studioは火曜日から日曜日の午前9時から午後7時まで営業し、月曜日は休みです。カットは45ドル、カラーリングは80ドル、カットとカラーリングのセットは110ドルです。初回の客はどのサービスでも10パーセントの割引を受けられます。少なくとも2日前までにオンラインまたは電話でご予約ください。キャンセルが必要な場合は、予約の少なくとも24時間前までにご連絡ください。そうでない場合、20ドルのキャンセル料が請求されます。来店中は無料のドリンクが提供され、スタジオの裏に無料駐車場があります。" }] },
  "p7_delivery_r3": { sections: [{ header: "差出人: SwiftParcel Delivery Service\n宛先: Daniel Reed様\n件名: お届けできませんでした — 再配達の手配をお願いします", body: "Reed様\n12月11日にご自宅へ荷物を配達しようとしましたが、受け取る方がいらっしゃいませんでした。再配達を手配するには、当社のウェブサイトを訪れ、追跡番号SP-48291を入力し、次の時間帯のいずれかを選択してください。午前9時から正午、正午から午後3時、午後3時から午後6時、午後6時から午後9時です。荷物を隣人または建物の受付に預けるよう依頼することもできます。荷物は12月18日まで地元の営業所で保管します。その日までに再配達の依頼を受け取らない場合、荷物は送り主に返送されます。\nSwiftParcelをご利用いただきありがとうございます。" }] },
  "p7_cooking_r3": { sections: [{ header: "Sunny Kitchen — 毎週土曜日のイタリア料理教室", body: "Sunny Kitchenで生パスタと古典的なイタリアンソースの作り方を学びましょう。当店のイタリア料理教室は毎週土曜日の午前10時から午後1時まで開催されます。料金は1人60ドルで、すべての食材、エプロンの使用、持ち帰れる印刷されたレシピが含まれます。食べきれなかった食べ物を持ち帰れるよう、容器をお持ちください。各クラスは12人の参加者に限定されるため、クラスの前の水曜日までに登録してください。登録時に知らせていただければ、ベジタリアンメニューを利用できます。10歳以上の子どもは、大人が同伴すれば参加できます。" }] },
  "p7_museum_r3": { sections: [{ header: "特別展、海をRiverbend Museumへ運ぶ", body: "特別展「Life Under the Sea（海の下の生命）」が10月5日にRiverbend Museumで開幕し、1月12日まで開催されます。この展覧会では、15か国の写真家が撮影した海洋生物の写真120点と、シロナガスクジラの大きな模型が展示されています。入場料は大人が15ドル、学生が8ドルで、毎月第1日曜日は全員無料です。ガイドツアーは土曜日の午前11時と午後2時に追加料金なしで提供されます。来館者はほとんどのエリアで写真を撮れますが、珍しい深海の標本を展示する部屋では写真撮影は許可されていません。博物館は、冬休みの間にこの展覧会が多くの家族を引きつけることを期待しています。" }] },
  "p7_coworking_r3": { sections: [
    { header: "Northgate Coworking Space — 会員プラン", body: "Northgate Coworking Spaceは2つの月額プランを提供しています。Flex Planは月額150ドルで、毎月任意の10日間の共有デスクの利用が含まれます。追加の日は1日20ドルです。Unlimited Planは月額240ドルで、営業日の毎日の共有デスクの利用が含まれます。会議室は1時間20ドルですが、Flex Plan会員は毎月2時間の無料会議室利用を受け、Unlimited Plan会員は5時間の無料利用を受けます。個人用ロッカーは月額15ドルで借りられます。平日は午前7時から午後10時まで、土曜日は午前9時から午後6時まで営業し、日曜日は休みです。1日の体験は25ドルで、体験から1週間以内に入会すれば、この金額は初月の料金から差し引かれます。" },
    { header: "Sofia LaneからNorthgate Coworking Spaceへのメール — 3月3日", body: "Northgate Coworking Spaceご担当者様\n私はフリーランスのデザイナーで、4月から貴スペースへの入会を検討しています。月に約15日そこで働く予定で、顧客と会うために月に約4時間会議室が必要になります。個人用ロッカーも借りたいと思います。どちらのプランが私にとって安くなるか、月額の合計はいくらになるかを教えていただけますか。決める前に、来週1日スペースを体験したいとも思っています。\nSofia Lane" }
  ] },
  "p7_training_r3": { sections: [
    { header: "新任マネージャー研修プログラム — 3月4日と5日", body: "Hillcrest Consultingは、3月4日と5日の各日午前9時から午後4時まで、Westfield Training Centerで新任マネージャー研修プログラムを開催します。料金は1人300ドルで、コース資料と両日の昼食が含まれます。2月20日までに登録してください。プログラムは20人の参加者に限定されます。プログラムの前に、すべての参加者は3月1日までに2時間のオンライン事前課題を完了しなければなりません。事前課題のリンクは2月24日に登録参加者に送られます。参加者はノートを持参し、登録のために3月4日午前8時45分までに到着するよう求められます。" },
    { header: "Kenji MoriからHillcrest Consultingへのメール — 2月18日", body: "Hillcrest Consultingご担当者様\n3月4日と5日の新任マネージャー研修プログラムに登録したばかりです。質問が2つあります。まず、私は肉を食べないので、両日ともベジタリアンの昼食を手配していただけますか。次に、参加者はプログラム完了後に証明書を受け取りますか。私の会社は、従業員に参加した研修コースの証明書を提出するよう求めています。\nご協力ありがとうございます。\nKenji Mori" }
  ] },
  "p7_theatre_r3": { sections: [
    { header: "Riverside Theatre、「The Glass Garden」を上演", body: "Riverside Theatreは4月12日から4月14日まで演劇「The Glass Garden」を上演します。公演は4月12日（金）午後7時、4月13日（土）午後2時と午後7時、4月14日（日）午後2時です。チケットは大人が40ドル、学生が25ドルです。10人以上のグループは10パーセントの割引を受けます。チケットは劇場のウェブサイトまたは、毎日午前10時から午後6時まで開いているチケット売り場で予約できます。" },
    { header: "Elena BrooksからRiverside Theatreへのメール — 3月28日", body: "Riverside Theatreご担当者様\n4月13日（土）午後2時の公演のチケットを4枚予約したいと思います。大人チケット2枚と、娘たちのための学生チケット2枚です。母も一緒に来ますが、彼女は車椅子を使用しているので、彼女が到達しやすい席にしていただけますか。総額と、クレジットカードで支払えるかどうかを教えてください。\nElena Brooks" },
    { header: "Riverside Theatreからの返信 — 3月29日", body: "Brooks様\nメールありがとうございます。残念ながら、4月13日（土）午後2時の公演は売り切れています。しかし、4月13日（土）午後7時と4月14日（日）午後2時の席はまだ利用できます。車椅子対応席はこれらのどちらの公演でも利用できます。大人チケット2枚と学生チケット2枚の総額は130ドルで、当社のウェブサイトを通じてクレジットカードで支払えます。学生チケットは入口で学生証を見せる必要があることにご注意ください。いずれかの公演の席を確保してほしい場合は、4月5日までに返信してください。\nRiverside Theatreチケット売り場" }
  ] }
};

const STOCK_P7B_EXPLANATIONS = {
  "p7-426": "営業時間、料金、予約・キャンセル方法を案内する広告であるため、目的はサービス・料金・予約の案内です。",
  "p7-427": "a haircut and coloring together cost $110 と明記されています。",
  "p7-428": "月曜休み、初回割引、裏の無料駐車場は書かれていますが、学生割引には触れていません。",
  "p7-429": "We will hold your package ... until December 18 と明記されています。",
  "p7-430": "enter your tracking number, SP-48291 と、追跡番号の入力が求められています。",
  "p7-431": "依頼がなければ the package will be returned to the sender と書かれています。",
  "p7-432": "includes all ingredients, the use of an apron, and printed recipes と明記されています。",
  "p7-433": "Please bring a container so that you can take home any food you do not finish とあります。",
  "p7-434": "Children aged ten and older may join if they are accompanied by an adult と条件が書かれています。",
  "p7-435": "will run until January 12 と明記されています。10月5日は開幕日です。",
  "p7-436": "大人 $15 × 2 ＋ 学生 $8 ＝ $38 です。",
  "p7-437": "深海標本の部屋では photography is not permitted とあるため、すべての部屋で撮影可能という記述は誤りです。",
  "p7-438": "文書間照合問題。Unlimited Plan $240 ＋ ロッカー $15 ＝ $255 で、会議室4時間は無料枠5時間以内のため追加料金はありません。",
  "p7-439": "文書間照合問題。Flex Planでは15日のうち追加5日分 $100 と、無料枠2時間を超える会議室2時間分 $40 が加わり、ロッカー込みで $305 になるため、$255 のUnlimited Planの方が安くなります。",
  "p7-440": "we are closed on Sundays と明記されています。",
  "p7-441": "月に15日・会議室4時間・ロッカーという条件で安いプランを尋ね、体験も希望するメールです。",
  "p7-442": "文書間照合問題。join within one week of your trial の場合、体験料 $25 が初月料金から差し引かれます。",
  "p7-443": "on March 4 and 5 と明記されています。2月20日は登録期限です。",
  "p7-444": "文書間照合問題。all participants must complete two hours of online pre-work by March 1 とあるため、登録済みのMoriさんも対象です。",
  "p7-445": "ベジタリアンの昼食と、証明書の有無という2つの質問をするメールです。",
  "p7-446": "文書間照合問題。料金に両日の昼食が含まれ、Moriさんは I do not eat meat と述べています。",
  "p7-447": "資料、定員、到着時刻は書かれていますが、証明書については案内に触れがなく、Moriさんが尋ねています。",
  "p7-448": "文書間照合問題。希望した土曜午後2時の公演は is sold out と返信に書かれています。",
  "p7-449": "文書間照合・計算問題。大人 $40 × 2 ＋ 学生 $25 × 2 ＝ $130 で、返信にも同じ総額が書かれています。",
  "p7-450": "student tickets require a student ID card to be shown at the door と明記されています。",
  "p7-451": "please reply by April 5 と、席の確保の返信期限が書かれています。",
  "p7-452": "文書間照合問題。代替の両公演とも Wheelchair-accessible seats are available と確認されています。"
};
