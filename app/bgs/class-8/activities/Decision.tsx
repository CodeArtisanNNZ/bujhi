import { useState } from "react";
import type { ChallengeProps } from "./types";
import styles from "./lab.module.css";

export function Decision({ activity, onNext }: ChallengeProps) {
  const [choice, setChoice] = useState("");
  const options: string[] = [...activity.alternatives];
  options.splice(activity.title.length % 3, 0, activity.answer);
  const correct = choice === activity.answer;
  return (
    <>
      <h3>তুমি কী বলবে?</h3>
      <div className={styles.options}>
        {options.map((option) => (
          <button
            type="button"
            key={option}
            aria-pressed={choice === option}
            onClick={() => setChoice(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <div role="status">
        {choice && (
          <p className={styles.feedback}>
            <strong>{correct ? "ঠিক ধরেছ! " : "আরেকবার ভেবে দেখো। "}</strong>
            {activity.explanation}
          </p>
        )}
      </div>
      {correct && (
        <button type="button" className={styles.next} onClick={onNext}>
          এবার মিলিয়ে দেখি →
        </button>
      )}
    </>
  );
}
