"use client";
import {BookOpen,Lightbulb,ArrowRight,FileText} from "lucide-react";
import type {StudyEntry} from "../../data/class8StudyTypes";
import {banglaReadingSections} from "../../data/class8BanglaReader";
import styles from "./AtithirSmritiStory.module.css";
import local from "./BanglaChapterReader.module.css";
const bn=(n:number)=>n.toLocaleString("bn-BD",{useGrouping:false});
export default function BanglaChapterReader({bookId,entry,pdfPath}:{bookId:string;entry:StudyEntry;pdfPath:string}){
 const sections=banglaReadingSections(bookId,entry.number);
 return <div className={styles.storyArticle} lang="bn" data-no-translate>
   <header id="study-summary" className={styles.storyHeader}>
    <p>বইয়ের পৃষ্ঠা {bn(entry.pages[0])}–{bn(entry.pages[1])} · {entry.part}</p>
    <h2>{bookId==="bangla-grammar"?"উদাহরণের সঙ্গে পাঠ বুঝি":entry.part==="কবিতা"?"চিত্রকল্পের সঙ্গে কবিতা বুঝি":"ঘটনা ও ভাবের সঙ্গে পাঠ বুঝি"}</h2>
    <p className={styles.storyDeck}>এটি বুঝি-এর নিজস্ব সহজ ব্যাখ্যা। মূল লেখা ও অনুশীলনী বইয়ের নির্ধারিত পৃষ্ঠায় পড়ো।</p>
   </header>
   <details className={styles.storyQuickPoints}><summary className={styles.storyQuickTitle}><Lightbulb/> পড়ার আগে: পটভূমি ও মূল ভাব</summary><div className={styles.storyQuickGrid}><div><b>মূল বিষয়</b><p>{entry.guide.summary}</p></div><div><b>পড়ার লক্ষ্য</b><p>{entry.guide.remember}</p></div></div></details>
   <div className={styles.storyBody}>
    {sections.map((section,i)=><section id={`study-reading-${i+1}`} className={styles.storyScene} key={section.title}>
     <figure className={`${styles.storyFigure} ${local.conceptFigure}`}><div className={local.conceptMap} aria-label={section.map}><BookOpen aria-hidden="true" size={28}/><div className={local.mapNodes}>{section.map.split(" → ").map((node,j)=><div key={j}>{j>0&&<ArrowRight aria-hidden="true" size={17}/>}<span>{node}</span></div>)}</div></div><figcaption>ভাবচিত্র · {section.title}</figcaption></figure>
     <div className={styles.storyCopy}><div className={styles.storySceneHeading}><span>{bn(i+1)}</span><h3>{section.title}</h3></div><p>{section.body}</p></div>
    </section>)}
   </div>
   <section className={styles.storyClosing}><Lightbulb/><div><strong>মনে রাখো</strong><p>{entry.guide.remember}</p></div></section>
   <section className={local.readOriginal}><FileText aria-hidden="true"/><div><strong>মূল পাঠ পড়ি</strong><p>পৃষ্ঠা {bn(entry.pages[0])}–{bn(entry.pages[1])}: পাঠ্যবইয়ের আসল লেখা, শব্দার্থ ও অনুশীলনী।</p><a href={pdfPath} target="_blank" rel="noreferrer">পাঠ্যবই খোলো <ArrowRight size={15}/></a></div></section>
 </div>;
}
