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
};
