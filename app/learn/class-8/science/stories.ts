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
    title: ["কালির দাগটা কোথায় গেল?","Where did the ink mark go?"],
    narrative: ["রিমা জানালায় রাখা পেঁয়াজের শিকড়ের ছবি তুলেছিল। পরদিন শিকড় লম্বা, কিন্তু গতকালের ছবির কোন অংশটা বেড়েছে বোঝা যাচ্ছে না। বুঝি ছবিতে স্কেলটা দেখিয়ে বলল, ‘পুরো দৈর্ঘ্য তো জানলাম। ভেতরে কী ঘটেছে কী করে জানব?’","Rima photographed an onion root by the window. The next morning it is longer, but she cannot tell which part grew. Bujhi points to the ruler in the photo. “We know the length. What would tell us what happened inside?”"],
    invitation: ["ডগার কাছে আর একটু ওপরে কী তুলনা করলে নতুন কিছু জানতে পারবে?","What could you compare near the tip and farther up to learn something the ruler cannot tell you?"],
    example: ["সব জায়গায় কি একই সংখ্যক কোষ বিভাজনের মাঝপথে দেখা যায়?","Are equal numbers of cells caught dividing in every region?"],
    evidence: ["একই বিবর্ধনে ডগার কাছে ও দূরের সমান এলাকার অণুবীক্ষণচিত্র নাও। প্রতি ৫০টি কোষের মধ্যে কতটি বিভাজনরত গুনে দেখো। শিকড় লম্বা হওয়ার আরেকটি কারণ খুঁজতে এবার কোষের দৈর্ঘ্য তুলনা করো।","Compare equal areas in micrographs at the same magnification. Count how many of 50 cells in each region are dividing. To investigate a second reason for growth, compare cell lengths."],
  },
};
