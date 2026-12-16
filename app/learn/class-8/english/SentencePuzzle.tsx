import styles from "../english-studio.module.css";
import { useState } from "react";
export default function SentencePuzzle({ sentence }: { sentence: string }) {
  const [matchedCount, setMatchedCount] = useState(0);
  const [hint, setHint] = useState("");
  const words = sentence.split(" ");
  const tiles = words.map((word, position) => ({ word, position }));
  const shuffledTiles = [
    ...tiles.filter((tile) => tile.position % 2),
    ...tiles.filter((tile) => !(tile.position % 2)).reverse(),
  ];
  const done = matchedCount === words.length;
  function selectWord(word: string) {
    if (words[matchedCount] === word) {
      setMatchedCount(matchedCount + 1);
      setHint("");
    } else
      setHint("Try another word. Look for a word starting with “" + words[matchedCount][0] + "”.");
  }
  return (
    <>
      <div className={styles.kicker}>
        02 / SENTENCE PUZZLE · {matchedCount} OF {words.length}
      </div>
      <h3>Build the sentence</h3>
      <p lang="bn">শব্দগুলো সাজিয়ে বাক্যটি তৈরি করো। আটকে গেলে Hint চাপো।</p>
      <div className={styles.answerLine} aria-live="polite">
        {words.slice(0, matchedCount).join(" ")}
        {done ? " ✓" : " …"}
      </div>
      <div className={styles.tiles}>
        {shuffledTiles.map(({ word, position }) => (
          <button
            type="button"
            key={position}
            disabled={position < matchedCount}
            onClick={() => selectWord(word)}
          >
            {word}
          </button>
        ))}
      </div>
      <p role="status">{done ? "Sentence complete! Now say it with one detail changed." : hint}</p>
      {!done && (
        <button
          type="button"
          className={styles.secondary}
          onClick={() => setHint("Next word — " + words[matchedCount])}
        >
          Hint
        </button>
      )}
      <button
        type="button"
        className={styles.linkButton}
        onClick={() => {
          setMatchedCount(0);
          setHint("");
        }}
      >
        Start over
      </button>
    </>
  );
}
