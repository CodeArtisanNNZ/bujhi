"use client";

import {useState} from "react";
import {scenes} from "./scenes";
import styles from "./scene.module.css";

export default function ScienceScene({chapter, english, summary}: {
  chapter: number; english: boolean; summary: string;
}) {
  const [choice, setChoice] = useState<number | null>(null);
  const scene = scenes[chapter];
  const lang = english ? 1 : 0;
  return <section id="study-summary" className={styles.scene}>
    <div className={styles.picture}>
      <img src={`/science-scenes/chapter-${chapter}.webp`} alt={scene.alt[lang]} width={400} height={400}/>
    </div>
    <div className={styles.dialog}>
      <div className={styles.guide}>
        <img src="/mascot/bujhi-pointer-320.webp" alt="" width={84} height={84}/>
        <div><span>{english ? "Bujhi asks" : "বুঝির প্রশ্ন"}</span><h2>{scene.question[lang]}</h2></div>
      </div>
      <div className={styles.choices} role="group" aria-label={scene.question[lang]}>
        {scene.answers.map((answer,i)=><button type="button" key={answer[1]} aria-pressed={choice===i} onClick={()=>setChoice(i)}>{answer[lang]}</button>)}
      </div>
      <div aria-live="polite">{choice!==null && <p className={styles.feedback}>
        <b>{choice===scene.correct ? (english?"Exactly. ":"ঠিক ধরেছ। ") : (english?"Look again. ":"আবার দেখো। ")}</b>{scene.feedback[choice][lang]}
      </p>}</div>
      <details className={styles.notes}><summary>{english?"Read the chapter overview":"অধ্যায়ের পরিচয় পড়ি"}</summary><p>{summary}</p></details>
    </div>
  </section>;
}
