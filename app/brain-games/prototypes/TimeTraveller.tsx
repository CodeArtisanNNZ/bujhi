"use client";

import { useState } from "react";

type EventCard = { id: string; label: string; clue: string; year: string };
type Mission = {
  title: string;
  context: string;
  hint: string;
  lesson: string;
  events: EventCard[];
  shuffled: string[];
  sources: { label: string; url: string }[];
};

const missions: Mission[] = [
  {
    title: "মহাকাশযুগের শুরু",
    context: "আগে কক্ষপথে পাঠানো হলো যন্ত্র, তারপর মানুষ। মাঝের ধাপটা খুঁজে বের করো।",
    hint: "সোভিয়েত স্যাটেলাইটের সাফল্যের পর যুক্তরাষ্ট্র তার প্রথম স্যাটেলাইট পাঠায়।",
    lesson: "প্রথমে কৃত্রিম উপগ্রহ পৃথিবীকে প্রদক্ষিণ করল। আলাদা একটি ধাপে মানুষ কক্ষপথে গিয়ে নিরাপদে ফিরতে পারল।",
    events: [
      { id: "sputnik", label: "স্পুটনিক ১", clue: "পৃথিবীর প্রথম কৃত্রিম উপগ্রহ।", year: "১৯৫৭" },
      { id: "explorer", label: "এক্সপ্লোরার ১", clue: "যুক্তরাষ্ট্রের প্রথম সফল উপগ্রহ।", year: "১৯৫৮" },
      { id: "gagarin", label: "ইউরি গ্যাগারিন", clue: "প্রথম মানুষ হিসেবে পৃথিবীর কক্ষপথে যান।", year: "১৯৬১" },
    ],
    shuffled: ["gagarin", "sputnik", "explorer"],
    sources: [{ label: "NASA: মহাকাশযুগের শুরু", url: "https://www.nasa.gov/history/dawn-of-the-space-age/" }, { label: "NASA: প্রথম মানব মহাকাশযাত্রা", url: "https://www.nasa.gov/history/may-5-1961-alan-shepard-becomes-the-first-american-in-space/" }],
  },
  {
    title: "চাঁদের পথে অ্যাপোলো",
    context: "চাঁদকে প্রদক্ষিণ, অবতরণ আর বিপদে ফিরে আসা এক জিনিস নয়। অভিযানগুলোর ক্রম বের করো।",
    hint: "চাঁদে প্রথম নামার আগে নভোচারীরা চাঁদের কক্ষপথে যাওয়ার পরীক্ষা করেছিলেন।",
    lesson: "চাঁদের কক্ষপথে যাওয়া ছিল অবতরণের আগের ধাপ। অ্যাপোলো ১৩ চাঁদে পৌঁছানোর চেষ্টা করলেও বিপদের কারণে অবতরণ করেনি।",
    events: [
      { id: "a8", label: "অ্যাপোলো ৮", clue: "প্রথমবার মানুষ চাঁদকে প্রদক্ষিণ করে।", year: "ডিসেম্বর ১৯৬৮" },
      { id: "a11", label: "অ্যাপোলো ১১", clue: "প্রথমবার মানুষ চাঁদে নামে।", year: "জুলাই ১৯৬৯" },
      { id: "a13", label: "অ্যাপোলো ১৩", clue: "যন্ত্রে সমস্যা হওয়ায় অবতরণ বাতিল হয়।", year: "এপ্রিল ১৯৭০" },
      { id: "a17", label: "অ্যাপোলো ১৭", clue: "অ্যাপোলো কর্মসূচির শেষ চন্দ্রাভিযান।", year: "ডিসেম্বর ১৯৭২" },
    ],
    shuffled: ["a13", "a17", "a8", "a11"],
    sources: [{ label: "NASA: অ্যাপোলো অভিযানের সময়রেখা", url: "https://nssdc.gsfc.nasa.gov/planetary/chrono_astronaut.html" }],
  },
  {
    title: "মঙ্গলে যন্ত্রের যাত্রা",
    context: "দূর থেকে ছবি তোলা, স্থির হয়ে পরীক্ষা করা ও ঘুরে নমুনা খোঁজা। কোন প্রযুক্তি কখন কাজে লাগল?",
    hint: "একটি স্থির ল্যান্ডার আগে নিরাপদে নেমেছিল। চাকাওয়ালা রোভার পরে মাটিতে চলাচল শুরু করে।",
    lesson: "পাশ দিয়ে উড়ে যাওয়া যান কাছের ছবি দিল। ল্যান্ডার মাটিতে বসে পরীক্ষা করল। রোভার বিভিন্ন জায়গায় গিয়ে নতুন প্রমাণ খুঁজতে পারল।",
    events: [
      { id: "mariner", label: "মেরিনার ৪", clue: "মঙ্গলের পাশ দিয়ে উড়ে কাছ থেকে ছবি তোলে।", year: "১৯৬৫" },
      { id: "viking", label: "ভাইকিং ১", clue: "নিরাপদে নেমে স্থির জায়গা থেকে পরীক্ষা করে।", year: "১৯৭৬" },
      { id: "pathfinder", label: "মার্স পাথফাইন্ডার", clue: "ছোট রোভার সোজার্নারকে মঙ্গলে নামায়।", year: "১৯৯৭" },
      { id: "curiosity", label: "কিউরিওসিটি", clue: "গেইল গর্তে প্রাচীন জলের চিহ্ন খোঁজে।", year: "২০১২" },
      { id: "perseverance", label: "পারসিভিয়ারেন্স", clue: "জেজেরো গর্তে শিলার নমুনা সংগ্রহ করে।", year: "২০২১" },
    ],
    shuffled: ["viking", "curiosity", "perseverance", "mariner", "pathfinder"],
    sources: [{ label: "NASA: পাথফাইন্ডার থেকে পারসিভিয়ারেন্স", url: "https://www.nasa.gov/history/25-years-of-continuous-robotic-mars-exploration-from-pathfinder-to-perseverance/" }],
  },
];

const bn = new Intl.NumberFormat("bn-BD");
const smallButton = "min-h-11 rounded-xl border border-[#d6bcaa] bg-white px-3 py-2 text-sm font-semibold text-[#741f36] hover:bg-[#f7e8e6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b2742] disabled:cursor-not-allowed disabled:opacity-45";

export default function TimeTraveller() {
  const [level, setLevel] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [result, setResult] = useState<"right" | "wrong" | null>(null);
  const [hint, setHint] = useState(false);
  const [done, setDone] = useState<number[]>([]);
  const mission = missions[level];
  const byId = new Map(mission.events.map(event => [event.id, event]));
  const remaining = mission.shuffled.filter(id => !picked.includes(id));
  const firstMistake = picked.findIndex((id, i) => mission.events[i].id !== id);

  function reset() {
    setPicked([]);
    setResult(null);
    setHint(false);
  }

  function check() {
    if (picked.length !== mission.events.length) return;
    if (firstMistake < 0) {
      setResult("right");
      setDone(previous => previous.includes(level) ? previous : [...previous, level]);
    } else {
      setResult("wrong");
    }
  }

  function move(index: number, by: number) {
    setPicked(previous => {
      const next = previous.slice();
      const target = index + by;
      if (target < 0 || target >= next.length) return previous;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
    setResult(null);
  }

  function advance() {
    setLevel(previous => (previous + 1) % missions.length);
    reset();
  }

  return (
    <section className="w-full overflow-hidden rounded-3xl border border-[#ead0bf] bg-[#fff9ee] p-4 text-[#3b2528] sm:p-6" aria-label="Time Traveller">
      <header className="rounded-2xl bg-[#6e2036] px-4 py-4 text-[#fff8eb] sm:px-6">
        <p className="text-xs font-semibold text-[#f6d3b6]">মহাকাশের সময়রেখা · মিশন {bn.format(level + 1)}/{bn.format(missions.length)}</p>
        <h2 className="mt-1 text-xl font-extrabold sm:text-2xl">{mission.title}</h2>
        <p className="mt-2 text-sm leading-relaxed">{mission.context}</p>
        <p className="mt-2 text-xs text-[#ffe6d4]" role="status">সম্পন্ন: {bn.format(done.length)}/{bn.format(missions.length)}</p>
      </header>

      <p className="my-4 text-sm leading-relaxed">ঘটনা ট্যাপ করে পুরোনো থেকে নতুন ক্রমে বসাও। ভুল হলে তীর চেপে স্থান বদলাও বা × চেপে কার্ড ফেরত পাঠাও।</p>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="min-w-0 rounded-2xl border border-[#ead0bf] bg-white/70 p-3">
          <h3 className="mb-2 text-sm font-bold text-[#741f36]">ঘটনার কার্ড</h3>
          <div className="grid gap-2">
            {remaining.map(id => {
              const event = byId.get(id)!;
              return (
                <button key={id} type="button" onClick={() => {
                  setPicked(previous => previous.includes(id) ? previous : [...previous, id]);
                  setResult(null);
                }} className="min-h-12 rounded-xl border border-[#efdacb] bg-white px-3 py-2 text-left hover:border-[#ad5067] hover:bg-[#fff0e7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8b2742]">
                  <span className="block text-sm font-bold">{event.label}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-[#62424a]">{event.clue}</span>
                </button>
              );
            })}
            {remaining.length === 0 && <p className="rounded-xl bg-[#f8ecdf] p-3 text-xs">সব কার্ড সময়রেখায় বসানো হয়েছে।</p>}
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-[#ead0bf] bg-white/70 p-3">
          <h3 className="mb-2 text-sm font-bold text-[#741f36]">তোমার সময়রেখা</h3>
          <ol className="grid gap-2">
            {mission.events.map((_, index) => {
              const id = picked[index];
              const event = id ? byId.get(id) : undefined;
              return (
                <li key={index} className={"flex min-h-12 flex-wrap items-center gap-2 rounded-xl border px-2 py-1.5 " + (result === "wrong" && index === firstMistake ? "border-[#af4255] bg-[#fff1ef]" : "border-[#ead0bf] bg-[#fffaf1]")}>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#751f36] text-xs font-bold text-white">{bn.format(index + 1)}</span>
                  <span className="min-w-[6rem] flex-1 px-0.5 text-sm font-semibold">
                    {event?.label ?? "কার্ড বাছো"}
                    {result === "right" && event && <span className="block text-xs font-normal text-[#67514d]">{event.year}</span>}
                  </span>
                  {event && result !== "right" && <span className="flex gap-1">
                    <button type="button" className={smallButton + " !min-h-10 !px-2"} aria-label={event.label + " এক ধাপ আগে নাও"} onClick={() => move(index, -1)} disabled={index === 0}>↑</button>
                    <button type="button" className={smallButton + " !min-h-10 !px-2"} aria-label={event.label + " এক ধাপ পরে নাও"} onClick={() => move(index, 1)} disabled={index === picked.length - 1}>↓</button>
                    <button type="button" className={smallButton + " !min-h-10 !px-2"} aria-label={event.label + " ফেরত পাঠাও"} onClick={() => { setPicked(previous => previous.filter(key => key !== id)); setResult(null); }}>×</button>
                  </span>}
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {result === "right" ? (
          <button type="button" className="min-h-11 rounded-xl bg-[#751f36] px-4 py-2 text-sm font-bold text-white hover:bg-[#8e3450] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#741f36]" onClick={advance}>{level < missions.length - 1 ? "পরের মিশন" : "প্রথম মিশনে ফিরো"}</button>
        ) : (
          <button type="button" disabled={remaining.length > 0} className="min-h-11 rounded-xl bg-[#751f36] px-4 py-2 text-sm font-bold text-white hover:bg-[#8e3450] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#741f36] disabled:opacity-45" onClick={check}>ক্রম যাচাই করো</button>
        )}
        <button type="button" className={smallButton} onClick={reset}>আবার সাজাও</button>
        {result !== "right" && <button type="button" className={smallButton} onClick={() => setHint(value => !value)} aria-expanded={hint}>{hint ? "ইঙ্গিত বন্ধ করো" : "ইঙ্গিত দেখো"}</button>}
      </div>

      <div aria-live="polite" aria-atomic="true">
        {hint && result !== "right" && <p className="mt-3 rounded-xl bg-[#faead5] p-3 text-sm leading-relaxed"><strong>ইঙ্গিত:</strong> {mission.hint}</p>}
        {result === "wrong" && <p className="mt-3 rounded-xl bg-[#fff1ef] p-3 text-sm leading-relaxed text-[#872638]"><strong>{bn.format(firstMistake + 1)} নম্বর স্থানটা আগে দেখো।</strong> {mission.hint}</p>}
        {result === "right" && <div className="mt-3 rounded-xl border border-[#bdcba7] bg-[#eff3e5] p-3 text-sm leading-relaxed">
          <p><strong>{done.length === missions.length ? "তিনটি মিশনই সম্পন্ন!" : "সঠিক সময়রেখা!"}</strong> {mission.lesson}</p>
          <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs">
            {mission.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer" className="font-semibold text-[#692238] underline underline-offset-2">{source.label}</a>)}
          </p>
        </div>}
      </div>
    </section>
  );
}
