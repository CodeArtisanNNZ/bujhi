"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { NotesLink } from "../science/lesson/NotesLink";
import { QuizPanel } from "./QuizPanel";
import { practiceSet } from "./sets";
import type { Section } from "./model";
import styles from "./practice.module.css";
import exam from "../science/lesson/study.module.css";
type Props = { book: string; title: string; sections: Section[]; chapter: number };
export default function Practice({ book, title, sections, chapter }: Props) {
  const router = useRouter();
  const en = book.startsWith("english");
  const unit = sections[chapter - 1];
  const [tab, setTab] = useState(0);
  const t = (bn: string, english: string) => (en ? english : bn);
  const number = (n: number) => n.toLocaleString(en ? "en" : "bn-BD");
  const base = "/learn/class-8/" + book + "/chapter-";
  const tasks = [
    [
      t(
        "নিজের ভাষায় পাঠটির মূল ধারণা ব্যাখ্যা করো।",
        "Explain the main idea of the lesson in your own words.",
      ),
      unit.summary,
    ],
    [unit.activity, unit.remember],
    [
      unit.facts.length
        ? t(
            "দুটি গুরুত্বপূর্ণ শব্দ বেছে নিয়ে অর্থসহ উদাহরণ তৈরি করো।",
            "Choose two key terms and give examples that show their meaning.",
          )
        : "শেষ সেট থেকে একটি অঙ্ক বেছে নিয়ে সূত্র, ধাপ ও উত্তর খাতায় দেখাও।",
      unit.facts.length
        ? unit.facts
            .slice(0, 2)
            .map((pair) => pair.join(" — "))
            .join(" · ")
        : "প্রশ্নে দেওয়া তথ্য, প্রযোজ্য সূত্র, মান বসানো ও একক মিলিয়ে দেখো।",
    ],
  ];
  const mixed = [
    "sahitya-kanika",
    "anandapath",
    "bangla-grammar",
    "english-for-today",
    "english-grammar",
    "mathematics",
    "bangladesh-global-studies",
  ].includes(book);
  const labels =
    book === "mathematics"
      ? ["ভিত্তি", "সূত্রের প্রয়োগ", "অজানা রাশি", "একাধিক ধাপ", "বিশ্লেষণ"]
      : en
        ? ["Key ideas", "Interpretation", "Connect clues", "Check statements", "Correct the notes"]
        : ["মূল ধারণা", "অর্থ ও প্রসঙ্গ", "সূত্র মেলাই", "বিবৃতি যাচাই", "বিশ্লেষণ ও সংশোধন"];
  return (
    <main className={styles.page} data-no-translate lang={en ? "en" : "bn"}>
      <Link href={base + chapter}>← {t("পাঠে ফিরে যাই", "Back to lesson")}</Link>
      <p>
        {title} · {t("অষ্টম শ্রেণি", "Class 8")}
      </p>
      <h1>{unit.title}</h1>
      <select
        aria-label={t("পাঠ বদলাও", "Switch lesson")}
        value={chapter}
        onChange={(e) => router.push(base + e.target.value + "/practice")}
      >
        {sections.map((s) => (
          <option key={s.number} value={s.number}>
            {number(s.number)} · {s.title}
          </option>
        ))}
      </select>
      <nav>
        {["MCQ", t("লিখিত ও নোট", "Writing & notes"), t("ঝালাই", "Review")].map((name, i) => (
          <button key={i} aria-pressed={i === tab} onClick={() => setTab(i)}>
            {name}
          </button>
        ))}
      </nav>
      <article className={exam.exam} hidden={tab !== 0}>
        <QuizPanel
          chapter={chapter}
          bn={!en}
          labels={[
            ...labels,
            mixed
              ? t("বৃত্তি প্রস্তুতি · মিশ্র MCQ", "Scholarship practice · mixed MCQs")
              : t("মিশ্র অনুশীলন", "Mixed practice"),
          ]}
          makeSet={(chapter, level, bn, round) => practiceSet(sections, chapter, level, bn, round)}
        />
      </article>
      <article hidden={tab !== 1}>
        <p>
          {t(
            "প্রশ্নসহ খাতা নতুন ট্যাবে খুলবে। খাতা এই ব্রাউজারে থাকে।",
            "Each question opens a notebook in a new tab, saved in this browser.",
          )}
        </p>
        {tasks.map(([question, hint], i) => (
          <section key={i} className={styles.task}>
            <label>
              {number(i + 1)}. {question}
              <textarea rows={4} placeholder={t("নিজে চেষ্টা করো…", "Try your answer…")} />
            </label>
            <NotesLink
              bn={!en}
              book={book}
              id={chapter + "-" + ["short1", "apply", "explain"][i]}
              question={unit.title + " — " + question}
            />
            <details>
              <summary>{t("মিলিয়ে দেখার সূত্র", "Review hint")}</summary>
              {hint}
            </details>
          </section>
        ))}
      </article>
      <article hidden={tab !== 2} className={styles.task}>
        <h2>{t("মূল কথা", "Main idea")}</h2>
        <p>{unit.summary}</p>
        <p>{unit.remember}</p>
        {unit.facts.map(([term, clue]) => (
          <details key={term}>
            <summary>{term}</summary>
            {clue}
          </details>
        ))}
      </article>
      {chapter < sections.length && (
        <Link href={base + (chapter + 1) + "/practice"}>
          {t("পরের পাঠ", "Next lesson")} → {sections[chapter].title}
        </Link>
      )}
    </main>
  );
}
