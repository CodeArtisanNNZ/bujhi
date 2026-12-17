import { NotebookPen } from "lucide-react";
import styles from "./study.module.css";
export function NotesLink({
  id,
  question,
  bn,
  book = "science",
}: {
  book?: string;
  id: string;
  question: string;
  bn: boolean;
}) {
  const hash = new URLSearchParams({ bujhi: book + "8-" + id, q: question });
  return (
    <a
      className={styles.notes}
      href={"https://awerminds.tech/notes/index.html?v=3a3091c034b0#" + hash}
      target="_blank"
      rel="noopener noreferrer"
    >
      <NotebookPen size={18} />
      {bn ? "Notes for Me-তে লিখি" : "Write in Notes for Me"} ↗
    </a>
  );
}
