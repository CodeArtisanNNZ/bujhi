
"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import Script from "next/script";
import {ArrowDown,ArrowRight,BookOpen} from "lucide-react";
import {useLanguage} from "../../../components/useLanguage";
import {investigations} from "../../../data/scienceInvestigations";
import {scenes} from "./scenes";
import {translate} from "../../../i18n";
import ScienceFilm from "./films/ScienceFilm";
import ScienceFeedHeader from "./ScienceFeedHeader";
import ScienceInlineModels from "./ScienceInlineModels";
import {class8BookContents} from "../../../data/class8BookContents";
import styles from "./chapter-two-feed.module.css";
export function OriginalSciencePage({page,bn}:{page:number;bn:boolean}){return <figure className={styles.bookPage}><figcaption><BookOpen size={15}/>{bn?"মূল NCTB বই":"Original NCTB textbook"} · {bn?"পৃষ্ঠা":"Page"} {page.toLocaleString(bn?"bn-BD":"en")}</figcaption><div className={styles.paper} data-chapter-pdf-page={page+5}><canvas aria-label={(bn?"বইয়ের পৃষ্ঠা ":"Textbook page ")+page}/><p data-pdf-status role="status">{bn?"বইয়ের পৃষ্ঠা লোড হচ্ছে…":"Loading the original page…"}</p></div><a href={"/nctb/2026/class-8/science.pdf#page="+(page+5)} target="_blank" rel="noreferrer">{bn?"মূল পৃষ্ঠা বড় করে পড়ো":"Open the full textbook page"} ↗</a></figure>}
export default function ScienceChapterFeed({chapter}:{chapter:number}){
 const bn=useLanguage()==="bn",lang=bn?0:1,t=(b:string,e:string)=>bn?b:e;
 const item=class8BookContents.science[chapter-1],inv=investigations[chapter],scene=scenes[chapter];
 const [bookOnly,setBookOnly]=useState(false),[current,setCurrent]=useState(0),[answer,setAnswer]=useState<number|null>(null),[check,setCheck]=useState(false),[written,setWritten]=useState("");
 const root=useRef<HTMLDivElement>(null);
 const pages=Array.from({length:item.pages[1]-item.pages[0]+1},(_,i)=>item.pages[0]+i);
 const chunks=inv.steps.map((_,i)=>pages.slice(Math.floor(i*pages.length/inv.steps.length),Math.floor((i+1)*pages.length/inv.steps.length)));
 const count=bookOnly?pages.length:inv.steps.length+2;
 useEffect(()=>{setCurrent(0);const node=root.current;if(!node)return;const visible=new Map<Element,number>();const o=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)visible.set(e.target,e.intersectionRatio);else visible.delete(e.target)});const best=[...visible].sort((a,b)=>b[1]-a[1])[0];if(best)setCurrent(Number((best[0] as HTMLElement).dataset.scene))},{threshold:[0,.1,.3,.6]});node.querySelectorAll("[data-scene]").forEach(n=>o.observe(n));return()=>o.disconnect()},[bookOnly,chapter]);
 return <main className={styles.feed} lang={bn?"bn":"en"} data-no-translate><Script src="/science-chapter-book.js" type="module" strategy="afterInteractive"/><ScienceFeedHeader chapter={chapter} bn={bn} total={count} current={current} bookOnly={bookOnly} setBookOnly={setBookOnly}/>
 <section className={styles.intro}><div><small>{t("অষ্টম শ্রেণি · বিজ্ঞান","CLASS 8 · SCIENCE")}</small><h1>{bn?item.title:translate(item.title,"en")}</h1><p>{inv.question[lang]}</p><a className={styles.action} href={bookOnly?"#discover":"#science-film"}>{t("স্ক্রল করে দেখি","Scroll to discover")} <ArrowDown size={18}/></a></div><img src="/mascot/bujhi-cutout-320.webp" alt="Bujhi"/></section>
 {!bookOnly&&<div id="science-film" style={{scrollMarginTop:"calc(var(--nav-height,76px) + 80px)"}}><ScienceFilm bn={bn} chapter={chapter}/></div>}
 <div ref={root} id="discover" className={styles.feedBody}>
 {bookOnly?pages.map((p,i)=><section key={"book"+p} data-scene={i} className={styles.scene}><OriginalSciencePage page={p} bn={bn}/></section>):<>
 <section data-scene={0} className={styles.scene}><img className={styles.storyImage} src={"/science-scenes/chapter-"+chapter+".webp"} alt={scene.alt[lang]}/><h2>{scene.question[lang]}</h2><div className={styles.switches}>{scene.answers.map((a,i)=><button key={i} aria-pressed={answer===i} onClick={()=>setAnswer(i)}>{a[lang]}</button>)}</div>{answer!==null&&<p role="status">{scene.feedback[answer][lang]}</p>}</section>
 {inv.steps.map(([title,explanation],i)=><section data-scene={i+1} className={styles.scene} key={title[1]}><div className={styles.caption}><span>{String(i+1).padStart(2,"0")}</span><div><h2>{title[lang]}</h2><p>{explanation[lang]}</p></div></div>{i===0&&<ScienceInlineModels chapter={chapter} bn={bn}/>}
 <p className={styles.sourceLabel}>{t("মূল বই থেকে ধারাবাহিক পাঠ","Continue reading the original textbook")}</p>{chunks[i].map(p=><OriginalSciencePage page={p} key={p} bn={bn}/>)}</section>)}
 <section data-scene={count-1} className={styles.scene}><div className={styles.challenge}><h3>{t("বুঝির ছোট্ট চ্যালেঞ্জ","Bujhi’s quick challenge")}</h3><p>{inv.check[lang]}</p><textarea rows={3} value={written} onChange={e=>{setWritten(e.target.value);setCheck(false)}} placeholder={t("নিজের ভাষায় বলো…","In your own words…")} aria-label={t("তোমার উত্তর","Your answer")}/><button className={styles.action} disabled={!written.trim()} onClick={()=>setCheck(true)}>{t("উত্তর মিলিয়ে দেখি","Compare my answer")}</button>{check&&<p role="status">{inv.answer[lang]}</p>}</div><p>{inv.task[lang]}</p><a href={"https://www.youtube.com/watch?v="+inv.video} target="_blank" rel="noreferrer" className={styles.videoLink}>{t("বাংলা ভিডিও পাঠ","Bangla video lesson")} ↗</a><Link href={"/science/class-8/chapter-"+chapter} className={styles.videoLink}>{t("আরও পরীক্ষা করে দেখি","Explore the full interactive lab")} ↗</Link></section>
 </>}
 </div><footer className={styles.finish}><img src="/mascot/bujhi-cutout-320.webp" alt=""/><h2>{t("আজকের আবিষ্কার শেষ!","Today’s discovery is complete!")}</h2><Link className={styles.action} href="/student-dashboard#weekly-study">{t("সাপ্তাহিক খাতায় ফিরি","Back to weekly journal")} <ArrowRight size={18}/></Link><div className={styles.endLinks}>{chapter>1?<Link href={"/learn/class-8/science/chapter-"+(chapter-1)}>{t("আগের অধ্যায়","Previous chapter")}</Link>:<span/>}{chapter<14&&<Link href={"/learn/class-8/science/chapter-"+(chapter+1)}>{t("পরের অধ্যায়","Next chapter")}</Link>}</div></footer></main>
}
