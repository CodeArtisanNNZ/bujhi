import { choice, shuffle, type Section, type Pair, type Question } from "./model";
import { maths } from "./math";

const triples = [
  [0, 1, 2],
  [0, 1, 3],
  [0, 1, 4],
  [0, 2, 3],
  [0, 2, 4],
  [0, 3, 4],
  [1, 2, 3],
  [1, 2, 4],
  [1, 3, 4],
  [2, 3, 4],
];
const show = ([key, value]: Pair) => key + " — " + value;

function gap(section: Section, index: number, seed: number, en: boolean) {
  const source = section.summary + " " + section.remember;
  const words = [...new Set(source.match(/[\p{L}\p{M}]{4,}/gu) ?? [])].sort(
    (a, b) => b.length - a.length,
  );
  const key = words[index];
  const choices = [
    key,
    ...shuffle(
      words.filter((x) => x !== key),
      seed,
    ).slice(0, 3),
  ];
  const context = source.replace(/[\p{L}\p{M}]+/gu, (w) => (w === key ? "_____" : w));
  return choice(
    seed,
    en ? "Which word restores the reading note?" : "পাঠের সারকথায় শূন্যস্থানে কোন শব্দটি বসবে?",
    choices,
    source,
    context,
  );
}

function comparison(book: Section[], unit: Section, index: number, seed: number, en: boolean) {
  const peers = shuffle(
    book.filter((entry) => entry !== unit),
    seed,
  ).slice(0, 3);
  const sections = [unit, ...peers];
  const fields = ["title", "summary", "remember", "activity", "title"] as const;
  const prompts = en
    ? [
        "Which section does this describe?",
        "Which explanation fits this section?",
        "Which reminder best supports this task?",
        "Which task puts this idea into practice?",
        "Which topic does this task practise?",
      ]
    : [
        "বিবরণটি কোন পাঠের সঙ্গে মেলে?",
        "পাঠটির মূল বক্তব্য কোনটি?",
        "এই কাজের সঙ্গে কোন পরামর্শটি সবচেয়ে প্রাসঙ্গিক?",
        "ধারণাটি কাজে লাগাতে কোন অনুশীলনটি সবচেয়ে উপযোগী?",
        "এই কাজটি কোন পাঠের অংশ?",
      ];
  const cues = [unit.summary, unit.title, unit.activity, unit.remember, unit.activity];
  const options = sections.map((s) => s[fields[index]]);
  if (options.length < 4) return gap(unit, index + 5, seed, en);
  return choice(seed, prompts[index], options, unit.title + " — " + unit.summary, cues[index]);
}
function matchPair(facts: Pair[], index: number, seed: number, en: boolean) {
  const [a, b] = triples[index].map((i) => facts[i]);
  const second = facts[triples[index][2]];
  const pair = (left: Pair, right: Pair) => left[0] + " · " + right[0];
  const context = "P. " + a[1] + "\nQ. " + b[1] + "\nR. " + second[1];
  const [x, y, z] = index % 2 === 0 ? [a, second, b] : [b, a, second];
  const prompt =
    index % 2 === 0
      ? en
        ? "Identify P and R in order."
        : "P ও R যথাক্রমে কোন দুটি?"
      : en
        ? "Identify Q and P in order."
        : "Q ও P যথাক্রমে কোন দুটি?";
  return choice(
    seed,
    prompt,
    [pair(x, y), pair(y, x), pair(x, z), pair(z, y)],
    show(x) + "\n" + show(y),
    context,
  );
}
function evaluate(facts: Pair[], index: number, seed: number, en: boolean) {
  const selected = triples[index].map((i) => facts[i]);
  const groups = en
    ? ["i & ii", "i & iii", "ii & iii", "i, ii & iii"]
    : ["i ও ii", "i ও iii", "ii ও iii", "i, ii ও iii"];
  const key = shuffle([0, 1, 2, 3], seed)[0];
  const lines = selected.map(show);
  if (key !== 3) {
    const other = facts.find((item) => !selected.includes(item))!;
    lines[2 - key] = show([selected[2 - key][0], other[1]]);
  }
  return {
    prompt: en ? "Which matches are correct?" : "কোন মিলগুলো সঠিক?",
    options: groups,
    answer: key,
    reason: selected.map(show).join("\n"),
    context: lines.map((line, i) => ["i", "ii", "iii"][i] + ". " + line).join("\n"),
  };
}

function audit(facts: Pair[], index: number, seed: number, en: boolean) {
  const selected = shuffle(
    triples[index].map((id) => facts[id]),
    seed,
  );
  const [a, b, c] = selected;
  if (index < 5) {
    const labels = shuffle(
      facts.map((row) => row[0]),
      seed + 40,
    );
    const code = (row: Pair) => String.fromCharCode(65 + labels.indexOf(row[0]));
    const order = (x: Pair, y: Pair, z: Pair) => [x, y, z].map(code).join(" → ");
    const context =
      labels.map((word, i) => String.fromCharCode(65 + i) + ". " + word).join(" · ") +
      "\n" +
      selected.map((row, i) => i + 1 + ". " + row[1]).join("\n");
    return choice(
      seed,
      en
        ? "Match clues 1–3 to the correct letters."
        : "১–৩ নম্বর সূত্রের জন্য অক্ষরগুলোর সঠিক ক্রম কোনটি?",
      [order(a, b, c), order(b, a, c), order(a, c, b), order(c, b, a)],
      selected.map(show).join("\n"),
      context,
    );
  }
  const others = facts.filter((row) => !selected.includes(row));
  const altered = shuffle([0, 1, 2], seed + 83);
  const lines = selected.map((row, i) =>
    show([row[0], i === altered[0] ? others[0][1] : i === altered[1] ? others[1][1] : row[1]]),
  );
  const fix = (first: Pair, second: Pair) => [first[1], second[1]].join(" / ");
  const [x, y] = altered.slice(0, 2).sort();
  const prompt = en
    ? "Correct rows " + (x + 1) + " and " + (y + 1) + ". Which replacements belong on the right?"
    : "খাতার " + (x + 1) + " ও " + (y + 1) + " নম্বর সারির ডান দিক ঠিক করো। যথাক্রমে কী বসবে?";
  return choice(
    seed,
    prompt,
    [
      fix(selected[x], selected[y]),
      fix(selected[y], selected[x]),
      fix(selected[x], selected[altered[2]]),
      fix(selected[altered[2]], selected[y]),
    ],
    selected.map(show).join("\n"),
    lines.map((line, i) => i + 1 + ". " + line).join("\n"),
  );
}

function build(
  book: Section[],
  section: Section,
  level: number,
  index: number,
  round: number,
  en: boolean,
): Question {
  const seed = section.number * 8723 + index * 1679 + level * 3347 + round * 9743;
  if (!section.facts.length) return maths(section.number, level, index, round);
  const facts = section.facts;
  if (level === 2) return matchPair(facts, index, seed, en);
  if (level === 3) return evaluate(facts, index, seed, en);
  if (level === 4) return audit(facts, index, seed, en);
  if (index >= 5)
    return level === 0
      ? gap(section, index - 5, seed, en)
      : comparison(book, section, index - 5, seed, en);
  const row = facts[index];
  const items = [
    row,
    ...shuffle(
      facts.filter((f) => f !== row),
      seed,
    ).slice(0, 3),
  ];
  const prompt = en
    ? ["Which matches this clue?", "Which description matches?"]
    : ["সূত্রটির সঙ্গে কোনটি মেলে?", "কোন ব্যাখ্যাটি সঠিক?"];
  return choice(
    seed,
    prompt[level],
    items.map((item) => item[level]),
    show(row),
    row[1 - level],
  );
}
export function practiceSet(
  book: Section[],
  chapter: number,
  level: number,
  bn: boolean,
  round: number,
) {
  const mixed = shuffle(book, chapter * 833 + round * 2177);
  return Array.from({ length: 10 }, (_, i) => {
    if (level < 5) return build(book, book[chapter - 1], level, i, round, !bn);
    const section = mixed[i % mixed.length];
    return build(book, section, [0, 1, 2, 0, 3, 1, 2, 4, 3, 4][i], (round + i) % 10, round, !bn);
  });
}
