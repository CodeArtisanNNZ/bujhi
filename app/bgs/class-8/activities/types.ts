export type Pair = { prompt: string; match: string; year?: string };
export type ChapterActivity = {
  title: string;
  imageDescription: string;
  story: string;
  answer: string;
  alternatives: [string, string];
  explanation: string;
  challenge: string;
  pairs: [Pair, Pair, Pair];
  journal: string;
  atlas?: string;
};
export type ChallengeProps = { activity: ChapterActivity; onNext: () => void };
