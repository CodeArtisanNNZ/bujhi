import { NotesLink } from "./NotesLink";
import { clues } from "./clues";
import { transfer } from "./transfer";
import { useState, useRef } from "react";
import { Check, RotateCcw, Lightbulb } from "lucide-react";
import { investigations } from "../../../../data/scienceInvestigations";
import { missions } from "./missions";
import styles from "./lesson.module.css";
type Props = { chapter: number; bn: boolean };
export function CaseGame({ chapter, bn }: Props) {
  const lang = bn ? 0 : 1;
  const meter = useRef<HTMLDivElement>(null);
  const mission = missions[chapter];
  const [stage, setStage] = useState(0);
  const [miss, setMiss] = useState(false);
  const [retry, setRetry] = useState(0);
  const current = mission.questions[stage];
  const options = current ? [current.answer, current.distractor] : [];
  if ((chapter + retry + stage) % 3 === 1 || (chapter % 2 === 0 && stage === 1)) options.reverse();
  function choose(correct: boolean, button: HTMLButtonElement) {
    setMiss(!correct);
    if (!correct) return;
    const track = meter.current;
    if (track && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const source = button.getBoundingClientRect(),
        target = track.getBoundingClientRect();
      const segment = track.children[stage] as HTMLElement;
      segment.animate(
        [
          {
            transform:
              "translate(" +
              (source.left - target.left - (stage * target.width) / 2) +
              "px," +
              (source.top - target.top) +
              "px) scale(" +
              (source.width * 2) / target.width +
              "," +
              source.height / target.height +
              ")",
            opacity: 0.24,
          },
          { transform: "none", opacity: 1 },
        ],
        { duration: 430, easing: "cubic-bezier(.2,.8,.2,1)" },
      );
    }
    setStage((value) => value + 1);
  }
  function replay() {
    setMiss(false);
    setStage(0);
    setRetry((value) => value + 1);
  }
  return (
    <div className={styles.caseBox}>
      <div className={styles.level}>
        <strong>{bn ? "নতুন রহস্য" : "A new case"}</strong>
        <span>{stage} / 2</span>
      </div>
      <div ref={meter} className={styles.meter}>
        {[0, 1].map((index) => (
          <i key={index} data-filled={index < stage} />
        ))}
      </div>
      {current ? (
        <div key={stage} className={styles.enter}>
          {stage === 1 && (
            <p className={styles.correct}>
              <Check size={17} />
              {mission.questions[0].answer[lang]}
            </p>
          )}
          <h3>{current.prompt[lang]}</h3>
          <div className={styles.choices}>
            {options.map((option) => (
              <button
                key={option[1]}
                type="button"
                data-wrong={miss && option === current.distractor}
                onClick={(event) => choose(option === current.answer, event.currentTarget)}
              >
                {option[lang]}
              </button>
            ))}
          </div>
          <div role="status">
            {miss && (
              <p>
                <Lightbulb size={16} /> {clues[chapter][stage][lang]}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className={styles.enter} role="status">
          <h3>{bn ? "রহস্যের সমাধান হয়েছে!" : "Case solved!"}</h3>
          <p>{mission.explanation[lang]}</p>
          <button type="button" className={styles.link} onClick={replay}>
            <RotateCcw size={16} />
            {bn ? "আবার খেলি" : "Play again"}
          </button>
        </div>
      )}
    </div>
  );
}

export function Explain({ chapter, bn }: Props) {
  const item = transfer[chapter] ?? investigations[chapter],
    lang = bn ? 0 : 1;
  const [draft, setDraft] = useState("");
  const [show, setShow] = useState(false);
  return (
    <details className={styles.extra}>
      <summary>{bn ? "বন্ধুকে বুঝিয়ে বলো" : "Teach a friend"}</summary>
      <label>
        {item.check[lang]}
        <textarea
          rows={3}
          maxLength={1200}
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value);
            setShow(false);
          }}
          placeholder={bn ? "আমি মনে করি… কারণ…" : "I think… because…"}
        />
      </label>
      <NotesLink id={chapter + "-explain"} question={item.check[lang]} bn={bn} />
      <details>
        <summary>{bn ? "একটু সাহায্য" : "Hint"}</summary>
        {item.hint[lang]}
      </details>
      <button
        type="button"
        disabled={!draft.trim()}
        onClick={() => setShow(!show)}
        className={styles.primary}
      >
        {bn ? "উত্তর মিলিয়ে দেখি" : "Compare explanations"}
      </button>
      {show && <p role="status">{item.answer[lang]}</p>}
    </details>
  );
}
