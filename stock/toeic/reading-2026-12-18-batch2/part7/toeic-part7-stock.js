/* TOEIC Reading Part 7 stock 2026-12-18 batch2: p7-339 - p7-392 (54 questions, 16 sets) */
const STOCK_P7_PASSAGES = {
  "p7_coffee_r3": {
    "part": 7,
    "type": "advertisement",
    "header": "Roast & Root — Fresh Coffee Beans Delivered to Your Door",
    "body": "Start every morning with beans roasted just for you. Roast & Root delivers fresh coffee beans to your door every two or four weeks. Choose a light, medium, or dark roast, and tell us whether you prefer whole beans or ground coffee. We roast your beans the day before shipping so they arrive full of flavor. A single 250-gram bag costs $16 plus $4 for shipping, while our popular two-bag box is $28 with free shipping. You may pause or cancel your subscription at any time before the shipping date, with no fee. New subscribers who sign up this month also receive a free ceramic mug with their first delivery."
  },
  "p7_parking_r3": {
    "part": 7,
    "type": "notice",
    "header": "North Pier Parking — Fee Revision Effective May 1",
    "body": "Please note that parking fees at North Pier Parking will change on May 1. The monthly permit fee will rise from $90 to $105, and the hourly rate will increase from $3.00 to $3.50. The first 30 minutes will remain free of charge, and the weekend flat rate will stay at $12 per day. Current monthly permit holders who renew before April 25 will pay the old rate for May only; the new rate will apply from June. Permits can be renewed at the parking office or through our Web site. If you have questions, please contact the parking office during business hours."
  },
  "p7_dentist_r3": {
    "part": 7,
    "type": "email",
    "header": "From: appointments@brightsmile-dental.example\nTo: Ms. Laura Bennett\nSubject: Your appointment on Tuesday, June 10",
    "body": "Dear Ms. Bennett,\nThank you for choosing BrightSmile Dental Clinic. This e-mail confirms your appointment for a cleaning and checkup on Tuesday, June 10, at 10:30 A.M. Please arrive 15 minutes early to complete a short health form, and bring your insurance card with you. Free parking is available behind the clinic building. If you need to cancel or reschedule, please contact us at least 24 hours before your appointment; otherwise, a $25 fee may be charged. If you have a toothache or other urgent concern before your visit, call us and we will try to see you sooner.\nWe look forward to seeing you.\nBrightSmile Dental Clinic"
  },
  "p7_cleanup_r3": {
    "part": 7,
    "type": "article",
    "header": "Volunteers Wanted for Annual Riverside Cleanup",
    "body": "Residents are invited to join the annual Riverside Cleanup on Saturday, April 12, from 9:00 A.M. to noon. Volunteers will meet at the Riverside Community Center and then work in small groups along the river paths and in nearby parks. Gloves, trash bags, and drinking water will be provided, but participants should wear comfortable shoes and bring a hat. Children are welcome if accompanied by an adult. Last year, 120 volunteers collected more than 80 bags of litter. To help organizers prepare supplies, please register by April 9 through the community center Web site. If it rains heavily, the cleanup will be moved to Saturday, April 19."
  },
  "p7_english_r3": {
    "part": 7,
    "type": "information",
    "header": "TalkBridge Online — Lesson Plans and Prices",
    "body": "Practice speaking English from home with TalkBridge Online. Our one-to-one lessons last 25 minutes and are available every day from 6:00 A.M. to 11:00 P.M., so you can study before work or after dinner. Choose the plan that fits your schedule: the Light Plan offers four lessons a month for $40, the Standard Plan offers eight lessons for $72, and the Premium Plan offers twelve lessons for $96. Every new student can take one free trial lesson before choosing a plan. Premium Plan members may carry over unused lessons to the following month. You may cancel your plan at any time, and no enrollment fee is charged."
  },
  "p7_hotel_r3": {
    "part": 7,
    "type": "email",
    "header": "From: reservations@azurebayhotel.example\nTo: Mr. Daniel Carter\nSubject: We look forward to your stay on July 18",
    "body": "Dear Mr. Carter,\nThank you for reserving a room at the Azure Bay Hotel. We look forward to welcoming you on Friday, July 18. Check-in begins at 3:00 P.M., and our front desk is staffed 24 hours a day, so late arrivals are no problem. Please present a photo ID and the credit card used for your reservation when you check in. Breakfast is included in your rate and is served in the Bayview Restaurant from 7:00 to 10:00 A.M. Parking is available in the hotel garage for $15 per night. Check-out is by 11:00 A.M.; if you would like a late check-out, please ask at the front desk the evening before.\nWarm regards,\nAzure Bay Hotel"
  },
  "p7_bookclub_r3": {
    "part": 7,
    "type": "notice",
    "header": "Cedar Grove Public Library — Monthly Reading Group",
    "body": "Do you enjoy discussing books with other readers? The Cedar Grove Public Library invites you to join its monthly reading group, which meets on the first Thursday of every month from 6:30 to 7:30 P.M. in the second-floor meeting room. For the June 5 meeting, the group will discuss The Glass Orchard, a novel by Elena Marsh. Copies of the book are available to borrow at the front desk; just mention the reading group when you ask. Participation is free, and tea and coffee will be served. Space is limited to 15 people, so please register at the front desk or by phone to reserve your seat. New members are always welcome, even if you have not finished the book."
  },
  "p7_moving_r3": {
    "part": 7,
    "type": "advertisement",
    "header": "PinePeak Moving — Free Estimates for Your Next Move",
    "body": "Planning a move? PinePeak Moving offers free estimates at your home or by video call, so you know the full cost before you decide. Our basic moving service starts at $450 for a studio apartment and $780 for a two-bedroom apartment. A 10 percent surcharge applies to moves on Saturdays and Sundays. If you would like help packing, our trained staff can pack your kitchen, books, and fragile items for an additional fee. Basic insurance for your belongings is included in every move. Once your booking is confirmed, we deliver moving boxes to your home free of charge one week before moving day. Please book at least two weeks in advance, as spring weekends fill up quickly."
  },
  "p7_sports_r3": {
    "part": 7,
    "type": "advertisement",
    "header": "PeakPlay Sports — Summer Sale, July 1–7",
    "body": "Get ready for summer at the PeakPlay Sports Summer Sale, from July 1 through July 7. Running shoes are 30 percent off, swimwear is up to 40 percent off, and selected camping tents are marked down from $200 to $140. Bicycles come with a free helmet during the sale, and our staff will adjust your new bicycle at no extra charge. Store members receive an additional 10 percent off sale prices on Saturday, July 5 only. The store will stay open until 9:00 P.M. throughout the sale week, two hours later than usual. Quantities are limited, so come early for the best selection. The sale is held at our Hillcrest store only and does not apply to online orders."
  },
  "p7_salon_r3": {
    "part": 7,
    "type": "advertisement",
    "header": "Luna Hair Studio — Book Your Visit",
    "body": "Luna Hair Studio is open Tuesday through Sunday from 9:00 A.M. to 7:00 P.M. and is closed on Mondays. A haircut costs $45, hair coloring costs $80, and a haircut and coloring together cost $110. First-time customers receive a 10 percent discount on any service. Please make a reservation online or by phone at least two days in advance. If you need to cancel, please contact us at least 24 hours before your appointment; otherwise, a cancellation fee of $20 will be charged. A complimentary drink is served during your visit, and free parking is available behind the studio."
  },
  "p7_delivery_r3": {
    "part": 7,
    "type": "email",
    "header": "From: SwiftParcel Delivery Service\nTo: Mr. Daniel Reed\nSubject: We Missed You — Please Arrange Redelivery",
    "body": "Dear Mr. Reed,\nWe attempted to deliver a package to your home on December 11, but no one was available to receive it. To arrange redelivery, please visit our website and enter your tracking number, SP-48291, and choose one of the following time slots: 9:00 A.M. to 12:00 P.M., 12:00 P.M. to 3:00 P.M., 3:00 P.M. to 6:00 P.M., or 6:00 P.M. to 9:00 P.M. You may also ask us to leave the package with a neighbor or at the building reception desk. We will hold your package at our local office until December 18. If we do not receive a redelivery request by that date, the package will be returned to the sender.\nThank you for using SwiftParcel."
  },
  "p7_cooking_r3": {
    "part": 7,
    "type": "advertisement",
    "header": "Sunny Kitchen — Italian Cooking Class Every Saturday",
    "body": "Learn to make fresh pasta and classic Italian sauces at Sunny Kitchen. Our Italian cooking class is held every Saturday from 10:00 A.M. to 1:00 P.M. The fee is $60 per person and includes all ingredients, the use of an apron, and printed recipes to take home. Please bring a container so that you can take home any food you do not finish. Each class is limited to twelve participants, so please register by the Wednesday before the class. A vegetarian menu is available if you let us know when you register. Children aged ten and older may join if they are accompanied by an adult."
  },
  "p7_museum_r3": {
    "part": 7,
    "type": "article",
    "header": "Special Exhibition Brings the Ocean to Riverbend Museum",
    "body": "A special exhibition, \"Life Under the Sea,\" opened at Riverbend Museum on October 5 and will run until January 12. The exhibition features 120 photographs of ocean life taken by photographers from fifteen countries, as well as a large model of a blue whale. Admission is $15 for adults and $8 for students, and admission is free for everyone on the first Sunday of each month. Guided tours are offered on Saturdays at 11:00 A.M. and 2:00 P.M. at no extra charge. Visitors may take photographs in most areas, but photography is not permitted in the room displaying rare deep-sea specimens. The museum expects the exhibition to attract many families during the winter holidays."
  },
  "p7_coworking_r3": {
    "part": 7,
    "type": "double passage",
    "sections": [
      {
        "header": "Northgate Coworking Space — Membership Plans",
        "body": "Northgate Coworking Space offers two monthly plans. The Flex Plan costs $150 per month and includes use of a shared desk on any ten days each month; additional days cost $20 per day. The Unlimited Plan costs $240 per month and includes use of a shared desk every day we are open. Meeting rooms cost $20 per hour, but Flex Plan members receive two free meeting-room hours each month and Unlimited Plan members receive five free hours. A personal locker can be rented for $15 per month. We are open from 7:00 A.M. to 10:00 P.M. on weekdays and from 9:00 A.M. to 6:00 P.M. on Saturdays, and we are closed on Sundays. A one-day trial costs $25, and this amount will be deducted from your first monthly fee if you join within one week of your trial."
      },
      {
        "header": "E-mail from Ms. Sofia Lane to Northgate Coworking Space — March 3",
        "body": "Dear Northgate Coworking Space,\nI am a freelance designer and I am considering joining your space from April. I expect to work there about fifteen days a month, and I will need a meeting room for about four hours a month to meet clients. I would also like to rent a personal locker. Could you tell me which plan would be cheaper for me, and what my total monthly cost would be? I would also like to try the space for one day next week before I decide.\nSofia Lane"
      }
    ]
  },
  "p7_training_r3": {
    "part": 7,
    "type": "double passage",
    "sections": [
      {
        "header": "New Manager Training Program — March 4 and 5",
        "body": "Hillcrest Consulting will hold a New Manager Training Program on March 4 and 5, from 9:00 A.M. to 4:00 P.M. each day, at the Westfield Training Center. The fee is $300 per person and includes course materials and lunch on both days. Please register by February 20; the program is limited to twenty participants. Before the program, all participants must complete two hours of online pre-work by March 1. The link for the pre-work will be sent to registered participants on February 24. Participants are asked to bring a notebook and arrive by 8:45 A.M. on March 4 for registration."
      },
      {
        "header": "E-mail from Mr. Kenji Mori to Hillcrest Consulting — February 18",
        "body": "Dear Hillcrest Consulting,\nI have just registered for the New Manager Training Program on March 4 and 5. I have two questions. First, I do not eat meat, so could a vegetarian lunch be arranged for me on both days? Second, will participants receive a certificate after completing the program? My company asks employees to submit certificates for training courses they attend.\nThank you for your help.\nKenji Mori"
      }
    ]
  },
  "p7_theatre_r3": {
    "part": 7,
    "type": "triple passage",
    "sections": [
      {
        "header": "Riverside Theatre Presents \"The Glass Garden\"",
        "body": "Riverside Theatre will present the play \"The Glass Garden\" from April 12 to April 14. Performances are at 7:00 P.M. on Friday, April 12, at 2:00 P.M. and 7:00 P.M. on Saturday, April 13, and at 2:00 P.M. on Sunday, April 14. Tickets cost $40 for adults and $25 for students. Groups of ten or more people receive a 10 percent discount. Tickets can be booked through the theatre website or at the box office, which is open from 10:00 A.M. to 6:00 P.M. daily."
      },
      {
        "header": "E-mail from Mrs. Elena Brooks to Riverside Theatre — March 28",
        "body": "Dear Riverside Theatre,\nI would like to book four tickets for the performance on Saturday, April 13, at 2:00 P.M.: two adult tickets and two student tickets for my daughters. My mother will join us, and she uses a wheelchair, so could we have seats that are easy for her to reach? Please let me know the total cost and whether I can pay by credit card.\nElena Brooks"
      },
      {
        "header": "Reply from Riverside Theatre — March 29",
        "body": "Dear Mrs. Brooks,\nThank you for your e-mail. Unfortunately, the performance on Saturday, April 13, at 2:00 P.M. is sold out. However, seats are still available for Saturday, April 13, at 7:00 P.M. and for Sunday, April 14, at 2:00 P.M. Wheelchair-accessible seats are available at both of these performances. The total cost for two adult tickets and two student tickets would be $130, and you can pay by credit card through our website. Please note that student tickets require a student ID card to be shown at the door. If you would like us to hold seats for either performance, please reply by April 5.\nRiverside Theatre Box Office"
      }
    ]
  }
};

const STOCK_P7_QUESTION_BANK = [
  {
    "id": "p7-339",
    "part": 7,
    "passageId": "p7_coffee_r3",
    "focus": "purpose",
    "skill": "reading",
    "difficulty": "easy",
    "text": "What is the purpose of the advertisement?",
    "choices": [
      "To promote a coffee bean subscription service",
      "To announce the opening of a coffee shop",
      "To recruit staff for a coffee roastery",
      "To explain how to repair a coffee maker"
    ],
    "answer": 0
  },
  {
    "id": "p7-340",
    "part": 7,
    "passageId": "p7_coffee_r3",
    "focus": "calculation",
    "skill": "reading",
    "difficulty": "hard",
    "text": "How much does a customer save by ordering one two-bag box instead of two single bags, including shipping?",
    "choices": [
      "$8",
      "$12",
      "$16",
      "$20"
    ],
    "answer": 1
  },
  {
    "id": "p7-341",
    "part": 7,
    "passageId": "p7_coffee_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What may subscribers do before a shipping date?",
    "choices": [
      "Return opened bags for a refund",
      "Have beans delivered every day",
      "Pause or cancel the subscription at no fee",
      "Change the price of their plan"
    ],
    "answer": 2
  },
  {
    "id": "p7-342",
    "part": 7,
    "passageId": "p7_parking_r3",
    "focus": "calculation",
    "skill": "reading",
    "difficulty": "hard",
    "text": "How much more will a monthly permit holder pay over one year at the new rate than at the old rate?",
    "choices": [
      "$15",
      "$90",
      "$105",
      "$180"
    ],
    "answer": 3
  },
  {
    "id": "p7-343",
    "part": 7,
    "passageId": "p7_parking_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "easy",
    "text": "When will the new parking fees take effect?",
    "choices": [
      "On May 1",
      "On April 25",
      "In June",
      "On weekends only"
    ],
    "answer": 0
  },
  {
    "id": "p7-344",
    "part": 7,
    "passageId": "p7_parking_r3",
    "focus": "negative",
    "skill": "reading",
    "difficulty": "medium",
    "text": "Which of the following will NOT change?",
    "choices": [
      "The monthly permit fee",
      "The weekend flat rate",
      "The hourly rate",
      "The rate paid by permit holders from June"
    ],
    "answer": 1
  },
  {
    "id": "p7-345",
    "part": 7,
    "passageId": "p7_dentist_r3",
    "focus": "purpose",
    "skill": "reading",
    "difficulty": "easy",
    "text": "What is the purpose of the e-mail?",
    "choices": [
      "To advertise a new dental treatment",
      "To ask Ms. Bennett to pay a bill",
      "To confirm Ms. Bennett's dental appointment",
      "To announce a change in clinic hours"
    ],
    "answer": 2
  },
  {
    "id": "p7-346",
    "part": 7,
    "passageId": "p7_dentist_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What is Ms. Bennett asked to bring to her appointment?",
    "choices": [
      "A completed health form",
      "Payment for parking",
      "A list of medicines",
      "Her insurance card"
    ],
    "answer": 3
  },
  {
    "id": "p7-347",
    "part": 7,
    "passageId": "p7_dentist_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What should Ms. Bennett do if she cannot attend her appointment?",
    "choices": [
      "Contact the clinic at least 24 hours in advance",
      "Arrive 15 minutes early on another day",
      "Pay a $25 fee in advance",
      "Send her insurance card by e-mail"
    ],
    "answer": 0
  },
  {
    "id": "p7-348",
    "part": 7,
    "passageId": "p7_cleanup_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "easy",
    "text": "What will be provided to volunteers?",
    "choices": [
      "Comfortable shoes and hats",
      "Gloves, trash bags, and drinking water",
      "Lunch at the community center",
      "Transportation to the river"
    ],
    "answer": 1
  },
  {
    "id": "p7-349",
    "part": 7,
    "passageId": "p7_cleanup_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "medium",
    "text": "By when are people asked to register for the cleanup?",
    "choices": [
      "By April 12",
      "By April 19",
      "By April 9",
      "By noon on April 12"
    ],
    "answer": 2
  },
  {
    "id": "p7-350",
    "part": 7,
    "passageId": "p7_cleanup_r3",
    "focus": "inference",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What will happen if it rains heavily on April 12?",
    "choices": [
      "The cleanup will be canceled for the year",
      "Volunteers will work indoors",
      "Only adults will be allowed to participate",
      "The cleanup will be held a week later"
    ],
    "answer": 3
  },
  {
    "id": "p7-351",
    "part": 7,
    "passageId": "p7_english_r3",
    "focus": "calculation",
    "skill": "reading",
    "difficulty": "hard",
    "text": "What is the cost per lesson under the Premium Plan?",
    "choices": [
      "$8",
      "$9",
      "$10",
      "$12"
    ],
    "answer": 0
  },
  {
    "id": "p7-352",
    "part": 7,
    "passageId": "p7_english_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "easy",
    "text": "How long does each lesson last?",
    "choices": [
      "15 minutes",
      "25 minutes",
      "40 minutes",
      "60 minutes"
    ],
    "answer": 1
  },
  {
    "id": "p7-353",
    "part": 7,
    "passageId": "p7_english_r3",
    "focus": "negative",
    "skill": "reading",
    "difficulty": "medium",
    "text": "Which of the following is NOT stated about TalkBridge Online?",
    "choices": [
      "New students can take a free trial lesson",
      "Plans can be canceled at any time",
      "Unused lessons can be carried over under every plan",
      "No enrollment fee is charged"
    ],
    "answer": 2
  },
  {
    "id": "p7-354",
    "part": 7,
    "passageId": "p7_hotel_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "easy",
    "text": "When is breakfast served at the hotel?",
    "choices": [
      "From 6:00 to 9:00 A.M.",
      "From 7:00 to 9:00 A.M.",
      "From 8:00 to 10:00 A.M.",
      "From 7:00 to 10:00 A.M."
    ],
    "answer": 3
  },
  {
    "id": "p7-355",
    "part": 7,
    "passageId": "p7_hotel_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What must Mr. Carter present when he checks in?",
    "choices": [
      "A photo ID and the credit card used for the reservation",
      "A printed copy of the e-mail and a passport",
      "Payment for parking and breakfast",
      "A membership card and a photo ID"
    ],
    "answer": 0
  },
  {
    "id": "p7-356",
    "part": 7,
    "passageId": "p7_hotel_r3",
    "focus": "inference",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What can be inferred about arriving at the hotel late in the evening?",
    "choices": [
      "Mr. Carter must call the hotel in advance",
      "It will not be a problem because the front desk is always staffed",
      "Check-in will be delayed until the next morning",
      "An extra fee will be charged"
    ],
    "answer": 1
  },
  {
    "id": "p7-357",
    "part": 7,
    "passageId": "p7_bookclub_r3",
    "focus": "purpose",
    "skill": "reading",
    "difficulty": "easy",
    "text": "What is the purpose of the notice?",
    "choices": [
      "To announce new library opening hours",
      "To sell copies of a novel",
      "To invite people to join a reading group",
      "To recruit volunteers for the front desk"
    ],
    "answer": 2
  },
  {
    "id": "p7-358",
    "part": 7,
    "passageId": "p7_bookclub_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "medium",
    "text": "When does the reading group meet?",
    "choices": [
      "Every Thursday morning",
      "On the first Friday of every month",
      "Only on June 5",
      "On the first Thursday evening of every month"
    ],
    "answer": 3
  },
  {
    "id": "p7-359",
    "part": 7,
    "passageId": "p7_bookclub_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "medium",
    "text": "How can members obtain a copy of the book for the June meeting?",
    "choices": [
      "By borrowing one at the front desk",
      "By buying one in the meeting room",
      "By ordering one by phone",
      "By downloading it from the library Web site"
    ],
    "answer": 0
  },
  {
    "id": "p7-360",
    "part": 7,
    "passageId": "p7_moving_r3",
    "focus": "calculation",
    "skill": "reading",
    "difficulty": "hard",
    "text": "How much would the basic service for a studio apartment cost on a Saturday?",
    "choices": [
      "$450",
      "$495",
      "$540",
      "$780"
    ],
    "answer": 1
  },
  {
    "id": "p7-361",
    "part": 7,
    "passageId": "p7_moving_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What does the company deliver free of charge before moving day?",
    "choices": [
      "Packing staff",
      "Insurance documents",
      "Moving boxes",
      "A video camera"
    ],
    "answer": 2
  },
  {
    "id": "p7-362",
    "part": 7,
    "passageId": "p7_moving_r3",
    "focus": "negative",
    "skill": "reading",
    "difficulty": "medium",
    "text": "Which service is NOT mentioned in the advertisement?",
    "choices": [
      "Free estimates by video call",
      "Help with packing fragile items",
      "Basic insurance for belongings",
      "Cleaning the customer's old apartment"
    ],
    "answer": 3
  },
  {
    "id": "p7-363",
    "part": 7,
    "passageId": "p7_sports_r3",
    "focus": "calculation",
    "skill": "reading",
    "difficulty": "hard",
    "text": "How much is the discount on the selected camping tents?",
    "choices": [
      "$60",
      "$40",
      "$70",
      "$140"
    ],
    "answer": 0
  },
  {
    "id": "p7-364",
    "part": 7,
    "passageId": "p7_sports_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "easy",
    "text": "When does the Summer Sale end?",
    "choices": [
      "On July 1",
      "On July 7",
      "On July 5",
      "At 9:00 P.M. on July 5"
    ],
    "answer": 1
  },
  {
    "id": "p7-365",
    "part": 7,
    "passageId": "p7_sports_r3",
    "focus": "inference",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What can be inferred about shopping on Saturday, July 5?",
    "choices": [
      "The store will close earlier than usual",
      "Online orders will also be discounted",
      "Store members can save more than on other sale days",
      "Bicycles will not come with a free helmet"
    ],
    "answer": 2
  },
  {
    "id": "p7-366",
    "part": 7,
    "passageId": "p7_salon_r3",
    "focus": "purpose",
    "skill": "reading",
    "difficulty": "easy",
    "text": "What is the main purpose of the advertisement?",
    "choices": [
      "To inform customers about services, prices, and reservations",
      "To recruit new hair stylists",
      "To announce that the studio is closing",
      "To sell hair care products online"
    ],
    "answer": 0
  },
  {
    "id": "p7-367",
    "part": 7,
    "passageId": "p7_salon_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "easy",
    "text": "How much does a haircut and coloring together cost?",
    "choices": [
      "$100",
      "$110",
      "$125",
      "$135"
    ],
    "answer": 1
  },
  {
    "id": "p7-368",
    "part": 7,
    "passageId": "p7_salon_r3",
    "focus": "negative",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What is NOT stated in the advertisement?",
    "choices": [
      "The studio is closed on Mondays",
      "First-time customers receive a discount",
      "Students receive a special discount",
      "Free parking is available behind the studio"
    ],
    "answer": 2
  },
  {
    "id": "p7-369",
    "part": 7,
    "passageId": "p7_delivery_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "easy",
    "text": "Until when will SwiftParcel hold Mr. Reed's package?",
    "choices": [
      "December 11",
      "December 14",
      "December 21",
      "December 18"
    ],
    "answer": 3
  },
  {
    "id": "p7-370",
    "part": 7,
    "passageId": "p7_delivery_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What must Mr. Reed enter on the website to arrange redelivery?",
    "choices": [
      "His tracking number",
      "His credit card number",
      "The sender's address",
      "A new delivery address"
    ],
    "answer": 0
  },
  {
    "id": "p7-371",
    "part": 7,
    "passageId": "p7_delivery_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What will happen if Mr. Reed does not request redelivery by December 18?",
    "choices": [
      "The package will be left at reception",
      "The package will be returned to the sender",
      "He will have to pay a storage fee",
      "The package will be delivered on December 19"
    ],
    "answer": 1
  },
  {
    "id": "p7-372",
    "part": 7,
    "passageId": "p7_cooking_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "easy",
    "text": "What is included in the $60 fee for the cooking class?",
    "choices": [
      "A cooking knife to take home",
      "Transportation to Sunny Kitchen",
      "All ingredients and printed recipes",
      "A free class the following week"
    ],
    "answer": 2
  },
  {
    "id": "p7-373",
    "part": 7,
    "passageId": "p7_cooking_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "easy",
    "text": "What are participants asked to bring to the class?",
    "choices": [
      "Their own apron",
      "Fresh ingredients",
      "A printed recipe book",
      "A container for leftover food"
    ],
    "answer": 3
  },
  {
    "id": "p7-374",
    "part": 7,
    "passageId": "p7_cooking_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "medium",
    "text": "Under what condition may a ten-year-old child join the class?",
    "choices": [
      "If the child is accompanied by an adult",
      "If the child has cooked pasta before",
      "If the child registers by Monday",
      "If the child brings a vegetarian menu"
    ],
    "answer": 0
  },
  {
    "id": "p7-375",
    "part": 7,
    "passageId": "p7_museum_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "easy",
    "text": "When will the special exhibition end?",
    "choices": [
      "October 5",
      "January 12",
      "December 31",
      "January 31"
    ],
    "answer": 1
  },
  {
    "id": "p7-376",
    "part": 7,
    "passageId": "p7_museum_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "medium",
    "text": "How much would admission cost for two adults and one student on a regular day?",
    "choices": [
      "$30",
      "$45",
      "$38",
      "$23"
    ],
    "answer": 2
  },
  {
    "id": "p7-377",
    "part": 7,
    "passageId": "p7_museum_r3",
    "focus": "negative",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What is NOT true about the exhibition?",
    "choices": [
      "It includes photographs from fifteen countries",
      "Guided tours are offered on Saturdays",
      "Admission is free on the first Sunday of each month",
      "Photography is permitted in every room"
    ],
    "answer": 3
  },
  {
    "id": "p7-378",
    "part": 7,
    "passageId": "p7_coworking_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "hard",
    "text": "If Ms. Lane chooses the Unlimited Plan with a locker and uses a meeting room four hours a month, what will her total monthly cost be?",
    "choices": [
      "$255",
      "$240",
      "$335",
      "$270"
    ],
    "answer": 0
  },
  {
    "id": "p7-379",
    "part": 7,
    "passageId": "p7_coworking_r3",
    "focus": "inference",
    "skill": "reading",
    "difficulty": "hard",
    "text": "Why would the Unlimited Plan be cheaper than the Flex Plan for Ms. Lane?",
    "choices": [
      "The Flex Plan does not allow meeting rooms",
      "She plans to work fifteen days, so extra days and meeting-room fees would make the Flex Plan cost more",
      "Lockers are free with the Unlimited Plan",
      "The Unlimited Plan is open on Sundays"
    ],
    "answer": 1
  },
  {
    "id": "p7-380",
    "part": 7,
    "passageId": "p7_coworking_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "easy",
    "text": "On which day is Northgate Coworking Space closed?",
    "choices": [
      "Saturday",
      "Monday",
      "Sunday",
      "Friday"
    ],
    "answer": 2
  },
  {
    "id": "p7-381",
    "part": 7,
    "passageId": "p7_coworking_r3",
    "focus": "purpose",
    "skill": "reading",
    "difficulty": "medium",
    "text": "Why did Ms. Lane write to Northgate Coworking Space?",
    "choices": [
      "To cancel her membership",
      "To book a meeting room for next week",
      "To complain about the opening hours",
      "To ask which plan suits her and to arrange a trial day"
    ],
    "answer": 3
  },
  {
    "id": "p7-382",
    "part": 7,
    "passageId": "p7_coworking_r3",
    "focus": "inference",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What will happen if Ms. Lane joins within one week of her trial day?",
    "choices": [
      "The $25 trial fee will be deducted from her first monthly fee",
      "Her first month will be completely free",
      "She will receive a free locker",
      "She will get five extra meeting-room hours"
    ],
    "answer": 0
  },
  {
    "id": "p7-383",
    "part": 7,
    "passageId": "p7_training_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "easy",
    "text": "When will the New Manager Training Program be held?",
    "choices": [
      "February 20 and 21",
      "March 4 and 5",
      "March 1 and 2",
      "February 24 and 25"
    ],
    "answer": 1
  },
  {
    "id": "p7-384",
    "part": 7,
    "passageId": "p7_training_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What must Mr. Mori do by March 1?",
    "choices": [
      "Register for the program",
      "Submit a certificate to his company",
      "Complete two hours of online pre-work",
      "Pay an additional fee for lunch"
    ],
    "answer": 2
  },
  {
    "id": "p7-385",
    "part": 7,
    "passageId": "p7_training_r3",
    "focus": "purpose",
    "skill": "reading",
    "difficulty": "medium",
    "text": "Why did Mr. Mori write to Hillcrest Consulting?",
    "choices": [
      "To cancel his registration",
      "To ask for a refund of the fee",
      "To request a change of venue",
      "To ask about a vegetarian lunch and a certificate"
    ],
    "answer": 3
  },
  {
    "id": "p7-386",
    "part": 7,
    "passageId": "p7_training_r3",
    "focus": "inference",
    "skill": "reading",
    "difficulty": "medium",
    "text": "Why does Mr. Mori ask about a vegetarian lunch?",
    "choices": [
      "Lunch on both days is included in the program fee, and he does not eat meat",
      "Lunch is not provided, so he must bring his own",
      "The training center has no restaurant nearby",
      "He wants to eat lunch outside the venue"
    ],
    "answer": 0
  },
  {
    "id": "p7-387",
    "part": 7,
    "passageId": "p7_training_r3",
    "focus": "negative",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What is NOT stated in the training program information?",
    "choices": [
      "The fee includes course materials",
      "Whether participants receive a certificate",
      "The program is limited to twenty participants",
      "Participants should arrive by 8:45 A.M. on March 4"
    ],
    "answer": 1
  },
  {
    "id": "p7-388",
    "part": 7,
    "passageId": "p7_theatre_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "medium",
    "text": "Why did Riverside Theatre offer Mrs. Brooks different performance times?",
    "choices": [
      "The Saturday afternoon performance was canceled",
      "Wheelchair-accessible seats are unavailable on Saturday",
      "The performance she requested is sold out",
      "Student tickets are not sold on Saturday"
    ],
    "answer": 2
  },
  {
    "id": "p7-389",
    "part": 7,
    "passageId": "p7_theatre_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What is the total cost of the tickets Mrs. Brooks wants to book?",
    "choices": [
      "$160",
      "$100",
      "$117",
      "$130"
    ],
    "answer": 3
  },
  {
    "id": "p7-390",
    "part": 7,
    "passageId": "p7_theatre_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "easy",
    "text": "What must Mrs. Brooks's daughters show at the door?",
    "choices": [
      "Their student ID cards",
      "A credit card",
      "Their booking confirmation e-mail",
      "Proof of their age"
    ],
    "answer": 0
  },
  {
    "id": "p7-391",
    "part": 7,
    "passageId": "p7_theatre_r3",
    "focus": "detail",
    "skill": "reading",
    "difficulty": "easy",
    "text": "By when should Mrs. Brooks reply if she wants seats held for her?",
    "choices": [
      "March 29",
      "April 5",
      "April 12",
      "April 14"
    ],
    "answer": 1
  },
  {
    "id": "p7-392",
    "part": 7,
    "passageId": "p7_theatre_r3",
    "focus": "inference",
    "skill": "reading",
    "difficulty": "medium",
    "text": "What can be inferred about the alternative performances offered to Mrs. Brooks?",
    "choices": [
      "They do not offer student tickets",
      "They cost more than the Saturday afternoon performance",
      "Both have wheelchair-accessible seats available",
      "They are also sold out"
    ],
    "answer": 2
  }
];

const STOCK_P7_QUESTION_TRANSLATIONS = {
  "p7-339": {
    "text": "この広告の目的は何ですか。",
    "choices": [
      "コーヒー豆の定期便サービスを宣伝すること",
      "コーヒーショップの開店を発表すること",
      "コーヒー焙煎所のスタッフを募集すること",
      "コーヒーメーカーの修理方法を説明すること"
    ],
    "explanation": ""
  },
  "p7-340": {
    "text": "送料を含め、1袋ずつ2回注文する場合と比べて、2袋入りボックスを1つ注文するといくら節約できますか。",
    "choices": [
      "8ドル",
      "12ドル",
      "16ドル",
      "20ドル"
    ],
    "explanation": ""
  },
  "p7-341": {
    "text": "発送日前に、定期購入者は何ができますか。",
    "choices": [
      "開封した袋を返品して返金を受ける",
      "毎日豆を配達してもらう",
      "無料で定期便を一時停止または解約する",
      "プランの価格を変更する"
    ],
    "explanation": ""
  },
  "p7-342": {
    "text": "月額許可証の所持者は、新料金では旧料金と比べて1年間でいくら多く払いますか。",
    "choices": [
      "15ドル",
      "90ドル",
      "105ドル",
      "180ドル"
    ],
    "explanation": ""
  },
  "p7-343": {
    "text": "新しい駐車料金はいつから適用されますか。",
    "choices": [
      "5月1日から",
      "4月25日から",
      "6月から",
      "週末だけ"
    ],
    "explanation": ""
  },
  "p7-344": {
    "text": "次のうち、変わらないのはどれですか。",
    "choices": [
      "月額許可証の料金",
      "週末の定額料金",
      "時間料金",
      "6月以降に許可証所持者が払う料金"
    ],
    "explanation": ""
  },
  "p7-345": {
    "text": "このメールの目的は何ですか。",
    "choices": [
      "新しい歯科治療を宣伝すること",
      "Bennettさんに請求書の支払いを求めること",
      "Bennettさんの歯科予約を確認すること",
      "医院の診療時間の変更を発表すること"
    ],
    "explanation": ""
  },
  "p7-346": {
    "text": "Bennettさんは予約に何を持ってくるよう求められていますか。",
    "choices": [
      "記入済みの健康問診票",
      "駐車料金",
      "薬のリスト",
      "保険証"
    ],
    "explanation": ""
  },
  "p7-347": {
    "text": "予約に行けない場合、Bennettさんはどうすべきですか。",
    "choices": [
      "少なくとも24時間前に医院に連絡する",
      "別の日に15分早く到着する",
      "事前に25ドルの料金を払う",
      "保険証をメールで送る"
    ],
    "explanation": ""
  },
  "p7-348": {
    "text": "ボランティアには何が提供されますか。",
    "choices": [
      "履きやすい靴と帽子",
      "手袋、ゴミ袋、飲料水",
      "コミュニティセンターでの昼食",
      "川までの交通手段"
    ],
    "explanation": ""
  },
  "p7-349": {
    "text": "清掃活動への登録はいつまでにするよう求められていますか。",
    "choices": [
      "4月12日まで",
      "4月19日まで",
      "4月9日まで",
      "4月12日の正午まで"
    ],
    "explanation": ""
  },
  "p7-350": {
    "text": "4月12日に大雨が降ったらどうなりますか。",
    "choices": [
      "清掃はその年中止される",
      "ボランティアは屋内で作業する",
      "大人だけが参加を許される",
      "清掃は1週間後に行われる"
    ],
    "explanation": ""
  },
  "p7-351": {
    "text": "プレミアムプランの1レッスンあたりの費用はいくらですか。",
    "choices": [
      "8ドル",
      "9ドル",
      "10ドル",
      "12ドル"
    ],
    "explanation": ""
  },
  "p7-352": {
    "text": "各レッスンは何分間ですか。",
    "choices": [
      "15分",
      "25分",
      "40分",
      "60分"
    ],
    "explanation": ""
  },
  "p7-353": {
    "text": "次のうち、TalkBridge Onlineについて述べられていないのはどれですか。",
    "choices": [
      "新しい生徒は無料体験レッスンを受けられる",
      "プランはいつでも解約できる",
      "未使用レッスンはどのプランでも繰り越せる",
      "入会金はかからない"
    ],
    "explanation": ""
  },
  "p7-354": {
    "text": "ホテルでは朝食はいつ提供されますか。",
    "choices": [
      "午前6時から9時まで",
      "午前7時から9時まで",
      "午前8時から10時まで",
      "午前7時から10時まで"
    ],
    "explanation": ""
  },
  "p7-355": {
    "text": "チェックインの際、Carterさんは何を提示しなければなりませんか。",
    "choices": [
      "顔写真付き身分証と予約に使ったクレジットカード",
      "メールの印刷物とパスポート",
      "駐車と朝食の料金",
      "会員証と顔写真付き身分証"
    ],
    "explanation": ""
  },
  "p7-356": {
    "text": "夜遅くにホテルに到着することについて、何が推測できますか。",
    "choices": [
      "Carterさんは事前にホテルへ電話しなければならない",
      "フロントデスクに常にスタッフがいるので問題ない",
      "チェックインは翌朝まで延期される",
      "追加料金が請求される"
    ],
    "explanation": ""
  },
  "p7-357": {
    "text": "このお知らせの目的は何ですか。",
    "choices": [
      "図書館の新しい開館時間を発表すること",
      "小説の本を販売すること",
      "読書会への参加を呼びかけること",
      "フロントデスクのボランティアを募集すること"
    ],
    "explanation": ""
  },
  "p7-358": {
    "text": "読書会はいつ開かれますか。",
    "choices": [
      "毎週木曜日の朝",
      "毎月第1金曜日",
      "6月5日だけ",
      "毎月第1木曜日の夜"
    ],
    "explanation": ""
  },
  "p7-359": {
    "text": "会員は6月の会合用の本をどうやって入手できますか。",
    "choices": [
      "フロントデスクで借りる",
      "会議室で買う",
      "電話で注文する",
      "図書館のウェブサイトからダウンロードする"
    ],
    "explanation": ""
  },
  "p7-360": {
    "text": "土曜日にワンルームの基本サービスを利用するといくらかかりますか。",
    "choices": [
      "450ドル",
      "495ドル",
      "540ドル",
      "780ドル"
    ],
    "explanation": ""
  },
  "p7-361": {
    "text": "会社は引っ越し日前に何を無料で届けますか。",
    "choices": [
      "梱包スタッフ",
      "保険の書類",
      "引っ越し用の箱",
      "ビデオカメラ"
    ],
    "explanation": ""
  },
  "p7-362": {
    "text": "広告に述べられていないサービスはどれですか。",
    "choices": [
      "ビデオ通話による無料見積もり",
      "壊れやすい物の梱包の手伝い",
      "荷物に対する基本保険",
      "顧客の旧居の清掃"
    ],
    "explanation": ""
  },
  "p7-363": {
    "text": "対象のキャンプ用テントの割引額はいくらですか。",
    "choices": [
      "60ドル",
      "40ドル",
      "70ドル",
      "140ドル"
    ],
    "explanation": ""
  },
  "p7-364": {
    "text": "サマーセールはいつ終わりますか。",
    "choices": [
      "7月1日",
      "7月7日",
      "7月5日",
      "7月5日午後9時"
    ],
    "explanation": ""
  },
  "p7-365": {
    "text": "7月5日（土）の買い物について、何が推測できますか。",
    "choices": [
      "店は通常より早く閉まる",
      "オンライン注文も割引される",
      "店の会員は他のセール日より多く節約できる",
      "自転車に無料ヘルメットは付かない"
    ],
    "explanation": ""
  },
  "p7-366": {
    "text": "この広告の主な目的は何ですか。",
    "choices": [
      "サービス、料金、予約について客に知らせること",
      "新しい美容師を募集すること",
      "スタジオが閉店することを発表すること",
      "ヘアケア製品をオンラインで販売すること"
    ],
    "explanation": ""
  },
  "p7-367": {
    "text": "カットとカラーリングを合わせるといくらですか。",
    "choices": [
      "100ドル",
      "110ドル",
      "125ドル",
      "135ドル"
    ],
    "explanation": ""
  },
  "p7-368": {
    "text": "広告に述べられていないのは何ですか。",
    "choices": [
      "スタジオは月曜日に休みである",
      "初回の客は割引を受けられる",
      "学生は特別割引を受けられる",
      "スタジオの裏に無料駐車場がある"
    ],
    "explanation": ""
  },
  "p7-369": {
    "text": "SwiftParcelはいつまでReedさんの荷物を保管しますか。",
    "choices": [
      "12月11日",
      "12月14日",
      "12月21日",
      "12月18日"
    ],
    "explanation": ""
  },
  "p7-370": {
    "text": "再配達を手配するために、Reedさんはウェブサイトに何を入力しなければなりませんか。",
    "choices": [
      "追跡番号",
      "クレジットカード番号",
      "送り主の住所",
      "新しい配達先住所"
    ],
    "explanation": ""
  },
  "p7-371": {
    "text": "Reedさんが12月18日までに再配達を依頼しない場合、何が起こりますか。",
    "choices": [
      "荷物は受付に置かれる",
      "荷物は送り主に返送される",
      "保管料を支払わなければならない",
      "荷物は12月19日に配達される"
    ],
    "explanation": ""
  },
  "p7-372": {
    "text": "料理教室の60ドルの料金に含まれているのは何ですか。",
    "choices": [
      "持ち帰れる包丁",
      "Sunny Kitchenまでの交通費",
      "すべての食材と印刷されたレシピ",
      "翌週の無料クラス"
    ],
    "explanation": ""
  },
  "p7-373": {
    "text": "参加者はクラスに何を持ってくるよう求められていますか。",
    "choices": [
      "自分のエプロン",
      "新鮮な食材",
      "印刷されたレシピ本",
      "残った食べ物用の容器"
    ],
    "explanation": ""
  },
  "p7-374": {
    "text": "10歳の子どもはどのような条件でクラスに参加できますか。",
    "choices": [
      "大人が同伴する場合",
      "以前にパスタを作ったことがある場合",
      "月曜日までに登録する場合",
      "ベジタリアンメニューを持ってくる場合"
    ],
    "explanation": ""
  },
  "p7-375": {
    "text": "特別展はいつ終了しますか。",
    "choices": [
      "10月5日",
      "1月12日",
      "12月31日",
      "1月31日"
    ],
    "explanation": ""
  },
  "p7-376": {
    "text": "通常日に大人2人と学生1人の入場料はいくらになりますか。",
    "choices": [
      "30ドル",
      "45ドル",
      "38ドル",
      "23ドル"
    ],
    "explanation": ""
  },
  "p7-377": {
    "text": "展覧会について正しくないのは何ですか。",
    "choices": [
      "15か国の写真が含まれている",
      "土曜日にガイドツアーが提供される",
      "毎月第1日曜日は入場無料である",
      "すべての部屋で写真撮影が許可されている"
    ],
    "explanation": ""
  },
  "p7-378": {
    "text": "Laneさんがロッカー付きのUnlimited Planを選び、月に4時間会議室を使う場合、月額の合計はいくらになりますか。",
    "choices": [
      "255ドル",
      "240ドル",
      "335ドル",
      "270ドル"
    ],
    "explanation": ""
  },
  "p7-379": {
    "text": "なぜLaneさんにとってUnlimited Planの方がFlex Planより安くなりますか。",
    "choices": [
      "Flex Planでは会議室を使えないため",
      "月に15日働く予定なので、追加日と会議室料金でFlex Planの方が高くなるため",
      "Unlimited Planではロッカーが無料のため",
      "Unlimited Planは日曜日も開いているため"
    ],
    "explanation": ""
  },
  "p7-380": {
    "text": "Northgate Coworking Spaceはどの曜日に休みですか。",
    "choices": [
      "土曜日",
      "月曜日",
      "日曜日",
      "金曜日"
    ],
    "explanation": ""
  },
  "p7-381": {
    "text": "なぜLaneさんはNorthgate Coworking Spaceにメールを書きましたか。",
    "choices": [
      "会員を解約するため",
      "来週の会議室を予約するため",
      "営業時間について苦情を言うため",
      "どのプランが合うか尋ね、体験日を手配するため"
    ],
    "explanation": ""
  },
  "p7-382": {
    "text": "Laneさんが体験日から1週間以内に入会した場合、何が起こりますか。",
    "choices": [
      "25ドルの体験料が初月の料金から差し引かれる",
      "初月が完全に無料になる",
      "無料のロッカーを受け取る",
      "会議室を5時間追加で使える"
    ],
    "explanation": ""
  },
  "p7-383": {
    "text": "新任マネージャー研修プログラムはいつ開催されますか。",
    "choices": [
      "2月20日と21日",
      "3月4日と5日",
      "3月1日と2日",
      "2月24日と25日"
    ],
    "explanation": ""
  },
  "p7-384": {
    "text": "Moriさんは3月1日までに何をしなければなりませんか。",
    "choices": [
      "プログラムに登録する",
      "会社に証明書を提出する",
      "2時間のオンライン事前課題を完了する",
      "昼食の追加料金を支払う"
    ],
    "explanation": ""
  },
  "p7-385": {
    "text": "なぜMoriさんはHillcrest Consultingにメールを書きましたか。",
    "choices": [
      "登録をキャンセルするため",
      "料金の返金を求めるため",
      "会場の変更を依頼するため",
      "ベジタリアンの昼食と証明書について尋ねるため"
    ],
    "explanation": ""
  },
  "p7-386": {
    "text": "なぜMoriさんはベジタリアンの昼食について尋ねていますか。",
    "choices": [
      "両日の昼食がプログラム料金に含まれていて、彼は肉を食べないため",
      "昼食が提供されないので自分で持ってこなければならないため",
      "研修センターの近くにレストランがないため",
      "会場の外で昼食を食べたいため"
    ],
    "explanation": ""
  },
  "p7-387": {
    "text": "研修プログラムの情報に述べられていないのは何ですか。",
    "choices": [
      "料金にはコース資料が含まれる",
      "参加者が証明書を受け取るかどうか",
      "プログラムは20人の参加者に限定される",
      "参加者は3月4日午前8時45分までに到着すべきである"
    ],
    "explanation": ""
  },
  "p7-388": {
    "text": "なぜRiverside TheatreはBrooksさんに別の公演時間を提案しましたか。",
    "choices": [
      "土曜午後の公演が中止されたため",
      "土曜日は車椅子対応席が利用できないため",
      "彼女が希望した公演が売り切れているため",
      "土曜日は学生チケットが販売されないため"
    ],
    "explanation": ""
  },
  "p7-389": {
    "text": "Brooksさんが予約したいチケットの総額はいくらですか。",
    "choices": [
      "160ドル",
      "100ドル",
      "117ドル",
      "130ドル"
    ],
    "explanation": ""
  },
  "p7-390": {
    "text": "Brooksさんの娘たちは入口で何を見せなければなりませんか。",
    "choices": [
      "学生証",
      "クレジットカード",
      "予約確認メール",
      "年齢の証明"
    ],
    "explanation": ""
  },
  "p7-391": {
    "text": "席を確保してほしい場合、Brooksさんはいつまでに返信すべきですか。",
    "choices": [
      "3月29日",
      "4月5日",
      "4月12日",
      "4月14日"
    ],
    "explanation": ""
  },
  "p7-392": {
    "text": "Brooksさんに提案された代替公演について何が推測できますか。",
    "choices": [
      "学生チケットを提供していない",
      "土曜午後の公演より料金が高い",
      "どちらも車椅子対応席が利用できる",
      "どちらも売り切れている"
    ],
    "explanation": ""
  }
};

const STOCK_P7_PASSAGE_TRANSLATIONS = {
  "p7_coffee_r3": {
    "sections": [
      {
        "header": "Roast & Root — 新鮮なコーヒー豆をご自宅へお届け",
        "body": "あなたのために焙煎された豆で、毎朝を始めましょう。Roast & Root は、2週間ごとまたは4週間ごとに新鮮なコーヒー豆をご自宅にお届けします。浅煎り、中煎り、深煎りから選び、豆のままか挽いたコーヒーかをお知らせください。風味豊かにお届けできるよう、発送の前日に豆を焙煎します。250グラム入り1袋は16ドルに送料4ドルがかかりますが、人気の2袋入りボックスは28ドルで送料無料です。発送日前であれば、いつでも無料で定期便を一時停止または解約できます。今月申し込んだ新規定期購入者には、初回配送時に無料の陶器マグカップも差し上げます。"
      }
    ]
  },
  "p7_parking_r3": {
    "sections": [
      {
        "header": "North Pier Parking — 5月1日から料金改定",
        "body": "North Pier Parking の駐車料金が5月1日に変更されることにご注意ください。月額許可証の料金は90ドルから105ドルに上がり、時間料金は3.00ドルから3.50ドルに上がります。最初の30分は引き続き無料で、週末の定額料金は1日12ドルのままです。4月25日より前に更新する現在の月額許可証所持者は、5月分のみ旧料金を払い、新料金は6月から適用されます。許可証は駐車場事務所または当社のウェブサイトで更新できます。ご質問がある場合は、営業時間内に駐車場事務所へご連絡ください。"
      }
    ]
  },
  "p7_dentist_r3": {
    "sections": [
      {
        "header": "差出人: appointments@brightsmile-dental.example\n宛先: Laura Bennett様\n件名: 6月10日（火）のご予約について",
        "body": "Bennett様\nBrightSmile Dental Clinic をお選びいただき、ありがとうございます。このメールは、6月10日（火）午前10時30分のクリーニングと検診のご予約を確認するものです。短い健康問診票に記入していただくため、15分早くお越しください。また、保険証をお持ちください。医院の建物の裏に無料駐車場があります。キャンセルまたは日程変更が必要な場合は、予約の少なくとも24時間前にご連絡ください。そうでない場合、25ドルの料金が請求されることがあります。来院前に歯痛やその他の緊急の心配事がある場合は、お電話いただければ、より早い診察に努めます。\nお会いできるのを楽しみにしています。\nBrightSmile Dental Clinic"
      }
    ]
  },
  "p7_cleanup_r3": {
    "sections": [
      {
        "header": "年次リバーサイド清掃のボランティア募集",
        "body": "住民の皆様を、4月12日（土）午前9時から正午まで行われる年次リバーサイド清掃にご招待します。ボランティアは Riverside Community Center に集合し、その後、川沿いの小道や近くの公園で小グループに分かれて作業します。手袋、ゴミ袋、飲料水は提供されますが、参加者は履きやすい靴を履き、帽子を持ってきてください。大人に付き添われていれば、子どもも歓迎します。昨年は120人のボランティアが80袋以上のゴミを集めました。主催者が備品を準備できるよう、4月9日までにコミュニティセンターのウェブサイトから登録してください。大雨の場合は、清掃は4月19日（土）に延期されます。"
      }
    ]
  },
  "p7_english_r3": {
    "sections": [
      {
        "header": "TalkBridge Online — レッスンプランと料金",
        "body": "TalkBridge Online で、自宅から英会話を練習しましょう。マンツーマンレッスンは25分間で、毎日午前6時から午後11時まで利用できるので、仕事前や夕食後にも勉強できます。スケジュールに合ったプランをお選びください。ライトプランは月4レッスンで40ドル、スタンダードプランは8レッスンで72ドル、プレミアムプランは12レッスンで96ドルです。新しい生徒は皆、プランを選ぶ前に無料体験レッスンを1回受けられます。プレミアムプランの会員は、未使用レッスンを翌月に繰り越すことができます。プランはいつでも解約でき、入会金はかかりません。"
      }
    ]
  },
  "p7_hotel_r3": {
    "sections": [
      {
        "header": "差出人: reservations@azurebayhotel.example\n宛先: Daniel Carter様\n件名: 7月18日のご滞在を楽しみにしています",
        "body": "Carter様\nAzure Bay Hotel の客室をご予約いただき、ありがとうございます。7月18日（金）にお迎えできるのを楽しみにしています。チェックインは午後3時から始まり、フロントデスクには24時間スタッフがおりますので、遅い到着でも問題ありません。チェックインの際は、顔写真付き身分証と予約に使用したクレジットカードをご提示ください。朝食は料金に含まれており、Bayview Restaurant で午前7時から10時まで提供されます。駐車場はホテルのガレージで1泊15ドルで利用できます。チェックアウトは午前11時までです。レイトチェックアウトをご希望の場合は、前日の夜にフロントデスクへお尋ねください。\n敬具\nAzure Bay Hotel"
      }
    ]
  },
  "p7_bookclub_r3": {
    "sections": [
      {
        "header": "Cedar Grove Public Library — 月例読書会",
        "body": "他の読者と本について語り合うのがお好きですか。Cedar Grove Public Library では、毎月第1木曜日の午後6時30分から7時30分まで、2階の会議室で開かれる月例読書会への参加を呼びかけています。6月5日の会合では、Elena Marsh の小説『The Glass Orchard』について話し合います。本はフロントデスクで借りることができます。お尋ねの際、読書会のことをお伝えください。参加は無料で、お茶とコーヒーが提供されます。定員は15名ですので、席を確保するためにフロントデスクまたは電話で登録してください。本を読み終えていなくても、新しい会員はいつでも歓迎します。"
      }
    ]
  },
  "p7_moving_r3": {
    "sections": [
      {
        "header": "PinePeak Moving — 次の引っ越しの無料見積もり",
        "body": "引っ越しを計画中ですか。PinePeak Moving では、ご自宅またはビデオ通話で無料見積もりを行っているので、決める前に総費用が分かります。基本引っ越しサービスは、ワンルームで450ドルから、2ベッドルームで780ドルからです。土曜日と日曜日の引っ越しには10パーセントの割増料金がかかります。梱包の手伝いをご希望の場合は、訓練を受けたスタッフが追加料金で台所用品、本、壊れやすい物を梱包できます。荷物に対する基本保険はすべての引っ越しに含まれています。予約が確定すると、引っ越し日の1週間前に引っ越し用の箱を無料でご自宅にお届けします。春の週末はすぐに埋まってしまうため、少なくとも2週間前にご予約ください。"
      }
    ]
  },
  "p7_sports_r3": {
    "sections": [
      {
        "header": "PeakPlay Sports — サマーセール、7月1日〜7日",
        "body": "7月1日から7月7日まで開催される PeakPlay Sports のサマーセールで、夏の準備をしましょう。ランニングシューズは30パーセントオフ、水着は最大40パーセントオフ、対象のキャンプ用テントは200ドルから140ドルに値下げされています。セール期間中、自転車には無料ヘルメットが付き、スタッフが新しい自転車を追加料金なしで調整します。店の会員は、7月5日（土）だけ、セール価格からさらに10パーセント割引を受けられます。店はセール週間を通して午後9時まで営業し、通常より2時間長く開いています。数量には限りがありますので、良い品を選ぶには早めにお越しください。セールは Hillcrest 店のみで開催され、オンライン注文には適用されません。"
      }
    ]
  },
  "p7_salon_r3": {
    "sections": [
      {
        "header": "Luna Hair Studio — ご来店のご予約を",
        "body": "Luna Hair Studioは火曜日から日曜日の午前9時から午後7時まで営業し、月曜日は休みです。カットは45ドル、カラーリングは80ドル、カットとカラーリングのセットは110ドルです。初回の客はどのサービスでも10パーセントの割引を受けられます。少なくとも2日前までにオンラインまたは電話でご予約ください。キャンセルが必要な場合は、予約の少なくとも24時間前までにご連絡ください。そうでない場合、20ドルのキャンセル料が請求されます。来店中は無料のドリンクが提供され、スタジオの裏に無料駐車場があります。"
      }
    ]
  },
  "p7_delivery_r3": {
    "sections": [
      {
        "header": "差出人: SwiftParcel Delivery Service\n宛先: Daniel Reed様\n件名: お届けできませんでした — 再配達の手配をお願いします",
        "body": "Reed様\n12月11日にご自宅へ荷物を配達しようとしましたが、受け取る方がいらっしゃいませんでした。再配達を手配するには、当社のウェブサイトを訪れ、追跡番号SP-48291を入力し、次の時間帯のいずれかを選択してください。午前9時から正午、正午から午後3時、午後3時から午後6時、午後6時から午後9時です。荷物を隣人または建物の受付に預けるよう依頼することもできます。荷物は12月18日まで地元の営業所で保管します。その日までに再配達の依頼を受け取らない場合、荷物は送り主に返送されます。\nSwiftParcelをご利用いただきありがとうございます。"
      }
    ]
  },
  "p7_cooking_r3": {
    "sections": [
      {
        "header": "Sunny Kitchen — 毎週土曜日のイタリア料理教室",
        "body": "Sunny Kitchenで生パスタと古典的なイタリアンソースの作り方を学びましょう。当店のイタリア料理教室は毎週土曜日の午前10時から午後1時まで開催されます。料金は1人60ドルで、すべての食材、エプロンの使用、持ち帰れる印刷されたレシピが含まれます。食べきれなかった食べ物を持ち帰れるよう、容器をお持ちください。各クラスは12人の参加者に限定されるため、クラスの前の水曜日までに登録してください。登録時に知らせていただければ、ベジタリアンメニューを利用できます。10歳以上の子どもは、大人が同伴すれば参加できます。"
      }
    ]
  },
  "p7_museum_r3": {
    "sections": [
      {
        "header": "特別展、海をRiverbend Museumへ運ぶ",
        "body": "特別展「Life Under the Sea（海の下の生命）」が10月5日にRiverbend Museumで開幕し、1月12日まで開催されます。この展覧会では、15か国の写真家が撮影した海洋生物の写真120点と、シロナガスクジラの大きな模型が展示されています。入場料は大人が15ドル、学生が8ドルで、毎月第1日曜日は全員無料です。ガイドツアーは土曜日の午前11時と午後2時に追加料金なしで提供されます。来館者はほとんどのエリアで写真を撮れますが、珍しい深海の標本を展示する部屋では写真撮影は許可されていません。博物館は、冬休みの間にこの展覧会が多くの家族を引きつけることを期待しています。"
      }
    ]
  },
  "p7_coworking_r3": {
    "sections": [
      {
        "header": "Northgate Coworking Space — 会員プラン",
        "body": "Northgate Coworking Spaceは2つの月額プランを提供しています。Flex Planは月額150ドルで、毎月任意の10日間の共有デスクの利用が含まれます。追加の日は1日20ドルです。Unlimited Planは月額240ドルで、営業日の毎日の共有デスクの利用が含まれます。会議室は1時間20ドルですが、Flex Plan会員は毎月2時間の無料会議室利用を受け、Unlimited Plan会員は5時間の無料利用を受けます。個人用ロッカーは月額15ドルで借りられます。平日は午前7時から午後10時まで、土曜日は午前9時から午後6時まで営業し、日曜日は休みです。1日の体験は25ドルで、体験から1週間以内に入会すれば、この金額は初月の料金から差し引かれます。"
      },
      {
        "header": "Sofia LaneからNorthgate Coworking Spaceへのメール — 3月3日",
        "body": "Northgate Coworking Spaceご担当者様\n私はフリーランスのデザイナーで、4月から貴スペースへの入会を検討しています。月に約15日そこで働く予定で、顧客と会うために月に約4時間会議室が必要になります。個人用ロッカーも借りたいと思います。どちらのプランが私にとって安くなるか、月額の合計はいくらになるかを教えていただけますか。決める前に、来週1日スペースを体験したいとも思っています。\nSofia Lane"
      }
    ]
  },
  "p7_training_r3": {
    "sections": [
      {
        "header": "新任マネージャー研修プログラム — 3月4日と5日",
        "body": "Hillcrest Consultingは、3月4日と5日の各日午前9時から午後4時まで、Westfield Training Centerで新任マネージャー研修プログラムを開催します。料金は1人300ドルで、コース資料と両日の昼食が含まれます。2月20日までに登録してください。プログラムは20人の参加者に限定されます。プログラムの前に、すべての参加者は3月1日までに2時間のオンライン事前課題を完了しなければなりません。事前課題のリンクは2月24日に登録参加者に送られます。参加者はノートを持参し、登録のために3月4日午前8時45分までに到着するよう求められます。"
      },
      {
        "header": "Kenji MoriからHillcrest Consultingへのメール — 2月18日",
        "body": "Hillcrest Consultingご担当者様\n3月4日と5日の新任マネージャー研修プログラムに登録したばかりです。質問が2つあります。まず、私は肉を食べないので、両日ともベジタリアンの昼食を手配していただけますか。次に、参加者はプログラム完了後に証明書を受け取りますか。私の会社は、従業員に参加した研修コースの証明書を提出するよう求めています。\nご協力ありがとうございます。\nKenji Mori"
      }
    ]
  },
  "p7_theatre_r3": {
    "sections": [
      {
        "header": "Riverside Theatre、「The Glass Garden」を上演",
        "body": "Riverside Theatreは4月12日から4月14日まで演劇「The Glass Garden」を上演します。公演は4月12日（金）午後7時、4月13日（土）午後2時と午後7時、4月14日（日）午後2時です。チケットは大人が40ドル、学生が25ドルです。10人以上のグループは10パーセントの割引を受けます。チケットは劇場のウェブサイトまたは、毎日午前10時から午後6時まで開いているチケット売り場で予約できます。"
      },
      {
        "header": "Elena BrooksからRiverside Theatreへのメール — 3月28日",
        "body": "Riverside Theatreご担当者様\n4月13日（土）午後2時の公演のチケットを4枚予約したいと思います。大人チケット2枚と、娘たちのための学生チケット2枚です。母も一緒に来ますが、彼女は車椅子を使用しているので、彼女が到達しやすい席にしていただけますか。総額と、クレジットカードで支払えるかどうかを教えてください。\nElena Brooks"
      },
      {
        "header": "Riverside Theatreからの返信 — 3月29日",
        "body": "Brooks様\nメールありがとうございます。残念ながら、4月13日（土）午後2時の公演は売り切れています。しかし、4月13日（土）午後7時と4月14日（日）午後2時の席はまだ利用できます。車椅子対応席はこれらのどちらの公演でも利用できます。大人チケット2枚と学生チケット2枚の総額は130ドルで、当社のウェブサイトを通じてクレジットカードで支払えます。学生チケットは入口で学生証を見せる必要があることにご注意ください。いずれかの公演の席を確保してほしい場合は、4月5日までに返信してください。\nRiverside Theatreチケット売り場"
      }
    ]
  }
};

const STOCK_P7_QUESTION_EXPLANATIONS = {
  "p7-339": "delivers fresh coffee beans to your door every two or four weeks と定期配送を宣伝する広告です。",
  "p7-340": "1袋ずつ2回は ($16 + $4) × 2 = $40、2袋入りボックスは $28（送料無料）なので、$40 − $28 = $12 の節約です。",
  "p7-341": "pause or cancel your subscription at any time before the shipping date, with no fee と明記されています。",
  "p7-342": "月額は $105 − $90 = $15 の値上がりなので、1年では $15 × 12か月 = $180 多く払います。",
  "p7-343": "parking fees ... will change on May 1 と明記されています。4月25日は更新の期限です。",
  "p7-344": "the weekend flat rate will stay at $12 per day とあるため、週末の定額料金は変わりません。",
  "p7-345": "This e-mail confirms your appointment と、予約確認のメールであることが明記されています。",
  "p7-346": "bring your insurance card with you と明記されています。健康問診票は到着後に記入します。",
  "p7-347": "contact us at least 24 hours before your appointment と明記されています。守らないと $25 の料金がかかる場合があります。",
  "p7-348": "Gloves, trash bags, and drinking water will be provided と明記されています。靴と帽子は参加者が用意します。",
  "p7-349": "please register by April 9 と明記されています。4月12日は清掃当日です。",
  "p7-350": "If it rains heavily, the cleanup will be moved to Saturday, April 19 と、1週間後に延期されます。",
  "p7-351": "プレミアムプランは12レッスンで $96 なので、$96 ÷ 12 = 1レッスンあたり $8 です。",
  "p7-352": "lessons last 25 minutes と明記されています。",
  "p7-353": "繰り越しは Premium Plan members may carry over とプレミアムプランだけの特典なので、どのプランでも可能とは述べられていません。",
  "p7-354": "served ... from 7:00 to 10:00 A.M. と明記されています。",
  "p7-355": "present a photo ID and the credit card used for your reservation と明記されています。",
  "p7-356": "front desk is staffed 24 hours a day, so late arrivals are no problem とあるため、夜遅くの到着でも問題ありません。",
  "p7-357": "invites you to join its monthly reading group と、読書会への参加を呼びかけるお知らせです。電子書籍貸出とは別の案内です。",
  "p7-358": "meets on the first Thursday of every month from 6:30 to 7:30 P.M. と、毎月第1木曜日の夜に開かれます。",
  "p7-359": "Copies of the book are available to borrow at the front desk と明記されています。",
  "p7-360": "ワンルームは $450、土日は10パーセント割増なので、$450 × 1.1 = $495 です。",
  "p7-361": "we deliver moving boxes to your home free of charge one week before moving day と明記されています。",
  "p7-362": "無料見積もり・梱包の手伝い・基本保険は述べられていますが、旧居の清掃は述べられていません。",
  "p7-363": "テントは $200 から $140 に値下げされているので、割引額は $200 − $140 = $60 です。",
  "p7-364": "from July 1 through July 7 とあるため、セールは7月7日に終わります。7月5日は会員割引の日です。",
  "p7-365": "members receive an additional 10 percent off sale prices on Saturday, July 5 only とあるため、会員はその日に他の日より多く節約できます。",
  "p7-366": "営業時間、料金、予約・キャンセル方法を案内する広告であるため、目的はサービス・料金・予約の案内です。",
  "p7-367": "a haircut and coloring together cost $110 と明記されています。",
  "p7-368": "月曜休み、初回割引、裏の無料駐車場は書かれていますが、学生割引には触れていません。",
  "p7-369": "We will hold your package ... until December 18 と明記されています。",
  "p7-370": "enter your tracking number, SP-48291 と、追跡番号の入力が求められています。",
  "p7-371": "依頼がなければ the package will be returned to the sender と書かれています。",
  "p7-372": "includes all ingredients, the use of an apron, and printed recipes と明記されています。",
  "p7-373": "Please bring a container so that you can take home any food you do not finish とあります。",
  "p7-374": "Children aged ten and older may join if they are accompanied by an adult と条件が書かれています。",
  "p7-375": "will run until January 12 と明記されています。10月5日は開幕日です。",
  "p7-376": "大人 $15 × 2 ＋ 学生 $8 ＝ $38 です。",
  "p7-377": "深海標本の部屋では photography is not permitted とあるため、すべての部屋で撮影可能という記述は誤りです。",
  "p7-378": "文書間照合問題。Unlimited Plan $240 ＋ ロッカー $15 ＝ $255 で、会議室4時間は無料枠5時間以内のため追加料金はありません。",
  "p7-379": "文書間照合問題。Flex Planでは15日のうち追加5日分 $100 と、無料枠2時間を超える会議室2時間分 $40 が加わり、ロッカー込みで $305 になるため、$255 のUnlimited Planの方が安くなります。",
  "p7-380": "we are closed on Sundays と明記されています。",
  "p7-381": "月に15日・会議室4時間・ロッカーという条件で安いプランを尋ね、体験も希望するメールです。",
  "p7-382": "文書間照合問題。join within one week of your trial の場合、体験料 $25 が初月料金から差し引かれます。",
  "p7-383": "on March 4 and 5 と明記されています。2月20日は登録期限です。",
  "p7-384": "文書間照合問題。all participants must complete two hours of online pre-work by March 1 とあるため、登録済みのMoriさんも対象です。",
  "p7-385": "ベジタリアンの昼食と、証明書の有無という2つの質問をするメールです。",
  "p7-386": "文書間照合問題。料金に両日の昼食が含まれ、Moriさんは I do not eat meat と述べています。",
  "p7-387": "資料、定員、到着時刻は書かれていますが、証明書については案内に触れがなく、Moriさんが尋ねています。",
  "p7-388": "文書間照合問題。希望した土曜午後2時の公演は is sold out と返信に書かれています。",
  "p7-389": "文書間照合・計算問題。大人 $40 × 2 ＋ 学生 $25 × 2 ＝ $130 で、返信にも同じ総額が書かれています。",
  "p7-390": "student tickets require a student ID card to be shown at the door と明記されています。",
  "p7-391": "please reply by April 5 と、席の確保の返信期限が書かれています。",
  "p7-392": "文書間照合問題。代替の両公演とも Wheelchair-accessible seats are available と確認されています。"
};
