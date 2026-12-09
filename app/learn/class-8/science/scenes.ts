type Text = [bn: string, en: string];
type Scene = {
  alt: Text;
  question: Text;
  answers: [Text, Text];
  feedback: [Text, Text];
  correct: 0 | 1;
};

export const scenes: Record<number, Scene> = {
  1: {
    alt: ["বাদুড় আর চড়ুই ডানা মেলে উড়ছে।","A bat and a sparrow in flight."],
    question: ["দুটোরই ডানা আছে। শুধু কোনটির পালক আছে?","Both have wings. Which one has feathers?"],
    answers: [["বাদুড়ের","The bat"],["চড়ুইয়ের","The sparrow"]],
    feedback: [["বাদুড়ের ডানায় আঙুলের মাঝে চামড়ার পর্দা। এবার চড়ুইয়ের ডানার কিনারা দেখো।","A bat’s wing has skin stretched between its fingers. Look at the edge of the sparrow’s wing."],["চড়ুইয়ের পালক তাকে পাখি হিসেবে চেনায়। উড়তে পারা দিয়ে দুটোকে আলাদা করা যেত না।","The sparrow’s feathers identify it as a bird. Flight alone could not distinguish the two."]],
    correct: 1,
  },
  2: {
    alt: ["অণুবীক্ষণ যন্ত্রের পাশে পেঁয়াজের শিকড়।","Onion roots beside a microscope."],
    question: ["শিকড় লম্বা হচ্ছে। ডগার কোষে কোন বিভাজন খুঁজব?","The root is growing longer. Which division should we look for near its tip?"],
    answers: [["মাইটোসিস","Mitosis"],["মিয়োসিস","Meiosis"]],
    feedback: [["মাইটোসিসে নতুন দেহকোষ তৈরি হয়। পরে কোষগুলো লম্বা হয়েও শিকড়ের দৈর্ঘ্য বাড়ায়।","Mitosis adds new body cells. Elongation of those cells also lengthens the root."],["মিয়োসিসে ক্রোমোজোমের সংখ্যা অর্ধেক হয়। শিকড়ের নতুন দেহকোষে আগের সংখ্যাটিই দরকার।","Meiosis halves the chromosome count. New root cells need to keep the original count."]],
    correct: 0,
  },
  3: {
    alt: ["পানিতে নীল রঙের একটি ফোঁটা ছড়াচ্ছে।","A drop of blue dye spreading through water."],
    question: ["রং সমানভাবে ছড়িয়ে গেলে একটি কণাকে দেখলে কী দেখতে পাবে?","Once the colour looks even, what would you see if you could follow one particle?"],
    answers: [["কণাটি থেমে গেছে","It has stopped"],["কণাটি এখনও চলছে","It is still moving"]],
    feedback: [["দুই দিকে সমান হারে কণা যেতে পারে। তাতে রং একই রকম দেখালেও কণাগুলো থামে না।","Equal rates of crossing can keep the colour uniform while individual particles continue moving."],["একটি কণা তখনও এলোমেলো পথে চলে। ল্যাবে সমান ঘনত্ব বেছে চলাচল দেখো।","An individual particle still moves randomly. Choose equal concentrations in the lab and watch."]],
    correct: 1,
  },
  4: {
    alt: ["অঙ্কুরিত আলু ও শিকড় বের হওয়া শিমবীজ।","A sprouting potato and a germinating bean."],
    question: ["আলুর নতুন কাণ্ডটা কোথা থেকে বেরোয়?","Where does a potato’s new shoot start?"],
    answers: [["আলুর চোখের কুঁড়ি থেকে","A bud in the potato eye"],["আলুর ভেতরে লুকানো বীজ থেকে","A seed hidden inside the potato"]],
    feedback: [["আলুর চোখ কাণ্ডের কুঁড়ি। পাশের শিমের চারাটি বীজের ভ্রূণ থেকে জন্মায়।","The eye is a stem bud. The neighbouring bean seedling grows from a seed embryo."],["আলু একটি স্ফীত কাণ্ড। তার গায়ে ছোট চোখগুলো খুঁজে দেখো।","A potato is a swollen stem. Look for the small eyes on its surface."]],
    correct: 0,
  },
  5: {
    alt: ["জানালার আলোর দিকে হেলে থাকা সবুজ চারা।","A green shoot leaning towards a sunlit window."],
    question: ["কাণ্ডটা আলোর দিকে বাঁকতে কোন পাশ বেশি লম্বা হয়েছে?","Which side of the shoot elongated more to bend it towards the light?"],
    answers: [["আলোর দিক","The lit side"],["ছায়ার দিক","The shaded side"]],
    feedback: [["একটি বাঁকানো রেখার বাইরের পাশটা বেশি লম্বা। চারার বাইরের বাঁকটি কোন দিকে?","The outside of a bend is longer. Which side forms the outside of this curve?"],["ছায়ার পাশে বেশি প্রসারণ কাণ্ডকে আলোর দিকে বাঁকায়।","Greater elongation on the shaded side bends the shoot towards light."]],
    correct: 1,
  },
  6: {
    alt: ["রঙিন গোলক দিয়ে তৈরি পরমাণুর শিক্ষামডেল।","A classroom atom model made with coloured spheres."],
    question: ["কেন্দ্র থেকে একটি নিউট্রন সরালাম। কোন সংখ্যাটি বদলাবে?","Remove one neutron from the nucleus. Which number changes?"],
    answers: [["ভরসংখ্যা","Mass number"],["পারমাণবিক সংখ্যা","Atomic number"]],
    feedback: [["ভরসংখ্যা প্রোটন ও নিউট্রনের যোগফল। একটি নিউট্রন সরালে সেটি এক কমে।","Mass number counts protons plus neutrons. Removing one neutron lowers it by one."],["পারমাণবিক সংখ্যা শুধু প্রোটন গোনে। আমি কোন কণাটি সরিয়েছিলাম?","Atomic number counts only protons. Which particle did I remove?"]],
    correct: 0,
  },
  7: {
    alt: ["চাঁদের পৃষ্ঠে একটি ব্যাগ, পেছনে পৃথিবী।","A bag on the Moon with Earth in the distance."],
    question: ["পৃথিবী থেকে একই ব্যাগ এখানে আনলে কোন মিটার কম দেখাবে?","Bring the same bag here from Earth. Which measurement decreases?"],
    answers: [["ভর, কিলোগ্রামে","Mass in kilograms"],["ওজন, নিউটনে","Weight in newtons"]],
    feedback: [["ব্যাগ থেকে কিছুই সরানো হয়নি। ভর একই থাকে। কোন মাপটি মহাকর্ষের ওপর নির্ভর করে?","Nothing was removed from the bag, so its mass is unchanged. Which measurement depends on gravity?"],["চাঁদে অভিকর্ষজ ত্বরণ কম। তাই একই ভরের ব্যাগের ওপর মহাকর্ষ বল কম।","The Moon’s gravitational acceleration is lower, so the force on the same mass is smaller."]],
    correct: 1,
  },
  8: {
    alt: ["মরিচা পড়া ও পরিষ্কার ধাতব সাইকেলের চেইন।","Rusty and clean metal bicycle chains."],
    question: ["বাদামি স্তরটি ঘষে সরানো যায়। স্তরটি তৈরি হওয়া কোন পরিবর্তন?","The brown layer can be scraped off. What kind of change formed it?"],
    answers: [["রাসায়নিক","Chemical"],["শুধু ভৌত","Only physical"]],
    feedback: [["লোহা পানি ও অক্সিজেনের উপস্থিতিতে বিক্রিয়া করে মরিচা তৈরি করেছে।","Iron reacted in the presence of water and oxygen to form rust."],["ঘষে সরানো ভৌত কাজ। প্রশ্নটি ভেবে দেখো স্তরটি কীভাবে তৈরি হয়েছিল।","Scraping is physical. Think about how the layer formed before it was scraped."]],
    correct: 0,
  },
  9: {
    alt: ["ব্যাটারি ও বাতির বর্তনীতে নিচের সুইচটি খোলা।","A battery and lamp circuit with an open switch at the bottom."],
    question: ["নিচের ফাঁকটা দেখো। বাতি জ্বালাতে কী লাগবে?","Look at the gap at the bottom. What does the lamp need to light?"],
    answers: [["শুধু লম্বা তার","Just a longer wire"],["অন্য প্রান্তে ফেরার পূর্ণ পথ","A complete return path"]],
    feedback: [["তার যতই লম্বা হোক, পথ খোলা থাকলে স্থায়ী ধারা চলবে না।","However long the wire is, an open path cannot sustain current."],["সুইচ বন্ধ করলে ফাঁকটি জোড়া লাগে। তখন ব্যাটারি থেকে বাতি হয়ে ফেরার পথ সম্পূর্ণ।","Closing the switch bridges the gap and completes the path through the lamp and back to the battery."]],
    correct: 1,
  },
  10: {
    alt: ["লেবু, নমুনা ও লাল-নীল নির্দেশক কাগজ।","Lemon, samples and red and blue indicator strips."],
    question: ["লেবুর রসে কোন কাগজের রং বদলানো দেখবে?","Which paper would change colour in lemon juice?"],
    answers: [["নীল লিটমাস","Blue litmus"],["লাল লিটমাস","Red litmus"]],
    feedback: [["লেবুর রস অম্লীয়। নীল লিটমাস লাল হবে।","Lemon juice is acidic. Blue litmus turns red."],["অম্লে লাল লিটমাস লালই থাকে। এবার অন্য রঙের কাগজটি ভাবো।","Red litmus stays red in acid. Consider the other strip."]],
    correct: 0,
  },
  11: {
    alt: ["পানিভরা গ্লাসে আংশিক ডোবানো পেন্সিল।","A pencil partly submerged in a glass of water."],
    question: ["পেন্সিলটা না সরিয়েই বাঁকা দেখায়। কোন পথ বদলেছে?","The pencil looks bent without moving. What changed direction?"],
    answers: [["পেন্সিলের কাঠ","The wood of the pencil"],["চোখে আসা আলোকরশ্মি","Light reaching the eye"]],
    feedback: [["পেন্সিল তুলে দেখলে সোজাই পাবে। পানি ও বাতাসের সীমায় কী ঘটে?","The pencil is straight when lifted out. What happens at the water–air boundary?"],["পানি থেকে বাতাসে তির্যকভাবে যাওয়া আলো প্রতিসরিত হয়। তাই ডোবা অংশটি অন্য জায়গায় দেখা যায়।","Light crossing obliquely from water to air refracts. The submerged part appears displaced."]],
    correct: 1,
  },
  12: {
    alt: ["পৃথিবীর মেঘের ওপর কক্ষপথে আবহাওয়া উপগ্রহ।","A weather satellite in orbit above clouds."],
    question: ["ঝড় কোন দিকে সরছে বুঝতে কোন ছবি চাইবে?","Which pictures would let you track the storm’s motion?"],
    answers: [["একই জায়গার ভিন্ন সময়ের ছবি","The same region at different times"],["একই সময়ের একই ছবির দুটি কপি","Two copies of the same instant"]],
    feedback: [["সময় অনুযায়ী মেঘের অবস্থান মেলালে সরার দিক বোঝা যায়।","Compare cloud positions across time to infer the direction of travel."],["কপি দুটিতে অবস্থান একই। সরার দিক ধরতে সময়ের পরিবর্তন দরকার।","The copies have identical positions. To infer motion you need a time difference."]],
    correct: 0,
  },
  13: {
    alt: ["থালায় ভাত, ডাল, ডিম ও শাক।","A plate of rice, lentils, egg and greens."],
    question: ["আজ ডিম নেই। এই থালার কোন খাবারটি আমিষের একটি ভালো উৎস?","No egg today. Which food on this plate is still a good protein source?"],
    answers: [["রান্নার তেল","Cooking oil"],["ডাল","Lentils"]],
    feedback: [["তেল প্রধানত স্নেহ দেয়। এবার শস্যদানার পাশে থাকা ডালটির কথা ভাবো।","Oil supplies mostly fat. Think about the pulses served alongside the rice."],["ডাল আমিষের পাশাপাশি শর্করা ও আঁশ দেয়। একটি খাবারে একাধিক পুষ্টি উপাদান থাকে।","Lentils supply protein as well as carbohydrate and fibre. One food can contribute several nutrients."]],
    correct: 1,
  },
  14: {
    alt: ["ধানগাছে ঘাসফড়িং ও কাছেই একটি ব্যাঙ।","A grasshopper and a frog among rice plants."],
    question: ["ব্যাঙ ঘাসফড়িং খেলে শক্তির তীরটা কোন দিকে আঁকবে?","When a frog eats a grasshopper, which way should the energy arrow point?"],
    answers: [["ঘাসফড়িং → ব্যাঙ","Grasshopper → frog"],["ব্যাঙ → ঘাসফড়িং","Frog → grasshopper"]],
    feedback: [["ঘাসফড়িংয়ের দেহে সঞ্চিত শক্তির কিছু অংশ খাওয়ার মাধ্যমে ব্যাঙ পায়।","By eating the grasshopper, the frog receives some of the energy stored in its body."],["তীরটি কে কাকে ধরল তা দেখায় না। খাবারে থাকা শক্তি শেষে কার কাছে যায়?","The arrow tracks energy transfer. Which animal receives energy from the food?"]],
    correct: 0,
  },
};
