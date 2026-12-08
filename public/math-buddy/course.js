const chapters = [
  {
    "title": [
      "প্যাটার্ন",
      "Patterns"
    ],
    "en": [
      "Spot repeating and growing rules; compare 2,5,8,… with 2,4,8,… → next terms 11 and 16.",
      "Build square numbers with odd-number layers; 1+3+5+7=16. Sieve multiples through 30; primes above 20 are 23 and 29.",
      "Continue Fibonacci by summing neighbours; after 5,8 come 13,21. Complete a 3×3 magic square using 1–9; each row totals 45÷3=15.",
      "Generalise a matchstick row; the first square takes 4 and each new one adds 3, so 4+3(n−1)=3n+1.",
      "Pair two dot staircases to derive 1+…+n=n(n+1)/2; through 20 the sum is 210."
    ],
    "challenge": "Ten adjoining squares need how many sticks? Could 32 sticks make an exact row?",
    "answer": "31. Since 3n+1=32 gives n=31/3, no whole number of squares fits.",
    "video": "https://www.youtube.com/watch?v=0kIM4_-f9lY",
    "book": "https://github.com/RangpurZillaSchool/Class-8-PDF-2026/blob/main/processed/06-gonit/chapter-01.pdf",
    "bn": [
      "নিয়ম খোঁজো। ২,৫,৮-এর পর ১১, আর ২,৪,৮-এর পর ১৬।",
      "বিজোড় সংখ্যার স্তর সাজালে বর্গ হয়। ১+৩+৫+৭=১৬। ২০ থেকে ৩০-এর মধ্যে মৌলিক সংখ্যা ২৩ ও ২৯।",
      "ফিবোনাচ্চি ধারায় আগের দুই পদ যোগ করো। ৫,৮-এর পর ১৩,২১। ১–৯ দিয়ে ম্যাজিক বর্গে প্রতিটি সারির যোগফল ৪৫÷৩=১৫।",
      "এক সারিতে প্রথম বর্গের জন্য ৪টি কাঠি, তারপর প্রতিবার ৩টি। n ঘরের জন্য ৪+৩(n−১)=৩n+১।",
      "দুটি বিন্দুর সিঁড়ি পাশাপাশি বসালে আয়তক্ষেত্র হয়। তাই ১ থেকে ২০ পর্যন্ত যোগফল ২০×২১÷২=২১০।"
    ],
    "local": [
      "দশটি ঘরে কয়টি কাঠি? ঠিক ৩২টি কাঠি দিয়ে কি এমন সারি হবে?",
      "৩১টি। ৩n+১=৩২ হলে n পূর্ণসংখ্যা নয়।",
      "প্রতিটি নতুন ঘরের বাঁ পাশে আগে থেকেই একটি কাঠি আছে।",
      "The next square already has its left edge."
    ]
  },
  {
    "title": [
      "মুনাফা",
      "Profit and growth"
    ],
    "en": [
      "Separate cost, selling price and percentage base; Tk 400 sold for Tk 460 gives 60÷400=15% profit.",
      "Use annual simple profit I=Prt with r as a decimal; Tk 2,000 at 6% for 18 months gives 2000×.06×1.5=180.",
      "Work backwards; Tk 240 simple profit on Tk 2,000 in 2 years means 240÷4000=6% annually.",
      "Compound annually by updating the principal; Tk 1,000 at 10% becomes 1,100 then 1,210. Apply the multiplier to growth or depreciation; a 10% fall leaves 0.9 times the previous value."
    ],
    "challenge": "Compare simple and annual compound totals for Tk 3,000 at 10% after two years. Explain the gap.",
    "answer": "Tk 3,600 and Tk 3,630. The second compound year earns an extra 10% of the first year’s Tk 300.",
    "video": "https://www.youtube.com/watch?v=DhjJaI5Yn9w",
    "book": "https://github.com/RangpurZillaSchool/Class-8-PDF-2026/blob/main/processed/06-gonit/chapter-02.pdf",
    "bn": [
      "৪০০ টাকায় কিনে ৪৬০ টাকায় বিক্রি করলে লাভ ৬০ টাকা। ক্রয়মূল্যের ওপর লাভ ৬০÷৪০০×১০০=১৫%।",
      "সরল মুনাফায় প্রতি বছর একই আসলের ওপর হিসাব হয়। ২,০০০ টাকায় ৬% হারে ১৮ মাসে মুনাফা ২০০০×০.০৬×১.৫=১৮০ টাকা।",
      "হার বের করো। ২ বছরে ২,০০০ টাকায় ২৪০ টাকা সরল মুনাফা হলে বার্ষিক হার ২৪০÷৪০০০×১০০=৬%।",
      "চক্রবৃদ্ধিতে আগের বছরের মুনাফাও পরের বছরের আসলে যোগ হয়। ১০% হারে ১,০০০→১,১০০→১,২১০। ১০% কমলে আগের মানকে ০.৯ দিয়ে গুণ করো।"
    ],
    "local": [
      "৩,০০০ টাকায় ১০% হারে দুই বছর পর সরল ও চক্রবৃদ্ধি মোট কত? ব্যবধান কেন?",
      "৩,৬০০ ও ৩,৬৩০ টাকা। প্রথম বছরের ৩০০ টাকার ওপর দ্বিতীয় বছরে আরও ৩০ টাকা আসে।",
      "দ্বিতীয় বছর কোন আসল থেকে শুরু হয়?",
      "Which balance earns the second year’s profit?"
    ]
  },
  {
    "title": [
      "পরিমাপ",
      "Measurement"
    ],
    "en": [
      "Choose length, mass or capacity units; 2.35 kg=2,350 g and 750 mL=0.75 L.",
      "Compare metric and customary units using a supplied conversion; 2 yd=6 ft=72 in.",
      "Build area conversions on a grid; 1 m²=100×100 cm². Measure land using 1 hectare=10,000 m².",
      "Split composite shapes or subtract an opening; a 6×4 m floor minus a 2×1 m recess covers 22 m².",
      "Fill a cuboid by layers; a 50×40×30 cm tank holds 60,000 cm³=60 L. Estimate quantities and cost using consistent units."
    ],
    "challenge": "A 4 m by 3 m room uses square tiles of side 50 cm. How many whole tiles, with no gaps or wastage? What length of trim surrounds the room?",
    "answer": "8×6=48 tiles. Trim is 2(4+3)=14 m.",
    "video": "https://www.youtube.com/watch?v=mMhoYWzl2Mo",
    "book": "https://github.com/RangpurZillaSchool/Class-8-PDF-2026/blob/main/processed/06-gonit/chapter-03.pdf",
    "bn": [
      "দৈর্ঘ্য, ভর ও ধারণক্ষমতার একক বাছো। ২.৩৫ কেজি=২,৩৫০ গ্রাম। ৭৫০ মিলিলিটার=০.৭৫ লিটার।",
      "২ গজ=৬ ফুট=৭২ ইঞ্চি। একক ছোট হলে একই দৈর্ঘ্যের সংখ্যামান বাড়ে।",
      "এক বর্গমিটারে ১০০×১০০ বর্গসেমি। ১ হেক্টর=১০,০০০ বর্গমিটার।",
      "৬×৪ মিটার মেঝে থেকে ২×১ মিটার অংশ বাদ দিলে ক্ষেত্রফল ২৪−২=২২ বর্গমিটার।",
      "৫০×৪০×৩০ ঘনসেমি পানির আয়তন ৬০,০০০ ঘনসেমি বা ৬০ লিটার।"
    ],
    "local": [
      "৪×৩ মিটার মেঝেতে ৫০ সেমি বাহুর কয়টি টাইল লাগবে? চারপাশের দৈর্ঘ্য কত?",
      "৮×৬=৪৮টি। পরিসীমা ২(৪+৩)=১৪ মিটার।",
      "এক বর্গমিটার ঢাকতে কয়টি টাইল লাগে?",
      "How many tiles cover one square metre?"
    ]
  },
  {
    "title": [
      "বীজগণিতীয় সূত্রাবলি ও প্রয়োগ",
      "Algebraic identities and applications"
    ],
    "en": [
      "Partition a square; (x+3)²=x²+6x+9. Compare (a−b)² and (a+b)(a−b)=a²−b².",
      "Expand three terms by pairing each with every term; (a+b+c)²=a²+b²+c²+2ab+2bc+2ca.",
      "Build a cube in layers; (x+2)³=x³+6x²+12x+8. Derive the subtraction case by replacing 2 with −2. Expand a three-term cube by grouping (a+b)+c.",
      "Use sum and difference of cubes; x³−8=(x−2)(x²+2x+4).",
      "Factor by common factors and splitting the middle term; x²+5x+6=x²+2x+3x+6=(x+2)(x+3).",
      "Use shared factors and the highest powers needed for HCF and LCM; for 6x² and 9x these are 3x and 18x², taking positive coefficients."
    ],
    "challenge": "Use an identity to find 99². Factor x²−6x+9 and verify by expansion.",
    "answer": "(100−1)²=10,000−200+1=9,801. (x−3)² gives x²−3x−3x+9.",
    "video": "https://www.youtube.com/watch?v=Pw5CPmmrahM",
    "book": "https://github.com/RangpurZillaSchool/Class-8-PDF-2026/blob/main/processed/06-gonit/chapter-04.pdf",
    "bn": [
      "বর্গটিকে চার ভাগ করো। (x+3)²=x²+6x+9। (a+b)(a−b)=a²−b²।",
      "(a+b+c)²=a²+b²+c²+2ab+2bc+2ca। প্রতিটি জোড়া দুইবার আসে।",
      "(x+2)³=x³+6x²+12x+8। ২-এর জায়গায় −২ বসিয়ে বিয়োগের সূত্র দেখো। তিন পদের জন্য প্রথম দুটিকে একসঙ্গে নাও।",
      "x³−8=(x−2)(x²+2x+4)। যোগের ক্ষেত্রে x³+8=(x+2)(x²−2x+4)।",
      "মধ্যপদ ভাগ করো। x²+5x+6=x²+2x+3x+6=(x+2)(x+3)।",
      "6x² ও 9x-এর গসাগু 3x এবং লসাগু 18x²। সাধারণ উৎপাদকের ছোট ঘাত ও প্রয়োজনীয় সব উৎপাদকের বড় ঘাত তুলনা করো।"
    ],
    "local": [
      "সূত্র দিয়ে ৯৯² বের করো। x²−6x+9 উৎপাদকে ভাঙো।",
      "৯৯²=(১০০−১)²=৯৮০১। x²−6x+9=(x−3)²।",
      "বর্গের মাঝের দুটি আয়তক্ষেত্র খুঁজে দেখো।",
      "Find both rectangular strips in the square."
    ]
  },
  {
    "title": [
      "বীজগণিতীয় ভগ্নাংশ",
      "Algebraic fractions"
    ],
    "en": [
      "Identify permitted values; 3/(x−2) requires x≠2.",
      "Factor before reducing; (x²−9)/(x−3)=x+3 for x≠3.",
      "Build equivalent fractions over a common denominator; 1/x+1/(2x)=3/(2x), x≠0.",
      "Subtract a whole numerator in brackets; (x+2)/x−(x−1)/x=3/x for x≠0.",
      "Multiply and divide using factors and the reciprocal of the divisor; (2/x)÷(4/x²)=x/2 for x≠0."
    ],
    "challenge": "Simplify (x²−4)/(x+2). Can the original expression be used at x=−2?",
    "answer": "x−2 with x≠−2, since the original denominator would be zero.",
    "video": "https://www.youtube.com/watch?v=zgit67R3Q4Q",
    "book": "https://github.com/RangpurZillaSchool/Class-8-PDF-2026/blob/main/processed/06-gonit/chapter-05.pdf",
    "bn": [
      "হর শূন্য হতে পারে না। 3/(x−2)-এর জন্য x≠2।",
      "উৎপাদক করে কাটো। (x²−9)/(x−3)=x+3 যখন x≠3।",
      "একই হর করো। 1/x+1/(2x)=3/(2x), যেখানে x≠0।",
      "বিয়োগে সম্পূর্ণ লব বন্ধনীতে নাও। (x+2)/x−(x−1)/x=3/x, x≠0।",
      "ভাগ করতে ভাজকের বিপরীত ভগ্নাংশ দিয়ে গুণ করো। (2/x)÷(4/x²)=x/2, x≠0।"
    ],
    "local": [
      "(x²−4)/(x+2) সরল করো। x=−2 নেওয়া যাবে?",
      "x−2, যেখানে x≠−2। মূল হরে −২ বসালে শূন্য হয়।",
      "কাটার আগে হরে মানটি বসাও।",
      "Test the original denominator before cancelling."
    ]
  },
  {
    "title": [
      "সরল সহসমীকরণ",
      "Simultaneous linear equations"
    ],
    "en": [
      "Check ordered pairs in both equations; (4,2) satisfies x+y=6 and x−y=2.",
      "Substitute one expression; y=x+1 and x+y=9 give 2x+1=9, so (4,5).",
      "Eliminate using addition or subtraction; 2x+y=11 and x+y=7 give x=4, y=3. Scale an entire equation when coefficients differ.",
      "Graph both lines from two points each; y=x+1 and y=7−x intersect at (3,4).",
      "Translate a purchase into equations, solve, and check both original receipts."
    ],
    "challenge": "Two notebooks and one pen cost Tk 70. One notebook and two pens cost Tk 50. Find both prices.",
    "answer": "Double the second equation, then subtract the first. Three pens cost Tk 30. A pen costs Tk 10 and a notebook Tk 30. Both bills match.",
    "video": "https://www.youtube.com/watch?v=wYrxKGt_bLg",
    "book": "https://github.com/RangpurZillaSchool/Class-8-PDF-2026/blob/main/processed/06-gonit/chapter-06.pdf",
    "bn": [
      "(4,2) বসালে x+y=6 ও x−y=2 দুটোই মেলে।",
      "প্রতিস্থাপন করো। y=x+1 এবং x+y=9 হলে 2x+1=9। তাই x=4, y=5।",
      "অপনয়ন করো। 2x+y=11 থেকে x+y=7 বাদ দিলে x=4, y=3। প্রয়োজন হলে পুরো সমীকরণকে একই সংখ্যা দিয়ে গুণ করো।",
      "দুটি করে বিন্দু নিয়ে সরলরেখা আঁকো। y=x+1 ও y=7−x রেখা দুটি (3,4) বিন্দুতে ছেদ করে।",
      "কেনাকাটার দুটি রসিদ থেকে দুটি সমীকরণ লেখো। সমাধান দুটিতেই বসিয়ে যাচাই করো।"
    ],
    "local": [
      "২ খাতা ও ১ কলম ৭০ টাকা। ১ খাতা ও ২ কলম ৫০ টাকা। প্রতিটির দাম কত?",
      "দ্বিতীয় রসিদ দ্বিগুণ করে প্রথমটি বাদ দাও। ৩ কলম ৩০ টাকা। এক কলম ১০, এক খাতা ৩০ টাকা।",
      "একটি দাম অনুমান করে দুই রসিদেই মিলিয়ে দেখো।",
      "Check your proposed prices against both receipts."
    ]
  },
  {
    "title": [
      "সেট",
      "Sets"
    ],
    "en": [
      "Describe a set by listing and by a rule; positive even numbers below 8 give {2,4,6}.",
      "Distinguish element, subset, empty set and equality; list the four subsets of {a,b}.",
      "Set a universal set before taking a complement; in U={1,2,3,4}, the complement of {2,4} is {1,3}.",
      "Build union, intersection and difference; for A={1,2,3}, B={3,4}, A∩B={3}, A−B={1,2}.",
      "Use a Venn diagram to count; 12+9−4=17 distinct members."
    ],
    "challenge": "Of 30 students, 16 like art, 14 music, and 6 both. How many like only art, and how many like neither?",
    "answer": "Only art 16−6=10. At least one 16+14−6=24. Neither 30−24=6.",
    "video": "https://www.youtube.com/watch?v=A9rGQBQI1ls",
    "book": "https://github.com/RangpurZillaSchool/Class-8-PDF-2026/blob/main/processed/06-gonit/chapter-07.pdf",
    "bn": [
      "৮-এর ছোট ধনাত্মক জোড় সংখ্যার সেট {২,৪,৬}। তালিকা ও নিয়ম দিয়ে একই সেট বোঝাও।",
      "{a,b}-এর উপসেট চারটি। ∅, {a}, {b}, {a,b}। উপাদান ও উপসেট আলাদা করে চেনো।",
      "U={১,২,৩,৪} হলে {২,৪}-এর পূরক {১,৩}।",
      "A={১,২,৩}, B={৩,৪} হলে ছেদ {৩}, সংযোগ {১,২,৩,৪}, আর A−B={১,২}।",
      "দুই দলে ১২ ও ৯ জন, উভয় দলে ৪ জন হলে মোট আলাদা সদস্য ১২+৯−৪=১৭।"
    ],
    "local": [
      "৩০ জনের ১৬ জন আঁকা, ১৪ জন গান, ৬ জন দুটোই পছন্দ করে। শুধু আঁকা ও কোনোটিই নয় কতজন?",
      "শুধু আঁকা ১০ জন। অন্তত একটি ২৪ জন, কোনোটিই নয় ৬ জন।",
      "মাঝখানের ছয়জনকে কয়বার গুনেছ?",
      "How often did you count the six in the overlap?"
    ]
  },
  {
    "title": [
      "চতুর্ভুজ",
      "Quadrilaterals"
    ],
    "en": [
      "Classify quadrilaterals by sides, angles and diagonals. Drag a rectangle into a square and list which properties persist.",
      "Draw a diagonal to split a quadrilateral into two triangles; the interior angles total 360°.",
      "Prove parallelogram properties with a diagonal, parallel-line angles and congruent triangles. Use diagonals bisecting each other to find missing lengths.",
      "Construct from four sides and a diagonal using two triangles on opposite sides. Also practise allowed combinations of sides, angles and diagonals using compass arcs.",
      "Derive areas by cutting and rearranging; a trapezium with parallel sides 6,10 and height 4 has area 32 square units.",
      "Unfold a cuboid; a 2×3×4 box has surface area 2(6+12+8)=52 square units."
    ],
    "challenge": "Construct ABCD with AC=5 cm, AB=3, BC=4, AD=4 and CD=3 cm. What shape results?",
    "answer": "Draw AC. Locate B and D by intersecting the specified arcs on opposite sides of AC. Both triangles have sides 3,4,5 and right angles at B and D. Opposite sides are equal, so ABCD is a rectangle.",
    "video": "https://www.youtube.com/watch?v=EFMjotMCeUc",
    "book": "https://github.com/RangpurZillaSchool/Class-8-PDF-2026/blob/main/processed/06-gonit/chapter-08.pdf",
    "bn": [
      "বাহু, কোণ ও কর্ণ দেখে চতুর্ভুজ চেনো। আয়তক্ষেত্রের সব বাহু সমান করলে বর্গ হয়।",
      "কর্ণ এঁকে দুটি ত্রিভুজ বানাও। চার কোণের সমষ্টি ২×১৮০°=৩৬০°।",
      "সামান্তরিকের কর্ণ টেনে সমান্তরাল বাহুর কোণ ও সর্বসম ত্রিভুজ খোঁজো। কর্ণ দুটি পরস্পরকে সমদ্বিখণ্ডিত করে।",
      "চার বাহু ও একটি কর্ণ দেওয়া থাকলে কর্ণের দুই পাশে কম্পাস দিয়ে দুটি ত্রিভুজ আঁকো।",
      "ট্রাপিজিয়ামের সমান্তরাল বাহু ৬ ও ১০ এবং উচ্চতা ৪ হলে ক্ষেত্রফল (৬+১০)×৪÷২=৩২।",
      "২×৩×৪ এককের বাক্স খুললে ছয়টি তল পাওয়া যায়। মোট ক্ষেত্রফল ২(৬+১২+৮)=৫২ বর্গএকক।"
    ],
    "local": [
      "AC=৫, AB=৩, BC=৪, AD=৪, CD=৩ সেমি। ABCD আঁকো। কী আকার পেলে?",
      "AC-এর বিপরীত পাশে বৃত্তচাপ কেটে B ও D চিহ্নিত করো। ৩–৪–৫ ত্রিভুজ দুটির B ও D সমকোণ। বিপরীত বাহু সমান, তাই আয়তক্ষেত্র।",
      "কর্ণটি আগে আঁকো।",
      "Draw the diagonal first."
    ]
  },
  {
    "title": [
      "পিথাগোরাসের উপপাদ্য",
      "Pythagoras’ theorem"
    ],
    "en": [
      "Identify the hypotenuse opposite the right angle even when the triangle is rotated.",
      "Rearrange four right triangles of legs a,b inside a square of side a+b. Subtract their area to get c²=(a+b)²−2ab=a²+b².",
      "Find a hypotenuse or missing leg; with c=13 and a=5, b=√(169−25)=12.",
      "Test the converse with the longest side; 7²+24²=25², so the triangle is right angled."
    ],
    "challenge": "A 6 m by 8 m courtyard has a diagonal path. Find its length. Would a triangle with sides 6,8,11 be right angled?",
    "answer": "√(36+64)=10 m. For 6,8,11 the two squares total 100, while 11²=121.",
    "video": "https://www.youtube.com/watch?v=1ul8g55dYA4",
    "book": "https://github.com/RangpurZillaSchool/Class-8-PDF-2026/blob/main/processed/06-gonit/chapter-09.pdf",
    "bn": [
      "সমকোণের বিপরীত বাহুই অতিভুজ। ত্রিভুজ ঘোরালেও এটি একই থাকে।",
      "a+b বাহুর বর্গ থেকে চারটি সমকোণী ত্রিভুজ সরাও। অবশিষ্ট ক্ষেত্রফল c²=(a+b)²−2ab=a²+b²।",
      "অতিভুজ ১৩ ও একটি বাহু ৫ হলে অপর বাহু √(১৬৯−২৫)=১২।",
      "বিপরীত উপপাদ্যে বড় বাহুর বর্গ পরীক্ষা করো। ৭²+২৪²=২৫², তাই ত্রিভুজটি সমকোণী।"
    ],
    "local": [
      "৬×৮ মিটার উঠানের কর্ণ কত? ৬,৮,১১ বাহুতে সমকোণ হবে?",
      "√(৩৬+৬৪)=১০ মিটার। ৬²+৮²=১০০, কিন্তু ১১²=১২১।",
      "বর্গের ক্ষেত্রফল আর তার বাহুর দৈর্ঘ্য আলাদা করে দেখো।",
      "Separate the square’s area from its side length."
    ]
  },
  {
    "title": [
      "বৃত্ত",
      "Circles"
    ],
    "en": [
      "Construct with a compass and label centre, radius, diameter, chord and arc; diameter=2r.",
      "Drop a perpendicular from the centre to a chord. Use equal radii and congruent right triangles to prove it bisects the chord; explore the converse for a non-diameter chord.",
      "Compare equal chords and equal perpendicular distances in the same circle. If r=5 and the distance is 3, the chord is 2√(25−9)=8.",
      "Unroll circumference C=2πr and rearrange narrow sectors to motivate area πr². A ring with radii 5 and 3 has area 16π.",
      "Unroll a cylinder of radius r and height h; curved surface 2πrh and total closed surface 2πrh+2πr²."
    ],
    "challenge": "A closed cylindrical tin has radius 3 cm and height 8 cm. Find the label area around its side and the total surface area.",
    "answer": "Label 2π×3×8=48π cm². Add two circles of 9π cm² each for a total of 66π cm².",
    "video": "https://www.youtube.com/watch?v=pejNa4W3wNk",
    "book": "https://github.com/RangpurZillaSchool/Class-8-PDF-2026/blob/main/processed/06-gonit/chapter-10.pdf",
    "bn": [
      "কেন্দ্র, ব্যাসার্ধ, ব্যাস, জ্যা ও চাপ চিহ্নিত করো। ব্যাস=২×ব্যাসার্ধ।",
      "কেন্দ্র থেকে জ্যায় লম্ব আঁকো। সমান ব্যাসার্ধ দিয়ে তৈরি দুটি সর্বসম সমকোণী ত্রিভুজ দেখায় যে জ্যাটি সমদ্বিখণ্ডিত।",
      "একই বৃত্তে সমান জ্যা কেন্দ্র থেকে সমদূরে। ব্যাসার্ধ ৫ ও জ্যার দূরত্ব ৩ হলে জ্যা ২√(২৫−৯)=৮।",
      "এক পাক ঘুরলে চাকা চলে 2πr। বৃত্তের ক্ষেত্রফল πr²। ৫ ও ৩ ব্যাসার্ধের বলয়ের ক্ষেত্রফল ১৬π।",
      "বেলনের পাশ খুললে আয়তক্ষেত্র হয়। পার্শ্বতল 2πrh। বন্ধ বেলনের দুই প্রান্ত যোগ করলে মোট 2πrh+2πr²।"
    ],
    "local": [
      "ব্যাসার্ধ ৩ সেমি, উচ্চতা ৮ সেমি। বন্ধ বেলনের পাশ ও সমগ্র তলের ক্ষেত্রফল কত?",
      "পাশ ৪৮π বর্গসেমি। দুই প্রান্ত যোগ করে মোট ৬৬π বর্গসেমি।",
      "পাশ খুলে দেখো। আয়তক্ষেত্রের প্রস্থ বৃত্তের পরিধি।",
      "Unroll the side. Its width equals the circumference."
    ]
  },
  {
    "title": [
      "তথ্য ও উপাত্ত",
      "Data and statistics"
    ],
    "en": [
      "Collect and sort observations; build a tally and frequency table and verify frequencies sum to the sample size.",
      "Group values in non-overlapping intervals. Build a histogram with touching bars over equal-width intervals and label axes.",
      "Make a pie chart; 6 out of 24 responses occupy (6/24)×360°=90°.",
      "Find the mean from raw data and frequency tables; two 4s and three 6s average (8+18)/5=5.2. For grouped intervals use midpoints to estimate the mean; compare with assumed-mean arithmetic.",
      "Order values for the median, locate middle positions in cumulative frequencies, and identify most frequent values for mode.",
      "Compare measures with an outlier; for 2,3,3,4,18 the mean is 6, median 3 and mode 3."
    ],
    "challenge": "Five commute times are 10,12,12,14,17 minutes. Replace 17 with 67. Which summaries change and why?",
    "answer": "Mean rises from 13 to 23 because total time increases by 50 across five students. Median and mode remain 12. The middle position and most frequent time stay the same.",
    "video": "https://www.youtube.com/watch?v=B1HEzNTGeZ4",
    "book": "https://github.com/RangpurZillaSchool/Class-8-PDF-2026/blob/main/processed/06-gonit/chapter-11.pdf",
    "bn": [
      "উপাত্ত সাজিয়ে ট্যালি ও গণসংখ্যা সারণি বানাও। সব গণসংখ্যার যোগফল মোট পর্যবেক্ষণের সমান।",
      "সমান প্রস্থের শ্রেণিতে মান বসাও। আয়তলেখে পাশাপাশি আয়তগুলি ছুঁয়ে থাকবে। দুই অক্ষে কী মাপছ লেখো।",
      "২৪ জনের মধ্যে ৬ জনের অংশ পাইচিত্রে (৬÷২৪)×৩৬০°=৯০°।",
      "দুটি ৪ ও তিনটি ৬-এর গড় (৮+১৮)÷৫=৫.২। শ্রেণিবদ্ধ উপাত্তে শ্রেণিমধ্যমান দিয়ে আনুমানিক গড় বের করো।",
      "সাজানো মানের মাঝের অবস্থান থেকে মধ্যক ও সবচেয়ে ঘন ঘন আসা মান থেকে প্রচুরক পাও। জোড় সংখ্যক মান থাকলে মাঝের দুটির গড় নাও।",
      "২,৩,৩,৪,১৮-এর গড় ৬, মধ্যক ৩, প্রচুরক ৩। সবচেয়ে বড় মান বদলে আবার তুলনা করো।"
    ],
    "local": [
      "১০,১২,১২,১৪,১৭ মিনিটের শেষ মানটি ৬৭ হলে গড়, মধ্যক, প্রচুরক কীভাবে বদলায়?",
      "গড় ১৩ থেকে ২৩ হয়। মাঝের মান ও সবচেয়ে বেশি আসা মান ১২-ই থাকে।",
      "মোট সময় কত বেড়েছে? কয়জনের মধ্যে ভাগ হবে?",
      "How much did the total increase, and among how many people?"
    ]
  }
];
