import { terms } from "./terms";
import { situations } from "./situations";

type Question = {
  prompt: string;
  options: string[];
  answer: number;
  reason: string;
  context?: string;
};
const calculations: Record<number, string[]> = {
  6: [
    "27 − 13 = 14",
    "13 − 10 = +3",
    "",
    "14 − 12 = 2",
    "2 + 8 + 7 + 1 = 18",
    "",
    "12 + 13 = 25",
    "12 − 2 = 10",
    "18 − 2 = 16",
    "16 + 16 = 32",
  ],
  7: [
    "49 ÷ 9.8 = 5 kg",
    "5 × 1.6 = 8 N",
    "36 ÷ 3² = 4 N",
    "4 × 2 = 8 N",
    "v = gt = 10 × 3 = 30 m/s",
    "v = gt = 30 m/s",
    "24 ÷ 6 = 4 N/kg",
    "3 × (4 × 2) = 24 N",
    "20 × 2 × 2 = 80 N",
    "80 ÷ 2² = 20 N",
  ],
  8: [
    "4Al + 3O₂ → 2Al₂O₃",
    "4Al + 3O₂ → 2Al₂O₃",
    "100 − 56 = 44 g",
    "",
    "6 ÷ 2 = 3",
    "6 × (2 + 1) = 18",
  ],
  9: [
    "12 ÷ (2 + 4) = 2 A",
    "2 × 4 = 8 V",
    "12 ÷ 3 = 4 A",
    "(6 × 3) ÷ (6 + 3) = 2 Ω",
    "30 ÷ 10 = 3 A",
    "3 × 5 = 15 V",
    "4 × 2 = 8 V",
    "8 ÷ (4 + 4) = 1 A",
    "6 ÷ 6 + 6 ÷ 6 = 2 A",
    "6 ÷ 6 = 1 A",
  ],
  10: ["", "", "7H⁺ + 7OH⁻ → 7H₂O", "12 − 7 = 5"],
  11: ["90° − 35° = 55°", "2 × 55° = 110°", "θᵢ = θc → θᵣ = 90°"],
  13: ["4 × 9 = 36 kcal", "10 × 4 + 36 = 76 kcal", "9 × 4 = 36 kcal", "9 × 4 − 4 × 9 = 0 kcal"],
};
function shuffle<T>(values: T[], seed: number) {
  const copy = values.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((seed / 4294967296) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function arrange(
  prompt: string,
  choices: string[],
  reason: string,
  seed: number,
  context?: string,
): Question {
  const options = shuffle(choices, seed);
  return { prompt, options, answer: options.indexOf(choices[0]), reason, context };
}
function statements(rows: string[][], index: number, lang: number, seed: number): Question {
  const groups = lang
    ? ["i & ii", "i & iii", "ii & iii", "i, ii & iii"]
    : ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"];
  const key = shuffle([0, 1, 2, 3], seed)[0];
  const facts = [index, (index + 3) % 10, (index + 7) % 10];
  const correct = facts.map(
    (id, i) => ["i", "ii", "iii"][i] + ". " + rows[id][lang] + " — " + rows[id][lang + 4],
  );
  const lines = correct.slice();
  if (key !== 3) {
    const wrong = 2 - key;
    const id = facts[wrong];
    lines[wrong] = lines[wrong].replace(rows[id][lang] + " —", rows[(id + 5) % 10][lang] + " —");
  }
  return {
    prompt: lang ? "Which pairs are correct?" : "কোন জোড়াগুলো সঠিক?",
    context: lines.join("\n"),
    options: groups,
    answer: key,
    reason: key === 3 ? correct.join("\n") : correct[2 - key],
  };
}
export function question(
  chapter: number,
  level: number,
  index: number,
  bn: boolean,
  round = 0,
): Question {
  const lang = bn ? 0 : 1;
  const rows = terms[chapter - 1];
  const seed = chapter * 11003 + level * 8039 + index * 3571 + round * 1223;
  if (level === 3) return statements(rows, index, lang, seed);
  let id = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], chapter * 989 + level * 2131)[index];
  if (level === 2) {
    const first = rows[id];
    const second = rows[(id + 3) % 10];
    const distractor = rows[(id + 6) % 10];
    const pair = (a: string[], b: string[]) => a[lang] + " → " + b[lang];
    const context = "P. " + first[6 + lang] + "\nQ. " + second[6 + lang];
    const prompt = bn
      ? "P ও Q-এর সঙ্গে যথাক্রমে কোন দুটি মেলে?"
      : "Which terms match P and Q respectively?";
    const reason = [first, second].map((row) => row[lang] + " — " + row[2 + lang]).join("\n");
    return arrange(
      prompt,
      [pair(first, second), pair(second, first), pair(first, distractor), pair(distractor, second)],
      reason,
      seed,
      context,
    );
  }
  let context: string | undefined;
  let prompt: string;
  if (level === 4) {
    const row = situations[chapter - 1][Math.floor(index / 2)];
    const offset = index % 2 === 0 ? 2 : 5;
    context = row[lang];
    prompt = row[offset + lang];
    const key = row[offset + 2];
    if (key.includes(","))
      return arrange(prompt, key.split(","), calculations[chapter][index], seed, context);
    id = Number(key) - 1;
  } else {
    const cue = rows[id][2 + level * 2 + lang];
    const stem = bn
      ? ["কোনটি বোঝানো হয়েছে?", "উদাহরণটি কোনটির সঙ্গে মেলে?", "কোনটি সবচেয়ে ভালো মেলে?"]
      : ["Which term fits?", "Which matches the example?", "Which is the best match?"];
    prompt = cue + " — " + stem[level];
  }
  const others = shuffle(
    rows.filter((row) => row !== rows[id]),
    seed + 769,
  ).slice(0, 3);
  const choices = [rows[id], ...others].map((row) => row[lang]);
  const reason = rows[id][lang] + " — " + rows[id][level === 0 ? 6 + lang : 2 + lang];
  return arrange(prompt, choices, reason, seed, context);
}
export function makeSet(chapter: number, level: number, bn: boolean, round: number) {
  if (level < 5)
    return Array.from({ length: 10 }, (_, i) => question(chapter, level, i, bn, round));
  const chapters = shuffle(
    Array.from({ length: 14 }, (_, i) => i + 1),
    chapter * 13567 + round * 3539,
  );
  return chapters
    .slice(0, 10)
    .map((n, i) => question(n, [0, 1, 2, 3, 4, 1, 2, 3, 4, 3][i], (n + round + i) % 10, bn, round));
}
