import { NotesLink } from "./NotesLink";
import { Quiz } from "./practice/Quiz";
import { useRef, useState } from "react";
import { investigations } from "../../../../data/scienceInvestigations";
import { studyData } from "./studyData";
import styles from "./study.module.css";

type Props = { chapter: number; bn: boolean };
function WrittenAnswer({
  id,
  question,
  points,
  bn,
}: {
  id: string;
  question: string;
  points: string[];
  bn: boolean;
}) {
  const [draft, setDraft] = useState("");
  const [reveal, setReveal] = useState(false);
  const [matched, setMatched] = useState<number[]>([]);
  function toggle(index: number) {
    setMatched((previous) =>
      previous.includes(index) ? previous.filter((n) => n !== index) : [...previous, index],
    );
  }
  return (
    <section className={styles.writing}>
      <label>
        {question}
        <textarea
          rows={points.length === 1 ? 3 : 6}
          value={draft}
          onChange={(event) => {
            setDraft(event.target.value);
            setMatched([]);
            setReveal(false);
          }}
          placeholder={bn ? "এখানে বা খাতায় নিজের ভাষায় লেখো…" : "Write here or in your notebook…"}
        />
      </label>
      <NotesLink id={id} question={question} bn={bn} />
      <button type="button" aria-expanded={reveal} onClick={() => setReveal(!reveal)}>
        {reveal
          ? bn
            ? "উত্তর ঢাকি"
            : "Hide answer"
          : bn
            ? "নমুনা উত্তর মিলাই"
            : "Compare model answer"}
      </button>
      {reveal && (
        <div className={styles.review}>
          <small>{bn ? "নিজের উত্তরে যা লিখেছ, টিক দাও" : "Tick what your answer covered"}</small>
          {points.map((point, index) => (
            <label key={index}>
              <input
                type="checkbox"
                checked={matched.includes(index)}
                onChange={() => toggle(index)}
              />
              {point}
            </label>
          ))}
          <strong role="status">
            {bn ? "নিজের মূল্যায়ন" : "Self-check"} ·{" "}
            {matched.length.toLocaleString(bn ? "bn-BD" : "en")} /{" "}
            {points.length.toLocaleString(bn ? "bn-BD" : "en")}
          </strong>
        </div>
      )}
    </section>
  );
}
export function Exam({ chapter, bn }: Props) {
  const { recall, problem, points } = studyData[chapter];
  const short = useRef<HTMLHeadingElement>(null);
  const applied = useRef<HTMLHeadingElement>(null);
  function jump(heading: HTMLHeadingElement | null) {
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: "start" });
  }
  const lang = bn ? 0 : 1;
  return (
    <article className={styles.exam}>
      <div className={styles.controls}>
        <button type="button" onClick={() => jump(short.current)}>
          {bn ? "সংক্ষিপ্ত প্রশ্ন ↓" : "Short answers ↓"}
        </button>
        <button type="button" onClick={() => jump(applied.current)}>
          {bn ? "প্রয়োগমূলক প্রশ্ন ↓" : "Case writing ↓"}
        </button>
      </div>
      <Quiz chapter={chapter} bn={bn} />
      <h2 ref={short} tabIndex={-1}>
        {bn ? "সংক্ষিপ্ত প্রশ্ন" : "Short answers"}
      </h2>
      {recall.map((prompt, index) => (
        <WrittenAnswer
          key={index}
          id={chapter + "-short" + (index + 1)}
          bn={bn}
          question={prompt[lang]}
          points={[investigations[chapter].steps[index][1][lang]]}
        />
      ))}
      <h2 ref={applied} tabIndex={-1}>
        {bn ? "প্রয়োগমূলক প্রশ্ন" : "Apply what you know"}
      </h2>
      <WrittenAnswer
        id={chapter + "-apply"}
        bn={bn}
        question={problem[lang]}
        points={points.map((point) => point[lang])}
      />
    </article>
  );
}
