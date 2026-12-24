"use client";
import {ChapterTeachingModes} from "../teaching/TeachingModes";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Script from "next/script";
import { BookOpen, ArrowRight } from "lucide-react";
import { useLanguage } from "../../../components/useLanguage";
import { investigations } from "../../../data/scienceInvestigations";
import { translate } from "../../../i18n";
import { class8BookContents } from "../../../data/class8BookContents";
import ScienceFeedHeader from "./ScienceFeedHeader";
import { CellReview } from "./ChapterTwoFeed";
import { Reading } from "./lesson/Reading";
import { Exam } from "./lesson/Exam";
import { Discovery } from "./lesson/Discovery";
import { Experiment } from "./lesson/Experiment";
import { CaseGame, Explain } from "./lesson/CaseGame";
import { NextStep } from "./lesson/NextStep";
import { Textbook } from "./lesson/Textbook";
import base from "./chapter-two-feed.module.css";
import styles from "./lesson/lesson.module.css";

export default function ScienceChapterFeed({ chapter }: { chapter: number }) {
  const bn = useLanguage() === "bn",
    t = (b: string, e: string) => (bn ? b : e);
  const item = class8BookContents.science[chapter - 1],
    count = item.pages[1] - item.pages[0] + 1;
  const [bookOnly, setBookOnly] = useState(false);
  const [page, setPage] = useState(0);
  const [step, setStep] = useState(0);
  const [visited, setVisited] = useState([0]);
  const start = useRef<HTMLDivElement>(null);
  const stages = [
    { label: t("আগে ভাবি", "Predict"), content: <Discovery bn={bn} chapter={chapter} /> },
    { label: t("বুঝে পড়ি", "Read"), content: <Reading bn={bn} chapter={chapter} /> },
    { label: t("ল্যাব", "Lab"), content: <Experiment bn={bn} chapter={chapter} /> },
    { label: t("রহস্য", "Solve"), content: <Solve bn={bn} chapter={chapter} /> },
    { label: t("পরীক্ষার প্রস্তুতি", "Exam prep"), content: <Exam bn={bn} chapter={chapter} /> },
  ];
  const labels = stages.map((stage) => stage.label);
  function navigate(index: number, book = false, scrollToStart = true) {
    if (index === step && book === bookOnly) return;
    setStep(index);
    setBookOnly(book);
    setPage(0);
    setVisited((previous) => (previous.includes(index) ? previous : [...previous, index]));
    if (location.hash)
      window.history.replaceState(history.state, "", location.pathname + location.search);
    if (scrollToStart) {
      requestAnimationFrame(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        start.current?.focus({ preventScroll: true });
        start.current?.scrollIntoView({ block: "start", behavior: reduced ? "instant" : "smooth" });
      });
    }
  }
  useEffect(() => {
    function jump() {
      if (!location.hash) return;
      const hash = location.hash.slice(1);
      if (hash === "exam") {
        setBookOnly(false);
        setStep(4);
        setVisited((previous) => (previous.includes(4) ? previous : [...previous, 4]));
        requestAnimationFrame(() => start.current?.scrollIntoView({ block: "start" }));
      }
      if (hash === "science-film" || hash === "discover") {
        setBookOnly(false);
        setStep(0);
        requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
      }
    }
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, []);
  return (
    <main className={base.feed} lang={bn ? "bn" : "en"} data-no-translate>
      {bookOnly && (
        <Script src="/science-chapter-book.js" type="module" strategy="afterInteractive" />
      )}
      <ScienceFeedHeader
        chapter={chapter}
        bn={bn}
        current={bookOnly ? page : step}
        total={bookOnly ? count : labels.length}
        bookOnly={bookOnly}
        setBookOnly={(value) => {
          if (value !== bookOnly) navigate(step, value);
        }}
      />
      <div ref={start} tabIndex={-1} id="discover" className={styles.anchor}>
        <div className={styles.heading}>
          <small>
            {t("অষ্টম শ্রেণি · বিজ্ঞান", "CLASS 8 · SCIENCE")} / {String(chapter).padStart(2, "0")}
          </small>
          <h1>{bn ? item.title : translate(item.title, "en")}</h1>
        </div>
        <ChapterTeachingModes bookId="science" chapter={chapter} fullLessonId={bookOnly?undefined:"science-full-lesson"}/>
        <div hidden={bookOnly}>
          <nav id="science-full-lesson" className={styles.steps} data-step={step} aria-label={t("পাঠের ধাপ", "Lesson stages")}>
            {labels.map((label, index) => (
              <button
                type="button"
                key={index}
                aria-current={step === index ? "step" : undefined}
                onClick={() => navigate(index, false, false)}
              >
                <span>{(index + 1).toLocaleString(bn ? "bn-BD" : "en")}</span>
                {label}
              </button>
            ))}
          </nav>
          {labels.map(
            (_, index) =>
              visited.includes(index) && (
                <div key={index} hidden={index !== step} className={styles.panel}>
                  {stages[index].content}
                  <footer className={styles.actions}>
                    <button
                      type="button"
                      className={styles.link}
                      onClick={() => navigate(index, true)}
                    >
                      <BookOpen size={16} />
                      {t("বইয়ের পৃষ্ঠা", "Book pages")}{" "}
                      {item.pages.map((p) => p.toLocaleString(bn ? "bn-BD" : "en")).join("–")}
                    </button>
                    {index < labels.length - 1 ? (
                      <NextStep label={labels[index + 1]} onNext={() => navigate(index + 1)} />
                    ) : (
                      <Link
                        className={styles.primary}
                        href={
                          chapter < 14
                            ? "/learn/class-8/science/chapter-" + (chapter + 1)
                            : "/student-dashboard#weekly-study"
                        }
                      >
                        {chapter < 14
                          ? t("পরের অধ্যায়", "Next chapter")
                          : t("সাপ্তাহিক খাতা", "Weekly journal")}
                        <ArrowRight size={18} />
                      </Link>
                    )}
                  </footer>
                </div>
              ),
          )}
        </div>
        {bookOnly && (
          <>
            <Textbook start={item.pages[0]} count={count} bn={bn} onPage={setPage} />
            <NextStep label={t("পাঠে ফিরে যাই", "Back to lesson")} onNext={() => navigate(step)} />
          </>
        )}
      </div>
    </main>
  );
}

function Solve({ chapter, bn }: { chapter: number; bn: boolean }) {
  const t = (b: string, e: string) => (bn ? b : e);
  return (
    <>
      <CaseGame bn={bn} chapter={chapter} />
      <Explain bn={bn} chapter={chapter} />
      {chapter === 2 && (
        <details className={styles.extra}>
          <summary>{t("বিভাজন নিয়ে আরও চারটি প্রশ্ন", "Four more cell questions")}</summary>
          <CellReview bn={bn} />
        </details>
      )}
      <div className={styles.links}>
        <Link
          href={
            chapter === 2 ? "/dashboard/science/chapter-2" : "/science/class-8/chapter-" + chapter
          }
        >
          {t("বিস্তারিত ল্যাব", "Full lab")} ↗
        </Link>
        <a
          href={"https://www.youtube.com/watch?v=" + investigations[chapter].video}
          target="_blank"
          rel="noreferrer"
        >
          {t("বাংলা ভিডিও", "Bangla video")} ↗
        </a>
      </div>
    </>
  );
}
