import styles from "../english-studio.module.css";
import { PenLine, BookOpen } from "lucide-react";
type WritingProps = {
  task: string;
  pdfPath: string;
  written: string;
  setWritten: (draft: string) => void;
};
export default function Writing({ task, pdfPath, written, setWritten }: WritingProps) {
  return (
    <section className={styles.paper}>
      <div className={styles.kicker}>
        <PenLine size={18} /> WRITER'S CORNER
      </div>
      <h3>Make it yours.</h3>
      <p>{task}</p>
      <p className={styles.note}>
        Use the picture at the start of the lesson for inspiration, or connect the prompt to your
        own life.
      </p>
      <label className={styles.field}>
        Your own English
        <textarea
          rows={4}
          maxLength={2000}
          value={written}
          onChange={(e) => setWritten(e.target.value)}
          placeholder="Write in English. Make your meaning clear."
        />
      </label>
      <details>
        <summary>Self-check your writing</summary>
        <p>
          Did I answer the task? Are the ideas in a clear order? Did I use appropriate vocabulary,
          sentence forms and punctuation? Read it aloud and revise.
        </p>
      </details>
      <p className={styles.note}>
        Drafts stay in this open lesson. This is self-practice, not automated grading.
      </p>
      <a className={styles.textbook} href={pdfPath} target="_blank" rel="noopener noreferrer">
        <BookOpen size={18} /> Open the original NCTB passage and exercises
      </a>
    </section>
  );
}
