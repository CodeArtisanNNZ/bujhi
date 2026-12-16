import { useEffect, useState } from "react";
import { class8BookContents } from "../../../data/class8BookContents";
import { findNctbBook } from "../../../data/nctbBooks";
import type { ChapterActivity } from "./types";
import styles from "./lab.module.css";

const bookId = "bangladesh-global-studies";
const textbook = findNctbBook("8", bookId);
export function Journal({ chapter, activity }: { chapter: number; activity: ChapterActivity }) {
  const storageKey = "bujhi:bgs:8:journal:" + chapter;
  const [note, setNote] = useState("");
  const [storageFailed, setStorageFailed] = useState(false);
  const pages = class8BookContents[bookId][chapter - 1].pages;
  useEffect(() => {
    try {
      setNote(localStorage.getItem(storageKey) ?? "");
    } catch {
      setStorageFailed(true);
    }
  }, [storageKey]);
  function saveNote(value: string) {
    setNote(value);
    try {
      if (value) localStorage.setItem(storageKey, value);
      else localStorage.removeItem(storageKey);
      setStorageFailed(false);
    } catch {
      setStorageFailed(true);
    }
  }
  return (
    <>
      <h3>বইয়ের পৃষ্ঠা {pages.map((page) => page.toLocaleString("bn-BD")).join("–")}</h3>
      <p>{activity.journal}</p>
      {textbook && (
        <a href={textbook.pdfPath} target="_blank" rel="noopener noreferrer">
          মূল পাঠ্যবই খুলি ↗
        </a>
      )}
      {activity.atlas && (
        <aside className={styles.feedback}>
          <p>{activity.atlas}</p>
          <a href="/explore/bangladesh" target="_blank" rel="noopener noreferrer">
            বাংলাদেশের মানচিত্র দেখি ↗
          </a>
        </aside>
      )}
      <label className={styles.note}>
        আমার উত্তর ও তথ্যের পৃষ্ঠা
        <textarea
          rows={4}
          maxLength={1000}
          value={note}
          placeholder="বইয়ের … পৃষ্ঠায় দেখলাম …। তাই আমার মনে হয় …"
          onChange={(event) => saveNote(event.target.value)}
        />
      </label>
      <p role="status">
        {storageFailed
          ? "সেভ হয়নি। পৃষ্ঠা ছাড়ার আগে উত্তর কপি করে রাখো।"
          : note
            ? "এই ব্রাউজারে সেভ হয়েছে।"
            : "উত্তর শুধু এই ব্রাউজারে থাকবে।"}
      </p>
      <details>
        <summary>নিজের উত্তর যাচাই করি</summary>
        <p>তথ্য আর নিজের মত আলাদা করেছি? কোন পৃষ্ঠা থেকে তথ্য পেয়েছি লিখেছি? একটি উদাহরণ দিয়েছি?</p>
      </details>
    </>
  );
}
