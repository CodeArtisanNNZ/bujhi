"use client";

import { useState } from "react";

type Resources = { water: number; energy: number; shelter: number };
type Choice = { label: string; detail: string; delta: Partial<Resources> };
type Turn = { title: string; clue: string; choices: readonly Choice[] };

const initial: Resources = { water: 3, energy: 5, shelter: 0 };
const goal = { water: 1, energy: 1, shelter: 3 };
const limit = 8;

const turns: readonly Turn[] = [
  {
    title: "সকালের প্রথম সিদ্ধান্ত",
    clue: "পরের দিনের জন্য কি পানি রাখবে, নাকি ঘর বানানো শুরু করবে?",
    choices: [
      { label: "পানি জমাও", detail: "পানির মজুত বাড়বে, তবে একটু শক্তি লাগবে।", delta: { water: 3, energy: -1 } },
      { label: "ঘরের ভিত বানাও", detail: "এখনই আশ্রয়ের কাজে কিছুটা এগিয়ে যাও।", delta: { shelter: 1, energy: -1 } },
      { label: "বিশ্রাম নাও", detail: "শক্তি বাড়বে, কিন্তু পানি বা আশ্রয় বাড়বে না।", delta: { energy: 2 } },
    ],
  },
  {
    title: "দুপুরে সুযোগ",
    clue: "একবারেই অনেকটা আশ্রয় বানানো যাবে, কিন্তু শক্তি খরচ বেশি।",
    choices: [
      { label: "দেয়াল তোলো", detail: "আশ্রয়ের বড় অংশ তৈরি হবে।", delta: { shelter: 2, energy: -2 } },
      { label: "খেলার পানির টোকেন নাও", detail: "শক্তি না খরচ করেই মজুত বাড়াও।", delta: { water: 2 } },
      { label: "বিশ্রাম নাও", detail: "বিকেলের কাজের জন্য শক্তি জমাও।", delta: { energy: 2 } },
    ],
  },
  {
    title: "বিকেলের শেষ আলো",
    clue: "সন্ধ্যায় বাতাস বইবে। তখন আশ্রয় ৩-এর নিচে হলে বাড়তি ২ শক্তি কমবে।",
    choices: [
      { label: "ছাউনি বসাও", detail: "অল্প শক্তিতে আশ্রয় আরও মজবুত করো।", delta: { shelter: 2, energy: -1 } },
      { label: "পানি জমাও", detail: "পানি বাড়াও, ঘরের কাজ আপাতত থামাও।", delta: { water: 2, energy: -1 } },
      { label: "বিশ্রাম নাও", detail: "ঘরের বদলে শক্তির দিকে নজর দাও।", delta: { energy: 2 } },
    ],
  },
  {
    title: "সন্ধ্যার শেষ চাল",
    clue: "এই চালের পরই হিসাব হবে। কোন জিনিসটা এখনও কম?",
    choices: [
      { label: "আশ্রয় মজবুত করো", detail: "বাতাসের আগে আশ্রয় আরও এক ধাপ বাড়াও।", delta: { shelter: 1, energy: -1 } },
      { label: "শেষ পানির টোকেন নাও", detail: "পানির মজুত কম থাকলে কাজে আসবে।", delta: { water: 2, energy: -1 } },
      { label: "বিশ্রাম নাও", detail: "আশ্রয় তৈরি থাকলে শক্তি বাড়ানোর সুযোগ।", delta: { energy: 2 } },
    ],
  },
];

const keys = ["water", "energy", "shelter"] as const;
const labels: Record<keyof Resources, string> = { water: "পানি", energy: "শক্তি", shelter: "আশ্রয়" };
const digits = "০১২৩৪৫৬৭৮৯";
const bn = (n: number) => String(n).replace(/[0-9]/g, (d) => digits[Number(d)]);
const clamp = (n: number) => Math.min(limit, Math.max(0, n));
const signed = (n: number) => (n < 0 ? "−" : "+") + bn(Math.abs(n));

type Game = { index: number; resources: Resources; feedback: string; status: "playing" | "win" | "loss" };
const fresh = (): Game => ({ index: 0, resources: { ...initial }, feedback: "", status: "playing" });

function transition(state: Game, choice: Choice): Game {
  const actual: Resources = {
    water: (choice.delta.water ?? 0) - 1,
    energy: choice.delta.energy ?? 0,
    shelter: choice.delta.shelter ?? 0,
  };
  const finalTurn = state.index === turns.length - 1;
  const wind = finalTurn && state.resources.shelter + actual.shelter < goal.shelter;
  if (wind) actual.energy -= 2;
  const resources = {
    water: clamp(state.resources.water + actual.water),
    energy: clamp(state.resources.energy + actual.energy),
    shelter: clamp(state.resources.shelter + actual.shelter),
  };
  const okay = keys.every((key) => resources[key] >= goal[key]);
  const status = resources.water === 0 || resources.energy === 0 ? "loss" : finalTurn ? (okay ? "win" : "loss") : "playing";
  const changes = keys.filter((key) => resources[key] !== state.resources[key])
    .map((key) => labels[key] + " " + signed(resources[key] - state.resources[key]));
  const feedback = choice.label + " বেছেছ। " + (changes.length ? changes.join(" · ") + "।" : "মজুত একই আছে।")
    + (wind ? " আশ্রয় কম থাকায় বাতাসে বাড়তি ২ শক্তি গেছে।" : "");
  return { index: state.index + 1, resources, feedback, status };
}

export default function SurviveIsland() {
  const [game, setGame] = useState<Game>(fresh);
  const turn = turns[game.index];
  const choose = (index: number, choiceIndex: number) => setGame((current) => {
    if (current.status !== "playing" || current.index !== index) return current;
    return transition(current, turns[index].choices[choiceIndex]);
  });

  return (
    <section lang="bn" aria-label="Survive the Island" className="mx-auto w-full max-w-3xl rounded-2xl border border-[#e8d5c7] bg-[#fffaf1] p-4 text-[#381c22] sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#7a3450]">BUJHI • সিদ্ধান্তের খেলা</p>
          <h2 lang="en" className="mt-1 text-2xl font-bold text-[#692230] sm:text-3xl">Survive the Island</h2>
        </div>
        <button type="button" onClick={() => setGame(fresh())} className="min-h-11 rounded-xl border border-[#8a4251] px-3 text-sm font-semibold text-[#682837] hover:bg-[#fff0e2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#792c43]">
          নতুন করে খেলো
        </button>
      </div>

      <p className="mt-2 text-sm leading-relaxed">৪ চালের মধ্যে অন্তত ৩ আশ্রয় বানাও। পানি আর শক্তি দুটোই অন্তত ১ রাখতে হবে। প্রতি চালে ১ পানি খরচ হয়; কোনোটি শূন্য হলে খেলা শেষ।</p>

      <dl className="mt-5 grid grid-cols-3 gap-2" aria-label="বর্তমান মজুত">
        {keys.map((key) => (
          <div key={key} className="rounded-xl border border-[#ecd9c9] bg-white p-2.5 text-center sm:p-4">
            <dt className="text-sm font-semibold text-[#682837]">{labels[key]}</dt>
            <dd className="mt-1 text-2xl font-bold tabular-nums">{bn(game.resources[key])}</dd>
            <dd className="text-xs text-[#754b50]">লক্ষ্য ≥ {bn(goal[key])}</dd>
          </div>
        ))}
      </dl>

      <div role="status" aria-live="polite" aria-atomic="true" className="mt-3 min-h-11 rounded-lg bg-[#f6e8df] px-3 py-2 text-sm leading-relaxed">
        {game.feedback || "শুরুতে পানি ৩, শক্তি ৫, আশ্রয় ০।"}
      </div>

      {game.status === "playing" && turn ? (
        <div className="mt-5">
          <p className="text-xs font-semibold text-[#7a3450]">চাল {bn(game.index + 1)} / {bn(turns.length)}</p>
          <h3 className="mt-1 text-lg font-bold">{turn.title}</h3>
          <p className="mt-1 text-sm leading-relaxed">{turn.clue}</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {turn.choices.map((choice, i) => (
              <button key={choice.label} type="button" onClick={() => choose(game.index, i)} className="min-h-24 rounded-xl border border-[#ddbcb2] bg-white p-3 text-left hover:border-[#822d48] hover:bg-[#fff3e6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#792c43]">
                <span className="block font-semibold text-[#682837]">{choice.label}</span>
                <span className="mt-1 block text-sm leading-relaxed">{choice.detail}</span>
                <span className="mt-2 block text-xs font-semibold text-[#6c3a49]">
                  {keys.filter((key) => choice.delta[key]).map((key) => labels[key] + " " + signed(choice.delta[key]!)).join(" · ")}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-[#ddbcb2] bg-white p-4" aria-label="খেলার ফল">
          <h3 className="text-lg font-bold text-[#682837]">{game.status === "win" ? "তুমি জিতেছ!" : "আবার চেষ্টা করো"}</h3>
          <p className="mt-2 text-sm leading-relaxed">
            {game.status === "win"
              ? "আশ্রয় বানিয়েও পানি ও শক্তির মজুত রাখতে পেরেছ। অন্য চাল দিয়ে জেতা যায় কি না দেখো।"
              : game.resources.water === 0
                ? "পানি শেষ হয়ে গেছে। এবার আশ্রয়ের কাজের পাশাপাশি পানির জন্যও একটি চাল রাখো।"
                : game.resources.energy === 0
                  ? "শক্তি শেষ হয়ে গেছে। এবার কখন বিশ্রাম নিলে পরে কাজ করতে পারবে, আগে ভেবে নাও।"
                  : "সন্ধ্যার আগে আশ্রয় ৩ হয়নি। বেশি আশ্রয় দেয়, এমন চালগুলো আগে দেখে নাও।"}
          </p>
        </div>
      )}

      <p className="mt-4 text-xs text-[#754b50]">এটি একটি কাল্পনিক হিসাবের খেলা, বাস্তব দ্বীপে টিকে থাকার নির্দেশনা নয়।</p>
    </section>
  );
}
