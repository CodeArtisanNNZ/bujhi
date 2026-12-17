"use client";
import { useState, useEffect } from "react";
import { ArrowRight, Play, Pause, RotateCcw } from "lucide-react";
import styles from "./chapter-two-feed.module.css";
import layout from "./lesson/lesson.module.css";
const stages = [
  { bn: "প্রোফেজ", en: "Prophase", textBn: "ক্রোমোজোম ঘনীভূত হয়।", textEn: "Chromosomes condense." },
  {
    bn: "প্রো-মেটাফেজ",
    en: "Prometaphase",
    textBn: "নিউক্লিয়ার আবরণ ভাঙে; স্পিন্ডল ক্রোমোজোমে যুক্ত হয়।",
    textEn: "The nuclear envelope breaks down; spindle fibres attach.",
  },
  {
    bn: "মেটাফেজ",
    en: "Metaphase",
    textBn: "ক্রোমোজোম কোষের বিষুবীয় অঞ্চলে সারিবদ্ধ হয়।",
    textEn: "Chromosomes line up at the cell's equator.",
  },
  {
    bn: "অ্যানাফেজ",
    en: "Anaphase",
    textBn: "সিস্টার ক্রোমাটিড দুই মেরুর দিকে চলে যায়।",
    textEn: "Sister chromatids move toward opposite poles.",
  },
  {
    bn: "টেলোফেজ",
    en: "Telophase",
    textBn: "দুই দিকে নতুন নিউক্লিয়াস তৈরি হয়।",
    textEn: "New nuclei form at opposite poles.",
  },
  {
    bn: "সাইটোকাইনেসিস",
    en: "Cytokinesis",
    textBn: "সাইটোপ্লাজম ভাগ হয়ে দুটি কোষ হয়।",
    textEn: "The cytoplasm divides into two cells.",
  },
];
function Chromosome({
  x,
  y,
  color = "#8d2d29",
  single = false,
}: {
  x: number;
  y: number;
  color?: string;
  single?: boolean;
}) {
  return (
    <g
      transform={"translate(" + x + " " + y + ")"}
      fill="none"
      stroke={color}
      strokeWidth="7"
      strokeLinecap="round"
    >
      <path d={single ? "M-5 -13 L5 13" : "M-9 -14 L9 14 M9 -14 L-9 14"} />
    </g>
  );
}
function CellArt({ stage = 0 }: { stage?: number }) {
  const split = stage === 5;
  return (
    <svg
      viewBox="0 0 320 230"
      className={styles.cellArt}
      role="img"
      aria-label="Simplified cell division model"
    >
      <ellipse
        cx={split ? 91 : 160}
        cy="115"
        rx={split ? 65 : 125}
        ry="88"
        fill="#e6eee4"
        stroke="#477b6c"
        strokeWidth="3"
      />
      {split && (
        <ellipse
          cx="229"
          cy="115"
          rx="65"
          ry="88"
          fill="#e6eee4"
          stroke="#477b6c"
          strokeWidth="3"
        />
      )}
      {stage === 0 && (
        <circle cx="160" cy="115" r="62" fill="#c9d8c9" stroke="#739987" strokeDasharray="5 5" />
      )}
      {stage >= 1 && stage <= 3 && (
        <g stroke="#83a699" strokeWidth="1.5">
          {[75, 105, 135, 155].map((y, i) => (
            <g key={i}>
              <path d={"M42 115 L160 " + y + " L278 115"} fill="none" />
            </g>
          ))}
          <circle cx="42" cy="115" r="6" fill="#477b6c" />
          <circle cx="278" cy="115" r="6" fill="#477b6c" />
        </g>
      )}
      {stage < 2 &&
        [
          [-30, -26],
          [30, -24],
          [-27, 29],
          [30, 30],
        ].map(([x, y], i) => (
          <Chromosome key={i} x={160 + x} y={115 + y} color={i % 2 ? "#4b6fa1" : "#a34048"} />
        ))}
      {stage === 2 &&
        [75, 102, 129, 156].map((y, i) => (
          <Chromosome key={i} x={160} y={y} color={i % 2 ? "#4b6fa1" : "#a34048"} />
        ))}
      {stage >= 3 && (
        <>
          {stage >= 4 && (
            <>
              <ellipse
                cx={split ? 91 : 93}
                cy="115"
                rx="37"
                ry="49"
                fill="#c9d8c9"
                stroke="#739987"
              />
              <ellipse
                cx={split ? 229 : 227}
                cy="115"
                rx="37"
                ry="49"
                fill="#c9d8c9"
                stroke="#739987"
              />
            </>
          )}
          {[84, 110, 136, 156].map((y, i) => (
            <g key={i}>
              <Chromosome
                single
                x={stage === 3 ? 95 : 90}
                y={y}
                color={i % 2 ? "#4b6fa1" : "#a34048"}
              />
              <Chromosome
                single
                x={stage === 3 ? 225 : 230}
                y={y}
                color={i % 2 ? "#4b6fa1" : "#a34048"}
              />
            </g>
          ))}
        </>
      )}
    </svg>
  );
}
function Mitosis({ initial, bn }: { initial: number; bn: boolean }) {
  const [stage, setStage] = useState(initial),
    [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setStage((s) => (s + 1) % stages.length), 1600);
    return () => clearInterval(timer);
  }, [playing]);
  return (
    <div className={styles.sim}>
      <CellArt stage={stage} />
      <div className={styles.stageText}>
        <strong>{bn ? stages[stage].bn : stages[stage].en}</strong>
        <span>{bn ? stages[stage].textBn : stages[stage].textEn}</span>
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <input
          aria-label={bn ? "বিভাজনের ধাপ" : "Division stage"}
          type="range"
          min="0"
          max="5"
          value={stage}
          onChange={(e) => {
            setPlaying(false);
            setStage(+e.target.value);
          }}
        />
        <button
          type="button"
          aria-label="Reset"
          onClick={() => {
            setPlaying(false);
            setStage(initial);
          }}
        >
          <RotateCcw size={18} />
        </button>
      </div>
      <div className={styles.stageDots}>
        {stages.map((s, i) => (
          <button
            key={s.en}
            type="button"
            aria-label={bn ? s.bn : s.en}
            aria-pressed={i === stage}
            onClick={() => {
              setPlaying(false);
              setStage(i);
            }}
          />
        ))}
      </div>
    </div>
  );
}
function Division({ bn }: { bn: boolean }) {
  const [mode, setMode] = useState(0),
    [phase, setPhase] = useState(0);
  const choices = bn ? ["অ্যামাইটোসিস", "মাইটোসিস", "মিয়োসিস"] : ["Amitosis", "Mitosis", "Meiosis"];
  const count = phase === 0 ? 1 : phase === 1 ? 2 : mode === 2 ? 4 : 2;
  return (
    <div className={styles.sim}>
      <div className={styles.switches} data-motion-group>
        {choices.map((s, i) => (
          <button
            type="button"
            aria-pressed={mode === i}
            key={s}
            onClick={() => {
              setMode(i);
              setPhase(0);
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <svg
        className={styles.cellArt}
        viewBox="0 0 320 230"
        role="img"
        aria-label="Cell division comparison"
      >
        {Array.from({ length: count }, (_, i) => {
          const x = count === 1 ? 160 : count === 2 ? 91 + i * 138 : 91 + (i % 2) * 138,
            y = count === 4 ? 62 + Math.floor(i / 2) * 108 : 115,
            r = count === 1 ? 75 : count === 2 ? 58 : 43;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={r} fill="#e6eee4" stroke="#477b6c" strokeWidth="3" />
              <circle cx={x} cy={y} r={r * 0.53} fill="#c5d9cf" />
              {mode === 0 ? (
                <ellipse cx={x} cy={y} rx={r * 0.25} ry={r * 0.35} fill="#7e9d8e" />
              ) : (
                Array.from({ length: mode === 2 && phase > 0 ? 2 : 4 }, (_, j) => (
                  <Chromosome
                    single={phase === 2}
                    key={j}
                    x={x + (j % 2 === 0 ? -12 : 12)}
                    y={y + (j < 2 ? -12 : 12)}
                    color={j % 2 ? "#4b6fa1" : "#a34048"}
                  />
                ))
              )}
            </g>
          );
        })}
      </svg>
      <div className={styles.stageText}>
        <strong>
          {count} {bn ? "কোষ" : "cell(s)"}
        </strong>
        <span>
          {mode === 0
            ? bn
              ? "প্রত্যক্ষ বিভাজন"
              : "Direct division"
            : mode === 1
              ? bn
                ? "ক্রোমোজোম সংখ্যা অপরিবর্তিত"
                : "Chromosome number stays the same"
              : bn
                ? "দুটি বিভাজন, ক্রোমোজোম সেট অর্ধেক"
                : "Two divisions; chromosome sets halve"}
        </span>
      </div>
      <button
        className={styles.action}
        onClick={() => setPhase((p) => (p + 1) % (mode === 2 ? 3 : 2))}
      >
        {phase === 0
          ? bn
            ? "বিভাজন শুরু করো"
            : "Start division"
          : mode === 2 && phase === 1
            ? bn
              ? "আবার ভাগ করো"
              : "Divide again"
            : bn
              ? "আবার দেখি"
              : "Replay"}{" "}
        <ArrowRight size={17} />
      </button>
    </div>
  );
}
function Growth({ bn }: { bn: boolean }) {
  const [round, setRound] = useState(0);
  return (
    <div className={styles.sim}>
      <div className={styles.growthGrid}>
        {Array.from({ length: 2 ** round }, (_, i) => (
          <span key={i}>
            <i />
          </span>
        ))}
      </div>
      <div className={styles.stageText}>
        <strong>
          {2 ** round} {bn ? "কোষ" : "cells"}
        </strong>
        <span>
          {bn
            ? "প্রতি ধাপে কোষের সংখ্যা দ্বিগুণ হচ্ছে (সরল মডেল)।"
            : "Each round doubles the number of cells (simplified model)."}
        </span>
      </div>
      <div className={styles.controls}>
        <button
          className={styles.action}
          disabled={round === 5}
          onClick={() => setRound((r) => r + 1)}
        >
          {bn ? "কোষ বিভাজন করো" : "Divide cells"}
        </button>
        <button onClick={() => setRound(0)} aria-label="Reset">
          <RotateCcw size={18} />
        </button>
      </div>
    </div>
  );
}
function Embedded({ kind, bn }: { kind: "meiosis" | "zoom" | "inherit"; bn: boolean }) {
  const src =
    kind === "meiosis"
      ? "meiosis"
      : kind === "zoom"
        ? "hereditary-hierarchy"
        : "heredity-gene-transfer";
  return (
    <div className={styles.embed}>
      <iframe
        loading="lazy"
        title={src}
        src={"/simulations/class-8/" + src + ".html"}
        allowFullScreen
      />
      <a href={"/simulations/class-8/" + src + ".html"} target="_blank" rel="noreferrer">
        {bn ? "পূর্ণ পর্দায় দেখো" : "Full screen"} ↗
      </a>
    </div>
  );
}
export function CellLab({ bn }: { bn: boolean }) {
  const [selected, setSelected] = useState(0);
  const models = bn
    ? ["বৃদ্ধি", "মাইটোসিস", "তিন বিভাজন", "মিয়োসিস", "জিন", "বংশগতি"]
    : ["Growth", "Mitosis", "Compare", "Meiosis", "Genes", "Heredity"];
  return (
    <>
      <div className={layout.choices} data-motion-group>
        {models.map((label, index) => (
          <button
            type="button"
            key={index}
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
          >
            {label}
          </button>
        ))}
      </div>
      {selected === 0 ? (
        <Growth bn={bn} />
      ) : selected === 1 ? (
        <Mitosis initial={0} bn={bn} />
      ) : selected === 2 ? (
        <Division bn={bn} />
      ) : (
        <Embedded
          key={selected}
          kind={selected === 3 ? "meiosis" : selected === 4 ? "zoom" : "inherit"}
          bn={bn}
        />
      )}
    </>
  );
}
const questions = [
  {
    bn: "মাইটোসিসে একটি মাতৃকোষ থেকে কয়টি অপত্য কোষ হয়?",
    en: "How many daughter cells form in mitosis?",
    options: ["1", "2", "4"],
    a: 1,
  },
  {
    bn: "ক্রোমোজোম বিষুবীয় অঞ্চলে সারিবদ্ধ হয় কোন ধাপে?",
    en: "When do chromosomes line up at the equator?",
    options: ["Prophase", "Metaphase", "Telophase"],
    a: 1,
  },
  {
    bn: "কোন বিভাজনে ক্রোমোজোম সংখ্যা অর্ধেক হয়?",
    en: "Which division halves the chromosome number?",
    options: ["Amitosis", "Mitosis", "Meiosis"],
    a: 2,
  },
  {
    bn: "বংশগত তথ্যের প্রধান ধারক কোনটি?",
    en: "What is the principal carrier of genetic information?",
    options: ["DNA", "Water", "Starch"],
    a: 0,
  },
];
export function CellReview({ bn }: { bn: boolean }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const done = Object.keys(answers).length === questions.length;
  return (
    <div className={styles.challenge}>
      <h3>{bn ? "বুঝির ৪ প্রশ্ন" : "Bujhi’s four-question challenge"}</h3>
      {questions.map((q, i) => (
        <div key={i}>
          <p>{bn ? q.bn : q.en}</p>
          <div className={styles.switches}>
            {q.options.map((o, j) => (
              <button
                type="button"
                disabled={i in answers}
                data-result={
                  i in answers ? (j === q.a ? "correct" : j === answers[i] ? "wrong" : "") : ""
                }
                key={o}
                onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
              >
                {o}
              </button>
            ))}
          </div>
          {i in answers && (
            <small role="status">
              {answers[i] === q.a
                ? bn
                  ? "ঠিক!"
                  : "Correct!"
                : (bn ? "সঠিক উত্তর: " : "Correct answer: ") + q.options[q.a]}
            </small>
          )}
        </div>
      ))}
      {done && (
        <strong>
          {questions.filter((q, i) => answers[i] === q.a).length}/{questions.length}{" "}
          {bn ? "সঠিক" : "correct"}
        </strong>
      )}
      <button className={styles.action} onClick={() => setAnswers({})}>
        {bn ? "আবার চেষ্টা" : "Try again"}
      </button>
    </div>
  );
}
