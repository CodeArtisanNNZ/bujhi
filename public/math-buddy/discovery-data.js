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

/* Story context, open-ended curiosity prompt, and lesson bridge (BN/EN pairs). */
const chapterStories = [
  [
    "স্কুলের মেলায় কাঠি দিয়ে ছোট ছোট ঘর বানাচ্ছে রিমি। প্রথম বর্গটি বানাতে চারটি কাঠি লাগল। পাশে আরেকটি বর্গ বসাতে গিয়ে সে দেখল, মাঝের একটি কাঠি তো আগেই আছে! হাতে অল্প কাঠি, কিন্তু তাকে আরও অনেক ঘর বানাতে হবে।",
    "At the school fair, Rimi is building a row of little squares with sticks. The first square needs four. As she adds another, she notices the shared side is already there. She has only a handful of sticks left, but many more squares to build.",
    "একই নিয়মে দশটি ঘর বানাতে হলে প্রতিটি ধাপ এঁকে হিসাব করতে হবে কি?",
    "Must she draw every step to work out the sticks for ten squares?",
    "কাঠি সরিয়ে ও নতুন ঘর যোগ করে নিয়মটি খুঁজে দেখি।",
    "Add squares and discover a rule that works for any number of them."
  ],
  [
    "স্কুলের মেলায় একটি ছোট দোকান বসিয়েছে সাদিয়া। একটি নোটবুক কিনতে তার ১০০ টাকা খরচ হয়েছে, আর বিক্রি করে পেয়েছে ১২০ টাকা। খাতায় লাভ লিখতে গিয়ে সে থেমে গেল। ২০ টাকা বেশি পেয়েছে ঠিকই, কিন্তু লাভের শতাংশ কত—আর কোন দাম ধরে তা বের করবে?",
    "Sadia opens a little stationery stall at the school fair. A notebook costs her Tk 100 and sells for Tk 120. She writes down the extra Tk 20, then stops. How should she turn those 20 taka into a profit percentage?",
    "দাম ২০% বাড়িয়ে আবার ২০% কমালে কি আগের দামে ফিরে আসবে?",
    "Would a 20% increase followed by a 20% discount restore the original price?",
    "দোকানের দাম বদলে দেখি। পরে একই যুক্তি দিয়ে মুনাফা ও চক্রবৃদ্ধি বুঝব।",
    "Experiment with shop prices, then use the same reasoning to understand profit and compound growth."
  ],
  [
    "নতুন পাঠাগারের মেঝেতে টাইল বসানোর কাজ চলছে। একজন রাজমিস্ত্রি বললেন, ঘরটি দ্বিগুণ লম্বা এবং দ্বিগুণ চওড়া করলে আগের চেয়ে দ্বিগুণ টাইল কিনলেই চলবে। অন্যজন বললেন, আরও বেশি লাগবে। অর্ডার দেওয়ার আগে হিসাবটি মেলানো দরকার।",
    "A new school library needs floor tiles. One builder says doubling the room's length and width means buying twice as many tiles. Another disagrees. Before placing the order, they need to settle the question.",
    "মেঝের মাপ আর পানির ট্যাংকের মাপের হিসাব কি একইভাবে করা যায়?",
    "Can a floor and a water tank be measured in exactly the same way?",
    "টাইলের সারি-কলাম এবং ঘনকের স্তর বদলে মাপের নিয়ম আবিষ্কার করি।",
    "Change tile rows and columns and stack cubes to discover measurement rules."
  ],
  [
    "স্কুলের নোটিশ বোর্ডের জন্য মুন একটি বর্গাকার কাগজ কাটল। শিক্ষক বললেন, দুই দিকেই একটু বাড়িয়ে আরও বড় বর্গ বানাতে। মুন পুরোনো বর্গ আর একটি ছোট বর্গ কেটে রাখল। কিন্তু পাশাপাশি বসাতে গিয়ে দেখল, মাঝখানে দুটি ফাঁকা জায়গা থেকে গেছে।",
    "Mun cuts a square of colored paper for the school noticeboard. To make a bigger square, she extends both sides. She prepares the original square and one small square, but when she fits them together, two spaces remain.",
    "কাগজের টুকরোগুলো দিয়ে কি একটি সূত্র নিজেই বানানো যায়?",
    "Can the paper pieces reveal an algebraic identity?",
    "রঙিন অংশগুলো আলাদা করে দেখি, তারপর সূত্রটি নিজের হাতে তৈরি করি।",
    "Explore the colored pieces and construct the identity yourself."
  ],
  [
    "টিফিনের সময় একটি পিজার অর্ধেক আর আরেকটি সমান আকারের পিজার এক-তৃতীয়াংশ একসঙ্গে রাখা হলো। একজন বলল, মোট দুই টুকরো, তাই উত্তর দুই-পঞ্চমাংশ। কিন্তু টুকরোগুলোর আকার যে এক নয়!",
    "At lunch, half of one pizza and a third of another identical pizza are placed together. Someone counts two pieces and calls the total two fifths. But the pieces are different sizes!",
    "ভাগের সংখ্যা বদলালেও একই পরিমাণ কীভাবে রাখা যায়?",
    "How can the number of pieces change without changing the amount?",
    "সমান মাপের টুকরো বানিয়ে ভগ্নাংশের যোগ ও বিয়োগ বুঝি।",
    "Make equal-sized pieces to understand addition and subtraction of fractions."
  ],
  [
    "স্টেশনারি দোকানের দুটি রসিদে আলাদা জিনিসের দাম লেখা নেই। একটিতে দুই খাতা আর এক কলমের দাম ৭০ টাকা। অন্যটিতে এক খাতা আর দুই কলমের দাম ৫০ টাকা। তোমার কাছে শুধু এই দুটি রসিদ আছে। আলাদা করে দাম বের করা কি সম্ভব?",
    "Two stationery receipts do not list individual prices. One shows two notebooks and a pen for Tk 70; another shows one notebook and two pens for Tk 50. These two receipts are your only clues.",
    "একই দাম দুটো রসিদে মিলিয়ে দেখার উপায় কী?",
    "How could you check that the same prices fit both receipts?",
    "দামের জোড়া বদলে দেখি, তারপর দুটি শর্ত থেকে অজানা মান বের করি।",
    "Try different price pairs, then discover how two conditions reveal unknown values."
  ],
  [
    "স্কুলের ৪০ জন শিক্ষার্থীর মধ্যে ২২ জন ক্রিকেট পছন্দ করে, ১৯ জন ফুটবল পছন্দ করে। তালিকা যোগ করে ক্লাবের সম্পাদক পেল ৪১ জন! অথচ শ্রেণিতে মাত্র ৪০ জন। পরে জানা গেল, ৮ জন দুই খেলাই পছন্দ করে।",
    "Of 40 students, 22 like cricket and 19 like football. Adding the lists gives the club secretary 41 names! Yet there are only 40 students. It turns out eight students like both sports.",
    "কোনো খেলাই পছন্দ করে না এমন শিক্ষার্থী কতজন হতে পারে?",
    "How many students might like neither sport?",
    "দুটি বৃত্তে তালিকার মিল আর অমিল সাজিয়ে দেখি।",
    "Arrange the lists in overlapping circles to see how sets work."
  ],
  [
    "স্কুলের প্রদর্শনীতে চারটি কাঠি দিয়ে একটি ফ্রেম বানানো হয়েছে। ফ্রেমটির কোণগুলো নড়ানো যায়। একটু ঠেলে দিলে আয়তক্ষেত্রটি সামান্তরিকের মতো হয়ে গেল, কিন্তু কাঠিগুলোর দৈর্ঘ্য একই রইল। কোন ধর্ম বদলেছে, আর কোনটি বদলায়নি?",
    "A school exhibition has a four-stick frame with movable corners. Push one side and the rectangle becomes a slanted parallelogram, while the sticks keep their lengths. Which properties changed, and which stayed the same?",
    "চারটি কোণের যোগফল কি ফ্রেমটি কাত করলে বদলে যাবে?",
    "Does tilting the frame change the sum of its four angles?",
    "আকার পরিবর্তন করে বাহু, কোণ ও কর্ণের সম্পর্ক পরীক্ষা করি।",
    "Change shapes and investigate their sides, angles and diagonals."
  ],
  [
    "স্কুলের দেয়ালে একটি ঘুড়ি আটকে গেছে। মইয়ের পা দেয়াল থেকে ৫ মিটার দূরে রাখতে হবে, আর ঘুড়িটি ১২ মিটার ওপরে। একজন বলল, ১৭ মিটার মই লাগবে। কিন্তু দেয়াল বেয়ে গিয়ে মাটি ধরে হাঁটার দূরত্ব আর সোজা মইয়ের দৈর্ঘ্য কি একই?",
    "A kite is stuck high on a school wall. The ladder's foot must be 5 metres from the wall, and the kite is 12 metres above ground. Someone suggests a 17-metre ladder. But is the path along the ground and wall the same as the direct sloping distance?",
    "তিনটি বাহুর ওপর বর্গ আঁকলে কী সম্পর্ক পাওয়া যাবে?",
    "What relationship might appear if we draw squares on the three sides?",
    "ত্রিভুজটি ঘুরিয়ে ও বর্গগুলোর ক্ষেত্রফল মিলিয়ে রহস্যটি খুঁজি।",
    "Rotate the triangle and compare square areas to investigate the mystery."
  ],
  [
    "একটি ছোট খেলনা গাড়ির চাকা মেঝেতে এক পাক ঘুরল। পাশে বড় একটি চাকা ঠিক এক পাক ঘুরতেই আরও দূরে চলে গেল। এবার দুই চাকার ওপর কাগজ বসিয়ে তাদের ক্ষেত্রফল তুলনা করতে গিয়ে নতুন প্রশ্ন উঠল: ব্যাসার্ধ দ্বিগুণ হলে সব মাপ কি দ্বিগুণ হবে?",
    "A small toy wheel rolls one complete turn across the floor. A larger wheel rolls one turn and travels farther. Comparing paper circles of the same sizes raises another question: if the radius doubles, does every measurement double too?",
    "এক পাক ঘোরার দূরত্ব আর বৃত্তের ভেতরের জায়গা কি একই হারে বাড়ে?",
    "Do rolling distance and the space inside a circle grow at the same rate?",
    "ব্যাসার্ধ বদলে পরিধি, ক্ষেত্রফল ও জ্যার সম্পর্ক দেখি।",
    "Change the radius and explore circumference, area and chords."
  ],
  [
    "স্কুলের আইসক্রিমের দোকান পাঁচ দিনে ২, ৩, ৩, ৪ ও ১৮টি আইসক্রিম বিক্রি করেছে। শেষ দিনে স্কুলে মেলা ছিল, তাই বিক্রি হঠাৎ বেড়ে যায়। দোকানদার জানতে চান, সাধারণ দিনে কতটি আইসক্রিম রাখা উচিত। একটি সংখ্যা দিয়ে কি পুরো ঘটনাটি বোঝানো যাবে?",
    "A school ice-cream stall sells 2, 3, 3, 4 and 18 ice creams over five days. The last day is a school fair, so sales jump. The shopkeeper wants to know how many to stock on an ordinary day. Can one number describe the whole story?",
    "মেলার দিনের বিক্রি আরও বাড়লে সাধারণ দিনের ধারণা কতটা বদলাবে?",
    "If fair-day sales rise even more, how much should our idea of a typical day change?",
    "তথ্য সাজিয়ে গ্রাফ, গড়, মধ্যক ও প্রচুরকের আচরণ দেখি।",
    "Organize the data and investigate charts, mean, median and mode."
  ]
];
