"use client";

import { useEffect, useState } from "react";

type Command = "forward" | "left" | "right";
type Point = [number, number];
type Heading = 0 | 1 | 2 | 3;
type Level = {
  title: string;
  hint: string;
  size: number;
  start: Point;
  heading: Heading;
  goal: Point;
  walls: Point[];
  checkpoints: Point[];
  limit: number;
};
type RunState = {
  position: Point;
  heading: Heading;
  consumed: number;
  collected: number[];
  outcome: "ready" | "running" | "done" | "blocked" | "incomplete";
};

const levels: Level[] = [
  {
    title: "প্রথম বাঁক",
    hint: "সামনে এগিয়ে তারপর বাঁ দিকে ঘোরাও। ঘোরার ব্লক জায়গা বদলায় না।",
    size: 4,
    start: [3, 0],
    heading: 1,
    goal: [1, 3],
    walls: [[1, 1], [2, 1], [2, 2]],
    checkpoints: [],
    limit: 8,
  },
  {
    title: "দেয়ালের ফাঁক",
    hint: "সোজা পথে দেয়াল আছে। কোন কলাম ধরে ওপরে ওঠা যাবে?",
    size: 5,
    start: [4, 0],
    heading: 1,
    goal: [0, 4],
    walls: [[4, 3], [3, 0], [3, 1], [3, 3], [3, 4], [2, 3], [1, 0], [1, 1], [1, 3], [1, 4]],
    checkpoints: [],
    limit: 12,
  },
  {
    title: "তারার খোঁজ",
    hint: "তারকা দুটো ছুঁয়ে তারপর পতাকায় যাও। শুধু পতাকা ছুঁলেই হবে না।",
    size: 5,
    start: [4, 0],
    heading: 0,
    goal: [0, 4],
    walls: [[1, 1], [1, 2], [1, 3], [3, 1], [3, 2], [3, 3], [4, 2]],
    checkpoints: [[2, 0], [2, 4]],
    limit: 13,
  },
];

const vectors: Point[] = [[-1, 0], [0, 1], [1, 0], [0, -1]];
const arrows = ["↑", "→", "↓", "←"] as const;
const directions = ["উত্তর", "পূর্ব", "দক্ষিণ", "পশ্চিম"] as const;
const commands: { id: Command; symbol: string; label: string }[] = [
  { id: "forward", symbol: "↑", label: "সামনে যাও" },
  { id: "left", symbol: "↶", label: "বাঁয়ে ঘোরো" },
  { id: "right", symbol: "↷", label: "ডানে ঘোরো" },
];

const sameCell = (a: Point, b: Point) => a[0] === b[0] && a[1] === b[1];

const resetState = (level: Level): RunState => ({
  position: level.start,
  heading: level.heading,
  consumed: 0,
  collected: [],
  outcome: "ready",
});

function tick(level: Level, program: Command[], previous: RunState): RunState {
  const command = program[previous.consumed];
  if (!command) return { ...previous, outcome: "incomplete" };
  const consumed = previous.consumed + 1;
  let position = previous.position;
  let heading = previous.heading;
  if (command === "forward") {
    const delta = vectors[heading];
    const next: Point = [position[0] + delta[0], position[1] + delta[1]];
    if (
      next.some((coordinate) => coordinate < 0 || coordinate >= level.size) ||
      level.walls.some((tile) => sameCell(tile, next))
    ) {
      return { ...previous, consumed, outcome: "blocked" };
    }
    position = next;
  } else {
    heading = ((heading + (command === "left" ? 3 : 1)) % 4) as Heading;
  }
  const checkpoint = level.checkpoints.findIndex((tile) => sameCell(tile, position));
  const collected = checkpoint < 0 || previous.collected.includes(checkpoint)
    ? previous.collected
    : [...previous.collected, checkpoint];
  const done = sameCell(position, level.goal) && collected.length === level.checkpoints.length;
  return {
    position,
    heading,
    consumed,
    collected,
    outcome: done ? "done" : consumed === program.length ? "incomplete" : "running",
  };
}

const control = "min-h-11 rounded-xl px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8e2943] disabled:cursor-not-allowed disabled:opacity-50";

export default function CodeTheBujhi() {
  const [levelIndex, setLevelIndex] = useState(0);
  const level = levels[levelIndex];
  const [unlocked, setUnlocked] = useState(0);
  const [program, setProgram] = useState<Command[]>([]);
  const [state, setState] = useState<RunState>(() => resetState(levels[0]));
  const [playing, setPlaying] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const [needsRepair, setNeedsRepair] = useState(false);
  const terminal = state.outcome === "done" || state.outcome === "blocked" || state.outcome === "incomplete";
  const active = playing && !terminal;

  useEffect(() => {
    if (!active) return;
    const timer = window.setTimeout(() => setState((previous) => tick(level, program, previous)), 360);
    return () => window.clearTimeout(timer);
  }, [active, level, program, state.consumed]);

  function chooseLevel(index: number) {
    setPlaying(false);
    setLevelIndex(index);
    setProgram([]);
    setState(resetState(levels[index]));
    setHintOpen(false);
    setNeedsRepair(false);
  }

  function changeProgram(next: Command[]) {
    setPlaying(false);
    setState(resetState(level));
    setProgram(next);
    setNeedsRepair(false);
  }

  function restart() {
    setPlaying(false);
    setState(resetState(level));
    setNeedsRepair(false);
  }

  function advance() {
    if (levelIndex >= levels.length - 1) return;
    setUnlocked(Math.max(unlocked, levelIndex + 1));
    chooseLevel(levelIndex + 1);
  }

  function run() {
    if (active) {
      setPlaying(false);
      return;
    }
    if (!program.length) return;
    if (terminal) setState(resetState(level));
    setNeedsRepair(false);
    setPlaying(true);
  }

  function step() {
    if (!program.length || active) return;
    setPlaying(false);
    setNeedsRepair(false);
    setState((previous) => tick(level, program, terminal ? resetState(level) : previous));
  }

  function addCommand(command: Command) {
    if (active) return;
    if (program.length >= level.limit) {
      setNeedsRepair(true);
      return;
    }
    changeProgram([...program, command]);
  }

  const status = needsRepair
    ? "ব্লকের সীমা পূর্ণ। একটি ব্লক সরিয়ে আবার চেষ্টা করো।"
    : state.outcome === "done"
      ? levelIndex === levels.length - 1 ? "সব চ্যালেঞ্জ শেষ! তুমি ব্লক দিয়ে পথ বানাতে পেরেছ।" : "দারুণ! বুঝি গন্তব্যে পৌঁছেছে।"
      : state.outcome === "blocked"
        ? `ব্লক ${state.consumed}-এ পথ বন্ধ। মোড় বদলে আবার চালাও।`
        : state.outcome === "incomplete"
          ? sameCell(state.position, level.goal) && state.collected.length < level.checkpoints.length
            ? "পতাকা পেয়েছ, কিন্তু সব তারকা সংগ্রহ হয়নি। পথ বদলে দেখো।"
            : "ব্লক শেষ, বুঝি এখনও গন্তব্যে পৌঁছায়নি।"
          : state.outcome === "running"
            ? `${state.consumed}টি ব্লক চলছে বা চলেছে।`
            : "এক এক করে ব্লক সাজাও, তারপর চালাও।";

  return (
    <section lang="bn" className="mx-auto w-full max-w-5xl rounded-3xl border border-[#ecd6d1] bg-[#fff9ef] p-4 text-[#361e27] sm:p-6">
      <header className="mb-4">
        <p className="mb-1 text-xs font-bold tracking-wide text-[#812d44]">BUJHI · লজিক গেম</p>
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Code the Bujhi</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#633949]">কমান্ড ব্লক সাজিয়ে বুঝিকে পতাকা পর্যন্ত নিয়ে যাও। তীরটি বুঝি কোন দিকে মুখ করে আছে দেখায়।</p>
      </header>
      <div className="mb-4 grid grid-cols-3 gap-2" aria-label="লেভেল">
        {levels.map((item, index) => (
          <button type="button" key={item.title} disabled={index > unlocked} aria-pressed={index === levelIndex} onClick={() => chooseLevel(index)}
            className={`${control} border ${index === levelIndex ? "border-[#8e2943] bg-[#8e2943] text-white" : "border-[#e9c8c7] bg-white text-[#64253a]"}`}>
            লেভেল {index + 1}
          </button>
        ))}
      </div>
      <div className="grid items-start gap-5 md:grid-cols-2">
        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-[#64253a]">{level.title}</h3>
            {level.checkpoints.length > 0 && <span className="rounded-full bg-[#f8e2bf] px-3 py-1 text-xs font-semibold">তারকা {state.collected.length}/{level.checkpoints.length}</span>}
          </div>
          <p className="sr-only">বুঝি: সারি {state.position[0] + 1}, কলাম {state.position[1] + 1}। মুখ {directions[state.heading]}।</p>
          <div className="mx-auto grid w-full max-w-[22rem] gap-1.5 rounded-2xl border border-[#ebd0c7] bg-[#f9e9df] p-2" role="img"
            aria-label={`গেম গ্রিড: ${level.size} সারি ও কলাম। বুঝি সারি ${state.position[0] + 1}, কলাম ${state.position[1] + 1}, মুখ ${directions[state.heading]}। পতাকা সারি ${level.goal[0] + 1}, কলাম ${level.goal[1] + 1}। দেয়াল: ${level.walls.map(([r, c]) => `সারি ${r + 1}, কলাম ${c + 1}`).join("; ")}${level.checkpoints.length ? `। তারকা: ${level.checkpoints.map(([r, c]) => `সারি ${r + 1}, কলাম ${c + 1}`).join("; ")}` : ""}।`}
            style={{ gridTemplateColumns: `repeat(${level.size}, minmax(0, 1fr))` }}>
            {Array.from({ length: level.size * level.size }, (_, n) => {
              const tile: Point = [Math.floor(n / level.size), n % level.size];
              const here = sameCell(tile, state.position);
              const goal = sameCell(tile, level.goal);
              const wall = level.walls.some((item) => sameCell(item, tile));
              const checkpoint = level.checkpoints.findIndex((item) => sameCell(item, tile));
              const star = checkpoint >= 0 && !state.collected.includes(checkpoint);
              return (
                <div key={n} aria-hidden="true" className={`relative grid aspect-square min-w-0 place-items-center rounded-lg border text-lg font-black sm:text-2xl ${wall ? "border-[#ad655a] bg-[#c98979] text-[#532734]" : goal ? "border-[#ba884a] bg-[#f4d69e] text-[#542b30]" : "border-[#ecd1c8] bg-[#fffdf8] text-[#713148]"}`}>
                  {here ? (
                    <span className="bujhi-game-player"><img src="/mascot/bujhi-pointer-320.webp" alt="" width={320} height={390}/><span className="bujhi-game-heading">{arrows[state.heading]}</span></span>
                  ) : wall ? <span>▦</span> : goal ? <span>⚑</span> : star ? <span className="text-[#976022]">★</span> : null}
                </div>
              );
            })}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#633949]">▦ দেয়াল · ⚑ গন্তব্য{level.checkpoints.length ? " · ★ সংগ্রহ করো" : ""}</p>
        </div>
        <div className="min-w-0 rounded-2xl border border-[#ecd6d1] bg-white p-3 sm:p-4">
          <h3 className="font-bold text-[#64253a]">কমান্ড ব্লক</h3>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {commands.map((command) => (
              <button type="button" key={command.id} disabled={active} onClick={() => addCommand(command.id)}
                className={`${control} flex flex-col items-center justify-center gap-1 border border-[#ecd2cd] bg-[#fff7eb] text-[#64253a] hover:bg-[#f9e6dc]`}>
                <span aria-hidden="true" className="text-lg leading-none">{command.symbol}</span>
                <span className="leading-tight">{command.label}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between gap-2">
            <h4 className="text-sm font-semibold">তোমার প্রোগ্রাম</h4>
            <span className="text-xs text-[#633949]">{program.length}/{level.limit} ব্লক</span>
          </div>
          <ol className="mt-2 flex min-h-14 flex-wrap content-start items-start gap-2 rounded-xl border border-dashed border-[#dfbabd] p-2" aria-label="সাজানো কমান্ড">
            {program.length === 0 && <li className="self-center text-xs text-[#633949]">এখানে ব্লক দেখা যাবে।</li>}
            {program.map((item, index) => {
              const value = commands.find((entry) => entry.id === item)!;
              return (
                <li key={index}>
                  <button type="button" disabled={active} onClick={() => changeProgram(program.filter((_, i) => i !== index))}
                    title="ব্লক সরাও" aria-label={`ব্লক ${index + 1} সরাও: ${value.label}`}
                    className={`${control} min-w-11 border px-2 ${index < state.consumed ? "border-[#902f49] bg-[#f1cbd4] text-[#542132]" : "border-[#e3cebe] bg-[#fff6e6] text-[#542132]"}`}>
                    <span aria-hidden="true" className="text-[10px]">{index + 1} </span>
                    <span aria-hidden="true" className="text-lg">{value.symbol}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button type="button" disabled={!program.length} onClick={run} className={`${control} bg-[#8e2943] text-white hover:bg-[#742037]`}>{active ? "বিরতি" : "চালাও"}</button>
            <button type="button" disabled={!program.length || active} onClick={step} className={`${control} border border-[#ecd2cd] text-[#64253a] hover:bg-[#fff7eb]`}>এক ধাপ</button>
            <button type="button" onClick={restart} className={`${control} border border-[#ecd2cd] text-[#64253a] hover:bg-[#fff7eb]`}>শুরুতে ফেরাও</button>
            <button type="button" disabled={!program.length || active} onClick={() => changeProgram([])} className={`${control} border border-[#ecd2cd] text-[#64253a] hover:bg-[#fff7eb]`}>সব ব্লক মুছো</button>
          </div>
          <p className="mt-3 min-h-10 text-sm font-semibold leading-relaxed text-[#64253a]" aria-live="polite">{status}</p>
          {state.outcome === "done" && levelIndex < levels.length - 1 && (
            <button type="button" onClick={advance} className={`${control} mt-2 w-full bg-[#8e2943] text-white`}>পরের লেভেল →</button>
          )}
          <button type="button" aria-expanded={hintOpen} onClick={() => setHintOpen(!hintOpen)}
            className={`${control} mt-2 text-[#64253a] underline underline-offset-2`}>{hintOpen ? "ইঙ্গিত লুকাও" : "একটা ইঙ্গিত"}</button>
          {hintOpen && <p className="rounded-xl bg-[#fff3dd] p-2 text-sm leading-relaxed text-[#603343]">{level.hint}</p>}
        </div>
      </div>
    </section>
  );
}
