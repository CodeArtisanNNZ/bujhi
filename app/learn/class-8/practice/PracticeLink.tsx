"use client";
import Link from "next/link";
import { ArrowUpRight, NotebookPen } from "lucide-react";
import { useLanguage } from "../../../components/useLanguage";
import styles from "./practice.module.css";
export function PracticeLink({ book, chapter }: { book: string; chapter: number }) {
  const en = useLanguage() === "en" || book.startsWith("english");
  return (
    <Link
      data-no-translate
      className={styles.launch}
      href={"/learn/class-8/" + book + "/chapter-" + chapter + "/practice"}
    >
      <NotebookPen size={19} />
      <span>{en ? "50 MCQs · Written practice" : "৫০টি MCQ · লিখিত অনুশীলন"}</span>
      <ArrowUpRight size={18} />
    </Link>
  );
}
