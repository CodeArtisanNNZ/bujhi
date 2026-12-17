import { useState } from "react";
import { investigations } from "../../../../data/scienceInvestigations";
import { studyData } from "./studyData";
import styles from "./study.module.css";

type Props = { chapter: number; bn: boolean };
function Quiz({ chapter, bn }: Props) {
  const { terms } = studyData[chapter];
  const lang = bn ? 0 : 1;
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [round, setRound] = useState(0);
  const correct = terms.filter((_, index) => answers[index] === index).length;
  const number = (n: number) => n.toLocaleString(bn ? "bn-BD" : "en");
  const finished = Object.keys(answers).length === terms.length;
  return (
    <section className={styles.quiz}>
      <small>
        {bn ? "বহুনির্বাচনী · সঠিক উত্তর" : "Multiple choice · correct"} {number(correct)} /{" "}
        {number(terms.length)}
      </small>
      <h2>{bn ? "কোন শব্দটি মেলে?" : "Which term fits each clue?"}</h2>
      {terms.map(({ clue, name }, index) => {
        const selected = answers[index];
        const offset = (chapter + index * 2 + round) % terms.length;
        return (
          <fieldset key={index}>
            <legend>
              {number(index + 1)}. {clue[lang]}
            </legend>
            <div className={styles.options}>
              {terms.map((_, slot) => {
                const id = (slot + offset) % terms.length;
                return (
                  <button
                    type="button"
                    key={id}
                    aria-pressed={selected === id}
                    disabled={selected !== undefined}
                    data-result={selected === id ? (id === index ? "right" : "wrong") : undefined}
                    onClick={() => setAnswers((prev) => ({ ...prev, [index]: id }))}
                  >
                    {terms[id].name[lang]}
                  </button>
                );
              })}
            </div>
            <div role="status">
              {selected !== undefined &&
                (selected === index ? (
                  <strong>{bn ? "ঠিক ধরেছ!" : "Correct!"}</strong>
                ) : (
                  <p>
                    {bn ? "সঠিক উত্তর — " : "Correct answer — "}
                    <b>{name[lang]}</b>. {terms[selected].name[lang]} → {terms[selected].clue[lang]}
                  </p>
                ))}
            </div>
          </fieldset>
        );
      })}
      {finished && (
        <button
          type="button"
          onClick={() => {
            setRound(round + 1);
            setAnswers({});
          }}
        >
          {bn ? "আবার পরীক্ষা দিই" : "Retry quiz"}
        </button>
      )}
    </section>
  );
}

function WrittenAnswer({
  question,
  points,
  bn,
}: {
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
  const lang = bn ? 0 : 1;
  return (
    <article className={styles.exam}>
      <Quiz chapter={chapter} bn={bn} />
      <h2>{bn ? "সংক্ষিপ্ত প্রশ্ন" : "Short answers"}</h2>
      {recall.map((prompt, index) => (
        <WrittenAnswer
          key={index}
          bn={bn}
          question={prompt[lang]}
          points={[investigations[chapter].steps[index][1][lang]]}
        />
      ))}
      <h2>{bn ? "প্রয়োগমূলক প্রশ্ন" : "Apply what you know"}</h2>
      <WrittenAnswer bn={bn} question={problem[lang]} points={points.map((point) => point[lang])} />
    </article>
  );
}
