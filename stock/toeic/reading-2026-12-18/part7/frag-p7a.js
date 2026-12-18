/* Part 7 fragment A: p7-345 - p7-368 (sets 1-8) */
const STOCK_P7A_PASSAGES = {
  "p7_elevator_r2": {
    part: 7, type: "notice",
    header: "Northgate Office Tower — Elevator Maintenance, March 9–13",
    body: "Passenger Elevators A and B in Northgate Office Tower will be out of service for a scheduled safety inspection from Monday, March 9 through Friday, March 13, between 9:00 A.M. and 5:00 P.M. each day. Elevator C will remain in operation, but longer waiting times are expected, so tenants are asked to allow extra time, especially during the lunch hour. The east and west stairwells will be open as usual for those who prefer to walk. For large items, the freight elevator at the rear of the building may be used from 7:00 to 8:30 A.M. and from 5:30 to 7:00 P.M.; please book it in advance through the ground-floor reception desk. Normal elevator service will resume on Monday, March 16. We apologize for any inconvenience."
  },
  "p7_photo_course_r2": {
    part: 7, type: "advertisement",
    header: "Lumen Studio — Online Photo Editing Course Starts April 6",
    body: "Turn your everyday photos into polished images with Lumen Studio's six-week online photo editing course, beginning on April 6. Live lessons are held on Tuesday evenings from 7:00 to 8:30 P.M., and recordings are posted the next morning for anyone who cannot attend. The course is designed for beginners, so no previous editing experience is needed; participants only need a laptop and will receive a free 30-day trial of the editing software. The regular fee is $180, but those who register by March 20 pay only $144. Students with a valid student ID may register for $120 at any time. Participants who attend at least five lessons and submit a final photo project will receive a certificate of completion."
  },
  "p7_delivery_delay_r2": {
    part: 7, type: "email",
    header: "From: orders@harborlinesupplies.example\nTo: Ms. Karen Doyle, Brightpath Consulting\nSubject: Revised delivery date for order No. 4817",
    body: "Dear Ms. Doyle,\nThank you for your order of 100 office chairs, which was scheduled for delivery on March 18. We sincerely apologize, but because of a shortage of metal components at our factory, we will be unable to deliver the full order on that date. We can deliver 40 chairs on March 18 as planned, and the remaining 60 chairs will arrive on March 25. To make up for the inconvenience, we will waive the delivery charge for the entire order. If this revised schedule causes any difficulty for your office opening, please contact me directly so that we can discuss other options. We appreciate your understanding.\nSincerely,\nTom Weaver, Harborline Supplies"
  },
  "p7_farm_market_r2": {
    part: 7, type: "article",
    header: "Willow Creek Farm Shop Reports Record Sales",
    body: "The Willow Creek Farm Shop, which sells vegetables, fruit, and homemade foods from local producers, reported record sales last year, with revenue rising by 28 percent compared with the previous year. The shop's manager credited the growth to an expanded product range, including fresh bread and preserves, and to weekend cooking demonstrations that have attracted families from neighboring towns. The number of local farmers supplying the shop has also grown, from 35 to 48. 'Customers want to know where their food comes from, and they can meet the producers here,' the manager said. Because Sunday mornings have become especially busy, the shop plans to extend its Sunday opening hours starting next month."
  },
  "p7_gym_r2": {
    part: 7, type: "information",
    header: "Maplewood Municipal Gymnasium — Membership Fees and Rules",
    body: "Membership at the Maplewood Municipal Gymnasium costs $45 per month for adults and $30 per month for students with a valid student ID. An annual adult membership is available for $450. Members may bring up to two guests per month; each guest pass costs $10 and must be purchased at the front desk. To keep the facility clean and safe, all users must wear indoor sports shoes, bring a towel, and wipe down equipment after use. Children under 12 must be accompanied by an adult at all times. Lockers are available free of charge, but members should bring their own padlocks. The gymnasium is open from 6:00 A.M. to 10:00 P.M. every day except national holidays."
  },
  "p7_warehouse_job_r2": {
    part: 7, type: "job posting",
    header: "SwiftBridge Logistics — Warehouse Associate Wanted",
    body: "SwiftBridge Logistics is hiring a full-time warehouse associate for its distribution center. The position involves picking, packing, and labeling orders, as well as checking incoming deliveries. Working hours are Monday through Friday, from 6:00 A.M. to 2:30 P.M., with occasional overtime during busy periods. The starting pay is $19 per hour. A forklift license is preferred but not required, as training will be provided to the successful candidate. Applicants must be able to lift boxes weighing up to 25 kilograms and work as part of a team. Health insurance is provided after three months of employment. To apply, send your résumé to the human resources department by May 2."
  },
  "p7_ebook_r2": {
    part: 7, type: "web notice",
    header: "Maplewood Public Library — E-book Lending Service Now Available",
    body: "Maplewood Public Library is pleased to announce the launch of its new e-book lending service on April 1. Library card holders can now borrow up to five e-books at a time through the library's Web site or mobile app and read them on a smartphone, tablet, or computer. Each e-book can be borrowed for 14 days, after which it is returned automatically, so there are no overdue fees. If no other reader is waiting, a loan can be renewed once for another 14 days. A help desk will be available in the library lobby every Saturday in April for anyone who needs assistance setting up the app. A valid library card number and PIN are required to use the service."
  },
  "p7_bicycle_r2": {
    part: 7, type: "advertisement",
    header: "PedalCare Bicycle Repair — Annual Maintenance Plan",
    body: "Keep your bicycle safe and smooth all year with PedalCare's Annual Maintenance Plan, available for just $120 per year. The plan includes two full tune-ups, which normally cost $75 each, covering brake and gear adjustment, wheel alignment, and a complete safety check. Members also receive free brake adjustments between tune-ups, a 15 percent discount on replacement parts, and priority service, with most repairs completed within 48 hours. Please note that the cost of replacement parts themselves is not included in the plan. Sign up at our shop on River Avenue or through our Web site before the end of this month and receive a free set of bicycle lights."
  }
};

const STOCK_P7A_QUESTIONS = [
  { id: "p7-345", part: 7, passageId: "p7_elevator_r2", focus: "purpose", skill: "reading", difficulty: "easy",
    text: "What is the purpose of the notice?",
    choices: ["To announce a temporary elevator closure and alternatives", "To introduce a new reception desk service", "To recruit building maintenance staff", "To explain how to rent office space"], answer: 0 },
  { id: "p7-346", part: 7, passageId: "p7_elevator_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "When may the freight elevator be used for large items?",
    choices: ["Only during the lunch hour", "In the early morning and early evening", "At any time without a booking", "Only on Monday, March 16"], answer: 1 },
  { id: "p7-347", part: 7, passageId: "p7_elevator_r2", focus: "negative", skill: "reading", difficulty: "medium",
    text: "What is NOT stated in the notice?",
    choices: ["Elevator C will remain in operation", "The stairwells will be open as usual", "All elevators will be closed all day", "Tenants should allow extra time"], answer: 2 },
  { id: "p7-348", part: 7, passageId: "p7_photo_course_r2", focus: "detail", skill: "reading", difficulty: "hard",
    text: "How much does a person save by registering by March 20 instead of paying the regular fee?",
    choices: ["$20", "$24", "$30", "$36"], answer: 3 },
  { id: "p7-349", part: 7, passageId: "p7_photo_course_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "What must participants do to receive a certificate of completion?",
    choices: ["Attend at least five lessons and submit a final project", "Buy the editing software", "Attend every live lesson in person", "Pass a written examination"], answer: 0 },
  { id: "p7-350", part: 7, passageId: "p7_photo_course_r2", focus: "inference", skill: "reading", difficulty: "medium",
    text: "What can be inferred about the course?",
    choices: ["It is intended for professional photographers", "People with no editing experience can join it", "Lessons are held only on weekday mornings", "Participants must bring their own cameras to a studio"], answer: 1 },
  { id: "p7-351", part: 7, passageId: "p7_delivery_delay_r2", focus: "purpose", skill: "reading", difficulty: "easy",
    text: "Why was the e-mail sent to Ms. Doyle?",
    choices: ["To confirm that all 100 chairs have been delivered", "To offer a discount on a future order", "To apologize for a delay and give a revised delivery schedule", "To ask her to change her office address"], answer: 2 },
  { id: "p7-352", part: 7, passageId: "p7_delivery_delay_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "What caused the delivery delay?",
    choices: ["A problem with the delivery truck", "Bad weather near the customer's office", "An error in the order number", "A shortage of components at the factory"], answer: 3 },
  { id: "p7-353", part: 7, passageId: "p7_delivery_delay_r2", focus: "inference", skill: "reading", difficulty: "medium",
    text: "What can be inferred from the e-mail?",
    choices: ["Ms. Doyle will not have to pay a delivery charge", "All of the chairs will arrive on March 25", "Ms. Doyle's office has already opened", "The order has been canceled"], answer: 0 },
  { id: "p7-354", part: 7, passageId: "p7_farm_market_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "According to the manager, what contributed to the shop's growth?",
    choices: ["Lower prices than supermarkets", "An expanded product range and cooking demonstrations", "A new parking lot", "Online sales to distant cities"], answer: 1 },
  { id: "p7-355", part: 7, passageId: "p7_farm_market_r2", focus: "detail", skill: "reading", difficulty: "hard",
    text: "By how many did the number of farmers supplying the shop increase?",
    choices: ["By 10", "By 28", "By 13", "By 48"], answer: 2 },
  { id: "p7-356", part: 7, passageId: "p7_farm_market_r2", focus: "inference", skill: "reading", difficulty: "medium",
    text: "What can be inferred about Sunday mornings at the shop?",
    choices: ["The shop is closed on Sundays", "Only farmers may enter on Sundays", "Cooking demonstrations are held only on Sundays", "They have become a particularly busy time"], answer: 3 },
  { id: "p7-357", part: 7, passageId: "p7_gym_r2", focus: "detail", skill: "reading", difficulty: "hard",
    text: "How much does an adult save in a year by choosing the annual membership instead of paying monthly?",
    choices: ["$90", "$45", "$120", "$450"], answer: 0 },
  { id: "p7-358", part: 7, passageId: "p7_gym_r2", focus: "negative", skill: "reading", difficulty: "medium",
    text: "Which of the following is NOT a rule at the gymnasium?",
    choices: ["Users must bring a towel", "Members must reserve every machine in advance", "Children under 12 must be with an adult", "Users must wipe down equipment after use"], answer: 1 },
  { id: "p7-359", part: 7, passageId: "p7_gym_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "What is stated about guest passes?",
    choices: ["Guests may visit free of charge", "Each member may bring unlimited guests", "A member may bring up to two guests per month", "Guest passes are sold only online"], answer: 2 },
  { id: "p7-360", part: 7, passageId: "p7_warehouse_job_r2", focus: "detail", skill: "reading", difficulty: "easy",
    text: "What will the warehouse associate do?",
    choices: ["Drive delivery trucks to customers", "Design the company's Web site", "Interview job applicants", "Pick, pack, and label orders"], answer: 3 },
  { id: "p7-361", part: 7, passageId: "p7_warehouse_job_r2", focus: "negative", skill: "reading", difficulty: "medium",
    text: "What is NOT required of applicants?",
    choices: ["Already holding a forklift license", "Being able to lift boxes up to 25 kilograms", "Working as part of a team", "Sending a résumé by May 2"], answer: 0 },
  { id: "p7-362", part: 7, passageId: "p7_warehouse_job_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "When does health insurance begin?",
    choices: ["On the first day of work", "After three months of employment", "After one year of employment", "Only during overtime periods"], answer: 1 },
  { id: "p7-363", part: 7, passageId: "p7_ebook_r2", focus: "purpose", skill: "reading", difficulty: "easy",
    text: "What is the purpose of the notice?",
    choices: ["To announce a change in library opening hours", "To recruit library staff", "To introduce a new e-book lending service", "To explain how to buy e-books"], answer: 2 },
  { id: "p7-364", part: 7, passageId: "p7_ebook_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "How many e-books can a card holder borrow at one time?",
    choices: ["One", "Two", "Fourteen", "Five"], answer: 3 },
  { id: "p7-365", part: 7, passageId: "p7_ebook_r2", focus: "inference", skill: "reading", difficulty: "medium",
    text: "What can be inferred about overdue fees for e-books?",
    choices: ["Borrowers will not be charged them", "They are higher than for printed books", "They must be paid at the help desk", "They apply after 14 days"], answer: 0 },
  { id: "p7-366", part: 7, passageId: "p7_bicycle_r2", focus: "detail", skill: "reading", difficulty: "hard",
    text: "How much does a member save on two full tune-ups compared with paying for them separately?",
    choices: ["$15", "$30", "$45", "$75"], answer: 1 },
  { id: "p7-367", part: 7, passageId: "p7_bicycle_r2", focus: "detail", skill: "reading", difficulty: "medium",
    text: "What does priority service mean for members?",
    choices: ["Repairs are done while members wait in the shop", "Members may use a free rental bicycle", "Most repairs are completed within 48 hours", "Members receive free replacement parts"], answer: 2 },
  { id: "p7-368", part: 7, passageId: "p7_bicycle_r2", focus: "negative", skill: "reading", difficulty: "medium",
    text: "What is NOT included in the Annual Maintenance Plan?",
    choices: ["Two full tune-ups", "Free brake adjustments between tune-ups", "A discount on replacement parts", "The cost of replacement parts"], answer: 3 }
];

const STOCK_P7A_TRANSLATIONS = {
  "p7-345": { text: "この通知の目的は何ですか。", choices: ["一時的なエレベーターの停止と代替手段を発表すること", "新しい受付サービスを紹介すること", "ビルの保守スタッフを募集すること", "オフィススペースの借り方を説明すること"], explanation: "" },
  "p7-346": { text: "大きな荷物のために貨物用エレベーターはいつ使えますか。", choices: ["昼休みの間だけ", "早朝と夕方早い時間", "予約なしでいつでも", "3月16日（月）だけ"], explanation: "" },
  "p7-347": { text: "通知に述べられていないのはどれですか。", choices: ["エレベーターCは運行を続ける", "階段は通常どおり開いている", "すべてのエレベーターが終日閉まる", "入居者は余分に時間を見ておくべきである"], explanation: "" },
  "p7-348": { text: "通常料金を払う場合と比べて、3月20日までに申し込むといくら節約できますか。", choices: ["20ドル", "24ドル", "30ドル", "36ドル"], explanation: "" },
  "p7-349": { text: "修了証を受け取るために受講者は何をしなければなりませんか。", choices: ["少なくとも5回のレッスンに出席し、最終プロジェクトを提出すること", "編集ソフトを購入すること", "すべてのライブレッスンに直接出席すること", "筆記試験に合格すること"], explanation: "" },
  "p7-350": { text: "この講座について何が推測できますか。", choices: ["プロの写真家向けである", "編集経験のない人でも参加できる", "レッスンは平日の朝だけ行われる", "受講者は自分のカメラをスタジオに持参しなければならない"], explanation: "" },
  "p7-351": { text: "なぜこのメールがDoyleさんに送られましたか。", choices: ["椅子100脚すべてが納品されたことを確認するため", "今後の注文の割引を提案するため", "遅延を謝罪し、変更後の納品日程を伝えるため", "オフィスの住所変更を依頼するため"], explanation: "" },
  "p7-352": { text: "納品遅延の原因は何でしたか。", choices: ["配送トラックの問題", "顧客のオフィス付近の悪天候", "注文番号の間違い", "工場での部品不足"], explanation: "" },
  "p7-353": { text: "メールから何が推測できますか。", choices: ["Doyleさんは配送料を払う必要がない", "椅子はすべて3月25日に届く", "Doyleさんのオフィスはすでに開業している", "注文はキャンセルされた"], explanation: "" },
  "p7-354": { text: "店長によると、何が店の成長に貢献しましたか。", choices: ["スーパーマーケットより低い価格", "商品の品揃え拡大と料理の実演", "新しい駐車場", "遠方の都市へのオンライン販売"], explanation: "" },
  "p7-355": { text: "店に供給する農家の数は何人増えましたか。", choices: ["10人", "28人", "13人", "48人"], explanation: "" },
  "p7-356": { text: "店の日曜日の朝について何が推測できますか。", choices: ["店は日曜日に閉まっている", "日曜日は農家だけが入れる", "料理の実演は日曜日だけ行われる", "特に混雑する時間帯になっている"], explanation: "" },
  "p7-357": { text: "大人が月額払いではなく年間会員を選ぶと、1年でいくら節約できますか。", choices: ["90ドル", "45ドル", "120ドル", "450ドル"], explanation: "" },
  "p7-358": { text: "次のうち体育館のルールでないのはどれですか。", choices: ["利用者はタオルを持参しなければならない", "会員はすべての器具を事前に予約しなければならない", "12歳未満の子どもは大人と一緒でなければならない", "利用者は使用後に器具を拭かなければならない"], explanation: "" },
  "p7-359": { text: "ゲストパスについて何と述べられていますか。", choices: ["ゲストは無料で利用できる", "各会員は無制限にゲストを連れてこられる", "会員は月に最大2人のゲストを連れてこられる", "ゲストパスはオンラインでのみ販売される"], explanation: "" },
  "p7-360": { text: "倉庫スタッフは何をしますか。", choices: ["顧客へ配送トラックを運転すること", "会社のウェブサイトをデザインすること", "求職者に面接すること", "注文品を取り分け、梱包し、ラベルを貼ること"], explanation: "" },
  "p7-361": { text: "応募者に求められていないのは何ですか。", choices: ["すでにフォークリフト免許を持っていること", "最大25キログラムの箱を持ち上げられること", "チームの一員として働くこと", "5月2日までに履歴書を送ること"], explanation: "" },
  "p7-362": { text: "健康保険はいつから始まりますか。", choices: ["勤務初日から", "雇用後3か月が経ってから", "雇用後1年が経ってから", "残業期間中だけ"], explanation: "" },
  "p7-363": { text: "このお知らせの目的は何ですか。", choices: ["図書館の開館時間の変更を発表すること", "図書館スタッフを募集すること", "新しい電子書籍貸出サービスを紹介すること", "電子書籍の買い方を説明すること"], explanation: "" },
  "p7-364": { text: "図書カード所持者は一度に何冊の電子書籍を借りられますか。", choices: ["1冊", "2冊", "14冊", "5冊"], explanation: "" },
  "p7-365": { text: "電子書籍の延滞料金について何が推測できますか。", choices: ["借りた人は請求されない", "印刷された本より高い", "ヘルプデスクで払わなければならない", "14日後に適用される"], explanation: "" },
  "p7-366": { text: "会員は、2回のフル点検を別々に払う場合と比べて、いくら節約できますか。", choices: ["15ドル", "30ドル", "45ドル", "75ドル"], explanation: "" },
  "p7-367": { text: "会員向けの優先サービスとはどういう意味ですか。", choices: ["会員が店で待っている間に修理される", "会員は無料のレンタル自転車を使える", "ほとんどの修理が48時間以内に完了する", "会員は交換部品を無料で受け取る"], explanation: "" },
  "p7-368": { text: "年間メンテナンスプランに含まれていないのは何ですか。", choices: ["2回のフル点検", "点検間の無料のブレーキ調整", "交換部品の割引", "交換部品そのものの費用"], explanation: "" }
};

const STOCK_P7A_PASSAGE_TRANSLATIONS = {
  "p7_elevator_r2": { sections: [{ header: "Northgate Office Tower — エレベーター点検、3月9日〜13日", body: "Northgate Office Tower の乗客用エレベーターAとBは、定期安全点検のため、3月9日（月）から3月13日（金）まで、毎日午前9時から午後5時まで運行を停止します。エレベーターCは運行を続けますが、待ち時間が長くなることが予想されますので、特にお昼の時間帯は、入居者の皆様は余分に時間を見ておくようお願いいたします。歩きたい方のために、東側と西側の階段は通常どおり開いています。大きな荷物については、建物裏側の貨物用エレベーターを午前7時から8時30分までと、午後5時30分から7時までご利用いただけます。1階の受付で事前にご予約ください。通常のエレベーター運行は3月16日（月）に再開します。ご不便をおかけして申し訳ございません。" }] },
  "p7_photo_course_r2": { sections: [{ header: "Lumen Studio — オンライン写真編集講座、4月6日開始", body: "Lumen Studio の6週間のオンライン写真編集講座で、日常の写真を洗練された画像に変えましょう。講座は4月6日に始まります。ライブレッスンは火曜日の夜7時から8時30分まで行われ、参加できない人のために録画が翌朝公開されます。この講座は初心者向けに設計されているので、編集経験は不要です。受講者に必要なのはノートパソコンだけで、編集ソフトの30日間無料トライアルを受け取れます。通常料金は180ドルですが、3月20日までに申し込んだ方は144ドルで済みます。有効な学生証を持つ学生は、いつでも120ドルで申し込めます。少なくとも5回のレッスンに出席し、最終写真プロジェクトを提出した受講者には修了証が授与されます。" }] },
  "p7_delivery_delay_r2": { sections: [{ header: "差出人: orders@harborlinesupplies.example\n宛先: Brightpath Consulting、Karen Doyle様\n件名: 注文番号4817の納品日変更について", body: "Doyle様\n3月18日に納品予定だったオフィスチェア100脚のご注文、ありがとうございます。大変申し訳ございませんが、当社工場での金属部品不足のため、その日に全注文分を納品することができません。40脚は予定どおり3月18日に納品でき、残りの60脚は3月25日に到着いたします。ご不便をおかけすることへのお詫びとして、注文全体の配送料を免除いたします。この変更後の日程が貴社のオフィス開業に支障を来す場合は、他の選択肢についてご相談できるよう、私に直接ご連絡ください。ご理解いただけますようお願いいたします。\n敬具\nHarborline Supplies、Tom Weaver" }] },
  "p7_farm_market_r2": { sections: [{ header: "Willow Creek Farm Shop、過去最高の売上を報告", body: "地元生産者の野菜、果物、手作り食品を販売する Willow Creek Farm Shop は、昨年過去最高の売上を報告し、売上高は前年と比べて28パーセント増加しました。店長はこの成長の理由を、焼きたてパンや保存食を含む商品の品揃え拡大と、近隣の町から家族連れを引き寄せてきた週末の料理実演にあるとしました。店に供給する地元農家の数も、35人から48人に増えました。「お客様は食べ物がどこから来るのかを知りたがっていて、ここでは生産者に会えるのです」と店長は述べました。日曜日の朝が特に混雑するようになったため、店は来月から日曜日の営業時間を延長する予定です。" }] },
  "p7_gym_r2": { sections: [{ header: "Maplewood Municipal Gymnasium — 会員料金とルール", body: "Maplewood Municipal Gymnasium の会員料金は、大人が月額45ドル、有効な学生証を持つ学生が月額30ドルです。大人の年間会員は450ドルで利用できます。会員は月に最大2人のゲストを連れてくることができ、各ゲストパスは10ドルで、フロントデスクで購入しなければなりません。施設を清潔で安全に保つため、すべての利用者は屋内用スポーツシューズを履き、タオルを持参し、使用後に器具を拭かなければなりません。12歳未満の子どもは、常に大人に付き添われなければなりません。ロッカーは無料で利用できますが、会員は自分の南京錠を持参してください。体育館は国民の祝日を除く毎日、午前6時から午後10時まで開いています。" }] },
  "p7_warehouse_job_r2": { sections: [{ header: "SwiftBridge Logistics — 倉庫スタッフ募集", body: "SwiftBridge Logistics では、配送センターのフルタイム倉庫スタッフを募集しています。業務は、注文品の取り分け、梱包、ラベル貼り、および入荷品の確認です。勤務時間は月曜日から金曜日、午前6時から午後2時30分までで、繁忙期には時々残業があります。初任給は時給19ドルです。フォークリフト免許があれば望ましいですが必須ではなく、採用された方には研修が行われます。応募者は最大25キログラムの箱を持ち上げられ、チームの一員として働けることが必要です。健康保険は雇用後3か月で提供されます。応募するには、5月2日までに履歴書を人事部へお送りください。" }] },
  "p7_ebook_r2": { sections: [{ header: "Maplewood Public Library — 電子書籍貸出サービス開始", body: "Maplewood Public Library は、4月1日に新しい電子書籍貸出サービスを開始することをお知らせいたします。図書カード所持者は、図書館のウェブサイトまたはモバイルアプリを通じて一度に最大5冊の電子書籍を借り、スマートフォン、タブレット、またはパソコンで読むことができます。各電子書籍は14日間借りることができ、その後は自動的に返却されるので、延滞料金はかかりません。他の読者が待っていない場合は、貸出を1回だけさらに14日間延長できます。アプリの設定に支援が必要な人のために、4月の毎週土曜日に図書館ロビーにヘルプデスクを設けます。このサービスを利用するには、有効な図書カード番号と暗証番号が必要です。" }] },
  "p7_bicycle_r2": { sections: [{ header: "PedalCare Bicycle Repair — 年間メンテナンスプラン", body: "年額わずか120ドルで利用できる PedalCare の年間メンテナンスプランで、一年中自転車を安全で滑らかに保ちましょう。このプランには、通常各75ドルのフル点検が2回含まれ、ブレーキとギアの調整、ホイールの位置調整、完全な安全点検をカバーします。会員はさらに、点検間の無料ブレーキ調整、交換部品の15パーセント割引、優先サービスを受けられ、ほとんどの修理は48時間以内に完了します。交換部品そのものの費用はプランに含まれていないことにご注意ください。今月末までに River Avenue の当店またはウェブサイトからお申し込みいただくと、無料の自転車ライトのセットを差し上げます。" }] }
};

const STOCK_P7A_EXPLANATIONS = {
  "p7-345": "Elevators A and B will be out of service と停止を告知し、Elevator C・階段・貨物用エレベーターという代替手段を示す通知です。",
  "p7-346": "freight elevator ... may be used from 7:00 to 8:30 A.M. and from 5:30 to 7:00 P.M. と早朝と夕方の時間帯が明記されています。",
  "p7-347": "Elevator C will remain in operation とあるため、すべてのエレベーターが終日閉まるという記述はありません。",
  "p7-348": "通常料金 $180 − 早期申込 $144 = $36 の節約です。",
  "p7-349": "attend at least five lessons and submit a final photo project will receive a certificate と条件が明記されています。",
  "p7-350": "designed for beginners, so no previous editing experience is needed とあるため、経験のない人も参加できます。",
  "p7-351": "納品遅延を謝罪し、40脚は3月18日・残り60脚は3月25日という変更後の日程を伝えるメールです。",
  "p7-352": "because of a shortage of metal components at our factory と原因が明記されています。",
  "p7-353": "we will waive the delivery charge for the entire order とあるため、配送料は請求されません。",
  "p7-354": "credited the growth to an expanded product range ... and to weekend cooking demonstrations と理由が明記されています。",
  "p7-355": "from 35 to 48 とあるため、48 − 35 = 13人の増加です。28は売上増加率です。",
  "p7-356": "Sunday mornings have become especially busy とあるため、特に混雑する時間帯だと分かります。",
  "p7-357": "月額 $45 × 12か月 = $540、年間 $450 なので、$540 − $450 = $90 の節約です。",
  "p7-358": "タオル持参・12歳未満は大人同伴・器具を拭くことは明記されていますが、器具の事前予約は述べられていません。",
  "p7-359": "Members may bring up to two guests per month と上限が明記されています。",
  "p7-360": "picking, packing, and labeling orders と業務内容が明記されています。",
  "p7-361": "A forklift license is preferred but not required とあるため、免許の保有は必須ではありません。",
  "p7-362": "Health insurance is provided after three months of employment と明記されています。",
  "p7-363": "announce the launch of its new e-book lending service と、新サービスの開始を知らせるお知らせです。",
  "p7-364": "borrow up to five e-books at a time と明記されています。14は貸出日数です。",
  "p7-365": "returned automatically, so there are no overdue fees とあるため、延滞料金はかかりません。",
  "p7-366": "フル点検は通常 $75 × 2回 = $150、プランは $120 なので、$150 − $120 = $30 の節約です。",
  "p7-367": "priority service, with most repairs completed within 48 hours と明記されています。",
  "p7-368": "the cost of replacement parts themselves is not included と明記されています。割引は含まれますが部品代そのものは別です。"
};
