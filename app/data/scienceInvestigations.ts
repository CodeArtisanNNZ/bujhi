type Text = [bangla: string, english: string];
type Investigation = {
  question: Text;
  steps: [title: Text, explanation: Text][];
  task: Text;
  check: Text;
  hint: Text;
  answer: Text;
  video: string;
};

export const investigations: Record<number, Investigation> = {
  1: {
    "question": [
      "বাদুড় আর চড়ুই দুটোই উড়ে। একই শ্রেণিতে রাখবে?",
      "A bat and a sparrow both fly. Would you put them in the same class?"
    ],
    "steps": [
      [
        [
          "কোন বৈশিষ্ট্য কাজে লাগে?",
          "Which clue distinguishes a group?"
        ],
        [
          "ডানা দিয়ে উড়তে পারে পোকা, পাখি আর বাদুড়। পালক শুধু পাখির থাকে। বাদুড়ের লোম আছে এবং মা শাবককে দুধ খাওয়ায়। চলার ভঙ্গির চেয়ে এই বৈশিষ্ট্যগুলো বেশি তথ্য দেয়।",
          "Insects, birds and bats can all fly. Feathers identify birds. A bat has hair and feeds its young milk. These traits distinguish the groups more reliably than movement."
        ]
      ],
      [
        [
          "বড় দল থেকে প্রজাতি",
          "From broad groups to species"
        ],
        [
          "জগৎ → পর্ব → শ্রেণি → বর্গ → গোত্র → গণ → প্রজাতি। বাঘ ও সিংহ একই গণের হলেও আলাদা প্রজাতি। দ্বিপদ নামে প্রথম শব্দ গণ, দ্বিতীয়টি প্রজাতি নির্দেশক পদ।",
          "Kingdom → phylum → class → order → family → genus → species. Tigers and lions share a genus but are different species. The first word of a scientific name is the genus and the second is the specific epithet."
        ]
      ],
      [
        [
          "অমেরুদণ্ডী প্রাণীর সূত্র",
          "Clues among invertebrates"
        ],
        [
          "কেঁচোর খণ্ডিত দেহ আছে। চিংড়ির দেহও খণ্ডিত, কিন্তু সন্ধিযুক্ত উপাঙ্গ ও বহিঃকঙ্কাল তাকে আর্থ্রোপোডা পর্বে চেনায়। তাই একটি সূত্র পাওয়ার পর দ্বিতীয়টি খোঁজো।",
          "An earthworm has segments. A prawn also has segments, but jointed appendages and an exoskeleton identify it as an arthropod. Look for a second clue before deciding."
        ]
      ]
    ],
    "task": [
      "মডেলে কেঁচো, প্রজাপতি ও রুই বেছে নাও। প্রত্যেকটির দল ও একটি শনাক্তকারী বৈশিষ্ট্য লিখে নাম ঢেকে সঙ্গীকে চেনাতে বলো।",
      "Use the model to find earthworm, butterfly and rohu. Record each group and one diagnostic trait. Hide the names and ask a partner to identify them."
    ],
    "check": [
      "ডলফিন ও হাঙর একই পানিতে থাকে। কোন তথ্য পেলে ডলফিনকে স্তন্যপায়ী বলবে?",
      "A dolphin and a shark share the sea. Which observation would identify the dolphin as a mammal?"
    ],
    "hint": [
      "পাখনার বদলে শাবকের খাবারের কথা ভাবো।",
      "Think about how the young feed."
    ],
    "answer": [
      "মা ডলফিন শাবককে দুধ খাওয়ায়। সাঁতার কাটা বা পাখনা থাকা দিয়ে এই সিদ্ধান্ত নেওয়া যায় না।",
      "The mother dolphin feeds her calf milk. Swimming and having fins cannot distinguish the two groups."
    ],
    "video": "kPAZrYq9CY4"
  },
  2: {
    "question": [
      "একটি কোষ থেকে দেহ বড় হয়, অথচ প্রতি বিভাজনে ক্রোমোজোম সংখ্যা দ্বিগুণ হয় না কেন?",
      "How can a body grow from one cell without doubling the chromosome count at each division?"
    ],
    "steps": [
      [
        [
          "বিভাজনের আগে",
          "Before division"
        ],
        [
          "কোষ বাড়ে এবং DNA অনুলিপি হয়। প্রতিটি অনুলিপিকৃত ক্রোমোজোমে দুটি বোন ক্রোমাটিড থাকে। তখনও দুটি অপত্য কোষ তৈরি হয়নি।",
          "The cell grows and copies its DNA. Each duplicated chromosome has two sister chromatids. There are still no daughter cells."
        ]
      ],
      [
        [
          "মাইটোসিসে কী আলাদা হয়?",
          "What separates in mitosis?"
        ],
        [
          "প্রোফেজে ক্রোমোজোম স্পষ্ট হয়, মেটাফেজে মাঝখানে সাজে, অ্যানাফেজে বোন ক্রোমাটিড বিপরীত মেরুতে যায়। টেলোফেজে দুটি নিউক্লিয়াস গঠিত হয়। সাইটোপ্লাজম ভাগ হলে প্রতিটি কোষ আগের সমসংখ্যক ক্রোমোজোম পায়।",
          "Chromosomes condense in prophase and line up in metaphase. Sister chromatids separate in anaphase. Two nuclei form in telophase. After the cytoplasm divides, each cell has the original chromosome count."
        ]
      ],
      [
        [
          "মিয়োসিসে জোড়া অনুসরণ করি",
          "Follow a pair through meiosis"
        ],
        [
          "একবার DNA অনুলিপির পর দুই দফা বিভাজন হয়। প্রথমবার সমসংস্থ ক্রোমোজোম, দ্বিতীয়বার বোন ক্রোমাটিড আলাদা হয়। চারটি কোষে শুরুর অর্ধেক সংখ্যক ক্রোমোজোম থাকে।",
          "DNA is copied once and the cell divides twice. Homologous chromosomes separate first, then sister chromatids. Each of the four resulting cells has half the starting count."
        ]
      ],
      [
        [
          "বৈশিষ্ট্য কীভাবে পৌঁছায়?",
          "How is a trait inherited?"
        ],
        [
          "নিউক্লিয়াসে ক্রোমোজোম থাকে। ক্রোমোজোমের DNA-র নির্দিষ্ট অংশ হলো জিন। একটি সাধারণ এক-জিন মডেলে সন্তান মা ও বাবা থেকে একটি করে অ্যালিল পায়।",
          "The nucleus contains chromosomes. A gene is a stretch of chromosomal DNA. In a simple single-gene model, offspring inherit one allele from each parent."
        ]
      ]
    ],
    "task": [
      "ল্যাবে প্রথমে মাইটোসিসের মাঝের সারি দেখো। তারপর মিয়োসিস-I ও II থামিয়ে কোন জোড়া আলাদা হচ্ছে আঁকো। শেষ ল্যাবে একই মা-বাবার জন্য কয়েকবার অ্যালিল বেছে ফল তুলনা করো।",
      "Inspect the middle row in the mitosis lab. Pause meiosis I and II and draw which partners separate. In the inheritance lab, repeat the same parent pairing and compare the offspring."
    ],
    "check": [
      "শুরুতে ৬টি ক্রোমোজোম। মাইটোসিস শেষে প্রতিটি কোষে কত? মিয়োসিস শেষে কত? নিষেক হলে কী হয়?",
      "Start with six chromosomes. How many are in each product of mitosis and of meiosis? What happens at fertilisation?"
    ],
    "hint": [
      "কোষের সংখ্যা আর প্রতি কোষের সংখ্যা আলাদা করে লেখো।",
      "Record cell number separately from chromosome count per cell."
    ],
    "answer": [
      "মাইটোসিসে ২টি কোষে ৬টি করে। মিয়োসিসে ৪টি কোষে ৩টি করে। ৩টি করে ক্রোমোজোমের দুটি জননকোষ মিললে জাইগোটে আবার ৬টি হয়।",
      "Mitosis gives two cells with six each. Meiosis gives four with three each. Fusion of two gametes carrying three each restores six in the zygote."
    ],
    "video": "fWZpFUyTGNo"
  },
};
