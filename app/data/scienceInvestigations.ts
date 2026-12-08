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
};
