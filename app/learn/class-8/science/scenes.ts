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
};
