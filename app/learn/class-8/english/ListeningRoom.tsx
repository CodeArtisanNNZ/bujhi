import styles from "../english-studio.module.css";
import { Headphones, Square, Volume2 } from "lucide-react";
import type { SpeechControls } from "./useSpeech";
import { useState } from "react";
import type { Lesson } from "../englishPractice";
export default function ListeningRoom({
  lesson,
  speech,
}: {
  lesson: Lesson;
  speech: SpeechControls;
}) {
  const { available, playing, play, stop, rate, setRate, audioError } = speech;
  const { title, script, question, answer } = lesson;
  const [transcript, setTranscript] = useState(false),
    [guess, setGuess] = useState(""),
    [reference, setReference] = useState(false);
  return (
    <section className={styles.listening} id="english-listen">
      <div className={styles.kicker}>
        <Headphones size={18} /> THE LISTENING ROOM
      </div>
      <h3>{title}</h3>
      <p>Listen for the meaning before reading. Can you answer the question below?</p>
      <div className={styles.audio}>
        <button
          type="button"
          disabled={!available}
          onClick={() => (playing ? stop() : play(script))}
        >
          {playing ? <Square size={20} /> : <Volume2 size={20} />}{" "}
          {playing ? "Stop" : "Listen to this lesson"}
        </button>
        <label>
          Speed{" "}
          <select value={rate} onChange={(e) => setRate(Number(e.target.value))}>
            <option value={0.75}>Slow</option>
            <option value={1}>Normal</option>
          </select>
        </label>
      </div>
      <small>
        Original Bujhi practice audio · generated using your browser’s English voice, not an
        official recording.
      </small>
      {!available && (
        <p role="status">
          Speech playback is unavailable on this device. You can still read the transcript.
        </p>
      )}
      {audioError && <p role="alert">{audioError}</p>}
      <label className={styles.field}>
        {question}
        <input
          value={guess}
          onChange={(e) => {
            setGuess(e.target.value);
            setReference(false);
          }}
          placeholder="Write what you understood"
        />
      </label>
      <button
        type="button"
        className={styles.linkButton}
        onClick={() => setTranscript((v) => !v)}
        aria-expanded={transcript}
      >
        {transcript ? "Hide transcript" : "Read the transcript"}
      </button>
      {transcript && (
        <div className={styles.transcript}>
          {script}
          <button
            type="button"
            disabled={!available}
            onClick={() => play(script)}
            aria-label="Replay transcript"
          >
            <Volume2 size={18} />
          </button>
        </div>
      )}
      <button
        type="button"
        className={styles.secondary}
        disabled={!guess.trim()}
        onClick={() => setReference(true)}
      >
        Compare with reference
      </button>
      {reference && (
        <p role="status" className={styles.feedback}>
          Reference: {answer}. Check the meaning of your answer; different wording can also be
          correct.
        </p>
      )}
    </section>
  );
}
