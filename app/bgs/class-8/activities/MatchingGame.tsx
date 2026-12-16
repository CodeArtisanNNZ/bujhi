import { useState } from "react";
import type { ChallengeProps } from "./types";
import styles from "./lab.module.css";

export function MatchingGame({ activity, onNext }: ChallengeProps) {
  const [matched, setMatched] = useState(0);
  const [mistake, setMistake] = useState("");
  const { pairs, challenge } = activity;
  const current = pairs[matched];
  const options = [...pairs].sort((first, second) =>
    first.match < second.match ? -1 : 1,
  );
  function selectMatch(answer: string) {
    if (answer !== current.match) {
      setMistake(answer);
      return;
    }
    setMistake("");
    setMatched(matched + 1);
  }
  function restart() {
    setMatched(0);
    setMistake("");
  }
  return (
    <>
      <h3>{challenge}</h3>
      <ol className={styles.matches}>
        {pairs.slice(0, matched).map((pair) => (
          <li key={pair.prompt}>
            <strong>{pair.year || pair.prompt}</strong> · {pair.match}
          </li>
        ))}
      </ol>
      <div aria-live="polite">
        {current ? (
          <p>
            <b>{current.prompt}</b> — কোনটি মিলবে?
          </p>
        ) : (
          <p className={styles.feedback}>
            তিনটিই মিলেছে! এবার বইয়ের তথ্য দিয়ে নিজের উত্তর লেখো।
          </p>
        )}
      </div>
      {current && (
        <div className={styles.options}>
          {options
            .filter((pair) => pairs.indexOf(pair) >= matched)
            .map((pair) => (
              <button
                type="button"
                key={pair.match}
                onClick={() => selectMatch(pair.match)}
              >
                {pair.match}
              </button>
            ))}
        </div>
      )}
      <div role="status">
        {mistake && <p>“{mistake}” এই ধাপে মিলছে না। অন্যটি চেষ্টা করো।</p>}
      </div>
      {!current && (
        <button type="button" className={styles.next} onClick={onNext}>
          আমার নোট লিখি →
        </button>
      )}
      <button type="button" className={styles.restart} onClick={restart}>
        আবার শুরু করি
      </button>
    </>
  );
}
