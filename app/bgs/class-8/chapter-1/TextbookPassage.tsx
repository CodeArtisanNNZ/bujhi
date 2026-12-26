"use client";
import {BookOpen,ExternalLink} from "lucide-react";
import {chapterOneTextbook,type TextbookEntry,type TextbookPart} from "./textbookChapterOne";
import styles from "./chapter.module.css";
export type {TextbookPart} from "./textbookChapterOne";
export function TextbookPassage({part,pdfPath}:{part:TextbookPart;pdfPath:string}){
  const passage:TextbookEntry=chapterOneTextbook[part];
  return <aside className={styles.originalTextbook} lang="bn" aria-label={`মূল পাঠ্যবই, পৃষ্ঠা ${passage.pages}`} data-textbook-part={part}>
    <div className={styles.originalTextbookLabel}><BookOpen size={18} aria-hidden="true"/><strong>মূল পাঠ্যবই</strong><span>এনসিটিবি · পৃষ্ঠা {passage.pages}</span></div>
    <blockquote className={styles.originalPassage}>
      {passage.heading&&<h3>{passage.heading}</h3>}
      {passage.paragraphs.map((paragraph,index)=><p key={index}>{paragraph}</p>)}
      {passage.list&&<ol className={styles.originalPrintedList}>{passage.list.map((item,index)=><li key={index}>{item}</li>)}</ol>}
      {passage.activities&&<div className={styles.originalPrintedActivities}>{passage.activities.map((activity,index)=><p key={index}>{activity}</p>)}</div>}
    </blockquote>
    <a className={styles.originalBookLink} href={pdfPath} target="_blank" rel="noopener noreferrer">মূল বইয়ের PDF <ExternalLink size={14} aria-hidden="true"/></a>
  </aside>;
}
