/* Original bilingual retrieval practice, indexed by textbook chapter and lesson. */
const practiceBank = [
  [
    [
      "২, ৫, ৮, ১১, ?",
      "2, 5, 8, 11, ?",
      14,
      "প্রতিবার ৩ যোগ হচ্ছে।",
      "Add 3 each time.",
      "১১+৩=১৪",
      "11+3=14"
    ],
    [
      "৬×৬ বিন্দুর বর্গ বানাতে কয়টি বিন্দু লাগবে?",
      "How many dots form a 6 by 6 square?",
      36,
      "৬টি সারি, প্রতি সারিতে ৬টি।",
      "Six rows of six.",
      "৬×৬=৩৬",
      "6×6=36"
    ],
    [
      "৩, ৫, ৮, ১৩-এর পর ফিবোনাচ্চি পদ কত?",
      "Next Fibonacci term after 3, 5, 8, 13?",
      21,
      "শেষ দুটি পদ যোগ করো।",
      "Add the last two terms.",
      "৮+১৩=২১",
      "8+13=21"
    ],
    [
      "পাশাপাশি ১২টি বর্গে কয়টি কাঠি?",
      "How many sticks make a row of 12 adjoining squares?",
      37,
      "প্রথমটি ৪, বাকি প্রতিটি ৩।",
      "Four for the first, three for each additional square.",
      "৪+১১×৩=৩৭",
      "4+11×3=37"
    ],
    [
      "১ থেকে ৩০ পর্যন্ত পূর্ণসংখ্যার যোগফল কত?",
      "Find the sum of the integers 1 through 30.",
      465,
      "দুটি সমান সিঁড়ি মিলে ৩০×৩১ আয়তক্ষেত্র।",
      "Two staircases form a 30×31 rectangle.",
      "৩০×৩১÷২=৪৬৫",
      "30×31÷2=465"
    ]
  ],
  [
    [
      "৫০০ টাকায় কিনে ৫৭৫ টাকায় বিক্রি করলে লাভের হার কত শতাংশ?",
      "Buy for Tk 500 and sell for Tk 575. What is the profit percentage?",
      15,
      "লাভকে ক্রয়মূল্য দিয়ে ভাগ করো।",
      "Divide the gain by cost, not selling price.",
      "(৫৭৫−৫০০)÷৫০০×১০০=১৫%",
      "(575−500)÷500×100=15%"
    ],
    [
      "৪,০০০ টাকায় ৫% বার্ষিক সরল মুনাফা ১৮ মাসে কত টাকা?",
      "Find simple profit on Tk 4,000 at 5% per year for 18 months.",
      300,
      "১৮ মাস=১.৫ বছর।",
      "18 months is 1.5 years.",
      "৪০০০×০.০৫×১.৫=৩০০",
      "4000×0.05×1.5=300"
    ],
    [
      "৩ বছরে ৩,০০০ টাকার সরল মুনাফা ৫৪০ টাকা। বার্ষিক হার কত শতাংশ?",
      "Tk 3,000 earns Tk 540 simple profit in 3 years. Annual rate in percent?",
      6,
      "I÷(P×t)×১০০।",
      "I÷(P×t)×100.",
      "৫৪০÷৯০০০×১০০=৬%",
      "540÷9000×100=6%"
    ],
    [
      "২,০০০ টাকায় ১০% বার্ষিক চক্রবৃদ্ধিতে ২ বছর পর মোট কত?",
      "Tk 2,000 grows at 10% compounded annually. Balance after 2 years?",
      2420,
      "প্রতিবার আগের মোটকে ১.১ দিয়ে গুণ করো।",
      "Multiply the current balance by 1.1 each year.",
      "২০০০×১.১×১.১=২৪২০",
      "2000×1.1×1.1=2420"
    ]
  ],
  [
    [
      "২.৭৫ কেজি চাল কত গ্রাম?",
      "How many grams is 2.75 kg of rice?",
      2750,
      "১ কেজি=১০০০ গ্রাম।",
      "1 kg = 1000 g.",
      "২.৭৫×১০০০=২৭৫০",
      "2.75×1000=2750"
    ],
    [
      "৩ গজ কাপড় কত ইঞ্চি?",
      "Convert 3 yards of cloth into inches.",
      108,
      "১ গজ=৩ ফুট; ১ ফুট=১২ ইঞ্চি।",
      "1 yard = 3 feet; 1 foot = 12 inches.",
      "৩×৩×১২=১০৮",
      "3×3×12=108"
    ],
    [
      "২.৫ বর্গমিটার কত বর্গসেমি?",
      "Convert 2.5 m² to cm².",
      25000,
      "দুই দিকেই ১০০ দিয়ে গুণ হয়।",
      "Scale both dimensions by 100.",
      "২.৫×১০০×১০০=২৫০০০",
      "2.5×100×100=25000"
    ],
    [
      "৮×৫ মিটার মেঝে থেকে ২×৩ মিটার বাদ দিলে কত বর্গমিটার থাকবে?",
      "An 8×5 m floor has a 2×3 m opening. Remaining area in m²?",
      34,
      "বড় আয়তক্ষেত্র থেকে ছোটটি বাদ দাও।",
      "Subtract the opening from the total.",
      "৮×৫−২×৩=৩৪",
      "8×5−2×3=34"
    ],
    [
      "৪০×২৫×৫০ ঘনসেমি ট্যাংকে কত লিটার পানি ধরে?",
      "A 40×25×50 cm tank holds how many litres?",
      50,
      "১০০০ ঘনসেমি=১ লিটার।",
      "1000 cm³ = 1 L.",
      "৪০×২৫×৫০÷১০০০=৫০",
      "40×25×50÷1000=50"
    ]
  ],
  [
    [
      "সূত্র ব্যবহার করে ৫১² বের করো।",
      "Use an identity to evaluate 51².",
      2601,
      "(৫০+১)²।",
      "Use (50+1)².",
      "২৫০০+১০০+১=২৬০১",
      "2500+100+1=2601"
    ],
    [
      "a=২,b=৩,c=৪ হলে (a+b+c)²-তে 2ab+2bc+2ca কত?",
      "For a=2,b=3,c=4, find the cross-term sum 2ab+2bc+2ca.",
      52,
      "প্রতিটি ভিন্ন জোড়া দুইবার আসে।",
      "Each distinct pair occurs twice.",
      "২×২×৩+২×৩×৪+২×৪×২=৫২",
      "12+24+16=52"
    ],
    [
      "(x+২)³-এ x²-এর সহগ কত?",
      "What is the coefficient of x² in (x+2)³?",
      6,
      "3x²b পদে b=২।",
      "In 3x²b, b=2.",
      "৩×২=৬",
      "3×2=6"
    ],
    [
      "x³−২৭=(x−৩)(x²+৩x+k) হলে k কত?",
      "If x³−27=(x−3)(x²+3x+k), find k.",
      9,
      "শেষ পদ ৩²।",
      "The final term is 3².",
      "৩²=৯",
      "3²=9"
    ],
    [
      "x²+৭x+১২=(x+৩)(x+k) হলে k কত?",
      "If x²+7x+12=(x+3)(x+k), find k.",
      4,
      "দুটি সংখ্যার যোগ ৭ এবং গুণ ১২।",
      "Find two numbers with sum 7 and product 12.",
      "৩+৪=৭, ৩×৪=১২",
      "3+4=7, 3×4=12"
    ],
    [
      "৮x² ও ১২x-এর গসাগুর সংখ্যাগত সহগ কত?",
      "What is the numerical coefficient of the HCF of 8x² and 12x?",
      4,
      "৮ ও ১২-এর গসাগু এবং x-এর ছোট ঘাত নাও।",
      "Use the HCF of 8 and 12 and the smaller power of x.",
      "গসাগু ৪x; সহগ ৪",
      "HCF is 4x; coefficient 4"
    ]
  ],
  [
    [
      "7/(x−5) কোন x-এর জন্য সংজ্ঞায়িত নয়?",
      "At which x is 7/(x−5) undefined?",
      5,
      "হর শূন্য করো।",
      "Set the denominator to zero.",
      "x−৫=০ ⇒ x=৫",
      "x−5=0 ⇒ x=5"
    ],
    [
      "(x²−১৬)/(x−৪) সরল করে x=৬ বসাও।",
      "Simplify (x²−16)/(x−4), then evaluate at x=6.",
      10,
      "লবকে (x−৪)(x+৪) লেখো।",
      "Factor the numerator as (x−4)(x+4).",
      "x+৪=১০, x≠৪",
      "x+4=10, x≠4"
    ],
    [
      "x=২ হলে 1/x+3/x কত?",
      "Evaluate 1/x+3/x at x=2.",
      2,
      "একই হরে লব যোগ করো।",
      "Add numerators over the common denominator.",
      "৪÷২=২",
      "4÷2=2"
    ],
    [
      "x=৩ হলে (x+৫)/x−(x−১)/x কত?",
      "Evaluate (x+5)/x−(x−1)/x at x=3.",
      2,
      "দ্বিতীয় লবের উভয় পদের চিহ্ন বদলাবে।",
      "Subtract both terms in the second numerator.",
      "(x+৫−x+১)/x=৬÷৩=২",
      "(x+5−x+1)/x=6÷3=2"
    ],
    [
      "x=৬ হলে (2/x)÷(4/x²) কত?",
      "Evaluate (2/x)÷(4/x²) at x=6.",
      3,
      "ভাজকের বিপরীত দিয়ে গুণ করো।",
      "Multiply by the reciprocal of the divisor.",
      "x/২=৩, x≠০",
      "x/2=3, x≠0"
    ]
  ],
  [
    [
      "x+y=১০, x−y=৪ হলে x কত?",
      "If x+y=10 and x−y=4, what is x?",
      7,
      "দুটি সমীকরণ যোগ করো।",
      "Add both equations.",
      "২x=১৪ ⇒ x=৭, y=৩",
      "2x=14 ⇒ x=7, y=3"
    ],
    [
      "y=x+২ এবং x+y=১২ হলে x কত?",
      "If y=x+2 and x+y=12, find x.",
      5,
      "প্রথম সমীকরণ দিয়ে y প্রতিস্থাপন করো।",
      "Replace y using the first equation.",
      "২x+২=১২ ⇒ x=৫",
      "2x+2=12 ⇒ x=5"
    ],
    [
      "৩x+y=১৬ এবং x+y=৮ হলে x কত?",
      "If 3x+y=16 and x+y=8, find x.",
      4,
      "প্রথমটি থেকে দ্বিতীয়টি বাদ দাও।",
      "Subtract the second equation from the first.",
      "২x=৮ ⇒ x=৪",
      "2x=8 ⇒ x=4"
    ],
    [
      "y=x+২ ও y=১০−x রেখার ছেদবিন্দুর x কত?",
      "Find the x-coordinate where y=x+2 intersects y=10−x.",
      4,
      "ছেদবিন্দুতে y একই।",
      "At the intersection the y-values match.",
      "x+২=১০−x ⇒ x=৪, y=৬",
      "x+2=10−x ⇒ x=4, y=6"
    ],
    [
      "২ খাতা+১ কলম=৮০ টাকা; ১ খাতা+২ কলম=৭০ টাকা। খাতার দাম কত?",
      "2 notebooks + 1 pen cost Tk 80; 1 notebook + 2 pens cost Tk 70. Notebook price?",
      30,
      "প্রথম রসিদ দ্বিগুণ করে দ্বিতীয়টি বাদ দাও।",
      "Double the first equation and subtract the second.",
      "৩ খাতা=৯০ ⇒ ৩০ টাকা; কলম ২০",
      "3 notebooks=90 ⇒ Tk 30; pen Tk 20"
    ]
  ],
  [
    [
      "১০-এর ছোট ধনাত্মক জোড় সংখ্যার সেটে কয়টি উপাদান?",
      "How many positive even integers are below 10?",
      4,
      "২, ৪, ৬, ৮ লিখে গুনো।",
      "List 2, 4, 6, 8.",
      "চারটি উপাদান",
      "Four elements"
    ],
    [
      "{a,b,c} সেটের উপসেট কয়টি?",
      "How many subsets does {a,b,c} have?",
      8,
      "প্রতিটি উপাদান থাকবে অথবা থাকবে না।",
      "Each element is either included or excluded.",
      "২³=৮; শূন্য সেটও গণনা করো",
      "2³=8, including the empty set"
    ],
    [
      "U={1,2,3,4,5}, A={2,4} হলে A-এর পূরক সেটে কয়টি উপাদান?",
      "U={1,2,3,4,5}, A={2,4}. How many elements in the complement of A?",
      3,
      "U থেকে A-এর উপাদান বাদ দাও।",
      "Remove A from U.",
      "{১,৩,৫}; ৩টি",
      "{1,3,5}; three"
    ],
    [
      "A={1,2,3,4}, B={3,4,5}। A∩B-তে কয়টি উপাদান?",
      "A={1,2,3,4}, B={3,4,5}. How many elements in A∩B?",
      2,
      "দুই সেটেই আছে এমন উপাদান খোঁজো।",
      "Find elements in both sets.",
      "{৩,৪}; ২টি",
      "{3,4}; two"
    ],
    [
      "বিজ্ঞান ক্লাবে ২০, শিল্প ক্লাবে ১৫, দুই ক্লাবে ৬ জন। অন্তত একটিতে কয়জন?",
      "20 in science, 15 in art, 6 in both. How many are in at least one?",
      29,
      "উভয় ক্লাবের শিক্ষার্থী একবার বাদ দাও।",
      "Subtract the double-counted members once.",
      "২০+১৫−৬=২৯",
      "20+15−6=29"
    ]
  ],
  [
    [
      "আয়তক্ষেত্রের বিপরীত বাহু সমান ও সব কোণ সমকোণ। কয়টি সমকোণ?",
      "A rectangle has equal opposite sides and right angles. How many right angles?",
      4,
      "চারটি শীর্ষ আছে।",
      "It has four vertices.",
      "চারটি ৯০° কোণ",
      "Four 90° angles"
    ],
    [
      "চতুর্ভুজের তিন কোণ ৮০°, ৯০°, ১০০°। চতুর্থটি কত ডিগ্রি?",
      "Three angles of a quadrilateral are 80°, 90°, 100°. Find the fourth.",
      90,
      "কোণগুলোর যোগ ৩৬০°।",
      "Interior angles total 360°.",
      "৩৬০−২৭০=৯০°",
      "360−270=90°"
    ],
    [
      "সামান্তরিকের একটি কর্ণ ১৪ সেমি। ছেদবিন্দু থেকে তার প্রান্ত কত সেমি?",
      "A parallelogram diagonal is 14 cm. Distance from its midpoint to an endpoint?",
      7,
      "কর্ণদ্বয় পরস্পরকে সমদ্বিখণ্ডিত করে।",
      "Diagonals bisect each other.",
      "১৪÷২=৭",
      "14÷2=7"
    ],
    [
      "একটি কর্ণ দিয়ে চতুর্ভুজকে কয়টি ত্রিভুজে ভাগ করা যায়?",
      "How many triangles does one internal diagonal split a convex quadrilateral into?",
      2,
      "কর্ণের দুই পাশে একটি করে ত্রিভুজ আঁকো।",
      "Draw one triangle on each side of the diagonal.",
      "দুটি ত্রিভুজ",
      "Two triangles"
    ],
    [
      "ট্রাপিজিয়ামের সমান্তরাল বাহু ৮, ১২ এবং উচ্চতা ৫ সেমি। ক্ষেত্রফল কত বর্গসেমি?",
      "A trapezium has parallel sides 8, 12 and height 5 cm. Area in cm²?",
      50,
      "সমান্তরাল বাহুর গড় × উচ্চতা।",
      "Average the parallel sides, then multiply by height.",
      "(৮+১২)÷২×৫=৫০",
      "(8+12)÷2×5=50"
    ],
    [
      "৩×৪×৫ সেমি ঘনবস্তুর মোট পৃষ্ঠতলের ক্ষেত্রফল কত?",
      "Total surface area of a 3×4×5 cm cuboid in cm²?",
      94,
      "তিন জোড়া সমান আয়তক্ষেত্র।",
      "Three pairs of equal rectangular faces.",
      "২(১২+২০+১৫)=৯৪",
      "2(12+20+15)=94"
    ]
  ],
  [
    [
      "সমকোণী ত্রিভুজের বাহু ৬, ৮, ১০ সেমি। অতিভুজ কত?",
      "A right triangle has sides 6, 8, 10 cm. Hypotenuse length?",
      10,
      "সমকোণের বিপরীত বাহু সবচেয়ে লম্বা।",
      "The hypotenuse lies opposite the right angle and is longest.",
      "১০ সেমি",
      "10 cm"
    ],
    [
      "লম্ব বাহু ৫ ও ১২ হলে অতিভুজের ওপর নির্মিত বর্গের ক্ষেত্রফল কত?",
      "Legs are 5 and 12. What is the area of the square on the hypotenuse?",
      169,
      "দুই ছোট বর্গের ক্ষেত্রফল যোগ করো।",
      "Add the areas of the two smaller squares.",
      "২৫+১৪৪=১৬৯",
      "25+144=169"
    ],
    [
      "অতিভুজ ১৭ ও একটি লম্ব বাহু ৮। অন্যটি কত?",
      "Hypotenuse 17, one leg 8. Find the other leg.",
      15,
      "অতিভুজের বর্গ থেকে ছোটটির বর্গ বাদ দাও।",
      "Subtract the known leg square from the hypotenuse square.",
      "√(২৮৯−৬৪)=১৫",
      "√(289−64)=15"
    ],
    [
      "৯, ১২, ১৫ বাহুর ত্রিভুজে ছোট দুই বাহুর বর্গের যোগ কত?",
      "For sides 9, 12, 15, find the sum of squares of the shorter two.",
      225,
      "৯²+১২²; ১৫²-এর সঙ্গে তুলনা করো।",
      "Calculate 9²+12² and compare with 15².",
      "৮১+১৪৪=২২৫=১৫²; সমকোণী",
      "81+144=225=15²; right triangle"
    ]
  ],
  [
    [
      "ব্যাসার্ধ ৭ সেমি হলে ব্যাস কত?",
      "If the radius is 7 cm, what is the diameter?",
      14,
      "ব্যাস কেন্দ্র দিয়ে যায় এবং দুটি ব্যাসার্ধের সমান।",
      "A diameter through the centre equals two radii.",
      "২×৭=১৪",
      "2×7=14"
    ],
    [
      "কেন্দ্র থেকে জ্যার ওপর অঙ্কিত লম্ব ১২ সেমি জ্যাকে দুই ভাগ করে। এক ভাগ কত?",
      "A perpendicular from the centre bisects a 12 cm chord. Length of one half?",
      6,
      "সমান দুই ভাগে ভাগ হয়।",
      "The chord splits into equal halves.",
      "১২÷২=৬",
      "12÷2=6"
    ],
    [
      "ব্যাসার্ধ ১৩ ও কেন্দ্র থেকে জ্যার দূরত্ব ৫ সেমি। জ্যা কত সেমি?",
      "Radius 13 cm, distance from centre to chord 5 cm. Chord length?",
      24,
      "অর্ধজ্যা সমকোণী ত্রিভুজের বাহু।",
      "The half-chord is a right-triangle leg.",
      "২√(১৬৯−২৫)=২৪",
      "2√(169−25)=24"
    ],
    [
      "ব্যাসার্ধ ৬ হলে বৃত্তের ক্ষেত্রফল কত π বর্গএকক? শুধু π-এর সহগ লেখো।",
      "Radius 6. Circle area in units of π. Enter the coefficient only.",
      36,
      "ক্ষেত্রফল πr²।",
      "Area is πr².",
      "৬²=৩৬",
      "6²=36"
    ],
    [
      "ব্যাসার্ধ ৩ ও উচ্চতা ৮-এর সিলিন্ডারের বক্রতলের ক্ষেত্রফল কত π বর্গএকক? সহগ লেখো।",
      "Radius 3, height 8. Curved cylinder area in units of π; enter the coefficient.",
      48,
      "বক্রতল=পরিধি×উচ্চতা।",
      "Curved surface = circumference × height.",
      "২×৩×৮=৪৮",
      "2×3×8=48"
    ]
  ],
  [
    [
      "একটি জরিপে ৪, ৭, ৯ জন তিনটি উত্তর বেছে নিল। মোট কতজন?",
      "Survey frequencies are 4, 7, 9. What is the sample size?",
      20,
      "সব গণসংখ্যা যোগ করো।",
      "Add all frequencies.",
      "৪+৭+৯=২০",
      "4+7+9=20"
    ],
    [
      "০–১০, ১০–২০, ২০–৩০ (উপরের সীমা বাদ) শ্রেণির ব্যবধান কত?",
      "For intervals [0,10), [10,20), [20,30), what is the class width?",
      10,
      "উপরের সীমা থেকে নিচের সীমা বাদ দাও।",
      "Subtract the lower bound from the upper bound.",
      "১০−০=১০",
      "10−0=10"
    ],
    [
      "৪০ জনের ১০ জন ফুটবল পছন্দ করে। পাই চার্টে কোণ কত ডিগ্রি?",
      "10 of 40 students prefer football. Pie chart sector angle in degrees?",
      90,
      "অংশ÷মোট×৩৬০°।",
      "Part divided by total, times 360°.",
      "১০÷৪০×৩৬০=৯০°",
      "10÷40×360=90°"
    ],
    [
      "৩টি ৪ ও ২টি ৯-এর গড় কত?",
      "Find the mean of three 4s and two 9s.",
      6,
      "মান×গণসংখ্যা যোগ করে মোট সংখ্যা দিয়ে ভাগ করো।",
      "Add value times frequency, divide by total frequency.",
      "(১২+১৮)÷৫=৬",
      "(12+18)÷5=6"
    ],
    [
      "২, ৫, ৭, ৯, ২০-এর মধ্যক কত?",
      "Find the median of 2, 5, 7, 9, 20.",
      7,
      "সাজানো তালিকার মাঝের মান।",
      "Use the middle value of the sorted list.",
      "তৃতীয় মান ৭",
      "Third value is 7"
    ],
    [
      "৪, ৪, ৫, ৬, ৮১-এর প্রচুরক কত?",
      "What is the mode of 4, 4, 5, 6, 81?",
      4,
      "সবচেয়ে বেশি বার এসেছে কোনটি?",
      "Which value occurs most often?",
      "৪ দুইবার এসেছে",
      "4 occurs twice"
    ]
  ]
];
