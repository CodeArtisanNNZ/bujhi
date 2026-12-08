/* Original bilingual chapter mysteries and unfamiliar applications. */
const discoveryTasks = [
  [
    "কাঠির রহস্য",
    "Matchstick mystery",
    "পাশাপাশি একটি নতুন বর্গ বানাতে কয়টি নতুন কাঠি লাগবে?",
    "How many new sticks does one more adjoining square need?",
    [
      "৩",
      "৪"
    ],
    [
      "3",
      "4"
    ],
    0,
    "একটি পাশ আগে থেকেই আছে।",
    "One edge is already shared.",
    "১৫টি সংযুক্ত বর্গে কয়টি কাঠি?",
    "How many sticks for 15 joined squares?",
    46,
    "৪+১৪×৩=৪৬।",
    "4+14×3=46.",
    "কেন প্রতিবার চারটি কাঠি যোগ হয় না?",
    "Why do we not add four sticks each time?",
    "sticks"
  ],
  [
    "ছোট দোকান",
    "Little shop",
    "১০০ টাকায় কেনা পণ্য ১২০ টাকায় বিক্রি করলে লাভের হার কোন দামের ওপর?",
    "An item costs Tk 100 and sells for Tk 120. Which is the base for profit percentage?",
    [
      "ক্রয়মূল্য",
      "বিক্রয়মূল্য"
    ],
    [
      "Cost price",
      "Selling price"
    ],
    0,
    "বিনিয়োগ ছিল ১০০ টাকা, তাই লাভের ভিত্তি ক্রয়মূল্য।",
    "The investment was Tk 100, so cost is the base.",
    "৫০০ টাকার দাম ২০% বাড়ল, তারপর নতুন দামে ২০% ছাড়। শেষ দাম কত?",
    "Tk 500 rises by 20%, then the new price falls by 20%. Final price?",
    480,
    "৫০০×১.২×০.৮=৪৮০। ভিত্তি বদলেছে।",
    "500×1.2×0.8=480. The base changes.",
    "একই হারে বাড়া-কমা কেন একে অন্যকে বাতিল করে না?",
    "Why do equal percentage increases and decreases not cancel?",
    "profit"
  ],
  [
    "টাইলের কারখানা",
    "Tile workshop",
    "ঘরের দৈর্ঘ্য ও প্রস্থ দ্বিগুণ হলে টাইল কয় গুণ লাগবে?",
    "If a room doubles in length and width, how many times as many tiles?",
    [
      "২ গুণ",
      "৪ গুণ"
    ],
    [
      "2 times",
      "4 times"
    ],
    1,
    "সারি ও কলাম দুটোই দ্বিগুণ হয়।",
    "Both rows and columns double.",
    "৪×৩ মিটার ঘরে ৫০ সেমি বাহুর টাইল কয়টি?",
    "How many 50 cm square tiles cover a 4×3 m room?",
    48,
    "৮ কলাম × ৬ সারি = ৪৮।",
    "8 columns × 6 rows = 48.",
    "ক্ষেত্রফলের গুণক কেন দুই মাত্রায় কাজ করে?",
    "Why does an area scale in two dimensions?",
    "areaunit"
  ],
  [
    "কাগজের বর্গ",
    "Paper puzzle",
    "বর্গের দুই বাহুতে b যোগ করলে (a+b)² কি শুধু a²+b²?",
    "Is (a+b)² just a²+b²?",
    [
      "হ্যাঁ",
      "না, আরও দুই অংশ আছে"
    ],
    [
      "Yes",
      "No, two more pieces"
    ],
    1,
    "দুটি ab আয়তক্ষেত্রও তৈরি হয়।",
    "Two ab rectangles are also created.",
    "১০০ থেকে ২ কম ধরে ৯৮² বের করো।",
    "Use 100 minus 2 to find 98².",
    9604,
    "১০০০০−৪০০+৪=৯৬০৪।",
    "10000−400+4=9604.",
    "চিত্রে 2ab কোথা থেকে আসে?",
    "Where do the two ab pieces come from?",
    "identity"
  ],
  [
    "সমান টুকরো",
    "Equal slices",
    "অর্ধেক আর এক-তৃতীয়াংশ যোগ করলে কি ২/৫?",
    "Is one half plus one third equal to 2/5?",
    [
      "হ্যাঁ",
      "না"
    ],
    [
      "Yes",
      "No"
    ],
    1,
    "সমান মাপের ভাগে ৩/৬+২/৬=৫/৬।",
    "Use equal-sized pieces: 3/6+2/6=5/6.",
    "(x²−১৬)/(x−৪) সরল করে x=৭ বসাও।",
    "Simplify (x²−16)/(x−4), then substitute x=7.",
    11,
    "x+৪=১১; মূল রাশিতে x=৪ নিষিদ্ধ।",
    "x+4=11; x=4 remains excluded.",
    "সরল করার পরও হরের নিষিদ্ধ মান কেন থাকে?",
    "Why does the denominator restriction survive simplification?",
    "fraction"
  ],
  [
    "হারানো দাম",
    "Receipt detective",
    "দুটি অজানা দাম জানতে একটি রসিদ সবসময় যথেষ্ট?",
    "Is one receipt always enough to find two unknown prices?",
    [
      "হ্যাঁ",
      "না"
    ],
    [
      "Yes",
      "No"
    ],
    1,
    "একই মোট দামের জন্য বহু জোড়া দাম সম্ভব।",
    "Several price pairs can give the same total.",
    "২ খাতা+১ কলম=৭০; ১ খাতা+২ কলম=৫০। এক খাতার দাম কত?",
    "2 notebooks+1 pen=70; 1 notebook+2 pens=50. Notebook price?",
    30,
    "প্রথমটি দ্বিগুণ করে দ্বিতীয়টি বাদ: ৩ খাতা=৯০।",
    "Double the first and subtract the second: 3 notebooks=90.",
    "সমাধান কেন দুটি রসিদেই মিলতে হবে?",
    "Why must the answer satisfy both receipts?",
    "receipts"
  ],
  [
    "ক্লাবের মানচিত্র",
    "Club map",
    "দুই ক্লাবেই থাকা একজনকে অন্তত এক ক্লাবের মোট সদস্যে কয়বার গুনব?",
    "How often do we count a student in both clubs when finding the union?",
    [
      "একবার",
      "দুবার"
    ],
    [
      "Once",
      "Twice"
    ],
    0,
    "সেটের একই সদস্য একবার গণনা করি।",
    "Each member of a set is counted once.",
    "৪০ জনের মধ্যে ২২ ক্রিকেট, ১৯ ফুটবল, ৮ দুটোই। কোনোটিই পছন্দ করে না কতজন?",
    "Of 40 students, 22 like cricket, 19 football, 8 both. How many like neither?",
    7,
    "৪০−(২২+১৯−৮)=৭।",
    "40−(22+19−8)=7.",
    "ছেদ কেন একবার বাদ দিই?",
    "Why do we subtract the overlap once?",
    "venn"
  ],
  [
    "আকারের খেলাঘর",
    "Shape studio",
    "চার সমকোণ থাকলেই কি একটি চতুর্ভুজ বর্গ?",
    "Do four right angles guarantee a square?",
    [
      "হ্যাঁ",
      "না"
    ],
    [
      "Yes",
      "No"
    ],
    1,
    "চারটি বাহুও সমান হতে হবে।",
    "All four sides must also be equal.",
    "৮ ও ১৪ মিটার সমান্তরাল বাহু, উচ্চতা ৬। ট্রাপিজিয়ামের ক্ষেত্রফল কত?",
    "Parallel sides 8 and 14 m, height 6 m. Trapezium area?",
    66,
    "(৮+১৪)×৬÷২=৬৬।",
    "(8+14)×6÷2=66.",
    "তির্যক বাহুর বদলে লম্ব উচ্চতা কেন?",
    "Why use perpendicular height rather than a sloping side?",
    "quad"
  ],
  [
    "মইয়ের রহস্য",
    "Ladder mystery",
    "সমকোণী ত্রিভুজ ঘুরালে অতিভুজ কি বদলে যায়?",
    "Does rotating a right triangle change its hypotenuse?",
    [
      "হ্যাঁ",
      "না"
    ],
    [
      "Yes",
      "No"
    ],
    1,
    "অতিভুজ সবসময় সমকোণের বিপরীত বাহু।",
    "The hypotenuse stays opposite the right angle.",
    "দেয়ালে ১২ মিটার ওপরে মই ঠেকেছে, পা ৫ মিটার দূরে। মই কত লম্বা?",
    "A ladder reaches 12 m up a wall, its foot 5 m away. Length?",
    13,
    "√(১২²+৫²)=১৩।",
    "√(12²+5²)=13.",
    "১২+৫ কেন মইয়ের দৈর্ঘ্য নয়?",
    "Why is the ladder not 12+5 metres long?",
    "right"
  ],
  [
    "চাকার অভিযান",
    "Wheel adventure",
    "ব্যাসার্ধ দ্বিগুণ হলে ক্ষেত্রফল কয় গুণ?",
    "If the radius doubles, how many times the area?",
    [
      "২ গুণ",
      "৪ গুণ"
    ],
    [
      "2 times",
      "4 times"
    ],
    1,
    "ক্ষেত্রফল ব্যাসার্ধের বর্গের সমানুপাতিক।",
    "Area scales with the square of radius.",
    "ব্যাসার্ধ ৩ থেকে ৯ মিটার হলে ক্ষেত্রফল কত গুণ?",
    "Radius grows from 3 to 9 m. How many times the area?",
    9,
    "(৯÷৩)²=৯।",
    "(9÷3)²=9.",
    "পরিধি ও ক্ষেত্রফল ভিন্ন হারে কেন বাড়ে?",
    "Why do circumference and area grow at different rates?",
    "circle"
  ],
  [
    "আইসক্রিম জরিপ",
    "Ice cream survey",
    "২, ৩, ৩, ৪, ১৮-তে বড় মানটির প্রভাব কোনটিতে কম?",
    "In 2, 3, 3, 4, 18, which is less affected by the large value?",
    [
      "গড়",
      "মধ্যক"
    ],
    [
      "Mean",
      "Median"
    ],
    1,
    "মধ্যক মাঝের অবস্থানের ওপর নির্ভর করে।",
    "Median depends on the middle position.",
    "যাতায়াতের সময় ১০, ১২, ১২, ১৬, ৫০ মিনিট। মধ্যক কত?",
    "Commutes are 10, 12, 12, 16, 50 minutes. Median?",
    12,
    "সাজানো তালিকার তৃতীয় মান ১২।",
    "The third sorted value is 12.",
    "একটি বড় মান গড়কে কেন বেশি বদলায়?",
    "Why can one large value change the mean more?",
    "outlier"
  ]
];
