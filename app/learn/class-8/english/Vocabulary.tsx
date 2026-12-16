import styles from "../english-studio.module.css";
import type { ActivityProps } from "../englishPractice";
import EnglishPicture from "../EnglishPicture";
import { BookOpen, Volume2 } from "lucide-react";
import { useState } from "react";
import type { SpeechControls } from "./useSpeech";
const normalizeAnswer = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[.!?]+$/, "")
    .replace(/\s+/g, " ");
type VocabularyProps = ActivityProps & {
  speech: SpeechControls;
  onCheck: (correct: boolean | null) => void;
};
export default function Vocabulary({
  bookId,
  chapter,
  index,
  lesson,
  speech,
  onCheck,
}: VocabularyProps) {
  const { word, meaning, mission, title } = lesson;
  const { available, play } = speech;
  const [attempt, setAttempt] = useState("");
  const [checked, setChecked] = useState(false);
  const isCorrect = normalizeAnswer(attempt) === normalizeAnswer(word);
  function checkAnswer() {
    setChecked(true);
    onCheck(isCorrect);
  }
  return (
    <section className={styles.paper}>
      <div className={styles.kicker}>
        <BookOpen size={18} /> LANGUAGE DETECTIVE
      </div>
      <h3>Find the word.</h3>
      <div className={styles.pictureWord}>
        {mission ? (
          <img className={styles.clueImage} src={mission.src} alt={mission.alt} />
        ) : (
          <EnglishPicture bookId={bookId} chapter={chapter} index={index} title={title} compact />
        )}
        <div>
          <small>PICTURE CLUE</small>
          <p>{meaning}</p>
        </div>
      </div>
      <label className={styles.field}>
        Recall the word or phrase
        <input
          value={attempt}
          onChange={(e) => {
            setAttempt(e.target.value);
            setChecked(false);
            onCheck(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && attempt.trim()) checkAnswer();
          }}
          placeholder="Type from memory"
        />
      </label>
      <button
        type="button"
        className={styles.secondary}
        disabled={!attempt.trim()}
        onClick={() => checkAnswer()}
      >
        Check
      </button>
      {checked && (
        <div className={styles.feedback} role="status">
          {isCorrect ? "Correct!" : "The target is: " + word + ". Try again from memory."}
          <button
            type="button"
            className={styles.linkButton}
            disabled={!available}
            onClick={() => play(word)}
          >
            <Volume2 size={16} /> Hear the word
          </button>
        </div>
      )}
      <details>
        <summary>See the word and meaning</summary>
        <p>
          <strong>{word}</strong> — {meaning}{" "}
          <button
            type="button"
            className={styles.linkButton}
            disabled={!available}
            onClick={() => play(word)}
            aria-label={"Hear " + word}
          >
            <Volume2 size={16} />
          </button>
        </p>
      </details>
    </section>
  );
}
