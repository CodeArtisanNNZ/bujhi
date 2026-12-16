
"use client";
import {useState,useEffect,useRef} from "react";
import Link from "next/link";
import Script from "next/script";
import ScienceFilm from "./films/ScienceFilm";
import ScienceFeedHeader from "./ScienceFeedHeader";
import {ArrowLeft,ArrowDown,ArrowRight,BookOpen,Check,Play,Pause,RotateCcw,FlaskConical} from "lucide-react";
import {useLanguage} from "../../../components/useLanguage";
import styles from "./chapter-two-feed.module.css";

type Scene={id:string;bn:string;en:string;hookBn:string;hookEn:string;pages:number[];kind:"division"|"growth"|"mitosis"|"meiosis"|"zoom"|"dna"|"inherit"|"exercise";stage?:number};
const scenes:Scene[]=[
{id:"cell",bn:"একটি কোষ থেকে শুরু",en:"It starts with one cell",hookBn:"একটি কোষ থেকে কীভাবে পুরো জীব তৈরি হয়? বিভাজনের তিনটি ধরন নিজে বদলে দেখো।",hookEn:"How does one cell become a whole organism? Switch between three types of division.",pages:[13],kind:"division"},
{id:"growth",bn:"দেহ বড় হয় কীভাবে?",en:"How do bodies grow?",hookBn:"কোষের সংখ্যা বাড়াও। মাইটোসিসের সঙ্গে বৃদ্ধির সম্পর্ক দেখো।",hookEn:"Increase the number of cells and discover how mitosis supports growth.",pages:[14],kind:"growth"},
{id:"prophase",bn:"ক্রোমোজোম দেখা যাচ্ছে!",en:"Chromosomes come into view",hookBn:"কোষ বিভাজনের প্রস্তুতি ও প্রোফেজ দেখো।",hookEn:"See the preparation for division and prophase.",pages:[15],kind:"mitosis",stage:0},
{id:"middle",bn:"মাঝখানে এসে দাঁড়াও",en:"Line up in the middle",hookBn:"প্রো-মেটাফেজ ও মেটাফেজে ক্রোমোজোমের অবস্থান বদলায়।",hookEn:"Watch chromosome positioning change in prometaphase and metaphase.",pages:[16],kind:"mitosis",stage:1},
{id:"split",bn:"এবার দুই দিকে!",en:"Now pull apart!",hookBn:"অ্যানাফেজ ও টেলোফেজে কী বদলায় দেখো।",hookEn:"Watch anaphase and telophase unfold.",pages:[17],kind:"mitosis",stage:3},
{id:"cyto",bn:"একটি থেকে দুটি",en:"One becomes two",hookBn:"সাইটোকাইনেসিসে সাইটোপ্লাজম ভাগ হয়। তারপর মিয়োসিসের সঙ্গে তুলনা করো।",hookEn:"Cytokinesis divides the cytoplasm. Then compare with meiosis.",pages:[18],kind:"mitosis",stage:5},
{id:"meiosis",bn:"অর্ধেক, কিন্তু কেন?",en:"Half the chromosomes—but why?",hookBn:"জননকোষ তৈরির সময় ক্রোমোজোম সংখ্যা কীভাবে অর্ধেক হয়, নিজে অনুসরণ করো।",hookEn:"Follow how chromosome sets are halved when reproductive cells form.",pages:[19],kind:"meiosis"},
{id:"genes",bn:"কোষের ভেতরে গোপন তথ্য",en:"Hidden information inside cells",hookBn:"কোষ থেকে নিউক্লিয়াস, ক্রোমোজোম, DNA ও জিন পর্যন্ত জুম করো।",hookEn:"Zoom from a cell into its nucleus, chromosomes, DNA and genes.",pages:[20],kind:"zoom"},
{id:"inherit",bn:"তোমার বৈশিষ্ট্য কোথা থেকে?",en:"Where do traits come from?",hookBn:"DNA ও RNA-এর ভূমিকা এবং বংশগত তথ্যের সঞ্চারণ বুঝে নাও।",hookEn:"Connect DNA, RNA and the transfer of inherited information.",pages:[21],kind:"inherit"},
{id:"exercise",bn:"এবার নিজেকে যাচাই করো",en:"Your turn",hookBn:"মূল বইয়ের অনুশীলনী নিজের খাতায় সমাধান করো। এরপর ছোট্ট বুঝি চ্যালেঞ্জ।",hookEn:"Try the original textbook exercises in your notebook, then take Bujhi's quick challenge.",pages:[22,23],kind:"exercise"}
];
const stages=[
 {bn:"প্রোফেজ",en:"Prophase",textBn:"ক্রোমোজোম ঘনীভূত হয়।",textEn:"Chromosomes condense."},
 {bn:"প্রো-মেটাফেজ",en:"Prometaphase",textBn:"নিউক্লিয়ার আবরণ ভাঙে; স্পিন্ডল ক্রোমোজোমে যুক্ত হয়।",textEn:"The nuclear envelope breaks down; spindle fibres attach."},
 {bn:"মেটাফেজ",en:"Metaphase",textBn:"ক্রোমোজোম কোষের বিষুবীয় অঞ্চলে সারিবদ্ধ হয়।",textEn:"Chromosomes line up at the cell's equator."},
 {bn:"অ্যানাফেজ",en:"Anaphase",textBn:"সিস্টার ক্রোমাটিড দুই মেরুর দিকে চলে যায়।",textEn:"Sister chromatids move toward opposite poles."},
 {bn:"টেলোফেজ",en:"Telophase",textBn:"দুই দিকে নতুন নিউক্লিয়াস তৈরি হয়।",textEn:"New nuclei form at opposite poles."},
 {bn:"সাইটোকাইনেসিস",en:"Cytokinesis",textBn:"সাইটোপ্লাজম ভাগ হয়ে দুটি কোষ হয়।",textEn:"The cytoplasm divides into two cells."}
];
function Chromosome({x,y,color="#8d2d29",single=false}:{x:number;y:number;color?:string;single?:boolean}){return <g transform={"translate("+x+" "+y+")"} fill="none" stroke={color} strokeWidth="7" strokeLinecap="round"><path d={single?"M-5 -13 L5 13":"M-9 -14 L9 14 M9 -14 L-9 14"}/></g>}
function CellArt({stage=0}:{stage?:number}){
 const split=stage===5;
 return <svg viewBox="0 0 320 230" className={styles.cellArt} role="img" aria-label="Simplified cell division model">
 <ellipse cx={split?91:160} cy="115" rx={split?65:125} ry="88" fill="#e6eee4" stroke="#477b6c" strokeWidth="3"/>
 {split&&<ellipse cx="229" cy="115" rx="65" ry="88" fill="#e6eee4" stroke="#477b6c" strokeWidth="3"/>}
 {stage===0&&<circle cx="160" cy="115" r="62" fill="#c9d8c9" stroke="#739987" strokeDasharray="5 5"/>}
 {stage>=1&&stage<=3&&<g stroke="#83a699" strokeWidth="1.5">{[75,105,135,155].map((y,i)=><g key={i}><path d={"M42 115 L160 "+y+" L278 115"} fill="none"/></g>)}<circle cx="42" cy="115" r="6" fill="#477b6c"/><circle cx="278" cy="115" r="6" fill="#477b6c"/></g>}
 {stage<2&&[[-30,-26],[30,-24],[-27,29],[30,30]].map(([x,y],i)=><Chromosome key={i} x={160+x} y={115+y} color={i%2?"#4b6fa1":"#a34048"}/>)}
 {stage===2&&[75,102,129,156].map((y,i)=><Chromosome key={i} x={160} y={y} color={i%2?"#4b6fa1":"#a34048"}/>)}
 {stage>=3&&<>{stage>=4&&<><ellipse cx={split?91:93} cy="115" rx="37" ry="49" fill="#c9d8c9" stroke="#739987"/><ellipse cx={split?229:227} cy="115" rx="37" ry="49" fill="#c9d8c9" stroke="#739987"/></>}{[84,110,136,156].map((y,i)=><g key={i}><Chromosome single x={stage===3?95:90} y={y} color={i%2?"#4b6fa1":"#a34048"}/><Chromosome single x={stage===3?225:230} y={y} color={i%2?"#4b6fa1":"#a34048"}/></g>)}</>}
 </svg>
}
function Mitosis({initial,bn}:{initial:number;bn:boolean}){
 const [stage,setStage]=useState(initial),[playing,setPlaying]=useState(false);
 useEffect(()=>{if(!playing)return;const timer=setInterval(()=>setStage(s=>(s+1)%stages.length),1600);return()=>clearInterval(timer)},[playing]);
 return <div className={styles.sim}><CellArt stage={stage}/><div className={styles.stageText}><strong>{bn?stages[stage].bn:stages[stage].en}</strong><span>{bn?stages[stage].textBn:stages[stage].textEn}</span></div><div className={styles.controls}><button type="button" onClick={()=>setPlaying(!playing)} aria-label={playing?"Pause":"Play"}>{playing?<Pause size={18}/>:<Play size={18}/>}</button><input aria-label={bn?"বিভাজনের ধাপ":"Division stage"} type="range" min="0" max="5" value={stage} onChange={e=>{setPlaying(false);setStage(+e.target.value)}}/><button type="button" aria-label="Reset" onClick={()=>{setPlaying(false);setStage(initial)}}><RotateCcw size={18}/></button></div><div className={styles.stageDots}>{stages.map((s,i)=><button key={s.en} type="button" aria-label={bn?s.bn:s.en} aria-pressed={i===stage} onClick={()=>{setPlaying(false);setStage(i)}}/>)}</div></div>
}
function Division({bn}:{bn:boolean}){
 const [mode,setMode]=useState(0),[phase,setPhase]=useState(0);
 const choices=bn?["অ্যামাইটোসিস","মাইটোসিস","মিয়োসিস"]:["Amitosis","Mitosis","Meiosis"];
 const count=phase===0?1:phase===1?2:mode===2?4:2;
 return <div className={styles.sim}><div className={styles.switches}>{choices.map((s,i)=><button type="button" aria-pressed={mode===i} key={s} onClick={()=>{setMode(i);setPhase(0)}}>{s}</button>)}</div><svg className={styles.cellArt} viewBox="0 0 320 230" role="img" aria-label="Cell division comparison">{Array.from({length:count},(_,i)=>{const x=count===1?160:count===2?91+i*138:91+(i%2)*138,y=count===4?62+Math.floor(i/2)*108:115,r=count===1?75:count===2?58:43;return <g key={i}><circle cx={x} cy={y} r={r} fill="#e6eee4" stroke="#477b6c" strokeWidth="3"/><circle cx={x} cy={y} r={r*.53} fill="#c5d9cf"/>{mode===0?<ellipse cx={x} cy={y} rx={r*.25} ry={r*.35} fill="#7e9d8e"/>:Array.from({length:mode===2&&phase>0?2:4},(_,j)=><Chromosome single={phase===2} key={j} x={x+(j%2===0?-12:12)} y={y+(j<2?-12:12)} color={j%2?"#4b6fa1":"#a34048"}/>)}</g>})}</svg><div className={styles.stageText}><strong>{count} {bn?"কোষ":"cell(s)"}</strong><span>{mode===0?(bn?"প্রত্যক্ষ বিভাজন":"Direct division"):mode===1?(bn?"ক্রোমোজোম সংখ্যা অপরিবর্তিত":"Chromosome number stays the same"):(bn?"দুটি বিভাজন, ক্রোমোজোম সেট অর্ধেক":"Two divisions; chromosome sets halve")}</span></div><button className={styles.action} onClick={()=>setPhase(p=>(p+1)%(mode===2?3:2))}>{phase===0?(bn?"বিভাজন শুরু করো":"Start division"):mode===2&&phase===1?(bn?"আবার ভাগ করো":"Divide again"):(bn?"আবার দেখি":"Replay")} <ArrowRight size={17}/></button></div>
}
function Growth({bn}:{bn:boolean}){const [round,setRound]=useState(0);return <div className={styles.sim}><div className={styles.growthGrid}>{Array.from({length:2**round},(_,i)=><span key={i}><i/></span>)}</div><div className={styles.stageText}><strong>{2**round} {bn?"কোষ":"cells"}</strong><span>{bn?"প্রতি ধাপে কোষের সংখ্যা দ্বিগুণ হচ্ছে (সরল মডেল)।":"Each round doubles the number of cells (simplified model)."}</span></div><div className={styles.controls}><button className={styles.action} disabled={round===5} onClick={()=>setRound(r=>r+1)}>{bn?"কোষ বিভাজন করো":"Divide cells"}</button><button onClick={()=>setRound(0)} aria-label="Reset"><RotateCcw size={18}/></button></div></div>}
function BookPage({page,bn}:{page:number;bn:boolean}){return <figure className={styles.bookPage}><figcaption><BookOpen size={15}/>{bn?"মূল NCTB বই":"Original NCTB textbook"} · {bn?"পৃষ্ঠা":"Page"} {page}</figcaption><div className={styles.paper} data-chapter-pdf-page={page+5}><canvas aria-label={(bn?"বইয়ের পৃষ্ঠা ":"Textbook page ")+page}/><p data-pdf-status role="status">{bn?"বইয়ের পৃষ্ঠা লোড হচ্ছে…":"Loading the original page…"}</p></div><a href={"/nctb/2026/class-8/science.pdf#page="+(page+5)} target="_blank" rel="noreferrer">{bn?"মূল পৃষ্ঠা বড় করে পড়ো":"Open the full textbook page"} ↗</a></figure>}
function Embedded({kind,bn}:{kind:"meiosis"|"zoom"|"inherit";bn:boolean}){const src=kind==="meiosis"?"meiosis":kind==="zoom"?"hereditary-hierarchy":"heredity-gene-transfer";return <div className={styles.embed}><iframe loading="lazy" title={src} src={"/simulations/class-8/"+src+".html"} allowFullScreen/><a href={"/simulations/class-8/"+src+".html"} target="_blank" rel="noreferrer">{bn?"পূর্ণ পর্দায় দেখো":"Full screen"} ↗</a></div>}
const questions=[
 {bn:"মাইটোসিসে একটি মাতৃকোষ থেকে কয়টি অপত্য কোষ হয়?",en:"How many daughter cells form in mitosis?",options:["1","2","4"],a:1},
 {bn:"ক্রোমোজোম বিষুবীয় অঞ্চলে সারিবদ্ধ হয় কোন ধাপে?",en:"When do chromosomes line up at the equator?",options:["Prophase","Metaphase","Telophase"],a:1},
 {bn:"কোন বিভাজনে ক্রোমোজোম সংখ্যা অর্ধেক হয়?",en:"Which division halves the chromosome number?",options:["Amitosis","Mitosis","Meiosis"],a:2},
 {bn:"বংশগত তথ্যের প্রধান ধারক কোনটি?",en:"What is the principal carrier of genetic information?",options:["DNA","Water","Starch"],a:0}
];
function Challenge({bn}:{bn:boolean}){const [answers,setAnswers]=useState<Record<number,number>>({});const done=Object.keys(answers).length===questions.length;return <div className={styles.challenge}><h3>{bn?"বুঝির ৪ প্রশ্ন":"Bujhi’s four-question challenge"}</h3>{questions.map((q,i)=><div key={i}><p>{bn?q.bn:q.en}</p><div className={styles.switches}>{q.options.map((o,j)=><button type="button" disabled={i in answers} data-result={i in answers?(j===q.a?"correct":j===answers[i]?"wrong":""):""} key={o} onClick={()=>setAnswers(a=>({...a,[i]:j}))}>{o}</button>)}</div>{i in answers&&<small role="status">{answers[i]===q.a?(bn?"ঠিক!":"Correct!"):(bn?"সঠিক উত্তর: ":"Correct answer: ")+q.options[q.a]}</small>}</div>)}{done&&<strong>{questions.filter((q,i)=>answers[i]===q.a).length}/{questions.length} {bn?"সঠিক":"correct"}</strong>}<button className={styles.action} onClick={()=>setAnswers({})}>{bn?"আবার চেষ্টা":"Try again"}</button></div>}
export default function ChapterTwoFeed(){
 const bn=useLanguage()==="bn",t=(b:string,e:string)=>bn?b:e;
 const [current,setCurrent]=useState(0),[bookOnly,setBookOnly]=useState(false);
 const feed=useRef<HTMLDivElement>(null);
 useEffect(()=>{const root=feed.current;if(!root)return;const obs=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);if(visible[0])setCurrent(Number((visible[0].target as HTMLElement).dataset.scene))},{threshold:[.15,.3,.5]});root.querySelectorAll("[data-scene]").forEach(n=>obs.observe(n));return()=>obs.disconnect()},[bookOnly]);
 return <main className={styles.feed} data-no-translate lang={bn?"bn":"en"}><Script src="/science-chapter-book.js" type="module" strategy="afterInteractive"/>
 <ScienceFeedHeader chapter={2} bn={bn} current={current} total={bookOnly?11:scenes.length} bookOnly={bookOnly} setBookOnly={v=>{setCurrent(0);setBookOnly(v)}}/>
 <section className={styles.intro}><div><small>{t("অষ্টম শ্রেণি · বিজ্ঞান","CLASS 8 · SCIENCE")}</small><h1>{t("জীবের বৃদ্ধি ও বংশগতি","Growth and heredity")}</h1><p>{t("একটি কোষ থেকে শুরু। তারপর কী হয়?","One cell. What happens next?")}</p><a className={styles.action} href={bookOnly?"#cell":"#science-film"}>{t("স্ক্রল করে দেখি","Scroll to discover")} <ArrowDown size={18}/></a></div><img src="/mascot/bujhi-cutout-320.webp" alt="Bujhi"/></section>
 {!bookOnly&&<div id="science-film" style={{scrollMarginTop:"calc(var(--nav-height,76px) + 80px)"}}><ScienceFilm bn={bn} chapter={2}/></div>}
 <div ref={feed} id={bookOnly?"cell":undefined}>{bookOnly?Array.from({length:11},(_,i)=><section key={i} data-scene={i} className={styles.scene}><BookPage page={13+i} bn={bn}/></section>):scenes.map((s,i)=><section id={s.id} className={styles.scene} key={s.id} data-scene={i}><div className={styles.caption}><span>{String(i+1).padStart(2,"0")}</span><div><h2>{bn?s.bn:s.en}</h2><p>{bn?s.hookBn:s.hookEn}</p></div></div>
 {s.kind==="division"?<Division bn={bn}/>:s.kind==="growth"?<Growth bn={bn}/>:s.kind==="mitosis"?<Mitosis initial={s.stage||0} bn={bn}/>:s.kind==="meiosis"||s.kind==="zoom"||s.kind==="inherit"?<Embedded kind={s.kind} bn={bn}/>:null}
 {s.pages.map(p=><BookPage key={p} page={p} bn={bn}/>)}{s.kind==="exercise"&&<Challenge bn={bn}/>}
 </section>)}</div>
 <footer className={styles.finish}><img src="/mascot/bujhi-cutout-320.webp" alt=""/><h2>{t("আজ অনেক কিছু বুঝলে!","You discovered a lot today!")}</h2><p>{t("মূল বই ও সিমুলেশন পাশাপাশি দেখে শিখলে।","You explored the textbook and simulations side by side.")}</p><Link className={styles.action} href="/student-dashboard#weekly-study">{t("সাপ্তাহিক খাতায় ফিরি","Back to weekly journal")} <ArrowRight size={18}/></Link><div className={styles.endLinks}><Link href="/learn/class-8/science/chapter-1">{t("আগের অধ্যায়","Previous chapter")}</Link><Link href="/learn/class-8/science/chapter-3">{t("পরের অধ্যায়","Next chapter")}</Link></div></footer>
 </main>
}
