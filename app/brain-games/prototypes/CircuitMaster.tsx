"use client";

import { useState } from "react";

type Part = "gap" | "wire" | "switch";
type Circuit = { first: Part; second: Part; closed: boolean };

const empty: Circuit = { first: "gap", second: "gap", closed: false };
const stages = [
  { title: "বাতি জ্বালাও", task: "Battery থেকে বাতি পর্যন্ত পুরো পথে একটা ফাঁক আছে। A-তে এমন কিছু বসাও যাতে বিদ্যুৎ পুরো পথ ঘুরতে পারে।" },
  { title: "Switch দিয়ে নিয়ন্ত্রণ করো", task: "A-তে Switch বসাও, তারপর Switch বন্ধ (ON) করে বাতি জ্বালাও। এই ধাপে B আগেই তার দিয়ে জোড়া আছে।" },
  { title: "এক Switch, দুই বাতি", task: "A-তে Switch আর B-তে তার বসাও। প্রথমে Switch খোলা (OFF) রেখে দুই বাতি নিভিয়ে Check করো। তারপর শুধু Switch বন্ধ (ON) করে দুই বাতি জ্বালাও।" },
];

function conducts(part: Part, closed: boolean) {
  return part === "wire" || (part === "switch" && closed);
}

export function circuitResult(level: number, circuit: Circuit, testedOff: boolean) {
  const lit = conducts(circuit.first, circuit.closed) && (level < 2 || conducts(circuit.second, circuit.closed));
  if (level === 0 && circuit.first === "wire" && lit) return { lit, status: "pass" as const, message: "ঠিক! তার দিয়ে ফাঁক জোড়া লাগলে পুরো পথ বন্ধ হয়। তাই বাতি জ্বলে।" };
  if (level === 1 && circuit.first === "switch" && lit) return { lit, status: "pass" as const, message: "ঠিক! বন্ধ Switch বিদ্যুৎ যেতে দেয়। Switch খুললে আবার পথ ভেঙে যাবে।" };
  if (level === 2 && circuit.first === "switch" && circuit.second === "wire") {
    if (!testedOff && !lit) return { lit, status: "checkpoint" as const, message: "দুটো বাতিই নিভেছে। এখন অন্য কোনো অংশ না বদলে Switch বন্ধ (ON) করে আবার Check করো।" };
    if (testedOff && lit) return { lit, status: "pass" as const, message: "ঠিক! Series circuit-এ দুই বাতির পথ একই। একটি Switch খুললেই দুটোর পথ ভেঙে যায়।" };
  }
  if (level === 1 && circuit.first !== "switch") return { lit, status: "retry" as const, message: "তার পথ জোড়া দেয়, কিন্তু তা দিয়ে বাতি চালু–বন্ধ করা যায় না। A-তে Switch বেছে দেখো।" };
  if (level === 2 && (circuit.first !== "switch" || circuit.second !== "wire")) return { lit, status: "retry" as const, message: "A-তে Switch এবং B-তে তার লাগবে। এরপর Switch খুলে প্রথম পরীক্ষা করো।" };
  if (level === 2 && !testedOff) return { lit, status: "retry" as const, message: "প্রথম পরীক্ষায় দুই বাতি নিভতে হবে। Switch খুলে Check করো।" };
  return { lit, status: "retry" as const, message: level === 0 ? "পথে এখনও ফাঁক আছে। A-তে তার বসিয়ে Check করো।" : "Switch খোলা থাকলে পথ অসম্পূর্ণ। Switch বন্ধ (ON) করে আবার Check করো।" };
}

const choices: { value: Part; label: string }[] = [
  { value: "gap", label: "ফাঁকা" },
  { value: "wire", label: "তার" },
  { value: "switch", label: "Switch" },
];

function Link({ x, y, part, closed }: { x: number; y: number; part: Part; closed: boolean }) {
  return (
    <g>
      {part === "wire" && <path d={`M${x} ${y}h44`} />}
      {part === "switch" && <path d={`M${x} ${y}l44 ${closed ? 0 : -16}`} />}
      <circle cx={x} cy={y} r="3" fill="#fbf5ea" />
      <circle cx={x + 44} cy={y} r="3" fill="#fbf5ea" />
    </g>
  );
}

function Bulb({ x, y, lit }: { x: number; y: number; lit: boolean }) {
  return (
    <g>
      {lit && <circle cx={x} cy={y} r="26" fill="#fde68a" stroke="none" opacity=".55" />}
      <circle cx={x} cy={y} r="16" fill={lit ? "#fbbf24" : "#f5eee3"} />
      <path d={`M${x - 9} ${y - 9}l18 18m0-18-18 18`} />
    </g>
  );
}

function Diagram({ level, circuit, lit }: { level: number; circuit: Circuit; lit: boolean }) {
  const stroke = lit ? "#936023" : "#64343e";
  return (
    <figure className="rounded-xl border border-[#e5d4c5] bg-[#fbf5ea] p-2">
      <svg viewBox="0 0 336 185" role="img" aria-label={`Battery, ${level === 2 ? "দুইটি বাতি" : "একটি বাতি"}, ${lit ? "বাতি জ্বলছে" : "বাতি নিভে আছে"}`} className="mx-auto block w-full max-w-xl">
        <g fill="none" stroke={stroke} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
          <path d="M77 52H37v84h113m12 0h137V52H190m-32 0h-37" />
          <path d="M150 119v34m12-26v18" />
          <Link x={77} y={52} part={circuit.first} closed={circuit.closed} />
          <Bulb x={174} y={52} lit={lit} />
          {level === 2 && <g><path d="M205 136h32" stroke="#fbf5ea" strokeWidth="9" /><Bulb x={221} y={136} lit={lit} /><path d="M217 52h44" stroke="#fbf5ea" strokeWidth="9" /><Link x={217} y={52} part={circuit.second} closed={circuit.closed} /></g>}
        </g>
        <g fill="#66323e" textAnchor="middle" fontSize="13" fontWeight="700">
          <text x="99" y="29">A</text>
          {level === 2 && <text x="239" y="29">B</text>}
          <text x="156" y="172">Battery</text>
        </g>
      </svg>
      <figcaption className="pb-2 text-center text-sm font-semibold text-[#62333e]" aria-live="polite">
        {lit ? (level === 2 ? "দুই বাতিই জ্বলছে" : "বাতি জ্বলছে") : (level === 2 ? "দুই বাতিই নিভে আছে" : "বাতি নিভে আছে")}
      </figcaption>
    </figure>
  );
}

const optionStyle = "min-h-11 rounded-lg border px-3 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7b293f]";

export default function CircuitMaster() {
  const [level, setLevel] = useState(0);
  const [circuit, setCircuit] = useState<Circuit>(empty);
  const [testedOff, setTestedOff] = useState(false);
  const [passed, setPassed] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [message, setMessage] = useState("");
  const { lit } = circuitResult(level, circuit, testedOff);

  function choose(slot: "first" | "second", part: Part) {
    if (circuit[slot] === part) return;
    setCircuit(current => ({ ...current, [slot]: part, closed: false }));
    setPassed(false);
    setTestedOff(false);
    setMessage("");
  }

  function reset(nextLevel: number) {
    setLevel(nextLevel);
    setCircuit(empty);
    setTestedOff(false);
    setPassed(false);
    setCompleted(false);
    setMessage("");
  }

  function check() {
    const result = circuitResult(level, circuit, testedOff);
    setMessage(result.message);
    if (result.status === "checkpoint") setTestedOff(true);
    if (result.status === "pass") setPassed(true);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4 rounded-2xl border border-[#e5d4c5] bg-[#fffaf2] p-4 text-[#45242d] sm:p-6">
      <p className="text-xs font-bold uppercase tracking-[.14em] text-[#7b293f]">Science · Series circuit</p>
      <h2 className="text-2xl font-bold text-[#682438]">Circuit Master</h2>
      {completed ? (
        <div className="space-y-3">
          <p className="text-lg font-bold">তিনটি চ্যালেঞ্জই শেষ!</p>
          <p className="text-sm leading-relaxed">মনে রাখো: Series circuit-এ বিদ্যুৎ যাওয়ার একটাই পথ। কোথাও পথ খোলা থাকলে বিদ্যুৎ চলা থেমে যায়।</p>
          <button type="button" className={`${optionStyle} border-[#7b293f] bg-[#7b293f] text-white`} onClick={() => reset(0)}>আবার খেলো</button>
        </div>
      ) : (
        <>
          <div>
            <p className="text-xs font-semibold text-[#79535c]">চ্যালেঞ্জ {level + 1} / {stages.length}</p>
            <h3 className="mt-1 text-lg font-bold">{stages[level].title}</h3>
            <p className="mt-1 text-sm leading-relaxed">{stages[level].task}</p>
          </div>
          <Diagram level={level} circuit={circuit} lit={lit} />
          {(level === 2 ? (["first", "second"] as const) : (["first"] as const)).map(slot => (
            <fieldset key={slot} disabled={passed}>
              <legend className="mb-1 text-sm font-bold">Slot {slot === "first" ? "A" : "B"}</legend>
              <div className="flex flex-wrap gap-2">
                {choices.filter(choice => level > 0 || choice.value !== "switch").map(choice => (
                  <button key={choice.value} type="button" aria-pressed={circuit[slot] === choice.value}
                    className={`${optionStyle} ${circuit[slot] === choice.value ? "border-[#7b293f] bg-[#7b293f] text-white" : "border-[#d6b9bb] bg-white text-[#682438]"}`}
                    onClick={() => choose(slot, choice.value)}>{choice.label}</button>
                ))}
              </div>
            </fieldset>
          ))}
          {(circuit.first === "switch" || (level === 2 && circuit.second === "switch")) && (
            <button type="button" aria-pressed={circuit.closed} disabled={passed}
              className={`${optionStyle} border-[#d6b9bb] bg-[#f8eadf] text-[#682438]`}
              onClick={() => setCircuit(current => ({ ...current, closed: !current.closed }))}>
              {circuit.closed ? "Switch বন্ধ (ON) · খুলতে চাপো" : "Switch খোলা (OFF) · বন্ধ করতে চাপো"}
            </button>
          )}
          {message && <p role="status" className="rounded-lg bg-[#f6ebdd] px-3 py-2 text-sm leading-relaxed">{message}</p>}
          <div className="flex flex-wrap gap-2">
            {passed ? (
              <button type="button" className={`${optionStyle} border-[#7b293f] bg-[#7b293f] text-white`}
                onClick={() => level === stages.length - 1 ? setCompleted(true) : reset(level + 1)}>
                {level === stages.length - 1 ? "ফলাফল দেখো" : "পরের চ্যালেঞ্জ"}
              </button>
            ) : <button type="button" className={`${optionStyle} border-[#7b293f] bg-[#7b293f] text-white`} onClick={check}>Check</button>}
            <button type="button" className={`${optionStyle} border-[#d6b9bb] bg-white text-[#682438]`} onClick={() => reset(level)}>Reset</button>
          </div>
        </>
      )}
      <p className="text-xs text-[#79535c]">এটি শুধু শেখার জন্য একটি কাল্পনিক circuit।</p>
    </div>
  );
}
