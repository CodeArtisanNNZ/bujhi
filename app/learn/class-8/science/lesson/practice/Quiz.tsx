import { useRef, useState } from "react";
import { makeSet } from "./questions";
import styles from "../study.module.css";

const labels = [
  ["মূল ধারণা", "Core ideas"],
  ["উদাহরণ", "Examples"],
  ["প্রয়োগ", "Application"],
  ["বিবৃতি যাচাই", "Statements"],
  ["উদ্দীপক ও বিশ্লেষণ", "Case analysis"],
  ["বৃত্তি · মিশ্র অনুশীলন", "Scholarship · mixed practice"],
];
type Props = { chapter: number; bn: boolean };
type Attempt = { answers: Record<number, number>; submitted: boolean; round: number };
const empty: Attempt = { answers: {}, submitted: false, round: 0 };
export function Quiz({ chapter, bn }: Props) {
  const [level, setLevel] = useState(0);
  const [attempts, setAttempts] = useState<Record<number, Attempt>>({});
  const root = useRef<HTMLElement>(null);
  const current = attempts[level] ?? empty;
  const { answers, submitted, round } = current;
  const questions = makeSet(chapter, level, bn, round);
  const score = questions.filter((q, i) => answers[i] === q.answer).length;
  const answered = Object.keys(answers).length;
  const number = (n: number) => n.toLocaleString(bn ? "bn-BD" : "en");
  function update(changes: Partial<Attempt>) {
    setAttempts((previous) => ({ ...previous, [level]: { ...current, ...changes } }));
  }
  function go(next: number) {
    setLevel(next);
    requestAnimationFrame(() => {
      root.current?.focus({ preventScroll: true });
      root.current?.scrollIntoView({ block: "start" });
    });
  }
  return (
    <section className={styles.quiz} ref={root} tabIndex={-1}>
      <small>{bn ? "অধ্যায় অনুশীলন · ৫০টি MCQ" : "Chapter practice · 50 MCQs"}</small>
      <div className={styles.sets}>
        {labels.map((label, i) => (
          <button type="button" key={i} aria-pressed={i === level} onClick={() => go(i)}>
            {i === 5 ? label[bn ? 0 : 1] : number(i * 10 + 1) + "–" + number(i * 10 + 10)}
            {attempts[i]?.submitted ? " ✓" : ""}
          </button>
        ))}
      </div>
      <h2>{labels[level][bn ? 0 : 1]}</h2>
      {level === 5 && (
        <p>
          {bn
            ? "বিভিন্ন অধ্যায় থেকে ১০টি প্রশ্ন। এটি বুঝির তৈরি অনুশীলন।"
            : "Ten questions across chapters, written for Bujhi practice."}
        </p>
      )}
      <strong role="status">
        {submitted ? (bn ? "প্রাপ্ত নম্বর" : "Score") : bn ? "উত্তর দিয়েছ" : "Answered"} ·{" "}
        {number(submitted ? score : answered)} / {number(10)}
      </strong>
      {questions.map((q, i) => (
        <fieldset key={level + "-" + i}>
          <legend>
            {number((level === 5 ? 0 : level * 10) + i + 1)}.{" "}
            {q.context && <span className={styles.stem}>{q.context}</span>}
            {q.prompt}
          </legend>
          <div className={styles.options}>
            {q.options.map((option, id) => (
              <button
                type="button"
                key={id}
                aria-pressed={answers[i] === id}
                disabled={submitted}
                data-result={
                  submitted
                    ? id === q.answer
                      ? "right"
                      : id === answers[i]
                        ? "wrong"
                        : undefined
                    : undefined
                }
                onClick={() => update({ answers: { ...answers, [i]: id } })}
              >
                {(bn ? "কখগঘ" : "ABCD")[id]}. {option}
              </button>
            ))}
          </div>
          {submitted && (
            <p className={styles.reason}>
              {answers[i] === q.answer
                ? bn
                  ? "✓ ঠিক"
                  : "✓ Correct"
                : bn
                  ? "সঠিক উত্তর"
                  : "Correct answer"}{" "}
              · <b>{q.options[q.answer]}</b>
              <br />
              {q.reason}
            </p>
          )}
        </fieldset>
      ))}
      <div className={styles.controls}>
        {!submitted ? (
          <button
            type="button"
            disabled={answered !== 10}
            onClick={() => {
              update({ submitted: true });
              go(level);
            }}
          >
            {bn ? "উত্তর জমা দিই" : "Submit answers"} · {number(answered)}/{number(10)}
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                update({ ...empty, round: round + 1 });
                go(level);
              }}
            >
              {bn ? "আবার চেষ্টা" : "Retry"}
            </button>
            {level < 5 && (
              <button type="button" onClick={() => go(level + 1)}>
                {level === 4 ? labels[5][bn ? 0 : 1] : bn ? "পরের ১০টি →" : "Next 10 →"}
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}
