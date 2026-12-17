import { QuizPanel } from "../../../practice/QuizPanel";
import { makeSet } from "./questions";
const labels = [
  ["মূল ধারণা", "Core ideas"],
  ["উদাহরণ", "Examples"],
  ["প্রয়োগ", "Application"],
  ["বিবৃতি যাচাই", "Statements"],
  ["উদ্দীপক ও বিশ্লেষণ", "Case analysis"],
  ["বৃত্তি · মিশ্র অনুশীলন", "Scholarship · mixed practice"],
];
type Props = { chapter: number; bn: boolean };

export function Quiz({ chapter, bn }: Props) {
  return (
    <QuizPanel
      chapter={chapter}
      bn={bn}
      makeSet={makeSet}
      labels={labels.map((row) => row[bn ? 0 : 1])}
    />
  );
}
