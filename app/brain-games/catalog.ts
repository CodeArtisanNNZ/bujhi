export const games = [
  {slug:"circuit-master", name:"Circuit Master", topic:"Electricity", topicBn:"বিদ্যুৎ", description:"Close the circuit, test a switch, and light two bulbs in series.", descriptionBn:"সার্কিট পূর্ণ করো, সুইচ পরীক্ষা করো, আর সিরিজে দুইটা বাতি জ্বালাও।", number:"01"},
  {slug:"time-traveller", name:"Time Traveller", topic:"Chronology", topicBn:"সময়রেখা", description:"Put space missions in order and see what each milestone made possible.", descriptionBn:"মহাকাশ অভিযানগুলো সময় অনুযায়ী সাজাও। কোনটা পরের অভিযানকে সম্ভব করেছিল, বুঝে নাও।", number:"02"},
  {slug:"survive-the-island", name:"Survive the Island", topic:"Decision-making", topicBn:"সিদ্ধান্ত নেওয়া", description:"Balance water, energy, and shelter in a four-turn island puzzle.", descriptionBn:"চার টার্নের দ্বীপ-ধাঁধায় পানি, শক্তি আর আশ্রয়ের হিসাব মেলাও।", number:"03"},
  {slug:"code-the-bujhi", name:"Code the Bujhi", topic:"Algorithms", topicBn:"অ্যালগরিদম", description:"Arrange commands to guide Bujhi through a grid, then run your sequence.", descriptionBn:"নির্দেশ সাজিয়ে বুঝিকে গ্রিডের গন্তব্যে নিয়ে যাও। তারপর তোমার কোড চালিয়ে দেখো।", number:"04"},
] as const;

export type GameSlug = (typeof games)[number]["slug"];
