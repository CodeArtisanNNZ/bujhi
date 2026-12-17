type Text = [bangla: string, english: string];
type Passage = [title: Text, explanation: Text];
type ChapterStudy = {
  intro: Passage;
  extension: Passage;
  example: Passage;
  recall: Text[];
  problem: Text;
  points: Text[];
  terms: { name: Text; clue: Text }[];
};
export const studyData: Record<number, ChapterStudy> = {
  "1": {
    intro: [
      ["শ্রেণিবিন্যাস কেন করি?", "Why classify animals?"],
      [
        "একটা অচেনা প্রাণী দেখলে তার নাম জানা না থাকলেও কিছু প্রশ্ন করা যায়। দেহে মেরুদণ্ড আছে কি? পা থাকলে তাতে জোড়া আছে কি? দেহে লোম, পালক নাকি আঁশ? মিল আর অমিল ধরে প্রাণীদের দলে সাজালে অচেনা প্রাণীটির সঙ্গে পরিচিত প্রাণীর সম্পর্ক বোঝা যায়।",
        "Even before naming an animal, look for a backbone, jointed legs, hair, feathers or scales. Grouping animals by shared and differing structures helps us relate an unfamiliar animal to ones we know.",
      ],
    ],
    extension: [
      ["মেরুদণ্ডী পাঁচ দলের সূত্র", "Clues to five vertebrate groups"],
      [
        "মাছ সাধারণত ফুলকায় শ্বাস নেয়। ব্যাঙের শূককীট ফুলকায় আর পূর্ণাঙ্গ ব্যাঙ ফুসফুস ও আর্দ্র ত্বকে শ্বাস নেয়। সরীসৃপের ত্বকে শুষ্ক আঁশ থাকে। পাখির পালক আর স্তন্যপায়ীর দুগ্ধগ্রন্থি বিশেষ পরিচায়ক। ডিম পাড়ে শুনেই পাখি লিখলে কচ্ছপকে কোথায় রাখবে?",
        "Fish usually use gills. A tadpole uses gills, while an adult frog uses lungs and moist skin. Reptiles have dry scales. Feathers distinguish birds and milk glands distinguish mammals. If laying eggs made an animal a bird, where would a turtle fit?",
      ],
    ],
    example: [
      ["পেঙ্গুইন উড়তে পারে না। তাকে কোন দলে রাখবে?", "A penguin cannot fly. Where does it belong?"],
      [
        "আগে চলার ধরন বাদ দিয়ে দেহের আবরণ দেখো। পেঙ্গুইনের পালক আছে। ডানা সাঁতারে কাজে লাগলেও পালকের প্রমাণে এটি পাখি।",
        "Set movement aside and inspect the covering. A penguin has feathers. Its wings help it swim, but the feathers identify it as a bird.",
      ],
    ],
    recall: [
      ["কেবল ডানা দেখে শ্রেণি বলা যায় না কেন?", "Why are wings alone unreliable?"],
      [
        "বৃহৎ থেকে ক্ষুদ্র ধাপগুলো লেখো। বৈজ্ঞানিক নামের দুই অংশ কী?",
        "Order the ranks and explain the two parts of a scientific name.",
      ],
      [
        "কেঁচো আর চিংড়ির খণ্ডিত দেহ দেখে একই পর্বে রাখা কি ঠিক?",
        "Do segments place a prawn and an earthworm in the same phylum?",
      ],
    ],
    problem: [
      "বাঘের নাম Panthera tigris, সিংহের Panthera leo। এদের মিল ও অমিল নাম থেকে দেখাও।",
      "Compare Panthera tigris and Panthera leo using their names.",
    ],
    points: [
      ["দুটির গণ Panthera।", "Both belong to the genus Panthera."],
      ["দ্বিতীয় অংশ tigris ও leo আলাদা।", "Their specific epithets are tigris and leo."],
      [
        "একই গণের হলেও পূর্ণ নাম আলাদা, তাই প্রজাতি দুটি ভিন্ন।",
        "Their distinct full names identify different species within one genus.",
      ],
    ],
    terms: [
      { name: ["পক্ষী", "Bird"], clue: ["পালক আছে", "Has feathers"] },
      { name: ["স্তন্যপায়ী", "Mammal"], clue: ["দুগ্ধগ্রন্থি আছে", "Has milk glands"] },
      {
        name: ["সন্ধিপদী", "Arthropod"],
        clue: ["সন্ধিযুক্ত উপাঙ্গ ও বহিঃকঙ্কাল আছে", "Has jointed appendages and an exoskeleton"],
      },
      {
        name: ["উভচর", "Amphibian"],
        clue: ["ব্যাঙ যে শ্রেণির প্রাণী", "The class that includes frogs"],
      },
    ],
  },
  "2": {
    intro: [
      ["ক্ষত ভরে ওঠে কীভাবে?", "How does a cut heal?"],
      [
        "আঙুলের চামড়া উঠে গেলে পাশের জীবিত কোষ থেকে নতুন কোষ তৈরি হয়। আগে জিনগত তথ্যের অনুলিপি হয়, তারপর তা দুই পাশে সমানভাবে বণ্টিত হয়। শেষে কোষদ্রব্য ভাগ হয়। তাই ক্ষত সারার সময় নতুন দেহকোষে মূল কোষের সমান সংখ্যক ক্রোমোজোম থাকে।",
        "When skin is scraped, living cells nearby produce replacements. Genetic information is copied, distributed equally and then the cytoplasm divides. The new body cells retain the original chromosome number as the wound heals.",
      ],
    ],
    extension: [
      ["বংশগতিতে অর্ধেক কেন দরকার?", "Why does inheritance require halving?"],
      [
        "মানুষের সাধারণ দেহকোষে ২৩ জোড়া ক্রোমোজোম। প্রতি জোড়ার একটি মায়ের আর একটি বাবার কাছ থেকে আসে। জননকোষে পুরো ৪৬টি থাকলে নিষেকে সংখ্যা দ্বিগুণ হতো। মিয়োসিসে প্রতিটি জননকোষে এক সেট যায়। নিষেকে দুই সেট মিলে স্বাভাবিক সংখ্যা ফিরে আসে।",
        "A typical human body cell has 23 pairs, one member of each pair from each parent. If both gametes carried 46 chromosomes, fertilisation would double the number. Meiosis gives each gamete one set. Fertilisation restores two sets.",
      ],
    ],
    example: [
      [
        "একটি কোষে ৮টি ক্রোমোজোম। DNA অনুলিপির পর কি ১৬টি ক্রোমোজোম হবে?",
        "A cell has eight chromosomes. Does copying DNA make sixteen chromosomes?",
      ],
      [
        "সেন্ট্রোমিয়ার আলাদা হয়নি। তাই ৮টি ক্রোমোজোমেই ১৬টি ক্রোমাটিড আছে। মাইটোসিস শেষে দুটি নতুন কোষে ৮টি করে ক্রোমোজোম গণনা করবে।",
        "The sister centromeres have not separated. Eight duplicated chromosomes contain sixteen chromatids. Count eight chromosomes in each of the two cells after mitosis.",
      ],
    ],
    recall: [
      ["বিভাজনের আগে DNA অনুলিপির ফল কী?", "What changes when DNA is copied before division?"],
      [
        "মাইটোসিসের ধাপগুলো সাজিয়ে ক্রোমাটিডের পথ লেখো।",
        "Trace the chromatids through mitosis in order.",
      ],
      [
        "মিয়োসিসের প্রথম ও দ্বিতীয় বিভাজনে কী আলাদা হয়?",
        "What separates in each division of meiosis?",
      ],
      ["ক্রোমোজোম, DNA ও জিনের সম্পর্ক দেখাও।", "Relate chromosomes, DNA and genes."],
    ],
    problem: [
      "একটি প্রাণীর দেহকোষে ১২টি ক্রোমোজোম। বৃদ্ধি, জননকোষ তৈরি ও নিষেকের পর সংখ্যা দেখাও।",
      "An animal has twelve chromosomes per body cell. Trace growth, gamete formation and fertilisation.",
    ],
    points: [
      [
        "বৃদ্ধিতে মাইটোসিসের পর প্রতিটি কোষে ১২টি থাকে।",
        "Mitosis during growth leaves twelve per cell.",
      ],
      [
        "মিয়োসিসে সংখ্যা অর্ধেক হয়ে প্রতি জননকোষে ৬টি হয়।",
        "Meiosis halves the number to six per gamete.",
      ],
      ["নিষেকে ৬ + ৬ = ১২টি নিয়ে জাইগোট হয়।", "Fertilisation produces a zygote with 6 + 6 = 12."],
    ],
    terms: [
      {
        name: ["মেটাফেজ", "Metaphase"],
        clue: ["ক্রোমোজোম মাঝখানে সারি বাঁধে", "Chromosomes line up at the equator"],
      },
      {
        name: ["অ্যানাফেজ", "Anaphase"],
        clue: ["মাইটোসিসে বোন ক্রোমাটিড আলাদা হয়", "Sister chromatids separate in mitosis"],
      },
      { name: ["সাইটোকাইনেসিস", "Cytokinesis"], clue: ["কোষদ্রব্য ভাগ হয়", "The cytoplasm divides"] },
      {
        name: ["প্রোফেজ", "Prophase"],
        clue: ["ক্রোমোজোম ঘনীভূত হতে শুরু করে", "Chromosomes start condensing"],
      },
    ],
  },
  "3": {
    intro: [
      ["লবণ দিলে শসায় পানি জমে কেন?", "Why does salt draw water out of cucumber?"],
      [
        "শসার কোষঝিল্লি দিয়ে পানি চলাচল করতে পারে। বাইরে লবণ গলে ঘন দ্রবণ হলে কোষের ভেতর থেকে বাইরে বেশি পানি যায়। ফলে কোষের ভেতরের চাপ কমে, শসা নরম হয়। এখানে পানির নিট চলাচলের দিক বুঝতে পর্দার দুই পাশ তুলনা করতে হবে।",
        "Water crosses cucumber cell membranes. As salt dissolves outside, it creates a concentrated solution. More water leaves the cells than enters. Pressure inside falls and the cucumber softens. Compare the two sides of the membrane to predict net movement.",
      ],
    ],
    extension: [
      ["পাতা থেকে পানি হারানো কি সবসময় ক্ষতি?", "Is losing water through leaves always a loss?"],
      [
        "বাষ্পীভবনে পাতা ঠান্ডা হয়। পাতায় পানির ঘাটতি তৈরি হলে জাইলেমে পানির অবিচ্ছিন্ন স্তম্ভে টান পড়ে। শিকড় থেকে পানি ওঠে। কিন্তু শোষণের চেয়ে পানি হারানোর হার বেশি হলে কোষের চাপ কমে গাছ নেতিয়ে পড়ে। পত্ররন্ধ্র বন্ধ হলে এই ক্ষতি কমে।",
        "Evaporation cools the leaf. Water loss creates tension in the continuous column of water in xylem, pulling water up from roots. If loss outpaces uptake, cells lose pressure and the plant wilts. Closing stomata slows further loss.",
      ],
    ],
    example: [
      [
        "শুকনো কিশমিশ পানিতে ফুলল। কালি ছড়ানোর সঙ্গে কী তফাত?",
        "A raisin swells in water. How does this differ from ink spreading?",
      ],
      [
        "কিশমিশের ভেতরে দ্রবণ বেশি ঘন। পর্দা পেরিয়ে পানি ঢুকেছে, তাই আয়তন বেড়েছে। কালির কণা সরাসরি পানিতে ছড়াতে এমন পর্দা লাগে না।",
        "The solution inside is more concentrated. Water entered through membranes, increasing volume. Ink particles can spread directly through water without such a membrane.",
      ],
    ],
    recall: [
      ["রং সমান হওয়ার পরেও কণা কেন চলে?", "Why do particles move after colour becomes uniform?"],
      [
        "চিনির দুই দ্রবণের মাঝে অর্ধভেদ্য পর্দা থাকলে পানির নিট গতি ব্যাখ্যা করো।",
        "Explain net water movement between two sugar solutions across a selectively permeable membrane.",
      ],
      ["মূলরোম থেকে পাতায় পানির পথ লেখো।", "Trace water from root hair to leaf."],
      ["প্রস্বেদন কীভাবে পানি ওপরে তোলে?", "How does transpiration lift water?"],
    ],
    problem: [
      "একই গাছের পাতাসহ ডাল আর পাতাহীন ডালে আলাদা শুকনো স্বচ্ছ ব্যাগ বাঁধা হলো। কোথায় বেশি ফোঁটা আশা করবে? কেন দুটি ব্যাগ?",
      "Dry clear bags cover a leafy and a leafless branch of the same plant. Predict the droplets and justify using two bags.",
    ],
    points: [
      [
        "পাতাসহ ডালের ব্যাগে সাধারণত বেশি ফোঁটা হবে।",
        "Expect more droplets around the leafy branch.",
      ],
      [
        "পত্ররন্ধ্র দিয়ে বেরোনো জলীয় বাষ্প ঠান্ডা ব্যাগে ঘনীভূত হয়।",
        "Vapour escaping through stomata condenses on the cooler bag.",
      ],
      [
        "পাতাহীন ডাল তুলনার জন্য। একই সময়ে একই পরিবেশে রাখলে পাতার ভূমিকা বোঝা সহজ হয়।",
        "The leafless branch is a control. Equal time and conditions help isolate the effect of leaves.",
      ],
    ],
    terms: [
      {
        name: ["ব্যাপন", "Diffusion"],
        clue: [
          "ঘনত্বের পার্থক্যে কালির নিট বিস্তার",
          "Net spreading of ink down a concentration gradient",
        ],
      },
      {
        name: ["অভিস্রবণ", "Osmosis"],
        clue: [
          "অর্ধভেদ্য পর্দা পেরিয়ে পানির নিট চলাচল",
          "Net water movement across a selectively permeable membrane",
        ],
      },
      {
        name: ["প্রস্বেদন", "Transpiration"],
        clue: [
          "উদ্ভিদের বায়বীয় অংশ থেকে বাষ্পরূপে পানি হারানো",
          "Loss of water vapour from aerial plant parts",
        ],
      },
      {
        name: ["ঘনীভবন", "Condensation"],
        clue: ["বাষ্প থেকে তরল ফোঁটা তৈরি", "Vapour forming liquid drops"],
      },
    ],
  },
  "4": {
    intro: [
      ["একই গাছের অনুলিপি নাকি নতুন বৈচিত্র্য?", "A close copy or new variation?"],
      [
        "পাথরকুচির পাতার কিনারায় ছোট চারা জন্মায়। এখানে জননকোষের মিলন লাগে না। দেহকোষের বিভাজনে নতুন গাছটি মাতৃগাছের প্রায় অনুরূপ হয়। বীজ তৈরির যৌন প্রক্রিয়ায় দুই জননকোষের তথ্য একত্র হয় বলে সন্তানদের মধ্যে পার্থক্য দেখা যেতে পারে।",
        "Tiny plants grow along a Bryophyllum leaf edge. Body cells divide without gamete fusion, producing plants much like the parent. In sexual reproduction, combining genetic information from two gametes can produce variation among seedlings.",
      ],
    ],
    extension: [
      ["ফুলে মৌমাছি এলেই কি ফল হবে?", "Does a bee visit guarantee fruit?"],
      [
        "একই ফুলে বা একই গাছের অন্য ফুলে পরাগ পৌঁছালে স্বপরাগায়ন হয়। একই প্রজাতির অন্য গাছে পৌঁছালে পরপরাগায়ন হয়। উপযুক্ত পরাগ গর্ভমুণ্ডে পড়ার পরও পরাগনালি বেড়ে ডিম্বকে পৌঁছানো এবং জননকোষের মিলন বাকি থাকে।",
        "Self-pollination occurs within one flower or between flowers of the same plant. Cross-pollination involves another plant of the same species. Even after suitable pollen lands, a tube must grow towards the ovule for gametes to meet.",
      ],
    ],
    example: [
      [
        "ভেজা তুলায় বীজ গজায়, ডুবিয়ে রাখলে অনেক সময় পচে যায় কেন?",
        "Why might a bean sprout on damp cotton but fail underwater?",
      ],
      [
        "দুই ক্ষেত্রেই পানি আছে। ডোবানো বীজে অক্সিজেন কম পৌঁছাতে পারে। শ্বসনে প্রয়োজনীয় শক্তি না পেলে ভ্রূণের বৃদ্ধি বাধা পায়।",
        "Both supply water. Submersion can limit oxygen. Without enough energy from respiration, embryo growth slows.",
      ],
    ],
    recall: [
      [
        "আলু আর পাথরকুচির অঙ্গজ জননে কোন অঙ্গ ব্যবহৃত হয়?",
        "Which organs reproduce vegetatively in potato and Bryophyllum?",
      ],
      [
        "পরাগায়ন থেকে বীজ হওয়া পর্যন্ত ঘটনাগুলো সাজাও।",
        "Trace events from pollination to seed formation.",
      ],
      [
        "বীজে পানি ঢোকার পর ভ্রূণমূল বেরোয় কীভাবে?",
        "How does the first root emerge after water enters a seed?",
      ],
    ],
    problem: [
      "একই জাতের আম রাখতে একজন কলম করলেন, অন্যজন আঁটি লাগালেন। ফলের বৈশিষ্ট্য রক্ষায় কোনটি বেছে নেবে?",
      "One grower grafts a mango variety and another plants its seed. Which better preserves fruit traits?",
    ],
    points: [
      ["পছন্দের গাছের ডাল দিয়ে কলম করব।", "Choose a graft using a shoot from the desired tree."],
      [
        "ডালের কোষ বিভাজনে তার বংশগত বৈশিষ্ট্য বজায় থাকে।",
        "Cell division preserves the genetic identity of the shoot.",
      ],
      [
        "বীজে দুই জননকোষের তথ্য মেশে বলে ফলের বৈশিষ্ট্য আলাদা হতে পারে।",
        "A seed combines genetic contributions, so its fruit traits can differ.",
      ],
    ],
    terms: [
      { name: ["পরাগধানী", "Anther"], clue: ["পরাগরেণু তৈরি হয়", "Pollen is produced here"] },
      { name: ["গর্ভমুণ্ড", "Stigma"], clue: ["পরাগরেণু গ্রহণ করে", "Receives pollen"] },
      {
        name: ["ডিম্বক", "Ovule"],
        clue: ["নিষেকের পর বীজ হয়", "Develops into a seed after fertilisation"],
      },
      { name: ["ডিম্বাশয়", "Ovary"], clue: ["সাধারণত ফলে পরিণত হয়", "Usually becomes the fruit"] },
    ],
  },
  "5": {
    intro: [
      ["দেহে খবর যায় কোন পথে?", "How does a message travel?"],
      [
        "স্কুলের ঘণ্টা শুনে ব্যাগ গোছানোর সময় কান শব্দ গ্রহণ করে, সংবেদী স্নায়ু মস্তিষ্কে খবর দেয়। সিদ্ধান্তের পর মোটর স্নায়ু পেশিতে সংকেত পাঠায়। একটি নিউরনে সাধারণত ডেনড্রাইট সংকেত নেয় আর অ্যাক্সন কোষদেহ থেকে দূরে সংকেত বহন করে।",
        "When the bell rings, sensory nerves carry information from the ear to the brain. After a decision, motor nerves activate the muscles that pack your bag. Within a neuron, dendrites usually receive signals and the axon carries them away from the cell body.",
      ],
    ],
    extension: [
      ["রক্ত ছেঁকে দরকারি পানি কেন ফেরত নেয়?", "Why recover water after filtering blood?"],
      [
        "যকৃতে অতিরিক্ত অ্যামিনো অ্যাসিড ভাঙলে ইউরিয়া তৈরি হয়। রক্ত তা বৃক্কে আনে। বৃক্কের নেফ্রনে পরিস্রুত তরল থেকে প্রয়োজনীয় পানি ও গ্লুকোজ আবার রক্তে ফিরে যায়। অবশিষ্ট বর্জ্য ও অতিরিক্ত পানি মূত্র হয়। অপাচ্য খাবার বের হওয়া আলাদা প্রক্রিয়া।",
        "The liver forms urea when excess amino acids are broken down. Blood carries it to the kidneys. Nephrons filter fluid and reclaim useful water and glucose. Remaining waste and excess water form urine. Passing undigested food is a separate process.",
      ],
    ],
    example: [
      [
        "সাইকেল চালানোর সময় ভারসাম্য রাখা আর হঠাৎ চোখের পাতা বন্ধ হওয়া তুলনা করো।",
        "Compare balancing a bicycle with blinking at a sudden threat.",
      ],
      [
        "ভারসাম্যে লঘুমস্তিষ্ক বিভিন্ন পেশির কাজ মেলায়। বিপদে চোখের পাতা দ্রুত বন্ধ হওয়া সুরক্ষামূলক প্রতিবর্ত। সব প্রতিবর্ত সুষুম্নাকাণ্ড দিয়ে হয় না।",
        "The cerebellum coordinates muscles for balance. A rapid protective blink is a reflex. Not all reflexes pass through the spinal cord.",
      ],
    ],
    recall: [
      ["কাণ্ডের দুই পাশে অসম বৃদ্ধি কেন হয়?", "Why do the sides of a shoot grow unequally?"],
      ["হাত সরানোর প্রতিবর্ত পথটি তীর দিয়ে আঁকো।", "Draw the withdrawal reflex with arrows."],
      [
        "লঘুমস্তিষ্ক ও বৃক্কের কাজ আলাদা করে লেখো।",
        "Distinguish the jobs of the cerebellum and kidneys.",
      ],
    ],
    problem: [
      "কেউ বলল মূত্রথলি রক্ত ছেঁকে মূত্র বানায়। অঙ্গগুলোর কাজ ও পথ দিয়ে কথাটি যাচাই করো।",
      "A classmate says the bladder filters blood. Check the claim by tracing urine.",
    ],
    points: [
      [
        "রক্ত পরিস্রাবণ ও মূত্র তৈরি হয় বৃক্কের নেফ্রনে।",
        "Kidney nephrons filter blood and produce urine.",
      ],
      ["মূত্রনালি বা ইউরেটার দিয়ে তা মূত্রথলিতে পৌঁছায়।", "The ureters carry it to the bladder."],
      [
        "থলি সাময়িকভাবে জমা রাখে। মূত্রনিষ্কাশন পথ বা ইউরেথ্রা দিয়ে তা বের হয়।",
        "The bladder stores it temporarily. Urine leaves through the urethra.",
      ],
    ],
    terms: [
      {
        name: ["ডেনড্রাইট", "Dendrite"],
        clue: ["সাধারণত নিউরনে সংকেত গ্রহণ করে", "Usually receives a neuronal signal"],
      },
      {
        name: ["অ্যাক্সন", "Axon"],
        clue: ["কোষদেহ থেকে দূরে সংকেত পাঠায়", "Carries signals away from the cell body"],
      },
      {
        name: ["নেফ্রন", "Nephron"],
        clue: ["বৃক্কের গঠন ও কাজের একক", "Structural and functional unit of the kidney"],
      },
      {
        name: ["অক্সিন", "Auxin"],
        clue: ["কাণ্ডের অসম বৃদ্ধিতে যুক্ত হরমোন", "Hormone involved in unequal shoot growth"],
      },
    ],
  },
  "6": {
    intro: [
      ["পরমাণুর পরিচয় কোন সংখ্যায়?", "Which number identifies an atom?"],
      [
        "একই মৌলের পরমাণুতে প্রোটন সংখ্যা নির্দিষ্ট। কেন্দ্রের প্রোটন সংখ্যা বদলালে মৌল বদলায়। নিউট্রন বদলালে ভরসংখ্যা বদলায়। ইলেকট্রন হারালে ধনাত্মক আধান বেশি থাকে, তাই ধনায়ন হয়। ইলেকট্রন নিলে ঋণায়ন হয়।",
        "Each element has a fixed proton count. Change that and the element changes. A neutron changes the mass number. Losing electrons leaves excess positive charge, forming a cation. Gaining electrons forms an anion.",
      ],
    ],
    extension: [
      ["শেষ খোলকের হিসাব", "Reading the outer shell"],
      [
        "প্রথম ১৮টি মৌলের সহজ মডেলে প্রথম খোলকে সর্বোচ্চ ২টি, দ্বিতীয়তে ৮টি ইলেকট্রন বসিয়ে বাকিগুলো তৃতীয়তে রাখো। ক্লোরিনের ১৭টি ইলেকট্রন তাই ২, ৮, ৭। একটি গ্রহণ করলে বাইরের খোলক পূর্ণ হয়। কেন্দ্রের ১৭টি প্রোটন একই থাকে।",
        "For the first 18 elements, put up to two electrons in the first shell, eight in the second and the remainder in the third. Chlorine has 2, 8, 7. Gaining one fills its outer shell while its seventeen protons remain unchanged.",
      ],
    ],
    example: [
      [
        "ভরসংখ্যা ২৩, পারমাণবিক সংখ্যা ১১। ইলেকট্রন ১০টি হলে কী জানবে?",
        "Mass number 23, atomic number 11 and ten electrons. What can you infer?",
      ],
      [
        "প্রোটন ১১টি। নিউট্রন ২৩ − ১১ = ১২টি। আধান ১১ − ১০ = +১। এটি Na⁺, নিরপেক্ষ সোডিয়াম হলে ১১টি ইলেকট্রন থাকত।",
        "There are 11 protons and 23 − 11 = 12 neutrons. Charge is 11 − 10 = +1. This is Na⁺. Neutral sodium would have eleven electrons.",
      ],
    ],
    recall: [
      ["Z আর A কী গুনে পাওয়া যায়?", "What is counted in Z and A?"],
      ["কার্বন ১২ ও ১৩ কেন একই মৌল?", "Why are carbon-12 and carbon-13 the same element?"],
      ["সোডিয়াম কীভাবে এক ধনাত্মক আধান পায়?", "How does sodium acquire a single positive charge?"],
    ],
    problem: [
      "X ও Y দুটিরই ৮টি প্রোটন। নিউট্রন যথাক্রমে ৮ ও ১০টি। X দুটি ইলেকট্রন নিলে কী কী বদলাবে?",
      "X and Y each have eight protons and respectively eight and ten neutrons. Compare them and let neutral X gain two electrons.",
    ],
    points: [
      ["ভরসংখ্যা X-এর ১৬ আর Y-এর ১৮।", "Mass numbers are 16 for X and 18 for Y."],
      ["Z একই বলে তারা অক্সিজেনের দুটি আইসোটোপ।", "Equal Z identifies two isotopes of oxygen."],
      [
        "X-এর ১০টি ইলেকট্রন হলে আধান −২। Z ও A অপরিবর্তিত।",
        "X now has ten electrons and charge −2. Z and A stay fixed.",
      ],
    ],
    terms: [
      { name: ["প্রোটন", "Proton"], clue: ["কেন্দ্রে ধনাত্মক কণা", "Positive nuclear particle"] },
      { name: ["নিউট্রন", "Neutron"], clue: ["কেন্দ্রে আধানহীন কণা", "Uncharged nuclear particle"] },
      {
        name: ["ইলেকট্রন", "Electron"],
        clue: ["কেন্দ্রের বাইরে ঋণাত্মক কণা", "Negative particle outside the nucleus"],
      },
      { name: ["আইসোটোপ", "Isotopes"], clue: ["একই Z কিন্তু ভিন্ন A", "Same Z with different A"] },
    ],
  },
  "7": {
    intro: [
      ["মহাকর্ষ আর অভিকর্ষ", "Gravitation and Earth’s pull"],
      [
        "দুটি বস্তুর পারস্পরিক আকর্ষণ মহাকর্ষ। পৃথিবী কোনো বস্তুকে নিজের কেন্দ্রের দিকে যে বলে টানে তাকে পৃথিবীর অভিকর্ষ বলি। তাই পৃথিবীর দুই বিপরীত পাশে দাঁড়ানো মানুষের কাছে নিচ মানে নিজ নিজ অবস্থান থেকে কেন্দ্রের দিক।",
        "Gravitation is the attraction between masses. Earth's gravitational pull points towards its centre. People on opposite sides of Earth each call the direction towards the centre down.",
      ],
    ],
    extension: [
      ["দূরত্ব আর ভর একসঙ্গে বদলালে", "When both distance and mass change"],
      [
        "F = Gm₁m₂/r² সূত্রে r হলো দুই গোলকের কেন্দ্রের দূরত্ব। ভরের গুণফল লবের অংশ, দূরত্বের বর্গ হরে। পরিবর্তনের পর প্রতিটি গুণক আলাদা করে লিখলে বড় সংখ্যা বা G-এর মান বসাতে হয় না।",
        "In F = Gm₁m₂/r², r is the centre separation of two spheres. The product of masses is on top and squared distance below. Compare factors separately to avoid substituting large numbers or the value of G.",
      ],
    ],
    example: [
      [
        "একটি ভর তিন গুণ আর দূরত্ব দুই গুণ হলো। নতুন বল কত?",
        "Triple one mass and double the separation. What happens?",
      ],
      [
        "ভর বলকে ৩ গুণ করে। দূরত্বের জন্য ভাগ হবে ২² = ৪ দিয়ে। নতুন বল ৩F/৪। আগে ২০ N হলে এখন ১৫ N।",
        "Mass multiplies force by 3. Distance divides it by 2² = 4. New force is 3F/4. An initial 20 N becomes 15 N.",
      ],
    ],
    recall: [
      [
        "ভর স্থির রেখে দূরত্ব দ্বিগুণ হলে আকর্ষণ কত হয়?",
        "How does doubling separation affect force at fixed masses?",
      ],
      [
        "৫ কেজির ব্যাগের পৃথিবীতে ওজন নির্ণয় করো। চাঁদে কী বদলায়?",
        "Find the Earth weight of a 5 kg bag. What changes on the Moon?",
      ],
      ["একই কাগজ গোল করলে দ্রুত পড়ে কেন?", "Why can crumpling paper make it fall faster?"],
    ],
    problem: [
      "একটি বাক্সের ওজন পৃথিবীতে ৯৮ N। g যথাক্রমে ৯.৮ ও ১.৬ N প্রতি kg ধরে চাঁদে তার ভর ও ওজন নির্ণয় করো।",
      "A box weighs 98 N on Earth. Use 9.8 and 1.6 N per kg for Earth and Moon to find its lunar mass and weight.",
    ],
    points: [
      ["ভর = ৯৮ ÷ ৯.৮ = ১০ kg।", "Mass = 98 ÷ 9.8 = 10 kg."],
      ["স্থান বদলালেও ভর ১০ kg থাকবে।", "Mass remains 10 kg after the move."],
      ["চাঁদে ওজন = ১০ × ১.৬ = ১৬ N।", "Lunar weight = 10 × 1.6 = 16 N."],
    ],
    terms: [
      { name: ["ভর", "Mass"], clue: ["কিলোগ্রামে মাপা রাশি", "Quantity measured in kilograms"] },
      {
        name: ["ওজন", "Weight"],
        clue: ["বস্তুর ওপর মহাকর্ষীয় বল", "Gravitational force on an object"],
      },
      {
        name: ["অভিকর্ষজ ত্বরণ", "Gravitational acceleration"],
        clue: ["W = mg সূত্রের g", "The g in W = mg"],
      },
      {
        name: ["বায়ুর বাধা", "Air resistance"],
        clue: ["পড়ন্ত কাগজের গতির বিপরীতে বায়ুর বল", "Force of air opposing falling paper"],
      },
    ],
  },
  "8": {
    intro: [
      ["বিক্রিয়ায় পরমাণু কোথায় যায়?", "Where do atoms go in a reaction?"],
      [
        "রাসায়নিক বিক্রিয়ায় বিক্রিয়কের পরমাণুগুলো নতুনভাবে যুক্ত হয়ে উৎপাদ তৈরি করে। বন্ধ পাত্রে গ্যাস তৈরি হলেও তা বেরোতে পারে না, তাই মোট ভর একই থাকে। খোলা পাত্রে গ্যাস বেরিয়ে গেলে পাত্রসহ মাপা ভর কমতে পারে।",
        "In a reaction, atoms in reactants rearrange into products. Gas cannot escape a sealed vessel, so total mass stays constant. If gas leaves an open vessel, the measured mass of the vessel and contents can fall.",
      ],
    ],
    extension: [
      ["একই বিক্রিয়ার দুই পরিচয়", "Two ways to describe a reaction"],
      [
        "কার্বন অক্সিজেনে পুড়ে কার্বন ডাইঅক্সাইড তৈরি করলে দুটি পদার্থ থেকে একটি উৎপাদ হয়। তাই এটি সংযোজন। তাপও বের হয়, তাই এটি তাপোৎপাদী। একবার পদার্থের সংখ্যা আরেকবার শক্তি কোন দিকে যাচ্ছে তা দেখো।",
        "Carbon burning in oxygen to form carbon dioxide combines two reactants into one product. It is also exothermic because heat leaves the system. One label describes the reaction pattern and the other describes energy transfer.",
      ],
    ],
    example: [
      ["Fe + O₂ → Fe₂O₃ সমতা করো।", "Balance Fe + O₂ → Fe₂O₃."],
      [
        "অক্সিজেনের ২ আর ৩-এর লসাগু ৬। বামে ৩O₂, ডানে ২Fe₂O₃ নাও। ডানে লোহা ৪টি। তাই ৪Fe + ৩O₂ → ২Fe₂O₃।",
        "The smallest common multiple of 2 and 3 is 6. Use 3O₂ and 2Fe₂O₃. The right now has four iron atoms, giving 4Fe + 3O₂ → 2Fe₂O₃.",
      ],
    ],
    recall: [
      [
        "বুদবুদ দেখাই কেন বিক্রিয়ার যথেষ্ট প্রমাণ নয়?",
        "Why are bubbles insufficient evidence of reaction?",
      ],
      [
        "2H₂O-তে কয়টি পরমাণু? নিচের সংখ্যা বদলানো যায় না কেন?",
        "Count atoms in 2H₂O. Why leave subscripts unchanged?",
      ],
      ["সংযোজন ও বিয়োজনের পার্থক্য কী?", "How do combination and decomposition differ?"],
    ],
    problem: [
      "তাপে ১০ গ্রাম CaCO₃ থেকে ৫.৬ গ্রাম CaO ও CO₂ তৈরি হলো। বিক্রিয়ার ধরন ও গ্যাসের ভর নির্ণয় করো।",
      "Heating 10 g of CaCO₃ gives 5.6 g of CaO and CO₂. Classify the reaction and find the gas mass.",
    ],
    points: [
      ["CaCO₃ → CaO + CO₂।", "CaCO₃ → CaO + CO₂."],
      [
        "একটি বিক্রিয়ক থেকে দুটি উৎপাদ, তাই বিয়োজন।",
        "One reactant gives two products, so this is decomposition.",
      ],
      [
        "ভরের সংরক্ষণ থেকে CO₂ = ১০ − ৫.৬ = ৪.৪ গ্রাম।",
        "By conservation of mass, CO₂ = 10 − 5.6 = 4.4 g.",
      ],
    ],
    terms: [
      {
        name: ["সংযোজন", "Combination"],
        clue: ["একাধিক বিক্রিয়ক থেকে একটি উৎপাদ", "Several reactants form one product"],
      },
      {
        name: ["বিয়োজন", "Decomposition"],
        clue: ["একটি বিক্রিয়ক ভেঙে একাধিক উৎপাদ", "One reactant splits into several products"],
      },
      {
        name: ["সহগ", "Coefficient"],
        clue: ["সংকেতের সামনে পুরো সংকেতের গুণক", "Multiplier before an entire formula"],
      },
      {
        name: ["তাপোৎপাদী", "Exothermic"],
        clue: ["পরিবেশে তাপ ছাড়ে", "Releases heat to surroundings"],
      },
    ],
  },
  "9": {
    intro: [
      ["প্রবাহ আর বিভব পার্থক্য", "Current and voltage"],
      [
        "তারের একটি প্রস্থচ্ছেদ দিয়ে প্রতি সেকেন্ডে যত আধান যায়, তা দিয়ে প্রবাহ মাপি। I = Q/t। প্রতি কুলম্ব আধানের জন্য শক্তির পরিবর্তন বোঝায় বিভব পার্থক্য। সুইচ খোলা থাকলেও ব্যাটারির দুই প্রান্তে বিভব পার্থক্য থাকতে পারে।",
        "Current is charge crossing a section of wire per second, I = Q/t. Voltage describes energy change per coulomb. A battery can maintain a voltage between its terminals even with an open switch.",
      ],
    ],
    extension: [
      ["রোধ যোগ করার দুই নিয়ম", "Two ways to combine resistors"],
      [
        "সিরিজে একই প্রবাহকে প্রতিটি রোধ পার হতে হয়, তাই R = R₁ + R₂। সমান্তরালে প্রবাহ ভাগ হতে পারে। তখন 1/R = 1/R₁ + 1/R₂। অতিরিক্ত পথ খুললে তুল্য রোধ সবচেয়ে ছোট শাখার রোধের চেয়েও কম হয়।",
        "In series the same current passes through each resistor, so R = R₁ + R₂. Parallel branches share current, so 1/R = 1/R₁ + 1/R₂. An extra path lowers equivalent resistance below the smallest branch resistance.",
      ],
    ],
    example: [
      [
        "৬ V উৎসে ২ Ω ও ৪ Ω সিরিজে আছে। দুই রোধে বিভব পার্থক্য কত?",
        "A 6 V source supplies 2 Ω and 4 Ω in series. Find each voltage.",
      ],
      [
        "মোট রোধ ৬ Ω, তাই প্রবাহ ৬ ÷ ৬ = ১ A। V = IR থেকে বিভব পার্থক্য ২ V ও ৪ V। যোগ করে উৎসের ৬ V পাওয়া গেল।",
        "Total resistance is 6 Ω and current is 6 ÷ 6 = 1 A. V = IR gives 2 V and 4 V. Their sum checks against the 6 V source.",
      ],
    ],
    recall: [
      ["সুইচ খোলা অবস্থায় কোন রাশি থাকতে পারে?", "What can remain when a switch is open?"],
      [
        "স্থির তাপমাত্রায় রোধ দ্বিগুণ করলে একই ভোল্টেজে প্রবাহ কী হয়?",
        "At fixed temperature and voltage, what does doubling resistance do to current?",
      ],
      ["অ্যামিটার আর ভোল্টমিটার কীভাবে যুক্ত হয়?", "How do you connect each meter?"],
    ],
    problem: [
      "১২ V উৎসে ৬ Ω ও ৩ Ω সমান্তরালে। দুই শাখার প্রবাহ, মোট প্রবাহ ও তুল্য রোধ বের করো।",
      "Connect 6 Ω and 3 Ω in parallel across 12 V. Find branch currents, total current and equivalent resistance.",
    ],
    points: [
      [
        "দুই শাখায় ১২ V। প্রবাহ ১২ ÷ ৬ = ২ A এবং ১২ ÷ ৩ = ৪ A।",
        "Both branches get 12 V, giving 12 ÷ 6 = 2 A and 12 ÷ 3 = 4 A.",
      ],
      ["মোট প্রবাহ ২ + ৪ = ৬ A।", "Total current = 2 + 4 = 6 A."],
      [
        "তুল্য রোধ ১২ ÷ ৬ = ২ Ω, যা ৩ Ω থেকেও কম।",
        "Equivalent resistance = 12 ÷ 6 = 2 Ω, below 3 Ω.",
      ],
    ],
    terms: [
      { name: ["অ্যামিটার", "Ammeter"], clue: ["শাখার প্রবাহ মাপে", "Measures branch current"] },
      {
        name: ["ভোল্টমিটার", "Voltmeter"],
        clue: ["দুই বিন্দুর বিভব পার্থক্য মাপে", "Measures potential difference between points"],
      },
      { name: ["ওহম", "Ohm"], clue: ["রোধের একক", "Unit of resistance"] },
      { name: ["কুলম্ব", "Coulomb"], clue: ["আধানের একক", "Unit of charge"] },
    ],
  },
  "10": {
    intro: [
      ["দ্রবণে কী বদলায়?", "What changes in solution?"],
      [
        "পানিতে অম্ল হাইড্রোজেন আয়নের ঘনত্ব বাড়ায়। ক্ষার হাইড্রক্সাইড আয়নের ঘনত্ব বাড়ায়। সাধারণ তাপমাত্রায় pH ৭ হলে দ্রবণ নিরপেক্ষ, ৭-এর কমে অম্লীয় ও বেশি হলে ক্ষারীয়। লিটমাস দিয়ে ধরন বোঝা যায়, সঠিক pH পাওয়া যায় না।",
        "An acid increases hydrogen ion concentration in water. An alkali increases hydroxide ion concentration. Around room temperature pH 7 is neutral, below 7 acidic and above 7 basic. Litmus indicates a category, not an exact pH.",
      ],
    ],
    extension: [
      ["প্রশমনের পর কী থাকে?", "What remains after neutralisation?"],
      [
        "HCl আর NaOH-এর বিক্রিয়ায় H⁺ ও OH⁻ মিলে পানি হয়। Na⁺ ও Cl⁻ দ্রবণে থাকে। সমান আয়তন নিলেই সমান সংখ্যক আয়ন আসবে এমন নয়। কোন দ্রবণ কত ঘন সেটাও জানতে হয়।",
        "When HCl reacts with NaOH, H⁺ and OH⁻ form water. Na⁺ and Cl⁻ remain in solution. Equal volumes need not supply equal numbers of reactive ions. Concentrations matter too.",
      ],
    ],
    example: [
      [
        "দুটি নমুনায় নীল লিটমাস নীলই রইল। কীভাবে আলাদা করবে?",
        "Two samples leave blue litmus blue. How could you distinguish them?",
      ],
      [
        "লাল লিটমাসের ফল দেখো। যা লালকে নীল করে তা ক্ষারীয়। সরল লিটমাস মডেলে দুটিরই রং অপরিবর্তিত থাকলে নিরপেক্ষ ধরা হয়।",
        "Check red litmus. Turning it blue indicates a basic solution. In the simple litmus model, neither colour changing suggests neutrality.",
      ],
    ],
    recall: [
      ["দুই রঙের লিটমাস কেন কাজে লাগে?", "Why use both litmus colours?"],
      ["সব ক্ষারক কি ক্ষার? উদাহরণ দাও।", "Are all bases alkalis? Give examples."],
      ["প্রশমনের পরও অম্ল থাকতে পারে কেন?", "Why might acid remain after neutralisation?"],
    ],
    problem: [
      "একটি মডেলে ৮টি H⁺ ও ৫টি OH⁻ আছে। কতটি পানির অণু তৈরি হবে? অবশিষ্ট আয়ন ও দ্রবণের ধরন লেখো।",
      "A model starts with eight H⁺ and five OH⁻ ions. Find the water molecules formed, excess ions and solution type.",
    ],
    points: [
      ["একটি H⁺ ও একটি OH⁻ মিলে একটি H₂O হয়।", "One H⁺ pairs with one OH⁻ to make H₂O."],
      ["৫টি জোড়া থেকে ৫টি পানির অণু হবে।", "Five pairs form five water molecules."],
      [
        "৩টি H⁺ অতিরিক্ত থাকবে। দ্রবণ অম্লীয় হবে।",
        "Three excess H⁺ remain, making the solution acidic.",
      ],
    ],
    terms: [
      { name: ["অম্লীয়", "Acidic"], clue: ["সাধারণ তাপমাত্রায় pH ৪", "pH 4 at room temperature"] },
      { name: ["নিরপেক্ষ", "Neutral"], clue: ["সাধারণ তাপমাত্রায় pH ৭", "pH 7 at room temperature"] },
      { name: ["ক্ষারীয়", "Basic"], clue: ["লাল লিটমাস নীল হয়", "Red litmus turns blue"] },
      {
        name: ["প্রশমন", "Neutralisation"],
        clue: [
          "অম্ল ও ক্ষারকের বিক্রিয়ায় লবণ ও পানি তৈরি",
          "Acid and base react to form salt and water",
        ],
      },
    ],
  },
  "11": {
    intro: [
      ["পানির তলা কাছে দেখায় কেন?", "Why does a pool look shallower?"],
      [
        "তলা থেকে আলো পানির বাইরে আসার সময় তির্যক রশ্মি অভিলম্ব থেকে দূরে বাঁকে। চোখে আসা রশ্মিগুলোকে পেছনের দিকে সোজা বাড়ালে তারা তলার একটু ওপরে মিলছে বলে মনে হয়। তাই প্রকৃত গভীরতার চেয়ে আপাত গভীরতা কম লাগে।",
        "Oblique rays from the bottom bend away from the normal as they emerge into air. Extend the rays reaching the eye backwards in straight lines. They appear to meet above the bottom, making the apparent depth smaller.",
      ],
    ],
    extension: [
      ["প্রতিফলন আর প্রতিসরণ কীভাবে আঁকবে?", "How do we draw reflection and refraction?"],
      [
        "দুই মাধ্যমের সীমানা এঁকে আপতন বিন্দুতে লম্ব আঁকো। প্রতিফলিত রশ্মি প্রথম মাধ্যমেই থাকে এবং অভিলম্বের সঙ্গে আপতন কোণের সমান কোণ করে। প্রতিসরিত রশ্মি অন্য মাধ্যমে যায়। একই আপতিত রশ্মি থেকে দুটোই হতে পারে।",
        "Draw the boundary and a perpendicular at the point of incidence. The reflected ray stays in the first medium at an angle equal to the incidence angle measured from the normal. A refracted ray enters the second medium. Both can occur together.",
      ],
    ],
    example: [
      [
        "আলোর রশ্মি আয়নার সঙ্গে ২৫° কোণ করে। প্রতিফলন কোণ কত?",
        "A ray makes 25° with a mirror surface. Find the reflection angle.",
      ],
      [
        "আয়না ও অভিলম্বে ৯০°। তাই আপতন কোণ ৯০° − ২৫° = ৬৫°। প্রতিফলন কোণও ৬৫°।",
        "The normal is 90° to the mirror. Incidence is 90° − 25° = 65°. Reflection is also 65°.",
      ],
    ],
    recall: [
      [
        "বাতাস থেকে কাচে সোজা আর তির্যকভাবে আলো গেলে পার্থক্য কী?",
        "Compare normal and oblique entry into glass from air.",
      ],
      ["পূর্ণ অভ্যন্তরীণ প্রতিফলনের দুটি শর্ত কী?", "Give both conditions for total internal reflection."],
      [
        "চোখের কোন অংশ আলো নিয়ন্ত্রণ করে আর কোথায় প্রতিবিম্ব হয়?",
        "What controls incoming light and where does the image form?",
      ],
    ],
    problem: [
      "কাচ থেকে বাতাসে সংকট কোণ ৪২°। আপতন কোণ ৩৫°, ৪২° ও ৫০° হলে রশ্মির পথ লেখো।",
      "The critical angle from glass to air is 42°. Describe rays at 35°, 42° and 50°.",
    ],
    points: [
      [
        "৩৫° সংকট কোণের কম। আলো বাতাসে অভিলম্ব থেকে দূরে বাঁকে।",
        "At 35° light refracts into air away from the normal.",
      ],
      [
        "৪২° হলে প্রতিসরণ কোণ ৯০°, রশ্মি সীমানা বরাবর যায়।",
        "At 42° the refracted ray runs along the boundary at 90°.",
      ],
      ["৫০° সংকট কোণের বেশি। পূর্ণ অভ্যন্তরীণ প্রতিফলন হয়।", "At 50° total internal reflection occurs."],
    ],
    terms: [
      {
        name: ["অভিলম্ব", "Normal"],
        clue: ["আপতন বিন্দুতে তলের লম্ব", "Perpendicular at the incidence point"],
      },
      {
        name: ["সংকট কোণ", "Critical angle"],
        clue: ["যে আপতন কোণে প্রতিসরণ কোণ ৯০°", "Incidence angle producing refraction at 90°"],
      },
      {
        name: ["রেটিনা", "Retina"],
        clue: ["চোখে প্রতিবিম্ব গ্রহণ করে", "Receives the image in the eye"],
      },
      { name: ["আইরিস", "Iris"], clue: ["চোখের মণির আকার নিয়ন্ত্রণ করে", "Controls pupil size"] },
    ],
  },
  "12": {
    intro: [
      ["দিন, মাস আর বছরের পেছনে কী আছে?", "What lies behind days, months and years?"],
      [
        "পৃথিবী নিজ অক্ষে আবর্তন করে বলে এক জায়গায় পর্যায়ক্রমে দিন আর রাত হয়। সূর্যকে একবার প্রদক্ষিণ করতে প্রায় এক বছর লাগে। চাঁদের সূর্যালোকিত অংশের কতটা পৃথিবী থেকে দেখি তা বদলায় বলে কলা বদলায়। এক অমাবস্যা থেকে পরেরটি প্রায় সাড়ে ২৯ দিন।",
        "Earth spins on its axis, alternating day and night. One orbit around the Sun takes about a year. Moon phases change as we see different fractions of its sunlit half. About 29.5 days separate successive new moons.",
      ],
    ],
    extension: [
      ["আকাশে একই জায়গায় উপগ্রহ থাকে কীভাবে?", "How can a satellite look stationary?"],
      [
        "পৃথিবীর বিষুবরেখার ওপরে বৃত্তাকার কক্ষপথে কোনো উপগ্রহ যদি পৃথিবীর ঘূর্ণনের দিকেই একই সময়ে এক পাক ঘোরে, ভূমি থেকে তাকে স্থির মনে হয়। ফলে নির্দিষ্ট দিকে অ্যান্টেনা রেখেও তার সংকেত পাওয়া যায়।",
        "A satellite in a circular orbit above the equator can travel in the same direction and with the same period as Earth's rotation. It appears fixed from the ground, letting an antenna point in one direction.",
      ],
    ],
    example: [
      [
        "আকাশে অর্ধচন্দ্র দেখলে কি পৃথিবীর ছায়া চাঁদের অর্ধেক ঢাকে?",
        "Does Earth's shadow cover half the Moon at first quarter?",
      ],
      [
        "একটি বলের অর্ধেক আলোয় রাখো। পাশ থেকে দেখলে আলোকিত অংশের একাংশ দেখা যায়। চাঁদের কলাও এমন। পৃথিবীর ছায়া পড়লে ঘটে চন্দ্রগ্রহণ।",
        "Light one half of a ball. Seen from the side, only part of that lit half faces you. Moon phases work similarly. Earth's shadow causes a lunar eclipse.",
      ],
    ],
    recall: [
      ["পৃথিবী থেকে মহাবিশ্ব পর্যন্ত ঠিকানাটি সাজাও।", "Order our address from Earth to the Universe."],
      [
        "মহাকর্ষ থাকা সত্ত্বেও উপগ্রহ মাটিতে পড়ে না কেন?",
        "Why does an orbiting satellite keep missing Earth?",
      ],
      ["প্রাকৃতিক ও কৃত্রিম উপগ্রহের উদাহরণ ও ব্যবহার লেখো।", "Give satellite examples and uses."],
    ],
    problem: [
      "একটি দ্বীপে ঝড়ের মেঘ পর্যবেক্ষণ ও সতর্কবার্তা পাঠাতে হবে। উপগ্রহের দুটি আলাদা ভূমিকা দেখাও।",
      "An island needs storm monitoring and a warning broadcast. Explain two satellite roles.",
    ],
    points: [
      [
        "আবহাওয়া উপগ্রহ মেঘের ছবি ও তথ্য সংগ্রহ করে।",
        "A weather satellite collects cloud images and data.",
      ],
      [
        "বিভিন্ন সময়ের ছবিতে একই মেঘমালার অবস্থান তুলনা করে গতির ধারণা পাওয়া যায়।",
        "Comparing the cloud system at different times suggests its movement.",
      ],
      [
        "যোগাযোগ উপগ্রহ সতর্কবার্তার সংকেত দ্বীপের গ্রাহককেন্দ্রে পাঠাতে পারে।",
        "A communications satellite can relay the warning to an island receiver.",
      ],
    ],
    terms: [
      { name: ["নক্ষত্র", "Star"], clue: ["সূর্য যে ধরনের জ্যোতিষ্ক", "Type of object the Sun is"] },
      {
        name: ["গ্রহ", "Planet"],
        clue: ["সূর্যকে প্রদক্ষিণকারী পৃথিবীর পরিচয়", "Earth’s class as it orbits the Sun"],
      },
      {
        name: ["প্রাকৃতিক উপগ্রহ", "Natural satellite"],
        clue: ["পৃথিবীর চাঁদের পরিচয়", "Category of Earth’s Moon"],
      },
      { name: ["ছায়াপথ", "Galaxy"], clue: ["আকাশগঙ্গা যার উদাহরণ", "The Milky Way is one"] },
    ],
  },
  "13": {
    intro: [
      ["একই শক্তি পেলেই কি পুষ্টি সমান?", "Does equal energy mean equal nutrition?"],
      [
        "শর্করা ও আমিষ প্রতি গ্রামে প্রায় ৪ কিলোক্যালরি আর চর্বি প্রায় ৯ কিলোক্যালরি শক্তি দেয়। কিন্তু আমিষের অ্যামিনো অ্যাসিড দেহের বৃদ্ধি ও ক্ষয়পূরণেও লাগে। তাই শুধু শক্তির হিসাব মিলিয়ে ভাত দিয়ে ডালের সব কাজ পূরণ করা যায় না।",
        "Carbohydrate and protein each supply about 4 kcal per gram and fat about 9. Amino acids from protein also support growth and repair. Matching calories with rice alone cannot replace everything lentils contribute.",
      ],
    ],
    extension: [
      ["ভিটামিন আর খনিজের কাজ", "Roles of vitamins and minerals"],
      [
        "ভিটামিন ডি ক্যালসিয়াম শোষণে সাহায্য করে। তাই হাড়ের গঠনে দুটিরই ভূমিকা আছে। আয়োডিন থাইরয়েড হরমোন তৈরিতে লাগে। এসব উপাদান অল্প লাগে এবং সরাসরি শক্তি দেয় না, কিন্তু দেহের স্বাভাবিক কাজের জন্য প্রয়োজন।",
        "Vitamin D supports calcium absorption, so both matter for bones. Iodine is needed to make thyroid hormones. These nutrients are required in small amounts and supply no calories directly, yet body processes depend on them.",
      ],
    ],
    example: [
      [
        "একটি নমুনায় ১০ গ্রাম শর্করা, ২ গ্রাম আমিষ ও ৩ গ্রাম চর্বি। মোট শক্তি কত?",
        "A sample contains 10 g carbohydrate, 2 g protein and 3 g fat. Estimate energy.",
      ],
      [
        "শর্করা ১০ × ৪ = ৪০, আমিষ ২ × ৪ = ৮ আর চর্বি ৩ × ৯ = ২৭। মোট ৭৫ কিলোক্যালরি। এখানে পুষ্টি উপাদানের ভর দেওয়া হয়েছে, পুরো খাবারের ভর নয়।",
        "Carbohydrate gives 40, protein 8 and fat 27 kcal. Total = 75 kcal. The masses refer to individual nutrients.",
      ],
    ],
    recall: [
      ["ডাল একাধিক পুষ্টি উপাদানের উৎস কেন?", "Which nutrients do lentils supply?"],
      [
        "আয়রন, ক্যালসিয়াম আর ভিটামিন এ-এর একটি করে কাজ লেখো।",
        "Give a role each for iron, calcium and vitamin A.",
      ],
      ["সুষম খাবারে বৈচিত্র্যের সঙ্গে পরিমাণ কেন দরকার?", "Why do portions matter as well as variety?"],
    ],
    problem: [
      "এক টিফিনে ২০ গ্রাম শর্করা, অন্যটিতে ১১ গ্রাম শর্করা ও ৪ গ্রাম চর্বি। শক্তি আর পুষ্টির দিক থেকে তুলনা করো।",
      "One snack contains 20 g carbohydrate. Another has 11 g carbohydrate and 4 g fat. Compare the energy and nutrients listed.",
    ],
    points: [
      ["প্রথমটির শক্তি ২০ × ৪ = ৮০ কিলোক্যালরি।", "The first supplies 20 × 4 = 80 kcal."],
      ["দ্বিতীয়টি ১১ × ৪ + ৪ × ৯ = ৮০ কিলোক্যালরি।", "The second supplies 11 × 4 + 4 × 9 = 80 kcal."],
      [
        "শক্তি সমান হলেও দ্বিতীয়টিতে চর্বি আছে। অন্য পুষ্টির তথ্য ছাড়া কোনটি বেশি সুষম বলা যায় না।",
        "Energy matches, but the second includes fat. Other nutrient data are needed to judge balance.",
      ],
    ],
    terms: [
      { name: ["আয়রন", "Iron"], clue: ["হিমোগ্লোবিন তৈরিতে লাগে", "Needed to form haemoglobin"] },
      { name: ["আয়োডিন", "Iodine"], clue: ["থাইরয়েড হরমোনের উপাদান", "Part of thyroid hormones"] },
      {
        name: ["ভিটামিন ডি", "Vitamin D"],
        clue: ["ক্যালসিয়াম শোষণে সহায়তা করে", "Supports calcium absorption"],
      },
      {
        name: ["আঁশ", "Fibre"],
        clue: ["অন্ত্রের স্বাভাবিক চলাচলে সহায়তা করে", "Supports bowel movement"],
      },
    ],
  },
  "14": {
    intro: [
      ["পুকুরকে একটি তন্ত্র বলি কেন?", "Why is a pond a system?"],
      [
        "আলো পেলে শৈবাল সালোকসংশ্লেষে খাদ্য তৈরি করে। ছোট প্রাণী শৈবাল খায়, মাছ তাদের খায়। মাছ শ্বাস নেওয়ার জন্য পানির দ্রবীভূত অক্সিজেনের ওপর নির্ভর করে। তাই পুকুরের শুধু প্রাণীদের তালিকা করলে তাদের বেঁচে থাকার পুরো গল্প পাওয়া যায় না।",
        "Algae use light to make food. Small animals eat algae and fish eat those animals. Fish also need dissolved oxygen. A list of animals alone cannot explain how the pond supports life.",
      ],
    ],
    extension: [
      ["খাদ্যজালে ফল বদলায় কেন?", "Why can a food web change the prediction?"],
      [
        "একটি সাপ ব্যাঙ ও ইঁদুর দুটিই খেতে পারে। ব্যাঙ কমলে সাপের একটি খাদ্য কমে যায়। কিন্তু ইঁদুর পর্যাপ্ত থাকলে সাপের সংখ্যা একই হারে না-ও কমতে পারে। তাই একটি শৃঙ্খল ধরে সিদ্ধান্ত দেওয়ার আগে বিকল্প খাদ্যের তীর খোঁজো।",
        "A snake may eat both frogs and mice. Fewer frogs remove one food source. If mice are plentiful, snake numbers may not fall at the same rate. Look for alternative feeding paths before predicting from a single chain.",
      ],
    ],
    example: [
      [
        "পাতা পচে মাটিতে ফিরলে শক্তিও কি গাছে ফিরে আসে?",
        "When leaves decay, does their energy return to plants?",
      ],
      [
        "বিয়োজক জৈব পদার্থ ভেঙে খনিজ উপাদান মুক্ত করে। গাছ সেগুলো শোষণ করতে পারে। প্রতিটি ধাপে কিছু শক্তি তাপ হিসেবে ছড়িয়ে যায়। নতুন খাদ্য তৈরিতে আবার আলোর শক্তি লাগে।",
        "Decomposers release mineral nutrients that plants can absorb. At each step some energy dissipates as heat. Making new food requires a fresh input of light energy.",
      ],
    ],
    recall: [
      ["পুকুরের জীব ও জড় উপাদানের সম্পর্ক লেখো।", "Relate living and non-living components in a pond."],
      [
        "খাদ্যশৃঙ্খলের তীর কী বোঝায়? একাধিক শৃঙ্খল কীভাবে জাল হয়?",
        "Explain food-chain arrows and how chains make a web.",
      ],
      [
        "বিয়োজক না থাকলে পুষ্টি চক্রের কী সমস্যা হবে?",
        "How would a lack of decomposers affect nutrient cycling?",
      ],
    ],
    problem: [
      "ধান খায় ইঁদুর ও ঘাসফড়িং। ব্যাঙ ঘাসফড়িং খায়। সাপ ব্যাঙ ও ইঁদুর খায়। দুটি পথ এঁকে ব্যাঙ কমার সম্ভাব্য ফল লেখো।",
      "Mice and grasshoppers eat rice plants. Frogs eat grasshoppers. Snakes eat frogs and mice. Draw two paths and predict a frog decline.",
    ],
    points: [
      ["ধান → ইঁদুর → সাপ।", "Rice plant → mouse → snake."],
      ["ধান → ঘাসফড়িং → ব্যাঙ → সাপ।", "Rice plant → grasshopper → frog → snake."],
      [
        "ব্যাঙ কমলে ঘাসফড়িং বাড়তে পারে। ইঁদুর থাকায় সাপের অন্য খাদ্যপথ খোলা থাকে।",
        "Grasshoppers may increase. Snakes still have a feeding path through mice.",
      ],
    ],
    terms: [
      {
        name: ["উৎপাদক", "Producer"],
        clue: ["আলো ব্যবহার করে খাদ্য তৈরি করে", "Makes food using light"],
      },
      {
        name: ["প্রাথমিক খাদক", "Primary consumer"],
        clue: ["এই জালে সরাসরি ধানগাছ খায়", "Eats rice plants directly in this web"],
      },
      {
        name: ["বিয়োজক", "Decomposer"],
        clue: ["মৃতদেহ ভেঙে খনিজ উপাদান মুক্ত করে", "Breaks down remains and releases minerals"],
      },
      {
        name: ["জড় উপাদান", "Abiotic component"],
        clue: ["আলো ও তাপমাত্রা এই দলে পড়ে", "Includes light and temperature"],
      },
    ],
  },
};
