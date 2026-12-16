import styles from "../english-studio.module.css";
import { Mic, Volume2 } from "lucide-react";
import type { SpeechControls } from "./useSpeech";
type SpeakingProps = {
  task: string;
  script: string;
  speech: SpeechControls;
  spoken: boolean;
  setSpoken: (spoken: boolean) => void;
};
export default function Speaking({ task, script, speech, spoken, setSpoken }: SpeakingProps) {
  const { available, play } = speech;
  return (
    <section className={styles.paper}>
      <div className={styles.kicker}>
        <Mic size={18} /> SAY IT YOURSELF
      </div>
      <h3>Listen, pause, repeat.</h3>
      <p>
        Play the model again. Pause between sentences, imitate the rhythm, then speak without
        looking. No microphone recording is required.
      </p>
      <button
        type="button"
        className={styles.secondary}
        disabled={!available}
        onClick={() => play(script)}
      >
        Replay model <Volume2 size={17} />
      </button>
      <p>
        <strong>Speaking mission:</strong> {task}
      </p>
      <label className={styles.check}>
        <input type="checkbox" checked={spoken} onChange={(e) => setSpoken(e.target.checked)} /> I
        said my own answer aloud.
      </label>
    </section>
  );
}
