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
  3: {
    "question": [
      "স্থির পানিতে রং সমান হয়ে গেলে কি কণাগুলো থামে?",
      "When dye looks evenly spread in still water, do its particles stop?"
    ],
    "steps": [
      [
        [
          "ব্যাপনে দুটি দৃশ্য",
          "Two snapshots of diffusion"
        ],
        [
          "শুরুতে এক কোণে বেশি রং। কণা এলোমেলোভাবে সব দিকে চলে, তাই শুরুতে বেশি কণা রঙিন অঞ্চল ছেড়ে যায়। পরে দুই দিকের চলাচল চললেও নিট পরিবর্তন প্রায় শূন্য।",
          "Dye starts crowded in one corner. Random motion in all directions initially carries more particles out of the crowded region than into it. Once evenly spread, crossings continue with nearly zero net change."
        ]
      ],
      [
        [
          "পর্দা পেরোয় কে?",
          "What crosses the membrane?"
        ],
        [
          "সমান শুরুর চাপে এমন পর্দা ভাবো যা পানি যেতে দেয়, চিনি আটকে রাখে। দুই দিকেই পানি যায়। পাতলা দ্রবণ থেকে ঘন দ্রবণে নিট পানি যায়। এটিই অভিস্রবণ।",
          "At equal starting pressure, imagine a membrane permeable to water but not sugar. Water crosses both ways, with net movement from dilute to concentrated solution. This is osmosis."
        ]
      ],
      [
        [
          "মূল থেকে পাতা",
          "From root to leaf"
        ],
        [
          "মাটি থেকে পানি মূলরোমে ঢোকে। জাইলেম পানি ও দ্রবীভূত খনিজ পাতায় বহন করে। খনিজ আয়ন গ্রহণ আর পানির অভিস্রবণ আলাদা প্রক্রিয়া।",
          "Water enters root hairs from soil. Xylem carries water and dissolved minerals towards leaves. Mineral ion uptake and water movement by osmosis are distinct processes."
        ]
      ],
      [
        [
          "পাতা থেকে বাতাস",
          "From leaf to air"
        ],
        [
          "পাতার ভেতরে পানি বাষ্প হয় ও প্রধানত পত্ররন্ধ্র দিয়ে বের হয়। এই প্রস্বেদন জাইলেমে পানির স্তম্ভকে টেনে তুলতে সাহায্য করে।",
          "Water evaporates inside the leaf and vapour exits mainly through stomata. This loss helps pull a column of water upwards through xylem."
        ]
      ]
    ],
    "task": [
      "ব্যাপন ল্যাবে একই শুরুর ঘনত্ব রেখে দুই তাপমাত্রায় সমান সময় দেখো। রঙের বিস্তার তুলনা করো। এরপর অধ্যায়ের অভিস্রবণ মডেলে শুধু যে পদার্থটি পর্দা পেরোয় তার তীর আঁকো।",
      "Keep starting concentration fixed in the diffusion lab. Compare the spread after equal times at two temperatures. In the chapter’s osmosis model, draw arrows for the substance that can cross."
    ],
    "check": [
      "কিশমিশ বিশুদ্ধ পানিতে ফুলল, আর পানিতে কালি ছড়াল। কোন ক্ষেত্রে পর্দা জরুরি? কেন?",
      "A raisin swells in fresh water and dye spreads in a glass. Which explanation requires a membrane?"
    ],
    "hint": [
      "কোন ক্ষেত্রে দ্রবের বদলে পানির নিট গতির কথা বলছ?",
      "In which case are you tracking net water movement?"
    ],
    "answer": [
      "কিশমিশে ভেতরের দ্রবণ বেশি ঘন, তাই কোষঝিল্লি দিয়ে নিট পানি ঢোকে। কালির ব্যাপন বোঝাতে পর্দা লাগে না।",
      "The raisin contains a more concentrated solution, so water enters across cell membranes overall. Dye can diffuse without a membrane."
    ],
    "video": "2EBR6atiDho"
  },
  4: {
    "question": [
      "আলুর চোখ থেকে চারা আর শিমের বীজ থেকে চারা—শুরুটা কোথায় আলাদা?",
      "A potato eye sprouts and a bean seed germinates. How did their beginnings differ?"
    ],
    "steps": [
      [
        [
          "একটি গাছ থেকেই",
          "From one parent"
        ],
        [
          "আলুর চোখ কাণ্ডের কুঁড়ি। সঞ্চিত খাদ্য ব্যবহার করে কুঁড়ি থেকে নতুন গাছ হয়। আদার রাইজোম ও পাথরকুচির পাতার কুঁড়িও অঙ্গজ জননের উদাহরণ।",
          "A potato eye is a stem bud. It draws on stored food to form a shoot. Ginger rhizomes and buds on Bryophyllum leaves also reproduce vegetatively."
        ]
      ],
      [
        [
          "ফুল থেকে বীজ",
          "From flower to seed"
        ],
        [
          "পরাগধানী থেকে পরাগরেণু গর্ভমুণ্ডে পৌঁছানো হলো পরাগায়ন। পরাগনালি দিয়ে পুরুষ জননকোষ ডিম্বকের দিকে যায়। নিষেকের পর জাইগোট ভ্রূণ হয়, ডিম্বক বীজে ও সাধারণত ডিম্বাশয় ফলে পরিণত হয়।",
          "Pollination transfers pollen from anther to stigma. A pollen tube carries male gametes towards the ovule. After fertilisation, the zygote develops into an embryo, the ovule into a seed and usually the ovary into a fruit."
        ]
      ],
      [
        [
          "বীজের ভেতরের চারা",
          "The seedling inside"
        ],
        [
          "পানি শোষণে বীজ ফুলে ওঠে। উপযুক্ত তাপমাত্রা ও অক্সিজেন পেলে ভ্রূণ সঞ্চিত খাদ্য ব্যবহার করে। সাধারণত ভ্রূণমূল আগে বেরিয়ে চারাকে মাটিতে ধরে।",
          "Water uptake swells the seed. At a suitable temperature, oxygen supports respiration as the embryo uses stored food. The embryonic root usually emerges first and anchors the seedling."
        ]
      ]
    ],
    "task": [
      "বীজ ল্যাবে তাপমাত্রা ও অক্সিজেন একই রাখো। একবার পানি দিয়ে আরেকবার পানি ছাড়া চালাও। প্রথম কোন দৃশ্য দুটি ফলকে আলাদা করে লিখে রাখো।",
      "Use the germination lab twice at the same temperature and oxygen setting. Change only water availability. Record the earliest visible difference."
    ],
    "check": [
      "একটি আলুর টুকরায় চোখ আছে, অন্যটিতে শুধু সঞ্চিত খাদ্য। কোনটিতে নতুন কাণ্ড আশা করবে? এটি কি অঙ্কুরিত বীজ?",
      "One potato piece has an eye, the other only storage tissue. Which should grow a shoot? Is it a germinating seed?"
    ],
    "hint": [
      "নতুন কাণ্ডের শুরুর অংশটি চেনো।",
      "Identify where the new shoot starts."
    ],
    "answer": [
      "চোখযুক্ত অংশে কুঁড়ি আছে, সেটি থেকে কাণ্ড বাড়ে। এটি অঙ্গজ জনন। বীজের ক্ষেত্রে নিষেক থেকে তৈরি ভ্রূণ বাড়ে।",
      "The piece with an eye contains a bud that forms a shoot. This is vegetative reproduction. A germinating seed grows from an embryo formed after fertilisation."
    ],
    "video": "DqvNicVFYbA"
  },
  5: {
    "question": [
      "হাত দ্রুত সরে যায়, অথচ চারা ধীরে আলোর দিকে বাঁকে। দুই সংকেতের পথ কি এক?",
      "A hand withdraws quickly, while a shoot slowly bends towards light. Do they use the same signal pathway?"
    ],
    "steps": [
      [
        [
          "চারার দুই পাশ",
          "Two sides of a shoot"
        ],
        [
          "এক পাশ থেকে আলো এলে চারার কাণ্ডে অক্সিনের অসম বণ্টনে ছায়ার পাশের কোষ বেশি লম্বা হয়। দুই পাশের বৃদ্ধির পার্থক্যে কাণ্ড আলোর দিকে বাঁকে।",
          "One-sided light changes auxin distribution in a young shoot. Cells on the shaded side elongate more, so unequal growth bends the shoot towards light."
        ]
      ],
      [
        [
          "সংকেতের মানচিত্র",
          "Trace a reflex"
        ],
        [
          "ত্বকের গ্রাহক → সংবেদী নিউরন → সুষুম্নাকাণ্ডের সংযোগকারী নিউরন → চালক নিউরন → পেশি। পেশি সংকুচিত হলে হাত সরে যায়। মস্তিষ্কও তথ্য পায়।",
          "Skin receptor → sensory neuron → relay neuron in the spinal cord → motor neuron → muscle. Contraction withdraws the hand. Information also reaches the brain."
        ]
      ],
      [
        [
          "সমন্বয় ও বর্জ্য অপসারণ",
          "Coordination and waste removal"
        ],
        [
          "মস্তিষ্ক সংবেদী তথ্য মিলিয়ে সিদ্ধান্ত নেয়, লঘুমস্তিষ্ক চলনের সমন্বয়ে সাহায্য করে। বৃক্ক রক্ত থেকে ইউরিয়াসহ বর্জ্য সরায় এবং পানি ও লবণের ভারসাম্য নিয়ন্ত্রণ করে। মূত্র বৃক্ক থেকে মূত্রবাহী নালি দিয়ে মূত্রথলিতে জমে।",
          "The brain integrates sensory information, and the cerebellum helps coordinate movement. Kidneys remove wastes such as urea and regulate water and salts. Urine passes through the ureters to the bladder."
        ]
      ]
    ],
    "task": [
      "নিউরন ল্যাবে উদ্দীপনা দাও। সংকেত কেন্দ্রীয় স্নায়ুতন্ত্রে ঢোকার পথ ও পেশিতে ফেরার পথ আলাদা তীরে আঁকো। বাস্তবে গরম বস্তু স্পর্শ করার দরকার নেই।",
      "Trigger the neuron simulation. Draw separate arrows for the incoming signal and the outgoing signal to the muscle. Use the simulation for the heat example."
    ],
    "check": [
      "গ্রাহক কাজ করছে, কিন্তু চালক স্নায়ু থেকে পেশিতে সংকেত পৌঁছায় না। মডেলে কোন ফলটি বদলাবে?",
      "The receptor works but the motor signal cannot reach the muscle. Which outcome would change?"
    ],
    "hint": [
      "সংকেত গ্রহণ আর পেশির কাজ দুটি আলাদা ধাপ।",
      "Separate detection from muscle action."
    ],
    "answer": [
      "উদ্দীপনা শনাক্ত হতে পারে, কিন্তু ওই পথে পেশি সংকোচনের নির্দেশ পায় না। তাই প্রত্যাশিত প্রত্যাহার ঘটে না।",
      "The stimulus can still be detected, but the muscle receives no contraction command along that pathway. The expected withdrawal fails."
    ],
    "video": "bzwz920fJf0"
  },
  6: {
    "question": [
      "একটি পরমাণু থেকে একটি ইলেকট্রন সরালে কি মৌল বদলে যায়?",
      "Does removing an electron turn an atom into a different element?"
    ],
    "steps": [
      [
        [
          "কেন্দ্রের পরিচয়",
          "Read the nucleus"
        ],
        [
          "নিউক্লিয়াসে ধনাত্মক প্রোটন ও আধানহীন নিউট্রন থাকে। ঋণাত্মক ইলেকট্রন বাইরে থাকে। পারমাণবিক সংখ্যা Z = প্রোটন সংখ্যা। ভরসংখ্যা A = প্রোটন + নিউট্রন।",
          "Positive protons and neutral neutrons occupy the nucleus. Negative electrons occupy the surrounding space. Atomic number Z counts protons. Mass number A counts protons plus neutrons."
        ]
      ],
      [
        [
          "একই মৌলের দুই রূপ",
          "Two forms of one element"
        ],
        [
          "৬ প্রোটন ও ৬ নিউট্রনে কার্বন-১২। একটি নিউট্রন যোগ করলে কার্বন-১৩। Z একই, A আলাদা। এরা আইসোটোপ।",
          "Six protons and six neutrons make carbon-12. One more neutron makes carbon-13. Same Z, different A. These are isotopes."
        ]
      ],
      [
        [
          "খোলক ও আধান",
          "Shells and charge"
        ],
        [
          "নিরপেক্ষ সোডিয়ামের ১১টি ইলেকট্রনের বিন্যাস ২,৮,১। বাইরের ইলেকট্রন হারালে ১১ প্রোটন ও ১০ ইলেকট্রন থাকে, তাই আধান +১।",
          "Neutral sodium has 11 electrons arranged 2,8,1. Losing the outer electron leaves 11 protons and 10 electrons, giving charge +1."
        ]
      ]
    ],
    "task": [
      "পরমাণু মডেলে প্রথমে ৮ প্রোটন, ৮ নিউট্রন, ৮ ইলেকট্রন রাখো। একবার শুধু নিউট্রন বাড়াও। আবার আগের অবস্থায় ফিরে শুধু ইলেকট্রন কমাও। পরিচয়, ভরসংখ্যা ও আধানের ছক বানাও।",
      "Set all three counts to eight. Add only one neutron. Restore the starting state and remove only one electron. Tabulate identity, mass number and charge for all three states."
    ],
    "check": [
      "৭ প্রোটন, ৮ নিউট্রন, ১০ ইলেকট্রন। Z, A ও আধান কত?",
      "Seven protons, eight neutrons, ten electrons. Find Z, A and charge."
    ],
    "hint": [
      "আধানের জন্য প্রোটন থেকে ইলেকট্রন বাদ দাও।",
      "Subtract electrons from protons for charge."
    ],
    "answer": [
      "Z = ৭, A = ৭ + ৮ = ১৫, আধান = ৭ − ১০ = −৩। ইলেকট্রনের সংখ্যা দিয়ে মৌলের পরিচয় নির্ধারণ হয় না।",
      "Z = 7, A = 7 + 8 = 15, charge = 7 − 10 = −3. The proton count identifies the element."
    ],
    "video": "LfGCAe038jY"
  },
  7: {
    "question": [
      "চাঁদে গেলে একই ব্যাগের কোন মাপ বদলাবে?",
      "Which measurement of the same schoolbag changes on the Moon?"
    ],
    "steps": [
      [
        [
          "আকর্ষণের দুটি কারণ",
          "Two factors in attraction"
        ],
        [
          "ভরযুক্ত যেকোনো দুটি বস্তু একে অন্যকে আকর্ষণ করে। ভর বাড়লে আকর্ষণ বাড়ে। কেন্দ্রের দূরত্ব দ্বিগুণ হলে একই দুটি গোলাকার বস্তুর আকর্ষণ আগের এক-চতুর্থাংশ হয়।",
          "Any two masses attract. Increasing either mass increases the force. For the same two spherical bodies, doubling the centre-to-centre distance reduces attraction to one quarter."
        ]
      ],
      [
        [
          "কিলোগ্রাম থেকে নিউটন",
          "From kilograms to newtons"
        ],
        [
          "ভর কিলোগ্রামে, ওজন বল বলে নিউটনে মাপা হয়। W = mg। পৃথিবীতে ৫ কেজির ব্যাগের ওজন প্রায় ৫ × ৯.৮ = ৪৯ N। চাঁদে একই ব্যাগের জন্য g ছোট।",
          "Mass is measured in kilograms and weight in newtons. W = mg. A 5 kg bag weighs about 5 × 9.8 = 49 N on Earth. On the Moon the same bag experiences a smaller g."
        ]
      ],
      [
        [
          "পড়ন্ত কাগজ",
          "Falling paper"
        ],
        [
          "একই কাগজ মেলে ও মুড়ে ফেললে ভর একই থাকে কিন্তু বাতাসের বাধা বদলায়। বায়ুর বাধা বাদ দিলে একই জায়গায় মুক্তপতনের ত্বরণ একই।",
          "A flat sheet and the same sheet crumpled have equal mass but encounter different air resistance. Without drag, freely falling objects at the same place have the same acceleration."
        ]
      ]
    ],
    "task": [
      "মডেলে ১০ কেজি ধরে পৃথিবী ও চাঁদে ওজন লেখো। এরপর পৃথিবীতেই ভর দ্বিগুণ করো। কোন পরীক্ষায় g বদলেছে আর কোনটিতে m বদলেছে?",
      "Hold mass at 10 kg and compare the Earth and Moon readings. Then double mass on Earth. Identify which comparison changed g and which changed m."
    ],
    "check": [
      "চাঁদে একটি বস্তুর ওজন ১৬.২ N। সেখানে g = ১.৬২ N/kg। পৃথিবীতে বস্তুটির ভর ও ওজন কত?",
      "An object weighs 16.2 N on the Moon, where g = 1.62 N/kg. Find its mass and its weight on Earth."
    ],
    "hint": [
      "আগে m = W/g ব্যবহার করো।",
      "First use m = W/g."
    ],
    "answer": [
      "ভর ১৬.২ ÷ ১.৬২ = ১০ kg। পৃথিবীতেও ভর ১০ kg, ওজন প্রায় ১০ × ৯.৮ = ৯৮ N।",
      "Mass is 16.2 ÷ 1.62 = 10 kg. On Earth it is still 10 kg and weighs about 10 × 9.8 = 98 N."
    ],
    "video": "oBpTPcKN0Ks"
  },
  8: {
    "question": [
      "বরফ গলা আর লোহায় মরিচা পড়ার মধ্যে কোনটিতে নতুন পদার্থ তৈরি হয়?",
      "Which makes a new substance, melting ice or rusting iron?"
    ],
    "steps": [
      [
        [
          "পরিবর্তনের প্রমাণ",
          "Evidence of change"
        ],
        [
          "বরফ গলে একই H₂O তরল হয়। মরিচা পড়লে লোহা অক্সিজেন ও পানির উপস্থিতিতে নতুন পদার্থ তৈরি করে। শুধু বুদবুদ দেখলেই বিক্রিয়া নিশ্চিত নয়—ফুটন্ত পানিতেও বুদবুদ হয়।",
          "Ice melts into liquid H₂O. Iron reacts in the presence of oxygen and water to form rust. Bubbles alone do not prove a reaction because boiling water also bubbles."
        ]
      ],
      [
        [
          "সংকেত আর সহগ",
          "Formula versus coefficient"
        ],
        [
          "H₂O-তে ২ মানে প্রতি অণুতে দুই হাইড্রোজেন। ২H₂O মানে দুটি পানির অণু, মোট ৪ H ও ২ O। সমীকরণ মেলাতে সহগ বদলাও। সংকেত বদলালে পদার্থের পরিচয় বদলে যায়।",
          "The subscript in H₂O means two hydrogen atoms per molecule. 2H₂O means two water molecules, containing four H and two O atoms altogether. Balance using coefficients. Changing a formula changes the substance."
        ]
      ],
      [
        [
          "বিক্রিয়ার ধরন ও শক্তি",
          "Reaction patterns and energy"
        ],
        [
          "একাধিক বিক্রিয়ক থেকে একটি উৎপাদ হলে সংযোজন। একটি বিক্রিয়ক ভেঙে একাধিক উৎপাদ হলে বিয়োজন। শুষ্ক কোষে রাসায়নিক বিক্রিয়া বর্তনীতে বৈদ্যুতিক শক্তি সরবরাহ করে।",
          "Combination forms one product from multiple reactants. Decomposition splits one reactant into multiple products. A dry cell uses chemical reactions to supply electrical energy to a circuit."
        ]
      ]
    ],
    "task": [
      "ভার্চুয়াল মডেলে H₂ + O₂ → H₂O দিয়ে শুরু করো। প্রথমে O, পরে H গুনে সহগ মেলাও। প্রতি ধাপে দুই পাশের গুনতি লিখে রাখো।",
      "Start with H₂ + O₂ → H₂O in the virtual model. Balance O and then H, recording both sides after each change."
    ],
    "check": [
      "Mg + O₂ → MgO সমীকরণে সবচেয়ে ছোট পূর্ণসংখ্যার সহগ কী হবে?",
      "Find the smallest whole-number coefficients for Mg + O₂ → MgO."
    ],
    "hint": [
      "বাঁ পাশে দুটি O আছে। ডান পাশে কয়টি MgO লাগবে?",
      "The left side has two O atoms. How many MgO units must be on the right?"
    ],
    "answer": [
      "২Mg + O₂ → ২MgO। উভয় পাশে দুটি Mg ও দুটি O। MgO₂ লিখলে অন্য সংকেত হয়ে যেত।",
      "2Mg + O₂ → 2MgO. Each side contains two Mg and two O atoms. Writing MgO₂ would change the formula."
    ],
    "video": "ZUsqo65uQtQ"
  },
  9: {
    "question": [
      "একটি বাতি খুললেও অন্যটি কখন জ্বলতে থাকবে?",
      "When will a second bulb stay lit after the first is removed?"
    ],
    "steps": [
      [
        [
          "বন্ধ পথ চেনো",
          "Trace a closed path"
        ],
        [
          "কোষের এক প্রান্ত থেকে তার ও বাতি হয়ে অন্য প্রান্ত পর্যন্ত অবিচ্ছিন্ন পথ চাই। সুইচ খুললে পথে ফাঁক হয়। বিভব পার্থক্য থাকলেও সেই শাখায় স্থায়ী ধারা চলে না।",
          "Trace a continuous path from one cell terminal through the wire and bulb to the other terminal. An open switch breaks the path. A voltage can remain even when no steady current flows through that branch."
        ]
      ],
      [
        [
          "ওহমের সূত্র",
          "Use Ohm’s law"
        ],
        [
          "স্থির তাপমাত্রার ওহমীয় রোধের জন্য I = V/R। ৬ V ও ৩ Ω হলে ২ A। ভোল্টেজ একই রেখে রোধ দ্বিগুণ করলে ধারা অর্ধেক হয়।",
          "For an ohmic resistor at constant temperature, I = V/R. At 6 V across 3 Ω, current is 2 A. Double resistance at the same voltage and the current halves."
        ]
      ],
      [
        [
          "শাখা ও মিটার",
          "Branches and meters"
        ],
        [
          "শ্রেণি বর্তনীতে একই ধারা সব উপাদানে যায়। সমান্তরালে আলাদা পথ থাকে, প্রতিটি শাখার দুই প্রান্তে একই বিভব পার্থক্য। অ্যামিটার শাখার সঙ্গে শ্রেণিতে ও ভোল্টমিটার উপাদানের দুই প্রান্তে বসে।",
          "Series components carry the same current. Parallel branches provide separate paths across the same voltage. An ammeter goes in series with its branch and a voltmeter across the component."
        ]
      ]
    ],
    "task": [
      "মডেলে সুইচ বন্ধ করে ৬ V, ৩ Ω বসাও। আগে অনুমান করে রোধ ৬ Ω করো। তারপর সুইচ খোলো। তিনটি পাঠ দেখে কোন পরিবর্তনটি পথ ভেঙেছে বলো।",
      "Close the model switch and set 6 V and 3 Ω. Predict the result of changing resistance to 6 Ω. Then open the switch. Record the three readings and identify which change broke the path."
    ],
    "check": [
      "দুটি বাতি আলাদা সমান্তরাল শাখায় আছে। শুধু প্রথম শাখার সুইচ খুললে দ্বিতীয়টি জ্বলে কেন?",
      "Two bulbs occupy separate parallel branches. Why does the second stay lit when only the first branch opens?"
    ],
    "hint": [
      "দ্বিতীয় বাতি দিয়ে ব্যাটারিতে ফেরার পথ আঁকো।",
      "Trace a return path through the second bulb."
    ],
    "answer": [
      "দ্বিতীয় শাখার দুই প্রান্ত তখনও ব্যাটারিতে যুক্ত। তার পথ সম্পূর্ণ, তাই ধারা চলতে পারে।",
      "Both ends of the second branch remain connected across the battery. Its complete path still carries current."
    ],
    "video": "XMZ8ZEUaNSo"
  },
  10: {
    "question": [
      "লাল লিটমাস লালই থাকল। এতেই কি দ্রবণকে অম্ল বলা যায়?",
      "Red litmus stays red. Is that enough to identify an acid?"
    ],
    "steps": [
      [
        [
          "দুটি কাগজের সাক্ষ্য",
          "Evidence from two strips"
        ],
        [
          "অম্ল নীল লিটমাস লাল করে। ক্ষারীয় দ্রবণ লাল লিটমাস নীল করে। নিরপেক্ষ দ্রবণে কোনোটিরই রং বদলায় না। তাই প্রথম পরীক্ষায় পরিবর্তন না হলে অন্য রঙের কাগজ নাও।",
          "Acids turn blue litmus red. Basic solutions turn red litmus blue. Neither changes in a neutral solution. If the first strip stays unchanged, test the other colour."
        ]
      ],
      [
        [
          "ক্ষারক আর ক্ষার",
          "Base and alkali"
        ],
        [
          "ক্ষারক অম্লের সঙ্গে বিক্রিয়া করে। পানিতে দ্রবণীয় ক্ষারককে ক্ষার বলা হয়। সোডিয়াম হাইড্রক্সাইড ক্ষার, কিন্তু পানিতে অদ্রবণীয় কপার অক্সাইডও ক্ষারক।",
          "A base reacts with an acid. A water-soluble base is an alkali. Sodium hydroxide is an alkali. Insoluble copper oxide is also a base."
        ]
      ],
      [
        [
          "প্রশমনে কী তৈরি হয়?",
          "What does neutralisation produce?"
        ],
        [
          "HCl + NaOH → NaCl + H₂O। এখানে লবণ ও পানি উৎপন্ন হয়। যে পরিমাণে মেশানো হয়েছে তার ওপর নির্ভর করে শেষে অম্ল বা ক্ষার অতিরিক্ত থাকতে পারে।",
          "HCl + NaOH → NaCl + H₂O. Salt and water form. Depending on the amounts mixed, excess acid or alkali may remain."
        ]
      ]
    ],
    "task": [
      "রহস্য নমুনার মডেলে A ও B-তে দুই রঙের লিটমাস পরীক্ষা করো। শুরুর রং, শেষ রং, সিদ্ধান্ত—তিনটি কলাম লেখো। দ্রবণ চেনার জন্য শুধু মডেলের তথ্য ব্যবহার করো।",
      "Apply both colours of litmus to mystery samples A and B. Record initial colour, final colour and inference. Identify each sample using the model evidence."
    ],
    "check": [
      "নমুনা X-এ নীল কাগজ নীলই থাকে, লাল কাগজ নীল হয়। সিদ্ধান্ত কী? শুধু প্রথম ফল জানলে কী বলতে পারতে?",
      "In X, blue stays blue and red turns blue. What follows? What could you infer from the first result alone?"
    ],
    "hint": [
      "নিরপেক্ষ দ্রবণে নীল কাগজের কথা ভাবো।",
      "Consider blue litmus in a neutral solution."
    ],
    "answer": [
      "দুটি ফল একসঙ্গে ক্ষারীয় দ্রবণ চেনায়। প্রথম ফল একা ক্ষারীয় ও নিরপেক্ষের মধ্যে পার্থক্য করতে পারে না।",
      "Together the observations identify a basic solution. The first observation alone is compatible with both basic and neutral solutions."
    ],
    "video": "yMnr1PAQWCk"
  },
  11: {
    "question": [
      "পানিতে পেন্সিল বাঁকা দেখায়। বাঁকে পেন্সিল, না আলোর পথ?",
      "A pencil looks bent in water. What actually bends?"
    ],
    "steps": [
      [
        [
          "অভিলম্ব থেকে কোণ",
          "Measure from the normal"
        ],
        [
          "দুই মাধ্যমের সীমায় লম্ব রেখাটি অভিলম্ব। আলো তির্যকভাবে বায়ু থেকে কাচে গেলে গতি কমে ও রশ্মি অভিলম্বের দিকে বাঁকে। লম্বভাবে গেলে গতি বদলায়, দিক বদলায় না।",
          "The normal is perpendicular to the boundary. Light entering glass obliquely from air slows and bends towards the normal. At normal incidence its speed changes but its direction stays the same."
        ]
      ],
      [
        [
          "সংকট কোণে কী দেখবে?",
          "What marks the critical angle?"
        ],
        [
          "কাচ থেকে বায়ুতে রশ্মি অভিলম্ব থেকে দূরে বাঁকে। সংকট কোণে প্রতিসরণ কোণ ৯০°। তার চেয়ে বড় আপতন কোণে পূর্ণ অভ্যন্তরীণ প্রতিফলন হয়। আলোকতন্তুতে এই নীতি আলোকে পথ দেখায়।",
          "From glass to air, light bends away from the normal. At the critical angle the refracted angle reaches 90°. Larger incidence angles give total internal reflection. Optical fibres use this principle to guide light."
        ]
      ],
      [
        [
          "চোখে কীভাবে ছবি হয়?",
          "How does the eye form an image?"
        ],
        [
          "কর্নিয়া ও লেন্স আলোকে রেটিনায় ফোকাস করে। আইরিস পিউপিলের আকার বদলে আলোর পরিমাণ নিয়ন্ত্রণ করে। ক্যামেরায় সেন্সর রেটিনার মতো ছবি গ্রহণ করে।",
          "The cornea and lens focus light on the retina. The iris changes pupil size to regulate incoming light. A camera sensor receives the image, like the retina."
        ]
      ]
    ],
    "task": [
      "মডেলে কাচসদৃশ মাধ্যম থেকে বাতাসে আপতন কোণ ২০°, ৪০°, ৫০° করো। প্রতিবার কোন পাশে রশ্মি দেখা যাচ্ছে আঁকো। কোণগুলো পৃষ্ঠ থেকে নয়, অভিলম্ব থেকে মাপো।",
      "In the glass-like-medium-to-air model, set incidence to 20°, 40° and 50°. Sketch which side contains the outgoing ray each time. Measure angles from the normal."
    ],
    "check": [
      "একই কাচ-বায়ু সীমায় বাতাস থেকে কাচে গেলে কি বড় কোণেই পূর্ণ অভ্যন্তরীণ প্রতিফলন হবে?",
      "At the same boundary, could a large incidence angle cause total internal reflection going from air into glass?"
    ],
    "hint": [
      "কোণের পাশাপাশি আলোর যাত্রার দিক দেখো।",
      "Check the direction of travel as well as the angle."
    ],
    "answer": [
      "না। আলোকে বেশি প্রতিসরাঙ্কের মাধ্যম থেকে কম প্রতিসরাঙ্কের মাধ্যমে যেতে হবে এবং আপতন কোণ সংকট কোণের চেয়ে বড় হতে হবে।",
      "No. Light must travel from higher to lower refractive index and the incidence angle must exceed the critical angle."
    ],
    "video": "G94oYFz5d2g"
  },
  12: {
    "question": [
      "চাঁদ আর আবহাওয়া উপগ্রহ—দুটিকেই উপগ্রহ বলা হয় কেন?",
      "Why are both the Moon and a weather satellite called satellites?"
    ],
    "steps": [
      [
        [
          "মহাকাশে আমাদের ঠিকানা",
          "Our address in space"
        ],
        [
          "পৃথিবী সূর্যের একটি গ্রহ। সূর্য একটি নক্ষত্র, তার গ্রহগুলোসহ সৌরজগৎ গঠন করে। সৌরজগৎ আকাশগঙ্গা ছায়াপথের অংশ। মহাবিশ্বে এমন অসংখ্য ছায়াপথ আছে।",
          "Earth is a planet of the Sun. The Sun is a star and, with its planets and other bodies, makes up the Solar System. Our system lies within the Milky Way, one of many galaxies in the Universe."
        ]
      ],
      [
        [
          "কক্ষপথে পড়তে থাকা",
          "Falling around a planet"
        ],
        [
          "মহাকর্ষ উপগ্রহের গতির দিক ক্রমাগত পৃথিবীর দিকে ঘোরায়। পাশ বরাবর যথেষ্ট বেগ থাকায় উপগ্রহ পড়তে পড়তেও পৃথিবীর পৃষ্ঠ এড়িয়ে যায়।",
          "Gravity continuously turns a satellite’s motion towards Earth. Sufficient sideways speed lets it fall around Earth while missing the surface."
        ]
      ],
      [
        [
          "উৎপত্তি ও ব্যবহার",
          "Origin and use"
        ],
        [
          "চাঁদ প্রাকৃতিক। মানুষ কৃত্রিম উপগ্রহ কক্ষপথে পাঠায়। আবহাওয়া উপগ্রহ মেঘের বিন্যাস পর্যবেক্ষণ করে, যোগাযোগ উপগ্রহ সংকেত পুনঃপ্রেরণ করে।",
          "The Moon is natural. Humans place artificial satellites in orbit. Weather satellites observe cloud systems, while communications satellites relay signals."
        ]
      ]
    ],
    "task": [
      "মডেলের নাম লুকিয়ে সূর্য থেকে ভেতরের চার গ্রহের ক্রম বলো। নাম খুলে মেলাও। কাগজে পৃথিবীকে ঘিরে চাঁদের আলাদা কক্ষপথ আঁকো।",
      "Hide the model labels and name the four inner planets in order. Reveal to check. On paper add a separate orbit around Earth for the Moon."
    ],
    "check": [
      "বঙ্গোপসাগরে ঘূর্ণিঝড়ের মেঘ কোন দিকে যাচ্ছে জানতে একটি ছবি যথেষ্ট? কোন উপগ্রহের কোন তথ্য নেবে?",
      "Is one image enough to track cyclone clouds over the Bay of Bengal? Which satellite data would you use?"
    ],
    "hint": [
      "অবস্থান আর অবস্থান পরিবর্তন আলাদা।",
      "Distinguish position from change in position."
    ],
    "answer": [
      "আবহাওয়া উপগ্রহের ভিন্ন সময়ের একাধিক ছবি মেলালে মেঘের সরে যাওয়ার দিক বোঝা যায়। একটিমাত্র ছবিতে কেবল সেই সময়ের অবস্থান মেলে।",
      "Compare time-stamped weather-satellite images to follow cloud displacement. One image gives their position at a single time."
    ],
    "video": "53ohiQ7ieNc"
  },
  13: {
    "question": [
      "ভাতের সঙ্গে ডাল আর শাক যোগ করলে কী বদলায়?",
      "What changes when you add lentils and leafy greens to rice?"
    ],
    "steps": [
      [
        [
          "খাবার আর পুষ্টি উপাদান",
          "Foods and their nutrients"
        ],
        [
          "ভাত প্রধানত শর্করা দেয়। ডালে আমিষের পাশাপাশি শর্করা ও আঁশও থাকে। তেল শক্তিঘন স্নেহের উৎস। একটি খাবারের নাম আর একটি পুষ্টি উপাদানের নাম এক জিনিস নয়।",
          "Rice mainly contributes carbohydrate. Lentils provide protein along with carbohydrate and fibre. Oil supplies energy-dense fat. A food is a mixture of nutrients."
        ]
      ],
      [
        [
          "পরিমাণ কম, কাজ গুরুত্বপূর্ণ",
          "Small amounts, important jobs"
        ],
        [
          "আয়রন হিমোগ্লোবিন গঠনে, ক্যালসিয়াম হাড় ও দাঁতে, ভিটামিন A স্বাভাবিক দৃষ্টিতে ভূমিকা রাখে। পানি দেহে পদার্থ পরিবহনে সাহায্য করে। আঁশ স্বাভাবিক মলত্যাগে সহায়ক।",
          "Iron helps form haemoglobin, calcium contributes to bones and teeth, and vitamin A supports vision. Water helps transport substances. Fibre supports bowel function."
        ]
      ],
      [
        [
          "একটি থালা বিশ্লেষণ",
          "Read a plate"
        ],
        [
          "ভাত, ডাল, ডিম ও শাকের থালায় শক্তি, বৃদ্ধি ও দেহের বিভিন্ন কাজের জন্য নানা উপাদান থাকে। সুষম খাদ্যে বৈচিত্র্যের পাশাপাশি উপযুক্ত পরিমাণও জরুরি। চাহিদা বয়স ও কাজভেদে বদলায়।",
          "Rice, lentils, egg and greens provide nutrients for energy, growth and other functions. Balance involves suitable amounts as well as variety. Needs vary with age and activity."
        ]
      ]
    ],
    "task": [
      "মডেলে ভাত, ডাল, সবজি ও তেল বেছে প্রত্যেকটির প্রধান অবদান লেখো। বই দেখে এমন একটি উপাদান যোগ করো যা মডেলের এক-শব্দের লেবেলে বাদ পড়েছে।",
      "Select rice, lentils, vegetables and oil. List each main contribution. Use the book to add one nutrient omitted by a single-word model label."
    ],
    "check": [
      "একটি থালা থেকে ডাল সরিয়ে আরও ভাত দিলে কোন পুষ্টিগত পরিবর্তনটি ব্যাখ্যা করতে পারবে?",
      "If you replace the lentils on a plate with more rice, what nutritional change can you explain?"
    ],
    "hint": [
      "খাবারের পরিমাণ আর আমিষের উৎস একসঙ্গে দেখো।",
      "Look at protein sources as well as the amount of food."
    ],
    "answer": [
      "ভাত শক্তি দিলেও ডালের একটি গুরুত্বপূর্ণ আমিষ ও আঁশের উৎস হারায়। পুরো দিনের খাবার ও পরিমাণ না জানলে কারও পুষ্টির অবস্থা নির্ণয় করা যায় না।",
      "Rice still supplies energy, but the meal loses a useful source of protein and fibre. One substitution cannot establish a person’s nutritional status."
    ],
    "video": "WnVuL5qlHL8"
  },
  14: {
    "question": [
      "একটি ধানখেতে ব্যাঙ কমলে ঘাসফড়িং আর সাপের ওপর একই প্রভাব পড়বে?",
      "If frogs decline in a rice field, will grasshoppers and snakes respond in the same way?"
    ],
    "steps": [
      [
        [
          "জীব ও জড়কে জোড়া দিই",
          "Connect living and non-living parts"
        ],
        [
          "পুকুরের শৈবাল, মাছ ও অণুজীব হলো জীব উপাদান। আলো, পানি, তাপমাত্রা ও দ্রবীভূত অক্সিজেন জড় উপাদান। জীবগুলো একে অন্যের সঙ্গে ও পরিবেশের সঙ্গে ক্রিয়া করে বাস্তুতন্ত্র গঠন করে।",
          "Algae, fish and microbes are living components of a pond. Light, water, temperature and dissolved oxygen are non-living components. Their interactions form an ecosystem."
        ]
      ],
      [
        [
          "তীরের অর্থ",
          "Read the arrows"
        ],
        [
          "ঘাস → ঘাসফড়িং → ব্যাঙ। তীর খাদ্য থেকে খাদকের দিকে শক্তি সঞ্চালন দেখায়। উদ্ভিদ উৎপাদক, প্রাণী খাদক। একাধিক শৃঙ্খল যুক্ত হলে খাদ্যজাল হয়।",
          "Grass → grasshopper → frog. The arrow tracks energy from food to consumer. Plants are producers and animals are consumers. Interconnected chains form a food web."
        ]
      ],
      [
        [
          "পাতা পচলে কী ফেরে?",
          "What returns when leaves decay?"
        ],
        [
          "ছত্রাক ও ব্যাকটেরিয়া মৃত জৈব পদার্থ ভাঙে। পুষ্টি উপাদান পরিবেশে ফিরে উৎপাদক ব্যবহার করতে পারে। শক্তি এক ধাপ থেকে আরেক ধাপে যায় এবং তাপ হিসেবে ছড়ায়।",
          "Fungi and bacteria break down dead organic matter. Nutrients return to the environment and can be reused by producers. Energy passes through the web and dissipates as heat."
        ]
      ]
    ],
    "task": [
      "খাদ্যশৃঙ্খল মডেলে ব্যাঙ সরানোর আগে ঘাসফড়িং ও সাপের জন্য আলাদা পূর্বানুমান লেখো। ফল দেখে এবার সাপের আরেকটি সম্ভাব্য খাদ্য যুক্ত করে নিজের খাদ্যজাল আঁকো।",
      "Before removing the frog from the model, predict effects on grasshoppers and snakes separately. Observe, then draw a food web adding one possible alternative prey for the snake."
    ],
    "check": [
      "ব্যাঙ কমলেই কি সব সাপ কমবেই? মডেলের একটি অনুমান বদলে উত্তর দাও।",
      "Must all snakes decline if frogs decline? Change one model assumption to explain."
    ],
    "hint": [
      "একটি শৃঙ্খলের বাইরে বিকল্প শিকার থাকতে পারে।",
      "Consider prey missing from a single chain."
    ],
    "answer": [
      "শুধু ব্যাঙ খেলে সাপের খাদ্য কমবে। ইঁদুরের মতো বিকল্প শিকার প্রচুর থাকলে প্রভাব কম হতে পারে। বাস্তব সংখ্যা জানতে আগের ও পরের পর্যবেক্ষণ দরকার।",
      "A snake relying only on frogs loses food. Abundant alternative prey such as rodents could reduce the effect. Actual population change requires observations over time."
    ],
    "video": "ch4YR2EB_Vs"
  },
};
