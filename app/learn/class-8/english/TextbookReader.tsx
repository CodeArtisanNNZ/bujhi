import styles from "../english-studio.module.css";
import { BookOpen, Square, Volume2 } from "lucide-react";
import type { SpeechControls } from "./useSpeech";
import { useState } from "react";
import type { Textbook } from "../englishPractice";
export default function TextbookReader({
  title,
  pdfPath,
  pages,
  speech,
}: Textbook & { title: string; speech: SpeechControls }) {
  const { available, playing, play, stop } = speech;
  const [bookOpen, setBookOpen] = useState(false),
    [bookText, setBookText] = useState("");
  const driveId = pdfPath.match(/drive\.google\.com\/file\/d\/([\w-]+)/)?.[1];
  const preview = driveId ? "https://drive.google.com/file/d/" + driveId + "/preview" : pdfPath;
  return (
    <section className={styles.bookSpread} aria-label="Original textbook">
      <div className={styles.kicker}>
        <BookOpen size={18} /> FROM THE BOOK
      </div>
      <h3>Read the NCTB text.</h3>
      <p>
        Open the original textbook and find <strong>{title}</strong> or its corresponding practice
        topic in printed pages {pages[0]}–{pages[1]} of this unit or section. Read the text,
        pictures and exercises in their original form.
      </p>
      <div className={styles.bookActions}>
        <button
          className={styles.secondary}
          type="button"
          aria-expanded={bookOpen}
          aria-controls="english-book-viewer"
          onClick={() => setBookOpen((v) => !v)}
        >
          {bookOpen ? "Close textbook" : "Read textbook here"}
        </button>
        <a href={pdfPath} target="_blank" rel="noopener noreferrer">
          Open full PDF ↗
        </a>
      </div>
      {bookOpen && (
        <div id="english-book-viewer" className={styles.bookViewer}>
          <iframe src={preview} title="Original NCTB textbook" loading="lazy" allowFullScreen />
          <p>
            If the preview does not load, use Open full PDF. Page numbering in the viewer may differ
            from printed pages.
          </p>
        </div>
      )}
      <details className={styles.readAloud}>
        <summary>Listen to a textbook paragraph</summary>
        <p>
          Paste a passage from your textbook to hear its exact words. The text stays in this open
          lesson; it is not saved to Bujhi.
        </p>
        <label className={styles.field}>
          Text from your book
          <textarea
            rows={4}
            maxLength={5000}
            value={bookText}
            onChange={(e) => setBookText(e.target.value)}
            placeholder="Paste the paragraph you are reading…"
          />
        </label>
        <div className={styles.audio}>
          <button
            type="button"
            disabled={!available || !bookText.trim()}
            onClick={() => (playing ? stop() : play(bookText))}
          >
            {playing ? <Square size={18} /> : <Volume2 size={18} />}{" "}
            {playing ? "Stop" : "Listen to textbook text"}
          </button>
        </div>
      </details>
    </section>
  );
}
