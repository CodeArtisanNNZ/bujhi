import type { investigations } from "../../../../data/scienceInvestigations";
type Prompt = Pick<(typeof investigations)[number], "check" | "hint" | "answer">;
export const transfer: Partial<Record<number, Prompt>> = {
  1: {
    check: [
      "কেঁচো আর সাপ দুটোই পা ছাড়া চলে। কঙ্কাল দেখলে কীভাবে আলাদা করবে?",
      "A worm and a snake both move without legs. How could their skeletons tell them apart?",
    ],
    hint: ["মেরুদণ্ড খোঁজো।", "Look for a backbone."],
    answer: [
      "সাপের মেরুদণ্ড আছে, কেঁচোর নেই। তাই সাপ মেরুদণ্ডী আর কেঁচো অমেরুদণ্ডী।",
      "A snake has a backbone and is a vertebrate. An earthworm lacks one and is an invertebrate.",
    ],
  },
  4: {
    check: [
      "আমের ফুলে নিষেকের পর কোন অংশ থেকে আঁটির ভেতরের বীজ হয় আর কোন অংশ থেকে ফল হয়?",
      "After fertilisation in a mango flower, what becomes the seed inside the stone and what becomes the fruit?",
    ],
    hint: [
      "ডিম্বক আর ডিম্বাশয়ের মধ্যে কোনটি অন্যটির ভেতরে থাকে?",
      "Which sits inside the other, the ovule or the ovary?",
    ],
    answer: [
      "ডিম্বক থেকে বীজ হয়। তাকে ঘিরে থাকা ডিম্বাশয় থেকে ফল হয়।",
      "The ovule becomes the seed. The surrounding ovary develops into the fruit.",
    ],
  },
  9: {
    check: [
      "একই পথে সিরিজে লাগানো দুটি বাতির একটি খুলে নিলে অন্যটি কেন নিভে যায়?",
      "Why does removing one of two lamps in series turn the other one off?",
    ],
    hint: [
      "ব্যাটারি থেকে আবার ব্যাটারিতে ফেরার কটি পথ আছে?",
      "How many paths return to the battery?",
    ],
    answer: [
      "সিরিজে একটিই পথ। একটি বাতি খুললে সেই পথ ভেঙে যায়, তাই অন্য বাতিতেও প্রবাহ থাকে না।",
      "There is just one path in series. Removing either lamp breaks that path, stopping current through both.",
    ],
  },
  12: {
    check: [
      "চাঁদে নিজের আলো নেই। তবু রাতের আকাশে তাকে উজ্জ্বল দেখি কেন?",
      "The Moon makes no visible light of its own. Why does it look bright at night?",
    ],
    hint: ["সূর্য থেকে আসা আলোর পথ আঁকো।", "Trace a ray from the Sun."],
    answer: [
      "চাঁদের পৃষ্ঠে সূর্যের আলো পড়ে। তার কিছু অংশ প্রতিফলিত হয়ে আমাদের চোখে পৌঁছায়।",
      "Sunlight strikes the Moon’s surface. Some reflects towards Earth and enters our eyes.",
    ],
  },
};
