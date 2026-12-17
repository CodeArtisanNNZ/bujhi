type Text = [string, string];
export type Question = { prompt: Text; answer: Text; distractor: Text };
export type Mission = {
  opening: Text;
  experiment: Text;
  concepts: number[];
  questions: [Question, Question];
  explanation: Text;
};
export const missions: Record<number, Mission> = {
  "1": {
    opening: [
      "সন্ধ্যায় আমগাছ থেকে দুটো ছায়া উড়ল। নীলা দুটোকেই পাখি লিখল।",
      "Two shadows leave a mango tree at dusk. Nila records two birds.",
    ],
    experiment: [
      "টানা তিনটি প্রাণীর মেরুদণ্ড আছে কি না অনুমান করো। নামের বদলে কোন বৈশিষ্ট্য কাজে লাগল?",
      "Sort three animals by backbone. Which feature helped more than the name?",
    ],
    concepts: [1, 2],
    questions: [
      {
        prompt: [
          "তিমি আর রুই দুটোই সাঁতার কাটে। তিমিকে কোন দলে রাখবে?",
          "A whale and a carp both swim. Where does the whale belong?",
        ],
        answer: ["স্তন্যপায়ী", "Mammals"],
        distractor: ["মাছ", "Fish"],
      },
      {
        prompt: ["কোন সূত্রটি সবচেয়ে নির্ভরযোগ্য?", "Which clue is decisive?"],
        answer: ["মা বাচ্চাকে দুধ খাওয়ায়", "The mother nurses her calf"],
        distractor: ["দেহ স্রোতরেখার মতো", "The body is streamlined"],
      },
    ],
    explanation: [
      "একই পরিবেশে ভিন্ন দলের প্রাণীর গড়ন মিলে যেতে পারে। দুধ খাওয়ানো স্তন্যপায়ীর নিজস্ব বৈশিষ্ট্য।",
      "Different groups can share a streamlined shape. Nursing identifies mammals.",
    ],
  },
  "2": {
    opening: [
      "কাল পেঁয়াজের শিকড়ে দাগ দিয়েছিলে। আজ ডগাটা দাগ থেকে আরও দূরে।",
      "You marked an onion root yesterday. Today the tip is farther from your mark.",
    ],
    experiment: [
      "একটি কোষ থেকে আটটি কোষ বানাও। তারপর ধাপের মডেলে দেখো কখন অনুলিপিগুলো আলাদা হয়।",
      "Grow one cell into eight. Then find the moment the copies separate.",
    ],
    concepts: [0, 2, 3],
    questions: [
      {
        prompt: [
          "কেটে যাওয়া ত্বক সারাতে নতুন কোষে ৪৬টি ক্রোমোজোম দরকার। কোন বিভাজন বেছে নেবে?",
          "Skin repair needs new cells with 46 chromosomes. Which division fits?",
        ],
        answer: ["মাইটোসিস", "Mitosis"],
        distractor: ["মিয়োসিস", "Meiosis"],
      },
      {
        prompt: ["সংখ্যা একই থাকে কীভাবে?", "How is the number maintained?"],
        answer: ["আগে অনুলিপি হয়, পরে দুই সেট সমান ভাগ হয়", "Copies form first and separate evenly"],
        distractor: ["প্রতিটি কোষ এলোমেলো অর্ধেক পায়", "Each cell gets a random half"],
      },
    ],
    explanation: [
      "দুই অপত্য কোষের প্রতিটিতেই ৪৬টি ক্রোমোজোম থাকে। মিয়োসিসে সংখ্যা অর্ধেক হয়।",
      "Each daughter cell keeps 46 chromosomes. Meiosis halves that number.",
    ],
  },
  "3": {
    opening: [
      "গ্লাসে এক ফোঁটা কালি পড়ল। কেউ চামচ নাড়েনি।",
      "A drop of ink falls into a glass. Nobody stirs it.",
    ],
    experiment: [
      "শুরুর অবস্থা একই রেখে দুইবার চালাও। একবারে একটি সেটিং বদলে একই সময়ে রঙের বিস্তার তুলনা করো।",
      "Run two trials from the same starting pattern. Change one setting and compare the spread at the same time.",
    ],
    concepts: [1, 2, 3],
    questions: [
      {
        prompt: [
          "ঘরে সুগন্ধ ছড়াতে কি অর্ধভেদ্য পর্দা লাগবে?",
          "Does perfume need a selectively permeable membrane to spread through a room?",
        ],
        answer: ["লাগবে না", "No"],
        distractor: ["লাগবে", "Yes"],
      },
      {
        prompt: ["বাতাস স্থির থাকলেও কেন ছড়ায়?", "Why can it spread even in still air?"],
        answer: ["অণুগুলো এলোমেলোভাবে চলে", "Molecules move randomly"],
        distractor: ["সব অণু শুধু দরজার দিকে চলে", "Every molecule moves towards the door"],
      },
    ],
    explanation: [
      "এটি ব্যাপন। অভিস্রবণে একটি অর্ধভেদ্য পর্দা দিয়ে দ্রাবকের নিট চলাচল ঘটে।",
      "This is diffusion. Osmosis involves net movement of solvent across a selectively permeable membrane.",
    ],
  },
  "4": {
    opening: [
      "রান্নাঘরে পড়ে থাকা আলু আর ভেজানো শিমে একসঙ্গে অঙ্কুর দেখা গেল।",
      "A forgotten potato and a soaked bean both sprout in the kitchen.",
    ],
    experiment: [
      "তাপমাত্রা ও অক্সিজেন একই রাখো। শুধু পানির অবস্থা বদলে বীজের কী হয় দেখো।",
      "Keep temperature and oxygen fixed. Change only water availability and compare the seeds.",
    ],
    concepts: [1, 2],
    questions: [
      {
        prompt: [
          "একই গাছের মতো নতুন গাছ চাই। আদার কোন অংশ নেবে?",
          "To grow a similar ginger plant, which piece would you choose?",
        ],
        answer: ["কুঁড়িসহ কাণ্ড", "Stem with a bud"],
        distractor: ["শুধু একটি পাতার ডগা", "Only a leaf tip"],
      },
      {
        prompt: ["এখানে নতুন অঙ্কুরের উৎস কী?", "Where will the shoot come from?"],
        answer: ["কাণ্ডের কুঁড়ি", "A bud on the stem"],
        distractor: ["ভেতরে লুকানো বীজ", "A hidden seed"],
      },
    ],
    explanation: [
      "আদার ভূগর্ভস্থ কাণ্ডের কুঁড়ি নতুন গাছ তৈরি করে। এই অঙ্গজ বংশবিস্তারে বীজের দরকার হয় না।",
      "Ginger grows from buds on an underground stem. This vegetative reproduction needs no seed.",
    ],
  },
  "5": {
    opening: [
      "জানালার পাশে টবটা ঘুরিয়ে দিলে। কয়েক দিনে ডগা আবার জানালার দিকে ফিরল।",
      "You turn a pot around. Days later the shoot faces the window again.",
    ],
    experiment: [
      "গাছের ধীর বৃদ্ধির সঙ্গে স্নায়ুর দ্রুত সংকেত তুলনা করো। মডেলে সংকেত চালিয়ে এর চলার দিক অনুসরণ করো।",
      "Compare slow plant growth with a fast nerve impulse. Trigger a signal and trace its direction.",
    ],
    concepts: [1, 2],
    questions: [
      {
        prompt: [
          "ভুল করে গরম পাত্রে হাত লেগে গেল। সচেতনভাবে ভাবার আগেই হাত সরল কীভাবে?",
          "A hand pulls away from a hot pan before a conscious decision. What happened?",
        ],
        answer: ["প্রতিবর্ত ক্রিয়া", "A reflex"],
        distractor: ["পেশির বৃদ্ধি", "Muscle growth"],
      },
      {
        prompt: [
          "এই প্রতিক্রিয়ায় দ্রুত সংকেত সমন্বয় করে কোনটি?",
          "What coordinates this rapid withdrawal?",
        ],
        answer: ["সুষুম্নাকাণ্ড", "Spinal cord"],
        distractor: ["বৃক্ক", "Kidney"],
      },
    ],
    explanation: [
      "সংবেদী স্নায়ু থেকে আসা সংকেত সুষুম্নাকাণ্ড হয়ে মোটর স্নায়ু দিয়ে পেশিতে যায়।",
      "The signal passes through the spinal cord to a motor neuron that activates the muscle.",
    ],
  },
  "6": {
    opening: [
      "মডেলের বাক্স থেকে একটি কণা হারিয়েছে। মৌলের পরিচয় কি পাল্টেছে?",
      "One particle is missing from a model. Has the element changed?",
    ],
    experiment: [
      "ছয়টি করে প্রোটন ও নিউট্রন নাও। ইলেকট্রন পরিবর্তন শূন্য রেখে একটি নিউট্রন বাড়াও। Z আর A তুলনা করো।",
      "Set six protons, six neutrons and zero electron change. Add one neutron. Compare Z and A.",
    ],
    concepts: [0, 1, 2],
    questions: [
      {
        prompt: [
          "৮টি প্রোটন ও ১০টি ইলেকট্রন। আয়নটির আধান কত?",
          "Eight protons and ten electrons. What is the ion’s charge?",
        ],
        answer: ["−২", "−2"],
        distractor: ["+২", "+2"],
      },
      {
        prompt: ["কোন হিসাবটি করলে?", "Which calculation works?"],
        answer: ["প্রোটন − ইলেকট্রন", "Protons − electrons"],
        distractor: ["ইলেকট্রন − প্রোটন", "Electrons − protons"],
      },
    ],
    explanation: [
      "প্রোটনের আধান ধনাত্মক। ৮ − ১০ = −২। নিউট্রনের আধান শূন্য।",
      "Protons are positive. 8 − 10 = −2. Neutrons carry no charge.",
    ],
  },
  "7": {
    opening: [
      "চাঁদে যাওয়ার আগে স্কুলব্যাগে ঠিক একই বইগুলো রেখে দিলে।",
      "You pack the same schoolbooks for a trip to the Moon.",
    ],
    experiment: [
      "ভর ১০ কেজি রাখো। দুই জায়গায় ওজন দেখে পৃথিবীতে ফিরে ভর দ্বিগুণ করো। কোন পাঠ দ্বিগুণ হলো?",
      "Set 10 kg. Compare both worlds, return to Earth and double the mass. Which reading doubles?",
    ],
    concepts: [0, 1, 2],
    questions: [
      {
        prompt: [
          "চাঁদে ফিরতে ব্যাগের অর্ধেক জিনিস নামিয়ে মোট ভর অর্ধেক করলে ওজন কী হবে?",
          "On the Moon, halve the total mass of your pack. What happens to its weight there?",
        ],
        answer: ["অর্ধেক হবে", "It halves"],
        distractor: ["একই থাকবে", "It stays the same"],
      },
      {
        prompt: ["কোন রাশিটি এই পরীক্ষায় স্থির?", "What stays fixed in this test?"],
        answer: ["স্থানীয় অভিকর্ষজ ত্বরণ", "Local gravitational acceleration"],
        distractor: ["ব্যাগের ভর", "Mass of the bag"],
      },
    ],
    explanation: [
      "একই স্থানে g স্থির ধরে W = mg। ভর অর্ধেক করলে ওজনও অর্ধেক হয়।",
      "At one location g is effectively fixed. By W = mg, halving mass halves weight.",
    ],
  },
  "8": {
    opening: [
      "বৃষ্টিতে সাইকেলটা বাইরে ছিল। কয়েক দিন পর চেইনের রং পাল্টে গেল।",
      "You left your bike out in the rain. Days later, the chain looks different.",
    ],
    experiment: [
      "শুধু সহগ বদলে দুই পাশে H ও O সমান করো। সবচেয়ে ছোট ধনাত্মক পূর্ণসংখ্যা খুঁজে দেখো।",
      "Change only coefficients to balance H and O. Find the smallest positive whole numbers.",
    ],
    concepts: [1, 2],
    questions: [
      {
        prompt: ["২H₂O-তে অক্সিজেন পরমাণু কয়টি?", "How many oxygen atoms are in 2H₂O?"],
        answer: ["২টি", "Two"],
        distractor: ["৪টি", "Four"],
      },
      {
        prompt: ["সামনের ২ কী বোঝায়?", "What does the leading 2 count?"],
        answer: ["পানির অণু", "Water molecules"],
        distractor: ["প্রতি অণুতে অক্সিজেন", "Oxygen atoms per molecule"],
      },
    ],
    explanation: [
      "প্রতি অণুতে একটি O। দুই অণুতে দুটি O ও চারটি H।",
      "Each molecule has one O. Two molecules contain two O atoms and four H atoms.",
    ],
  },
  "9": {
    opening: [
      "টর্চে নতুন ব্যাটারি লাগিয়েও আলো জ্বলল না। তারের পথটা খেয়াল করো।",
      "The torch stays dark with a new battery. Trace the wire.",
    ],
    experiment: [
      "সুইচ বন্ধ করে ৬ V ও ৩ Ω নাও। ভোল্টেজ না বদলে রোধ ৬ Ω করলে কারেন্ট কী হয়?",
      "Close the switch at 6 V and 3 Ω. Keep voltage fixed and raise resistance to 6 Ω.",
    ],
    concepts: [1, 2],
    questions: [
      {
        prompt: [
          "একটি রোধের দুই প্রান্তে ৯ V, রোধ ৩ Ω। কারেন্ট কত?",
          "A 3 Ω resistor has 9 V across it. What is the current?",
        ],
        answer: ["৩ A", "3 A"],
        distractor: ["২৭ A", "27 A"],
      },
      {
        prompt: [
          "স্থির ভোল্টেজে কারেন্ট অর্ধেক করতে কী করবে?",
          "At fixed voltage, how can you halve the current?",
        ],
        answer: ["রোধ দ্বিগুণ করব", "Double resistance"],
        distractor: ["রোধ অর্ধেক করব", "Halve resistance"],
      },
    ],
    explanation: [
      "I = V/R। ৯ ÷ ৩ = ৩ A। রোধ ৬ Ω হলে প্রবাহ ১.৫ A।",
      "I = V/R. At 3 Ω the current is 3 A. At 6 Ω it drops to 1.5 A.",
    ],
  },
  "10": {
    opening: [
      "লেবুর রসের পাশে দুই রঙের লিটমাস। একটি দিয়েই কি সিদ্ধান্ত নেওয়া যায়?",
      "Two strips sit beside lemon juice. Is one colour enough?",
    ],
    experiment: [
      "pH ৩, ৭ ও ১০ বেছে নাও। কখন দুই কাগজের রংই অপরিবর্তিত থাকে?",
      "Try pH 3, 7 and 10. When do both strips keep their original colours?",
    ],
    concepts: [1, 2],
    questions: [
      {
        prompt: [
          "HCl ও NaOH সম্পূর্ণ প্রশমিত হলে কোন জোড়া তৈরি হয়?",
          "Which pair forms when HCl and NaOH neutralise each other completely?",
        ],
        answer: ["লবণ ও পানি", "Salt and water"],
        distractor: ["শুধু পানি", "Only water"],
      },
      {
        prompt: ["বেশি HCl পড়ে গেলে কী অবশিষ্ট থাকবে?", "What remains if too much HCl is added?"],
        answer: ["অতিরিক্ত অম্ল", "Excess acid"],
        distractor: ["অতিরিক্ত ক্ষার", "Excess alkali"],
      },
    ],
    explanation: [
      "HCl + NaOH → NaCl + H₂O। সমপরিমাণ মোল বিক্রিয়া করে। বাড়তি অম্ল থাকলে দ্রবণ অম্লীয় থাকবে।",
      "HCl + NaOH → NaCl + H₂O. They react mole for mole. Extra acid leaves an acidic solution.",
    ],
  },
  "11": {
    opening: [
      "পানিতে পেন্সিলটা ভাঙা দেখায়। তুলে আনলেই সোজা।",
      "A pencil looks broken in water and straight when lifted out.",
    ],
    experiment: [
      "এবার পানির বদলে আয়না। ২০° ও ৪০° কোণে আলো ফেলো। প্রতিফলন ও প্রতিসরণের পার্থক্য দেখো।",
      "Now switch to a mirror. Try 20° and 40°. Compare reflection with refraction.",
    ],
    concepts: [1, 2],
    questions: [
      {
        prompt: [
          "আয়নার পৃষ্ঠের সঙ্গে রশ্মির কোণ ৩০°। আপতন কোণ কত?",
          "A ray makes 30° with the mirror surface. What is the angle of incidence?",
        ],
        answer: ["৬০°", "60°"],
        distractor: ["৩০°", "30°"],
      },
      {
        prompt: ["আপতন কোণ কোন রেখা থেকে মাপি?", "Which line is the reference?"],
        answer: ["অভিলম্ব", "The normal"],
        distractor: ["আয়নার পৃষ্ঠ", "The mirror surface"],
      },
    ],
    explanation: [
      "অভিলম্ব পৃষ্ঠের সঙ্গে ৯০° কোণ করে। তাই ৯০° − ৩০° = ৬০°।",
      "The normal is perpendicular to the surface. So 90° − 30° = 60°.",
    ],
  },
  "12": {
    opening: [
      "আবহাওয়া অফিসে আজ তোমার প্রথম দিন। উপগ্রহ থেকে মেঘের ছবি এসেছে।",
      "It’s your first day at the weather office. A satellite image arrives.",
    ],
    experiment: [
      "কক্ষপথ বড় করে একই কোণে উপগ্রহের অবস্থান দেখো। এবার বস্তু বদলাও। কেন্দ্রটি কি বদলাল?",
      "Enlarge the orbit at a fixed angle. Switch objects. Does the centre change?",
    ],
    concepts: [0, 2],
    questions: [
      {
        prompt: [
          "পৃথিবী আর চাঁদের মধ্যে সূর্যের গ্রহ কোনটি?",
          "Which is a planet of the Sun, Earth or the Moon?",
        ],
        answer: ["পৃথিবী", "Earth"],
        distractor: ["চাঁদ", "The Moon"],
      },
      {
        prompt: [
          "উপগ্রহ হিসেবে চাঁদ সরাসরি কাকে প্রদক্ষিণ করে?",
          "Which body does the Moon orbit as its satellite?",
        ],
        answer: ["পৃথিবীকে", "Earth"],
        distractor: ["কৃত্রিম উপগ্রহকে", "A spacecraft"],
      },
    ],
    explanation: [
      "পৃথিবী সূর্যকে প্রদক্ষিণ করে। চাঁদ পৃথিবীর চারদিকে ঘুরতে ঘুরতে পৃথিবীর সঙ্গেই সূর্যকে ঘিরে চলে।",
      "Earth orbits the Sun. As the Moon circles Earth, it also travels with Earth around the Sun.",
    ],
  },
  "13": {
    opening: [
      "খেলার পর ক্যানটিনে গিয়ে দেখলে, শেষ ডিমটা বিক্রি হয়ে গেছে।",
      "After the match, the canteen has just sold its last egg.",
    ],
    experiment: [
      "ভাত আর তেল দিয়ে শুরু করো। মাছ ছাড়াই আমিষ ও আঁশ যোগ করতে কোন খাবার বেছে নেবে?",
      "Start with rice and oil. Add sources of protein and fibre without using fish.",
    ],
    concepts: [1],
    questions: [
      {
        prompt: [
          "হিমোগ্লোবিন তৈরিতে কোন খনিজটির ভূমিকা আছে?",
          "Which mineral helps form haemoglobin?",
        ],
        answer: ["আয়রন", "Iron"],
        distractor: ["ক্যালসিয়াম", "Calcium"],
      },
      {
        prompt: ["অক্সিজেন বহনে কোনটি কাজ করে?", "What carries oxygen in red blood cells?"],
        answer: ["হিমোগ্লোবিন", "Haemoglobin"],
        distractor: ["খাদ্যআঁশ", "Dietary fibre"],
      },
    ],
    explanation: [
      "আয়রন হিমোগ্লোবিনের অংশ। ক্যালসিয়াম হাড় ও দাঁতের গঠনে গুরুত্বপূর্ণ।",
      "Iron is part of haemoglobin. Calcium helps build bones and teeth.",
    ],
  },
  "14": {
    opening: [
      "ধানপাতার ওপর ঘাসফড়িং। পাশে বসে আছে একটি ব্যাঙ।",
      "A grasshopper rests on a rice leaf. A frog waits nearby.",
    ],
    experiment: [
      "আগে ঘাস, পরে সাপ কমিয়ে দেখো। কোন প্রাণীর খাবার কমতে পারে আর কার শিকারি কমতে পারে?",
      "Reduce grass, then snakes. Which animal loses food and which loses a predator?",
    ],
    concepts: [0, 2],
    questions: [
      {
        prompt: [
          "বনের ঝরা পাতা পচে গেলে মাটিতে কী ফিরে আসে?",
          "What returns to soil as fallen leaves decay?",
        ],
        answer: ["খনিজ পুষ্টি", "Mineral nutrients"],
        distractor: ["অক্ষত সূর্যালোক", "Intact sunlight"],
      },
      {
        prompt: ["এই কাজে প্রধান ভূমিকা কাদের?", "Who does much of this work?"],
        answer: ["ছত্রাক ও ব্যাকটেরিয়া", "Fungi and bacteria"],
        distractor: ["শুধু শিকারি প্রাণী", "Only predators"],
      },
    ],
    explanation: [
      "বিয়োজক মৃত দেহাবশেষ ভাঙে। পুষ্টি আবার ব্যবহৃত হয়, কিন্তু শক্তি একইভাবে চক্রাকারে ফেরে না।",
      "Decomposers break down remains. Nutrients cycle, while energy flows through the system.",
    ],
  },
};
