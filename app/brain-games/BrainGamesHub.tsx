"use client";

import Link from "next/link";
import {ArrowUpRight, Braces, Brain, CircuitBoard, History, Tent} from "lucide-react";
import {useLanguage} from "../components/useLanguage";
import {games} from "./catalog";
import styles from "./brain-games.module.css";

const icons=[CircuitBoard,History,Tent,Braces];

export default function BrainGamesHub(){
  const bn=useLanguage()==="bn";
  return <main className={styles.hub} data-no-translate>
    <section className={styles.hero} aria-labelledby="games-heading">
      <div>
        <p className={styles.eyebrow}><Brain size={15} aria-hidden="true"/> {bn?"বুঝির খেলার মাঠ":"BUJHI LAB"}</p>
        <h1 id="games-heading">{bn?"ব্রেইন গেমস":"Brain Games"}</h1>
        <p className={styles.lead}>{bn?"একটা ধারণা বেছে নাও। খেলো, ভুল করো, আবার চেষ্টা করো।":"Pick an idea. Try it, see what happens, and try again."}</p>
      </div>
      <span className={styles.heroCount} aria-hidden="true">04</span>
    </section>
    <div className={styles.grid} aria-label={bn?"চারটি খেলার প্রোটোটাইপ":"Four game prototypes"}>
      {games.map((game,i)=>{const Icon=icons[i];return <Link href={"/brain-games/"+game.slug} className={styles.card} key={game.slug}>
        <div className={styles.cardRow}><span className={styles.icon} aria-hidden="true"><Icon size={24}/></span><span className={styles.number}>{game.number}</span></div>
        <p className={styles.topic}>{bn?game.topicBn:game.topic}</p>
        <h2>{game.name}</h2>
        <p className={styles.desc}>{bn?game.descriptionBn:game.description}</p>
        <span className={styles.play}>{bn?"খেলো":"Play prototype"} <ArrowUpRight size={17} aria-hidden="true"/></span>
      </Link>})}
    </div>
    <p className={styles.foot}>{bn?"এগুলো পরীক্ষামূলক গেম। খেলতে সাইন ইন করতে হয় না।":"These are playable prototypes. No sign-in is needed to play."}</p>
  </main>
}
