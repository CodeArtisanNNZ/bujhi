"use client";
import { useEffect, useRef, useState } from "react";
import { reading, grammar, type EnglishBook, type Textbook } from "./englishPractice";
import LessonActivities from "./english/LessonActivities";
import LessonGallery from "./english/LessonGallery";
import styles from "./english-studio.module.css";
type StudioProps = Textbook & { bookId: EnglishBook; chapter: number };
export default function EnglishStudio({ bookId, chapter, pdfPath, pages }: StudioProps) {
  const lessons = (bookId === "english-for-today" ? reading : grammar)[chapter - 1];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const lessonPanel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const readLessonFromUrl = () => {
      const lessonNumber = Number(new URLSearchParams(window.location.search).get("lesson"));
      if (
        Number.isInteger(lessonNumber) &&
        lessonNumber >= 1 &&
        lessonNumber <= (lessons?.length || 0)
      )
        setSelectedIndex(lessonNumber - 1);
      else setSelectedIndex(0);
    };
    readLessonFromUrl();
    window.addEventListener("popstate", readLessonFromUrl);
    return () => window.removeEventListener("popstate", readLessonFromUrl);
  }, [bookId, chapter, lessons]);
  function selectLesson(lessonIndex: number) {
    setSelectedIndex(lessonIndex);
    const url = new URL(window.location.href);
    url.searchParams.set("lesson", String(lessonIndex + 1));
    window.history.replaceState(window.history.state, "", url);
    requestAnimationFrame(() =>
      lessonPanel.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      }),
    );
  }
  if (!lessons?.length) return null;
  return (
    <section id="study-summary" className={styles.studio} aria-label="English practice studio">
      <header className={styles.heading}>
        <div>
          <small>BUJHI · ENGLISH STUDIO</small>
          <h2>
            {bookId === "english-for-today"
              ? "Step into the story"
              : "English is something you do."}
          </h2>
          <p>
            {bookId === "english-for-today"
              ? "ছবি থেকে গল্পটা ভাবো। বই থেকে সূত্র খুঁজে নিজের ভাষায় উত্তর দাও।"
              : "Hear it. Understand it. Use it. Come back to it."}
          </p>
        </div>
        <img src="/mascot/bujhi-320.webp" width="72" height="88" alt="" />
      </header>
      <LessonGallery
        bookId={bookId}
        chapter={chapter}
        lessons={lessons}
        selectedIndex={selectedIndex}
        onSelect={selectLesson}
      />
      <div ref={lessonPanel} className={styles.lessonDetail}>
        <LessonActivities
          key={bookId + ":" + chapter + ":" + selectedIndex}
          lesson={lessons[selectedIndex]}
          pdfPath={pdfPath}
          pages={pages}
          bookId={bookId}
          chapter={chapter}
          index={selectedIndex}
        />
      </div>
    </section>
  );
}
