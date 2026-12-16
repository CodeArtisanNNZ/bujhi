import SentencePuzzle from "./english/SentencePuzzle";

import { useEffect, useState } from "react";
import type { Mission } from "./englishPractice";
import styles from "./english-studio.module.css";

export default function ReadingMission({ mission, title }: { mission: Mission; title: string }) {
  const journalKey = "bujhi:eft:8:" + title;
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("Saved only in this browser");
  useEffect(() => {
    try {
      setNote(localStorage.getItem(journalKey) || "");
    } catch {
      setStatus("Storage unavailable. Copy your answer before leaving.");
    }
  }, [journalKey]);
  function saveNote(value: string) {
    setNote(value);
    try {
      if (value) localStorage.setItem(journalKey, value);
      else localStorage.removeItem(journalKey);
      setStatus(value ? "Saved in this browser" : "Note cleared");
    } catch {
      setStatus("Could not save. Copy your answer before leaving.");
    }
  }
  return (
    <section className={styles.mission}>
      <div className={styles.kicker}>01 / READING JOURNAL</div>
      <h3>{mission.hunt}</h3>
      <label className={styles.field}>
        Which detail helped you decide?
        <textarea
          rows={3}
          maxLength={800}
          placeholder="I noticed … so I think …"
          value={note}
          onChange={(e) => saveNote(e.target.value)}
        />
      </label>
      <small role="status">
        {status} · {note.length}/800
      </small>
      <hr />
      <SentencePuzzle sentence={mission.sentence} />
    </section>
  );
}
