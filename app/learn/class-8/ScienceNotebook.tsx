"use client";

import {useState, type ReactNode} from "react";
import Link from "next/link";
import {investigations} from "../../data/scienceInvestigations";
import styles from "./science-labs.module.css";

export default function ScienceNotebook({chapter, english, page, children}: {
  chapter: number; english: boolean; page: number; children: ReactNode;
}) {
  const [openLab, setOpenLab] = useState(false);
  const lesson = investigations[chapter];
  if (!lesson) return <>{children}</>;
  const index = english ? 1 : 0;
  const ui = (bn: string, en: string) => english ? en : bn;
  const lab = chapter === 2 ? "/dashboard/science/chapter-2" : "/science/class-8/chapter-" + chapter;
  return <section className={styles.labBlock}>
    <header className={styles.labHead}><div>
      <span>{ui("বুঝির বিজ্ঞান খাতা","Bujhi’s science notebook")}</span>
      <h3>{lesson.question[index]}</h3>
    </div></header>
    <p>{ui("আগে নিজের অনুমান বলো। তারপর ধাপে ধাপে মিলিয়ে দেখো।","Make a prediction first. Open each step to test your reasoning.")}</p>
    {lesson.steps.map(([title, body]) => <details key={title[1]} className={styles.notebookStep}>
      <summary>{title[index]}</summary><p>{body[index]}</p>
    </details>)}
    <h4>{ui("পরীক্ষা করে দেখি","Investigate")}</h4><p>{lesson.task[index]}</p>
    {chapter >= 2 && chapter <= 5
      ? <><button type="button" className={styles.labToggle} aria-expanded={openLab} onClick={()=>setOpenLab(!openLab)}>{openLab ? ui("ল্যাব বন্ধ করি","Close lab") : ui("ল্যাব খুলে পরীক্ষা করি","Open the lab")}</button>{openLab && children}</>
      : <Link className={styles.openChapter} href={lab}>{ui("অধ্যায়ের মডেল খুলি","Open the chapter model")} ↗</Link>}
    {chapter === 3 && <p><Link className={styles.openChapter} href="/science/class-8/chapter-3?topic=osmosis">{ui("অভিস্রবণের মডেল খুলি","Explore the osmosis model")} ↗</Link></p>}
    <h4>{ui("নিজে সমাধান করি","Try it independently")}</h4><p>{lesson.check[index]}</p>
    <details className={styles.notebookStep}><summary>{ui("একটু ইঙ্গিত দাও","Give me a hint")}</summary><p>{lesson.hint[index]}</p></details>
    <details className={styles.notebookStep}><summary>{ui("যুক্তি মিলিয়ে দেখি","Check my reasoning")}</summary><p>{lesson.answer[index]}</p></details>
    <div className={styles.notebookLinks}><a href={"/nctb/2026/class-8/science.pdf#page="+page}>{ui("বইয়ে এই অধ্যায়","Textbook chapter")} ↗</a>
      <a href={"https://www.youtube.com/watch?v="+lesson.video} target="_blank" rel="noreferrer">{ui("বাংলা ভিডিও পাঠ","Video lesson in Bangla")} ↗</a></div>
  </section>;
}
