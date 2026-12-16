type WriterLife = {
  birth: string;
  death?: string;
  disappeared?: string;
  story: string;
  note?: string;
  sources: string[];
};
export const writerLives: Partial<Record<string, WriterLife>> = {
  "sarat-chandra-chattopadhyay": {
    birth: "১৫ সেপ্টেম্বর ১৮৭৬",
    death: "১৬ জানুয়ারি ১৯৩৮",
    story:
      "হুগলির দেবানন্দপুরে জন্ম শরৎচন্দ্রের। জীবিকার জন্য তিনি বার্মার রেঙ্গুনে চাকরি করেন। সাধারণ মানুষের দুঃখ আর সমাজের বাধা তাঁর ‘দেবদাস’ ও ‘শ্রীকান্ত’ উপন্যাসে জায়গা পেয়েছে।",
    sources: [
      "https://en.banglapedia.org/index.php?title=Chattopadhyay%2C_Sharat_Chandra",
      "https://bn.banglapedia.org/index.php?title=%E0%A6%9A%E0%A6%9F%E0%A7%8D%E0%A6%9F%E0%A7%8B%E0%A6%AA%E0%A6%BE%E0%A6%A7%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AF%E0%A6%BC%2C_%E0%A6%B6%E0%A6%B0%E0%A7%8E%E0%A6%9A%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A7%8D%E0%A6%B0",
    ],
  },
  "bibhutibhushan-bandyopadhyay": {
    birth: "১২ সেপ্টেম্বর ১৮৯৪",
    death: "১ নভেম্বর ১৯৫০",
    story:
      "শিক্ষকতা দিয়ে কর্মজীবন শুরু করেন বিভূতিভূষণ। পরে বিহারে জমিদারির কাজ করতে গিয়ে খুব কাছ থেকে বন আর সেখানকার মানুষের জীবন দেখেন। সেই অভিজ্ঞতা থেকে লিখেছেন ‘আরণ্যক’।",
    sources: [
      "https://en.banglapedia.org/index.php?title=Bandyopadhyay%2C_Bibhutibhushan",
      "https://bn.banglapedia.org/index.php/%E0%A6%AC%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A7%8B%E0%A6%AA%E0%A6%BE%E0%A6%A7%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AF%E0%A6%BC%2C_%E0%A6%AC%E0%A6%BF%E0%A6%AD%E0%A7%82%E0%A6%A4%E0%A6%BF%E0%A6%AD%E0%A7%82%E0%A6%B7%E0%A6%A3",
    ],
  },
  "kazi-nazrul-islam": {
    birth: "১১ জ্যৈষ্ঠ ১৩০৬ বঙ্গাব্দ (১৮৯৯)",
    death: "২৯ আগস্ট ১৯৭৬",
    story:
      "চুরুলিয়ার কিশোর নজরুল লেটো দলে গান ও পালা লিখতেন। পরে সেনাবাহিনীতে যোগ দেন। অন্যায়ের বিরুদ্ধে তাঁর কণ্ঠ শোনা যায় ‘বিদ্রোহী’ কবিতায়। তিনি বাংলাদেশের জাতীয় কবি।",
    sources: [
      "https://www.bssnews.net/bangla/national/201996",
      "https://en.banglapedia.org/index.php?title=Islam%2C_Kazi_Nazrul",
    ],
  },
  "motaher-hossain-chowdhury": {
    birth: "১ এপ্রিল ১৯০৩",
    death: "১৮ সেপ্টেম্বর ১৯৫৬",
    story:
      "শিক্ষকতার পাশাপাশি মোতাহের হোসেন চৌধুরী ঢাকার বুদ্ধির মুক্তি আন্দোলনে যুক্ত হন। মানুষ কীভাবে নিজের বিবেচনায় সুন্দর জীবন গড়তে পারে, সেই ভাবনা তাঁর ‘সংস্কৃতি-কথা’ বইয়ে পাওয়া যায়।",
    sources: [
      "https://teachers.gov.bd/index.php/content/details/1690708",
      "https://medialrt.org/%E0%A6%AE%E0%A7%8B%E0%A6%A4%E0%A6%BE%E0%A6%B9%E0%A7%87%E0%A6%B0-%E0%A6%B9%E0%A7%8B%E0%A6%B8%E0%A7%87%E0%A6%A8-%E0%A6%9A%E0%A7%8C%E0%A6%A7%E0%A7%81%E0%A6%B0%E0%A7%80/",
    ],
  },
  "manik-bandyopadhyay": {
    birth: "১৯ মে ১৯০৮",
    death: "৩ ডিসেম্বর ১৯৫৬",
    story:
      "মানিকের আসল নাম প্রবোধকুমার। কলেজে গণিত পড়ার সময় বন্ধুদের সঙ্গে বাজি ধরে লেখেন তাঁর প্রথম গল্প ‘অতসী মামী’। পরে ‘পদ্মানদীর মাঝি’তে তুলে ধরেন জেলেদের জীবন।",
    sources: [
      "https://www.prothomalo.com/onnoalo/ak7pp81m8u",
      "https://en.banglapedia.org/index.php?title=Bandyopadhyay%2C_Manik",
    ],
    note: "জন্মদিন হিসেবে প্রথম আলোতে ১৯ মে এবং বাংলাপিডিয়ার ইংরেজি সংস্করণে ২৯ মে উল্লেখ আছে।",
  },
  "mamtazuddin-ahmed": {
    birth: "১৮ জানুয়ারি ১৯৩৫",
    death: "২ জুন ২০১৯",
    story:
      "মালদহে জন্ম মমতাজউদ্দীন আহমদের। কলেজে বাংলা পড়ানোর পাশাপাশি তিনি নাটক লিখতেন, অভিনয় করতেন এবং নির্দেশনা দিতেন। তাঁর নাটকে হাসির আড়ালে সমাজের নানা অসংগতি ধরা পড়ে।",
    sources: ["https://bdnews24.com/bangladesh/playwright-momtazuddin-dies-at-84"],
  },
  "mustafa-monwar": {
    birth: "১ সেপ্টেম্বর ১৯৩৫",
    death: "২৯ জুন ২০২৬",
    story:
      "কলকাতায় চারুকলা শিখে মুস্তাফা মনোয়ার শিক্ষকতা ও টেলিভিশনের কাজে যুক্ত হন। তাঁর হাতে পুতুলও গল্পের চরিত্র হয়ে উঠত। টেলিভিশনের ‘মনের কথা’ অনুষ্ঠানে শিশুরা চিনেছিল পুতুল পারুলকে।",
    sources: [
      "https://www.prothomalo.com/onnoalo/arts/whys180xgt",
      "https://bangla.bdnews24.com/tube/d91c9fd4b444",
    ],
  },
  "bipradash-barua": {
    birth: "২০ সেপ্টেম্বর ১৯৪০",
    story:
      "চট্টগ্রামের ইছামতী গ্রামে জন্ম বিপ্রদাশ বড়ুয়ার। দেশের নানা প্রান্তে ঘুরে পাখি, গাছপালা আর সমুদ্রের গল্প লিখেছেন। শিশুদের জন্যও লিখেছেন প্রকৃতি ও ভ্রমণের বই।",
    sources: [
      "https://adornbooks.com/authors/69/",
      "https://www.prothomalo.com/amp/story/lifestyle/%E2%80%98%E0%A6%86%E0%A6%AE%E0%A6%BF-%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%95%E0%A7%83%E0%A6%A4%E0%A6%BF%E0%A6%B0-%E0%A6%B8%E0%A6%A8%E0%A7%8D%E0%A6%A4%E0%A6%BE%E0%A6%A8%E2%80%99",
    ],
  },
  "shamsuzzaman-khan": {
    birth: "২৯ ডিসেম্বর ১৯৪০",
    death: "১৪ এপ্রিল ২০২১",
    story:
      "মানিকগঞ্জের চারিগ্রামে জন্ম শামসুজ্জামান খানের। শিক্ষকতা দিয়ে কর্মজীবন শুরু করে পরে বাংলা একাডেমির মহাপরিচালক হন। বাংলাদেশের বিভিন্ন জেলার লোককথা ও লোকসংস্কৃতি সংগ্রহ ও সম্পাদনায় নেতৃত্ব দেন।",
    sources: [
      "https://www.newagebd.net/article/135347/index.php",
      "https://www.prothomalo.com/onnoalo/treatise/%E0%A6%A8%E0%A6%BF%E0%A6%B0%E0%A6%B9%E0%A6%82%E0%A6%95%E0%A6%BE%E0%A6%B0-%E0%A6%8F%E0%A6%95-%E0%A6%AC%E0%A6%BF%E0%A6%A6%E0%A7%8D%E0%A6%AC%E0%A6%BE%E0%A6%A8%E0%A7%87%E0%A6%B0-%E0%A6%AC%E0%A6%BF%E0%A6%A6%E0%A6%BE%E0%A7%9F",
    ],
  },
  "humayun-azad": {
    birth: "২৮ এপ্রিল ১৯৪৭",
    death: "১২ আগস্ট ২০০৪",
    story:
      "স্কটল্যান্ডের এডিনবরায় ভাষাবিজ্ঞান নিয়ে গবেষণা করেন হুমায়ুন আজাদ। পরে ঢাকা বিশ্ববিদ্যালয়ে বাংলা পড়ান। ছোটদের জন্য ‘কতো নদী সরোবর’ বইয়ে বাংলা ভাষার ইতিহাসকে গল্পের মতো করে বলেছেন।",
    sources: [
      "https://en.banglapedia.org/index.php?title=Azad%2C_Humayun",
      "https://teachers.gov.bd/shared/contents/2021/April/28/blogs/file_203237_1619578828.pdf#page=1",
    ],
  },
  "lalon-shah": {
    birth: "আনুমানিক ১৭৭৪",
    death: "১৭ অক্টোবর ১৮৯০",
    story:
      "লালনের জন্মস্থান ও শৈশব নিয়ে নানা মত আছে। কুষ্টিয়ার ছেঁউড়িয়ার আখড়ায় তিনি শিষ্যদের সঙ্গে গান ও সাধনায় জীবন কাটান। তাঁর গানে বারবার ফিরে আসে প্রশ্ন, জাতপাত দিয়ে কি মানুষকে চেনা যায়?",
    sources: [
      "https://sufibangla.com/index.php/%E0%A6%B2%E0%A6%BE%E0%A6%B2%E0%A6%A8_%E0%A6%B6%E0%A6%BE%E0%A6%B9",
      "https://www.prothomalo.com/entertainment/song/xyxuz0qnuq",
    ],
  },
  "michael-madhusudan-dutt": {
    birth: "২৫ জানুয়ারি ১৮২৪",
    death: "২৯ জুন ১৮৭৩",
    story:
      "যশোরের সাগরদাঁড়িতে জন্ম মধুসূদনের। প্রথমে ইংরেজিতে কবিতা লিখলেও পরে বাংলায় নতুন ছন্দ নিয়ে পরীক্ষা করেন। তাঁর ‘মেঘনাদবধ কাব্য’ রামায়ণের পরিচিত কাহিনিকে অন্য দিক থেকে দেখায়।",
    sources: [
      "https://en.banglapedia.org/index.php?title=Dutt%2C_Michael_Madhusudan",
      "https://teachers.gov.bd/content/details/1016675",
    ],
  },
  kaykobad: {
    birth: "২৫ মার্চ ১৮৫৭",
    death: "২১ জুলাই ১৯৫১",
    story:
      "কায়কোবাদ ছিল কবি মুহম্মদ কাজেম আল কুরায়শীর কলমি নাম। ঢাকার নবাবগঞ্জে ডাকঘরে চাকরি করার পাশাপাশি তিনি কবিতা লিখতেন। পানিপথের তৃতীয় যুদ্ধ নিয়ে রচনা করেন মহাকাব্য ‘মহাশ্মশান’।",
    sources: [
      "https://teachers.gov.bd/blog/details/731036",
      "https://bn.banglapedia.org/index.php?title=%E0%A6%AE%E0%A6%B9%E0%A6%BE%E0%A6%B6%E0%A7%8D%E0%A6%AE%E0%A6%B6%E0%A6%BE%E0%A6%A8",
    ],
  },
  "rabindranath-tagore": {
    birth: "৭ মে ১৮৬১",
    death: "৭ আগস্ট ১৯৪১",
    story:
      "কলকাতার জোড়াসাঁকোয় বড় হন রবীন্দ্রনাথ। জমিদারির কাজে শিলাইদহে এসে নদী আর গ্রামের মানুষকে কাছ থেকে দেখেন। শান্তিনিকেতনে বিদ্যালয় গড়েন এবং ১৯১৩ সালে সাহিত্যে নোবেল পুরস্কার পান।",
    sources: ["https://en.banglapedia.org/index.php?redirect=no&title=Tagore%2C_Rabindranath"],
  },
  "kamini-roy": {
    birth: "১২ অক্টোবর ১৮৬৪",
    death: "২৭ সেপ্টেম্বর ১৯৩৩",
    story:
      "বরিশালের বাসণ্ডায় জন্ম কামিনী রায়ের। কলকাতার বেথুন কলেজে সংস্কৃত নিয়ে পড়াশোনা করে সেখানেই শিক্ষকতা করেন। ‘আলো ও ছায়া’ তাঁর প্রথম কাব্যগ্রন্থ। মেয়েদের শিক্ষা ও অধিকার নিয়েও কাজ করেছেন।",
    sources: [
      "https://bn.wikisource.org/wiki/%E0%A6%B2%E0%A7%87%E0%A6%96%E0%A6%95%3A%E0%A6%95%E0%A6%BE%E0%A6%AE%E0%A6%BF%E0%A6%A8%E0%A7%80_%E0%A6%B0%E0%A6%BE%E0%A6%AF%E0%A6%BC",
      "https://teachers.gov.bd/shared/contents/2023/October/17/publication/file_19427_1697515682.pdf#page=1",
    ],
  },
  "kalidas-roy": {
    birth: "২২ জুন ১৮৮৯",
    death: "২৫ অক্টোবর ১৯৭৫",
    story:
      "বর্ধমানের কড়ুই গ্রামে জন্ম কালিদাস রায়ের। দীর্ঘদিন শিক্ষকতা করেছেন। গ্রামের দৃশ্য ও মানুষের স্নেহ-মমতা তাঁর কবিতায় ফিরে আসে। বাংলা সাহিত্যে তিনি ‘কবিশেখর’ নামে পরিচিত।",
    sources: [
      "https://en.banglapedia.org/index.php/Roy%2C_Kavishekhar_Kalidas",
      "https://www.ebanglalibrary.com/179829/%E0%A6%95%E0%A6%BE%E0%A6%B2%E0%A6%BF%E0%A6%A6%E0%A6%BE%E0%A6%B8-%E0%A6%B0%E0%A6%BE%E0%A6%AF%E0%A6%BC-%E0%A6%95%E0%A6%AC%E0%A6%BF%E0%A6%B6%E0%A7%87%E0%A6%96%E0%A6%B0/",
    ],
  },
  "jibanananda-das": {
    birth: "১৭ ফেব্রুয়ারি ১৮৯৯",
    death: "২২ অক্টোবর ১৯৫৪",
    story:
      "বরিশালে বেড়ে ওঠা জীবনানন্দ বিভিন্ন কলেজে ইংরেজি পড়াতেন। বাংলার নদী, ধানখেত আর পাখিকে তাঁর কবিতায় নতুন চোখে দেখা যায়। তাঁর মৃত্যুর পর প্রকাশিত হয় ‘রূপসী বাংলা’।",
    sources: [
      "https://en.banglapedia.org/index.php?title=Das%2C_Jibanananda",
      "https://motherlit.org/featured_item/countries/asia/%E0%A6%9C%E0%A7%80%E0%A6%AC%E0%A6%A8%E0%A6%BE%E0%A6%A8%E0%A6%A8%E0%A7%8D%E0%A6%A6-%E0%A6%A6%E0%A6%BE%E0%A6%B6/",
    ],
  },
  jasimuddin: {
    birth: "১ জানুয়ারি ১৯০৩",
    death: "১৪ মার্চ ১৯৭৬",
    story:
      "ফরিদপুরে বেড়ে ওঠা জসীমউদ্দীন গ্রামে গ্রামে ঘুরে লোকগান সংগ্রহ করতেন। পল্লিজীবনের গল্প তিনি কবিতায় বলেছেন। ‘নকশী কাঁথার মাঠ’ তাঁর বিখ্যাত কাহিনিকাব্য।",
    sources: [
      "https://www.dhakatimes24.com/2021/01/01/197179",
      "https://www.dhakapost.com/country/249377",
    ],
  },
  "buddhadeb-basu": {
    birth: "৩০ নভেম্বর ১৯০৮",
    death: "১৮ মার্চ ১৯৭৪",
    story:
      "কুমিল্লায় জন্ম বুদ্ধদেব বসুর। ঢাকা বিশ্ববিদ্যালয়ে ইংরেজি পড়ার সময় বন্ধুদের সঙ্গে ‘প্রগতি’ পত্রিকা প্রকাশ করেন। পরে ‘কবিতা’ পত্রিকা সম্পাদনা করে নতুন কবিদের লেখার জায়গা করে দেন।",
    sources: [
      "https://en.banglapedia.org/index.php?title=Bose%2C_Buddhadev",
      "https://www.prothomalo.com/onnoalo/stories/%E0%A6%AE%E0%A7%80%E0%A6%A8%E0%A6%BE%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A7%80%E0%A6%B0-%E0%A6%AC%E0%A6%BF%E0%A6%9A%E0%A7%8D%E0%A6%9B%E0%A6%BF%E0%A6%A8%E0%A7%8D%E0%A6%A8-%E0%A6%95%E0%A6%A5%E0%A6%BE%E0%A6%AE%E0%A6%BE%E0%A6%B2%E0%A6%BE",
    ],
  },
  "sufia-kamal": {
    birth: "২০ জুন ১৯১১",
    death: "২০ নভেম্বর ১৯৯৯",
    story:
      "বরিশালের শায়েস্তাবাদে জন্ম সুফিয়া কামালের। স্কুলে যাওয়ার সুযোগ না পেলেও বাড়িতে পড়াশোনা করে লেখালেখি শুরু করেন। ‘সাঁঝের মায়া’ তাঁর প্রথম কাব্যগ্রন্থ। নারী অধিকার আন্দোলনেও নেতৃত্ব দিয়েছেন।",
    sources: [
      "https://en.banglapedia.org/index.php?title=Kamal%2C_Begum_Sufia",
      "https://www.prothomalo.com/bangladesh/6nsia2cecy",
    ],
  },
  "sukanta-bhattacharya": {
    birth: "১৫ আগস্ট ১৯২৬",
    death: "১৩ মে ১৯৪৭",
    story:
      "স্কুলে পড়ার সময়ই সুকান্ত পত্রিকা সম্পাদনায় যুক্ত হন। দুর্ভিক্ষের ক্ষুধা আর শ্রমজীবী মানুষের স্বপ্ন নিয়ে লিখেছেন কবিতা। মাত্র বিশ বছর বয়সে যক্ষ্মায় তাঁর মৃত্যু হয়। পরে প্রকাশিত হয় ‘ছাড়পত্র’।",
    sources: [
      "https://en.banglapedia.org/index.php?lang=en&title=Bhattacharya%2C_Sukanta",
      "https://www.prothomalo.com/bangladesh/fh5dvef6wa",
    ],
  },
  "abdul-gaffar-chowdhury": {
    birth: "১২ ডিসেম্বর ১৯৩৪",
    death: "১৯ মে ২০২২",
    story:
      "বরিশালে জন্ম আবদুল গাফ্‌ফার চৌধুরীর। ছাত্রাবস্থায় ভাষা আন্দোলনের শহীদদের স্মরণে লেখেন ‘আমার ভাইয়ের রক্তে রাঙানো’ গানটির কথা। পরে লন্ডনে থেকেও বাংলাদেশের পত্রপত্রিকায় নিয়মিত লিখেছেন।",
    sources: [
      "https://www.jagonews24.com/en/national/news/61873",
      "https://muktijuddho.org/byakti/abdul-gaffar-choudhury/",
    ],
  },
  "satyajit-ray": {
    birth: "২ মে ১৯২১",
    death: "২৩ এপ্রিল ১৯৯২",
    story:
      "বিজ্ঞাপনের ছবি আঁকা ও বইয়ের প্রচ্ছদ তৈরি দিয়ে সত্যজিতের কর্মজীবন শুরু। বিভূতিভূষণের ‘পথের পাঁচালী’ অবলম্বনে বানান তাঁর প্রথম চলচ্চিত্র। ছোটদের জন্য সৃষ্টি করেন ফেলুদা ও প্রফেসর শঙ্কুকে।",
    sources: ["https://satyajitray.org/biography/"],
  },
  "zahir-raihan": {
    birth: "১৯ আগস্ট ১৯৩৫",
    disappeared: "৩০ জানুয়ারি ১৯৭২",
    story:
      "ফেনীতে জন্ম জহির রায়হানের। ভাষা আন্দোলনের অভিজ্ঞতা নিয়ে লেখেন ‘আরেক ফাল্গুন’। মুক্তিযুদ্ধের সময় তৈরি করেন ‘স্টপ জেনোসাইড’। বড় ভাই শহীদুল্লাহ কায়সারকে খুঁজতে মিরপুরে গিয়ে তিনি আর ফেরেননি।",
    sources: [
      "https://en.banglapedia.org/index.php?title=Raihan%2C_Zahir",
      "https://www.jagonews24.com/literature/article/1148813",
    ],
    note: "তাঁর মৃত্যুর সঠিক তারিখ জানা যায়নি।",
  },
  "hasan-azizul-haque": {
    birth: "২ ফেব্রুয়ারি ১৯৩৯",
    death: "১৫ নভেম্বর ২০২১",
    story:
      "বর্ধমানের যবগ্রামে শৈশব কাটে হাসান আজিজুল হকের। পরে রাজশাহী বিশ্ববিদ্যালয়ে দর্শন পড়ান। দেশভাগে বদলে যাওয়া মানুষের জীবন তাঁর গল্পে এবং ‘আগুনপাখি’ উপন্যাসে ধরা পড়েছে।",
    sources: [
      "https://bdnews24.com/people/writer-hasan-azizul-haque-dies-aged-82",
      "https://www.prothomalo.com/bangladesh/district/%E0%A6%B2%E0%A7%87%E0%A6%96%E0%A6%95%E0%A6%85%E0%A6%A7%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AA%E0%A6%95-%E0%A6%B9%E0%A6%BE%E0%A6%B8%E0%A6%BE%E0%A6%A8-%E0%A6%86%E0%A6%9C%E0%A6%BF%E0%A6%9C%E0%A7%81%E0%A6%B2-%E0%A6%B9%E0%A6%95-%E0%A6%86%E0%A6%B0-%E0%A6%A8%E0%A7%87%E0%A6%87",
    ],
  },
  "charles-dickens": {
    birth: "৭ ফেব্রুয়ারি ১৮১২",
    death: "৯ জুন ১৮৭০",
    story:
      "বাবা ঋণের দায়ে কারাগারে গেলে ছোট্ট চার্লসকে জুতার কালি তৈরির কারখানায় কাজ করতে হয়। পরে সাংবাদিকতা ও উপন্যাস লেখায় আসেন। ‘অলিভার টুইস্ট’ উপন্যাসে তিনি দরিদ্র শিশুদের কষ্ট তুলে ধরেন।",
    sources: [
      "https://home.nps.gov/people/charles-dickens.htm",
      "https://www.westminster-abbey.org/abbey-commemorations/commemorations/charles-dickens",
    ],
  },
  "alex-haley": {
    birth: "১১ আগস্ট ১৯২১",
    death: "১০ ফেব্রুয়ারি ১৯৯২",
    story:
      "মার্কিন উপকূলরক্ষী বাহিনীতে কাজ করার সময় অ্যালেক্স হ্যালি লেখার চর্চা শুরু করেন। পরিবারের মুখে শোনা গল্প আর বহু বছরের অনুসন্ধান থেকে তিনি ‘রুটস’ উপন্যাসে কয়েক প্রজন্মের কাহিনি লেখেন।",
    sources: [
      "https://www.history.com/articles/alex-haley",
      "https://academic.oup.com/american-national-biography/reference/63042/reference-article-abstract/570426740",
    ],
  },
  "ghassan-kanafani": {
    birth: "৯ এপ্রিল ১৯৩৬",
    death: "৮ জুলাই ১৯৭২",
    story:
      "ফিলিস্তিনের আক্কা শহরে জন্ম ঘাসান কানাফানির। ছোটবেলায় পরিবারের সঙ্গে ঘর ছাড়তে হয় তাঁকে। পরে তিনি শিক্ষকতা ও সাংবাদিকতা করেন। তাঁর গল্পে বারবার ফিরে আসে বাস্তুচ্যুত মানুষের অভিজ্ঞতা।",
    sources: ["https://www.palquest.org/en/biography/6566/ghassan-kanafani"],
  },
  "jogindranath-sarkar": {
    birth: "২৮ অক্টোবর ১৮৬৬",
    death: "২৬ জুন ১৯৩৭",
    story:
      "শিক্ষকতা করতে গিয়ে যোগীন্দ্রনাথ সরকার শিশুদের পড়ার উপযোগী বইয়ের প্রয়োজন বুঝেছিলেন। ছড়া আর ছবির সাহায্যে অক্ষর চেনাতে লিখেছেন ‘হাসিখুশি’। শিশুদের বই প্রকাশের জন্য গড়েন সিটি বুক সোসাইটি।",
    sources: [
      "https://en.banglapedia.org/index.php?title=Sarkar%2C_Jogindranath",
      "https://banglarshiksha.wb.gov.in/Frontend/download_ott_pdf?upload_code_pk=6e10e145fa1a04c0eb458146f96227c7bbd9058e8bd7795a56fbaa542da67adaac060b9f7c66475e35bcaa112b77caa9e6f26137c5d8d7f9031fff55e6116eab9IWilP1JpYwiF7QdL504hBlEjBmXQoAFhvkJS57nG9s%3D#page=33",
    ],
  },
  "ibrahim-khan": {
    birth: "১ সেপ্টেম্বর ১৮৯৪",
    death: "২৯ মার্চ ১৯৭৮",
    story:
      "টাঙ্গাইলে জন্ম ইব্রাহীম খাঁর। করটিয়ার সা’দত কলেজের প্রথম অধ্যক্ষ হিসেবে গ্রামাঞ্চলে উচ্চশিক্ষা ছড়িয়ে দিতে কাজ করেন। শিক্ষকতার পাশাপাশি নাটক, গল্প ও স্মৃতিকথা লিখেছেন।",
    sources: [
      "https://bn.banglapedia.org/index.php?title=%E0%A6%96%E0%A6%BE%E0%A6%81%2C_%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%BF%E0%A6%A8%E0%A7%8D%E0%A6%B8%E0%A6%BF%E0%A6%AA%E0%A6%BE%E0%A6%B2_%E0%A6%87%E0%A6%AC%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%B9%E0%A7%80%E0%A6%AE",
      "https://www.ibrahimkhangovcollege.edu.bd/index.php/presidentmessage",
    ],
  },
  "syed-mujtaba-ali": {
    birth: "১৩ সেপ্টেম্বর ১৯০৪",
    death: "১১ ফেব্রুয়ারি ১৯৭৪",
    story:
      "শান্তিনিকেতনে পড়াশোনা শেষে সৈয়দ মুজতবা আলী আফগানিস্তানের কাবুলে শিক্ষকতা করতে যান। সেখানে দেখা মানুষ আর নিজের অভিজ্ঞতা নিয়ে রসিকতার ভঙ্গিতে লিখেছেন ভ্রমণকাহিনি ‘দেশে বিদেশে’।",
    sources: ["https://syedmujtabaalimemorialmuseum.com/"],
  },
};
