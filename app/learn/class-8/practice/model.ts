export type Question = {
  prompt: string;
  context?: string;
  options: string[];
  answer: number;
  reason: string;
};
export type Pair = [term: string, clue: string];
export type Section = {
  number: number;
  title: string;
  facts: Pair[];
  summary: string;
  remember: string;
  activity: string;
  author?: string;
};
export function shuffle<T>(values: T[], seed: number) {
  const copy = values.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((seed / 4294967296) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
export function choice(
  seed: number,
  prompt: string,
  choices: string[],
  reason: string,
  context?: string,
): Question {
  const options = shuffle(choices, seed);
  return { prompt, options, answer: options.indexOf(choices[0]), reason, context };
}
