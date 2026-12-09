type Text = [bn: string, en: string];
type FieldStory = {
  title: Text;
  narrative: Text;
  invitation: Text;
  example: Text;
  evidence: Text;
};

export const stories: Partial<Record<number, FieldStory>> = {
  1: {
    title: ["আমগাছে শেষ অতিথি","The last visitor to the mango tree"],
    narrative: ["সন্ধ্যায় নীলার ছাদ থেকে আমগাছটা কালো দেখায়। একটা চড়ুই উড়ে গেল। একটু পর আরেকটা ছায়া চক্কর দিয়ে ডালে উল্টো হয়ে ঝুলল। খাতায় নীলা লিখল, ‘আজ দুটো পাখি দেখলাম।’ বুঝি পাতাটা উল্টে লিখল, ‘আমি শুধু দুটো প্রাণীকে উড়তে দেখেছি।’","At dusk the mango tree looks black from Nila’s roof. A sparrow flies off. Another silhouette circles the tree and hangs upside down. Nila writes, “I saw two birds.” Bujhi turns the page and writes, “I saw two animals fly.”"],
    invitation: ["কোন কথাটা নিজের চোখে দেখা, আর কোনটা অনুমান? কাল আলো থাকতে ফিরে গেলে কী জানতে চাইবে?","Which part did they see, and which part did they infer? What would you ask if you came back in daylight?"],
    example: ["দুটো প্রাণীর ডানা কি একই জিনিস দিয়ে তৈরি?","Are the two wings made of the same material?"],
    evidence: ["দিনের আলোয় তোলা কাছের ছবি দুটো পাশাপাশি রাখো। একটি ডানায় পালক, অন্যটিতে আঙুলের মাঝে পাতলা চামড়া। এবার নিজের প্রশ্নে ফিরে দেখো—ছবিতে তার উত্তর আছে, নাকি অন্য প্রমাণ দরকার?","Compare daylight close-ups. One wing has feathers, the other a thin membrane between long fingers. Return to your own question. Can a picture answer it, or would you need different evidence?"],
  },
  2: {
    title: ["রাতারাতি লম্বা শিকড়","The root that grew overnight"],
    narrative: ["রিমা জানালায় রাখা পেঁয়াজের শিকড়ের ছবি তুলেছিল। পরদিন শিকড় লম্বা, কিন্তু গতকালের ছবির কোন অংশটা বেড়েছে বোঝা যাচ্ছে না। বুঝি ছবিতে স্কেলটা দেখিয়ে বলল, ‘পুরো দৈর্ঘ্য তো জানলাম। ভেতরে কী ঘটেছে কী করে জানব?’","Rima photographed an onion root by the window. The next morning it is longer, but she cannot tell which part grew. Bujhi points to the ruler in the photo. “We know the length. What would tell us what happened inside?”"],
    invitation: ["ডগার কাছে আর একটু ওপরে কী তুলনা করলে নতুন কিছু জানতে পারবে?","What could you compare near the tip and farther up to learn something the ruler cannot tell you?"],
    example: ["সব জায়গায় কি একই সংখ্যক কোষ বিভাজনের মাঝপথে দেখা যায়?","Are equal numbers of cells caught dividing in every region?"],
    evidence: ["একই বিবর্ধনে ডগার কাছে ও দূরের সমান এলাকার অণুবীক্ষণচিত্র নাও। প্রতি ৫০টি কোষের মধ্যে কতটি বিভাজনরত গুনে দেখো। শিকড় লম্বা হওয়ার আরেকটি কারণ খুঁজতে এবার কোষের দৈর্ঘ্য তুলনা করো।","Compare equal areas in micrographs at the same magnification. Count how many of 50 cells in each region are dividing. To investigate a second reason for growth, compare cell lengths."],
  },
  3: {
    title: ["কেউ তো চামচ নাড়েনি","Nobody stirred the glass"],
    narrative: ["বুঝির সামনে এক গ্লাস পানিতে এক ফোঁটা নীল রং পড়ল। প্রথমে সরু নীল রেখা, পরে পুরো গ্লাস ফিকে নীল। সায়ন বলল, ‘টেবিলটা নিশ্চয়ই নড়েছিল।’ মীনা বলল, ‘স্থির থাকলেও হতো।’ দুজনেই একই দৃশ্য দেখেছে।","A drop of blue dye falls into Bujhi’s glass of water. A narrow blue trail appears, then the whole glass turns pale blue. “The table must have shaken,” says Sayan. “It would happen even on a still table,” says Mina. Both saw the same glass."],
    invitation: ["দুজনের কথার মধ্যে পার্থক্য ধরার মতো কোন প্রশ্ন করবে?","What question could help distinguish their two explanations?"],
    example: ["টেবিল স্থির রেখে একই জায়গায় রং দিলে কি রঙিন অঞ্চলটা সময়ের সঙ্গে বড় হয়?","If the table stays still, does a drop placed in the same spot spread over time?"],
    evidence: ["সমান তাপমাত্রার দুই গ্লাসে সমান রং দাও। একটি স্থির রাখো, অন্যটি একবার নাড়ো। একই সময়ে ছবি তুলো। নাড়া মেশার গতি বাড়ায় কি না এবং নাড়া ছাড়াও রং ছড়ায় কি না—দুটি ফল আলাদা করে দেখো।","Use equal drops and water at the same temperature. Leave one glass still and stir the other once. Photograph both at matching times. Separate two findings: whether stirring speeds mixing and whether colour spreads without stirring."],
  },
  4: {
    title: ["রান্নাঘরের আলমারিতে চারা","A shoot in the kitchen cupboard"],
    narrative: ["আলমারি খুলতেই ইরা দেখে আলুর গায়ে গোলাপি অঙ্কুর। পাশে বাটিতে ভেজানো শিমেও একটা সাদা ডগা। সে দুটোই আঁকল, কিন্তু আলুর ছবির নিচে ‘বীজ’ লিখতে গিয়ে থামল। এখানে তো কেউ বীজ বোনেনি।","Ira opens the cupboard. A potato has pink shoots. A soaked bean in a bowl has a white tip. She sketches both, then pauses before writing “seed” beneath the potato. Nobody planted a seed here."],
    invitation: ["নতুন গাছের শুরুর জায়গা নিয়ে ছবিদুটো তোমাকে কী প্রশ্ন করতে বাধ্য করে?","What do the two sketches make you wonder about where a new plant begins?"],
    example: ["আলুর যে-কোনো অংশেই কি অঙ্কুর হয়, নাকি চোখ থাকা দরকার?","Can any part of a potato sprout, or does the piece need an eye?"],
    evidence: ["সমান আকারের চোখযুক্ত ও চোখবিহীন কয়েকটি টুকরোর পর্যবেক্ষণ তুলনা করো। আলো ও আর্দ্রতা একই রাখো। প্রথম অঙ্কুরের জায়গা চিহ্নিত করো। শিমের ক্ষেত্রে খুঁজে দেখো ভ্রূণটি কোথায় ছিল।","Compare observations of several equally sized pieces with and without eyes under the same light and moisture. Mark where shoots first appear. In the bean, look for the original position of the embryo."],
  },
  5: {
    title: ["টবটা ঘুরিয়ে দেওয়ার পর","After the pot was turned"],
    narrative: ["সকালে জানালার দিকে ঝুঁকে থাকা চারার টবটি অর্ধেক ঘুরিয়ে দিল রাফি। পাঁচ মিনিট পরে পুরোনো বাঁকটা একই রইল। দুদিন পরে ডগা আবার জানালার দিকে। বুঝি দুই দিনের ছবিতে টবের আঁকা তারাচিহ্নটা মিলিয়ে দেখল।","Rafi turns a pot halfway around. Five minutes later the shoot keeps its old bend. Two days later its tip points towards the window again. Bujhi lines up a star painted on the pot in the two photos."],
    invitation: ["পুরোনো কাণ্ড ঘুরেছে, নাকি নতুন বৃদ্ধির দিক বদলেছে—কী দেখে আলাদা করবে?","Did the old stem turn, or did new growth change direction? What observation could tell them apart?"],
    example: ["ডগার কাছে দুই পাশের সমান দূরত্বের চিহ্ন কি পরে সমান থাকে?","Would equally spaced marks on opposite sides near the tip stay equally far apart?"],
    evidence: ["শুরুর ও পরের বড় করা ছবি একই মাপে রাখো। কোন পাশে চিহ্নের ব্যবধান বেশি বেড়েছে দেখো। সময় লিখে রাখলে এই ধীর সাড়ার সঙ্গে স্নায়ুর দ্রুত সাড়াও তুলনা করা যায়।","Compare enlarged before-and-after photos at the same scale. See which side’s marks spread farther apart. Recording elapsed time also lets you compare this slow response with a rapid nerve response."],
  },
  6: {
    title: ["লেবেল খসে যাওয়া মডেল","The model with a missing label"],
    narrative: ["বিজ্ঞান মেলায় দুটি পরমাণুর মডেলের নাম খুলে পড়েছে। একটির কেন্দ্রে অন্যটির চেয়ে একটি বল বেশি। ‘তাহলে মৌলও আলাদা,’ বলল একজন। বুঝি বলল, ‘আগে রঙের চাবিটা দেখি। সব বল কি একই জিনিস বোঝায়?’","At the science fair two atom models have lost their labels. One nucleus has one more bead than the other. “Different elements, then,” says a visitor. Bujhi looks for the colour key. “Do all the beads stand for the same thing?”"],
    invitation: ["নাম ফেরত বসানোর আগে কোন তথ্য জানতে চাইবে? কেন?","What information would you ask for before replacing the labels, and why?"],
    example: ["বাড়তি বলটি প্রোটন হলে আর নিউট্রন হলে কি একই সিদ্ধান্ত হবে?","Would an extra proton and an extra neutron lead to the same identification?"],
    evidence: ["মডেলে প্রোটন অপরিবর্তিত রেখে একটি নিউট্রন বাড়াও, তারপর শুরুতে ফিরে একটি প্রোটন বাড়াও। প্রতি বার মৌলের পরিচয় ও ভরসংখ্যা লেখো। রঙের অর্থ না জানলে শুধু ছবির ওপর কতটুকু ভরসা করা যায়?","Add a neutron with protons fixed. Reset and add a proton instead. Record identity and mass number each time. How much could the picture alone tell you without its key?"],
  },
  7: {
    title: ["চাঁদে ব্যাগ খুলল কে?","Who unpacked the bag on the Moon?"],
    narrative: ["বুঝি একটা কল্পপরীক্ষা দিল। মুখবন্ধ স্কুলব্যাগ পৃথিবীতে স্প্রিং মিটারে ঝোলানো হলো। চাঁদে একই মিটারে সেই ব্যাগ ঝোলালে কাঁটা অনেক কম উঠল। রুবা বলল, ‘বই হারিয়েছে!’ কিন্তু ব্যাগের সিল অক্ষত।","Bujhi proposes a thought experiment. Hang a sealed schoolbag from a spring scale on Earth. Hang it from the same scale on the Moon and the reading drops. “Some books are missing!” says Ruba. The seal is still intact."],
    invitation: ["বই না হারিয়েও পাঠ বদলাতে পারে কি? মিটারটা আসলে কী মাপছে তা কীভাবে বুঝবে?","Could the reading change with every book still inside? How could you tell what the scale measures?"],
    example: ["একই ভর রেখে শুধু জায়গা বদলালে নিউটনের পাঠ কী হয়?","What happens to the reading in newtons if only the location changes?"],
    evidence: ["মডেলে ব্যাগের ভর স্থির রেখে পৃথিবী ও চাঁদের পাঠ লেখো। তারপর পৃথিবীতেই ভর কমাও। দুই কারণেই পাঠ কমতে পারে—শুধু একটি পাঠ দেখে কারণ বলা যায় কি?","Keep the bag’s mass fixed in the model and record both locations. Then reduce the mass on Earth. Both changes can lower the reading. Could one reading alone identify its cause?"],
  },
  8: {
  "title": [
    "চেইনে বাদামি দাগ",
    "A brown mark on the chain"
  ],
  "narrative": [
    "বৃষ্টির পর সাইকেলের চেইনে বাদামি দাগ। তানভীর বলল, ‘রাস্তার কাদা।’ ভেজা কাপড়ে কিছুটা উঠল, কিন্তু খাঁজে খসখসে স্তর রয়ে গেল। বুঝি দোকানের নতুন চেইনটা পাশে রাখল।",
    "After the rain, Tanvir spots brown patches on his bicycle chain. “Road mud,” he says. A damp cloth lifts some of it, but a rough layer stays in the grooves. Bujhi holds a new chain alongside it."
  ],
  "invitation": [
    "কাদা লেগেছে, নাকি ধাতুর ওপর নতুন পদার্থ তৈরি হয়েছে? কী প্রশ্ন করলে পার্থক্য ধরতে পারবে?",
    "What question could distinguish deposited dirt from a new substance forming on the metal?"
  ],
  "example": [
    "কাদা ছাড়াই পরিষ্কার লোহায় এমন স্তর তৈরি হতে পারে কি?",
    "Could a similar layer form on clean iron without mud?"
  ],
  "evidence": [
    "একই রকম পরিষ্কার লোহার টুকরোর একটি শুকনো আর একটি স্যাঁতসেঁতে বাতাসে রেখে কয়েক দিনের ছবি তুলনা করো। কোন ফল কাদার ব্যাখ্যাকে দুর্বল করবে?",
    "Compare photographs of matching clean iron pieces kept in dry and damp air for several days. Which result would weaken the mud explanation?"
  ]
},
  9: {
  "title": [
    "ব্যাটারি নতুন, বাতি নিভে",
    "A new battery and a dark lamp"
  ],
  "narrative": [
    "স্কুলের প্রদর্শনীতে ব্যাটারি বদলানোর পরও ছোট বাতিটা জ্বলল না। নীলা আরেকটা ব্যাটারি আনতে যাচ্ছিল। বুঝি বর্তনীর ছবিতে আঙুল রাখল, ‘তারটা কোথায় গিয়ে থেমেছে দেখেছ?’",
    "At the school exhibition a miniature lamp stays dark even after Nila fits a new battery. She reaches for another one. Bujhi puts a finger on the circuit drawing. “Have you followed the wire all the way round?”"
  ],
  "invitation": [
    "কোন অংশ বদলানোর আগে কী জানতে চাইবে?",
    "What would you ask before replacing anything?"
  ],
  "example": [
    "ব্যাটারির এক প্রান্ত থেকে বাতি হয়ে আরেক প্রান্তে অবিচ্ছিন্ন পথ আছে কি?",
    "Is there a continuous path from one terminal through the lamp to the other?"
  ],
  "evidence": [
    "ছবিতে পথটি অনুসরণ করো। মডেলে শুধু সুইচের অবস্থান বদলাও। যদি বাতি জ্বলে, ব্যাটারি নিয়ে নীলার অনুমান কতটা টিকবে?",
    "Trace the drawing. Change only the switch position in the model. If the lamp lights, how well does Nila’s battery explanation hold up?"
  ]
},
  10: {
  "title": [
    "নামহীন দুই নমুনা",
    "Two samples without labels"
  ],
  "narrative": [
    "বুঝির ভার্চুয়াল ল্যাবে দুটি স্বচ্ছ নমুনার নাম ঢাকা। লাল লিটমাস দুটিতেই লাল রইল। ‘একই দ্রবণ!’ বলল ইরা। আরেক শিক্ষার্থী নীল কাগজটা তুলে নিল।",
    "In Bujhi’s virtual lab the names of two clear samples are hidden. Red litmus stays red in both. “Same solution!” says Ira. Another student reaches for the blue strips."
  ],
  "invitation": [
    "একটি পরীক্ষায় একই ফল পেলেই কি নমুনা দুটো এক? আর কী জানতে চাইবে?",
    "Does a matching result in one test mean the samples are identical? What would you ask next?"
  ],
  "example": [
    "একটি অম্লীয় আর অন্যটি নিরপেক্ষ হলেও কি প্রথম ফল একই হতো?",
    "Could an acid and a neutral solution give the same first result?"
  ],
  "evidence": [
    "নীল লিটমাসের ফল আগে অনুমান করো, পরে মডেলে মেলাও। ভিন্ন ফল কী প্রমাণ করবে? একই ফল পেলেও কি দ্রবণের সঠিক নাম জানা যাবে?",
    "Predict the blue-litmus results, then compare with the model. What would different results establish? Could matching results reveal the exact substances?"
  ]
},
  11: {
  "title": [
    "ভাঙেনি যে পেন্সিল",
    "The pencil that never broke"
  ],
  "narrative": [
    "গ্লাসে পেন্সিল রেখে লাবণী আঁকতে বসেছে। পানির কিনারায় পেন্সিলটা যেন এক পাশে সরে গেছে। তুলে দেখল একদম সোজা। আবার ডোবাতেই একই দৃশ্য। এবার সে পেন্সিল ধরল না, শুধু নিজের চোখের জায়গা বদলাল।",
    "Laboni sketches a pencil standing in water. At the waterline it seems to jump sideways. She lifts it out. Perfectly straight. Back in the water, the jump returns. This time she moves only her eyes."
  ],
  "invitation": [
    "বস্তু বদলেছে, নাকি দেখার অবস্থা বদলেছে? কোন প্রশ্নটি পরীক্ষা করবে?",
    "What could you ask to distinguish a change in the object from a change in how you see it?"
  ],
  "example": [
    "পেন্সিল ও গ্লাস স্থির রেখে দেখার কোণ বদলালে আপাত সরণ কি বদলায়?",
    "Does the apparent shift change when only the viewing angle changes?"
  ],
  "evidence": [
    "দুটি অবস্থান থেকে পানির রেখা ও পেন্সিলের দুই অংশ আঁকো। মডেলে পানি থেকে চোখে আসা রশ্মির পথ অনুসরণ করো। কোন ফল তোমার প্রথম ব্যাখ্যা বদলাবে?",
    "Sketch the waterline and both parts from two positions. Trace the light from water towards the eye in the model. What result would change your first explanation?"
  ]
},
  12: {
  "title": [
    "এক ছবিতে ঝড় কোন দিকে?",
    "Which way is the storm moving?"
  ],
  "narrative": [
    "খবরে বঙ্গোপসাগরের ওপর সাদা মেঘের পাক দেখা গেল। রাফি বলল, ‘ওটা উত্তরে আসছে।’ বুঝি ছবির সময়টা ঢেকে বলল, ‘পাকটা কোথায় বলতে পারি। কিন্তু কোন দিকে যাচ্ছে বললে কী দেখে?’",
    "The weather bulletin shows a white swirl above the Bay of Bengal. “It’s heading north,” says Rafi. Bujhi covers the timestamp. “I can point to where the swirl is. Which part tells you where it’s going?”"
  ],
  "invitation": [
    "দিক বোঝার জন্য উপগ্রহের কাছে আর কী চাইবে?",
    "What else would you ask the satellite for before stating a direction?"
  ],
  "example": [
    "একই মানচিত্রে এক ঘণ্টা পর মেঘের কেন্দ্র কোথায় থাকবে?",
    "Where will the centre appear an hour later on the same map?"
  ],
  "evidence": [
    "পরপর তোলা ছবিতে উপকূলরেখা মিলিয়ে কেন্দ্র চিহ্নিত করো। কেন্দ্রের চারপাশে মেঘ ঘোরা আর কেন্দ্র সরে যাওয়ার জন্য আলাদা তীর আঁকো।",
    "Align the coastlines in consecutive images and mark each centre. Draw separate arrows for clouds turning around the centre and for the centre moving across the map."
  ]
},
  13: {
  "title": [
    "পেট ভরেছে, তারপর?",
    "What does “I’m full” tell us?"
  ],
  "narrative": [
    "দুপুরে তৃষা ভাতের পাশে ডাল আর শাক নিল। পাশে বসা বন্ধু শুধু ভাত নিয়ে বলল, ‘আমারও তো পেট ভরেছে।’ খালি থালা দুটো দেখে বুঝি ভাবল, খাওয়া শেষ বোঝা যায়। কিন্তু খাবার দুটো দেহকে কী দিয়েছে?",
    "At lunch Trisha serves rice, lentils and greens. Her friend eats rice and says, “I’m full too.” Looking at their empty plates, Bujhi can tell both have finished. What can the plates tell her about what each meal provided?"
  ],
  "invitation": [
    "দুজনের পুষ্টি নিয়ে সিদ্ধান্তে পৌঁছানোর আগে কী জানতে চাইবে?",
    "What would you ask before drawing a conclusion about either student’s nutrition?"
  ],
  "example": [
    "সমান পরিমাণ ভাতের সঙ্গে ডাল যোগ করলে কোন পুষ্টি উপাদানের উৎস বাড়ে?",
    "If the rice portion stays the same, what nutrient sources does adding lentils bring?"
  ],
  "evidence": [
    "উপাদান ও পরিমাণ লিখে দুটি কাল্পনিক থালা তুলনা করো। ডালের আমিষ ও আঁশ চিহ্নিত করো। কোন প্রশ্নের উত্তর এক বেলার তথ্য দিয়ে দেওয়া যায়?",
    "Compare two model plates with written ingredients and portions. Identify protein and fibre from lentils. Which questions can one lunch actually answer?"
  ]
},
  14: {
  "title": [
    "ধানখেতে ব্যাঙ ডাকেনি",
    "A quiet evening in the paddy"
  ],
  "narrative": [
    "গত বর্ষায় দাদুর ধানখেতে সন্ধ্যা হলেই ব্যাঙ ডাকত। আজ চুপচাপ। পাতায় ঘাসফড়িং দেখে মীরা বলল, ‘ব্যাঙ কমে গেছে।’ বুঝি ঘড়ি দেখে বলল, ‘আজ তো আমরা ঘণ্টাখানেক আগেই এসেছি।’",
    "Last monsoon Mira heard frogs every evening in her grandfather’s paddy. Today it is quiet. She spots a grasshopper and says, “There must be fewer frogs now.” Bujhi checks her watch. “We came an hour earlier today.”"
  ],
  "invitation": [
    "ব্যাঙ কমেছে, নাকি দেখার সময় বদলেছে? এমন কী প্রশ্ন করবে যার উত্তর মাঠে খুঁজতে পারবে?",
    "How could you frame a field question that separates fewer frogs from a different observation time?"
  ],
  "example": [
    "একই জায়গায় একই সময়ে সমান সময় ধরে দেখলে কয়দিনে কত ব্যাঙ দেখা বা শোনা যায়?",
    "How many frogs are seen or heard across several visits to the same place at the same hour for the same duration?"
  ],
  "evidence": [
    "সময় ও বৃষ্টির তথ্যসহ পর্যবেক্ষণ লেখো। এক সন্ধ্যার নীরবতা থেকে ব্যাঙের সংখ্যা জানা যায় না। তারপর খাদ্যজালের মডেলে ব্যাঙ কমিয়ে ঘাসফড়িংয়ের কী হতে পারে অনুমান করো। মাঠে দেখা আর মডেলের অনুমান আলাদা করে লেখো।",
    "Record time and rainfall with each observation. One silent evening cannot establish a population count. Then reduce frogs in the food-web model and predict what happens to grasshoppers. Record that prediction separately from the field observations."
  ]
},
};
