"use client";
import {useStudentSession} from "./components/SiteShell";
import ResponsiveImage from "./components/ResponsiveImage";
import SolarSystemPreview from "./components/SolarSystemPreview";
import CellZoomPreview from "./components/CellZoomPreview";
import BangladeshMapPreview from "./components/BangladeshMapPreview";
import Link from "next/link";
import {useEffect,useState} from "react";
import {ArrowRight,BookOpen,Brain,ChevronDown,FlaskConical,Pause,Play,Power,X} from "lucide-react";
import {openThoughtFacts} from "./data/openThoughtFacts";
import {hiddenQuizQuestions} from "./data/hiddenQuizQuestions";
import styles from "./home.module.css";
import HomeMascot from "./components/HomeMascot";
import CivicEngagementMark from "./components/CivicEngagementMark";


// Deployment refresh: Bangladesh map rotation
let visitorCountRequested=false;
export default function Home(){
 const {session}=useStudentSession();
 const role=session?.profile?.role;

 const[lampOn,setLampOn]=useState(true);
 const[running,setRunning]=useState(true);const[homeDemo,setHomeDemo]=useState<"solar"|"cell"|"map"|null>(null);const[toast,setToast]=useState("");const[quiz,setQuiz]=useState(false);const[quizIndex,setQuizIndex]=useState(0);const[answer,setAnswer]=useState<number|null>(null);const[lastThoughtIndex,setLastThoughtIndex]=useState(-1);const[thoughtLang,setThoughtLang]=useState<"en"|"bn">("en");const[visitorStats,setVisitorStats]=useState<{opens:number;uniqueBrowsers:number}|null>(null);const[visitorUnavailable,setVisitorUnavailable]=useState(false);
 function note(text:string){setToast(text);window.setTimeout(()=>setToast(""),4200)}
 useEffect(()=>{
  const sync=()=>setThoughtLang(document.documentElement.lang==="bn"?"bn":"en");
  sync();
  window.addEventListener("bujhi-language-changed",sync);
  return()=>window.removeEventListener("bujhi-language-changed",sync);
 },[]);
 useEffect(()=>{
  if(visitorCountRequested)return;
  visitorCountRequested=true;
  let cancelled=false;
  fetch("/api/visitors",{method:"POST",credentials:"same-origin",cache:"no-store"})
   .then(async response=>{if(!response.ok)throw new Error("Visitor counter unavailable");const data=await response.json();if(!Number.isSafeInteger(data.opens)||!Number.isSafeInteger(data.uniqueBrowsers))throw new Error("Invalid visitor counter");if(!cancelled)setVisitorStats({opens:data.opens,uniqueBrowsers:data.uniqueBrowsers});})
   .catch(()=>{if(!cancelled)setVisitorUnavailable(true)});
  return()=>{cancelled=true};
 },[]);
 useEffect(()=>{
  const raw=Number(localStorage.getItem("bujhi-home-preview-count")||"0");
  const count=Number.isFinite(raw)&&raw>=0?Math.floor(raw):0;
  const demos:["map","solar","cell"]=["map","solar","cell"];
  const next=demos[count%3];
  setHomeDemo(next);
  localStorage.setItem("bujhi-home-preview-count",String((count+1)%3));
 },[]);
 function openRandomThought(){let next=Math.floor(Math.random()*openThoughtFacts.length);if(openThoughtFacts.length>1&&next===lastThoughtIndex)next=(next+1)%openThoughtFacts.length;setLastThoughtIndex(next);const fact=openThoughtFacts[next];note(thoughtLang==="bn"?fact.bn:fact.en)}
 function openRandomQuiz(){setAnswer(null);setQuizIndex(current=>{let next=Math.floor(Math.random()*hiddenQuizQuestions.length);if(hiddenQuizQuestions.length>1&&next===current)next=(next+1)%hiddenQuizQuestions.length;return next});setQuiz(true)}
 const currentQuiz=hiddenQuizQuestions[quizIndex];
 return <main>

  <section className={styles.stage} data-lamp-on={lampOn} aria-label="Welcome to Bujhi">
   <div className={styles.jamdani} aria-hidden="true"/>
   <div className={styles.ambientShade} aria-hidden="true"/>
   <div className={styles.copy}><p className="eyebrow">Built for the Bangladeshi curriculum</p><h1>Learn it<br/>your way.</h1><div className={styles.actions}>{role==="student"?<><Link href="/my-home">{thoughtLang==="bn"?"আমার হোম":"My Home"} <ArrowRight/></Link><Link href="/student-dashboard">{thoughtLang==="bn"?"আমার পড়ার ডেস্ক":"My Study Desk"} <ArrowRight/></Link></>:role==="teacher"?<Link href="/teacher-dashboard">{thoughtLang==="bn"?"আমার শিক্ষকের ডেস্ক":"My Teacher Desk"} <ArrowRight/></Link>:<><Link href="/register?role=student">{thoughtLang==="bn"?"শিক্ষার্থী হিসেবে যোগ দিন":"Join as a Student"} <ArrowRight/></Link><Link href="/register?role=teacher">{thoughtLang==="bn"?"শিক্ষক হিসেবে যোগ দিন":"Join as a Teacher"} <ArrowRight/></Link></>}</div><div className={styles.extras}><button className={styles.discovery} onClick={openRandomQuiz}>I found something<span aria-hidden="true"/></button><button type="button" className={styles.lampSwitch} role="switch" aria-checked={lampOn} aria-label={thoughtLang==="bn"?"ডেস্কের আলো":"Desk light"} onClick={()=>setLampOn(on=>!on)} data-no-translate><Power aria-hidden="true"/><span>{thoughtLang==="bn"?(lampOn?"আলো চালু":"আলো বন্ধ"):(lampOn?"Light on":"Light off")}</span><i aria-hidden="true"/></button></div></div>
   <div className={styles.deskDecor}><div className={styles.lamp}><button type="button" className={styles.lampButton} aria-label={thoughtLang==="bn"?(lampOn?"ডেস্ক ল্যাম্প বন্ধ করুন":"ডেস্ক ল্যাম্প চালু করুন"):(lampOn?"Turn desk lamp off":"Turn desk lamp on")} onClick={()=>setLampOn(on=>!on)}><img src="/homepage-lamp-reference.webp" width="820" height="1230" alt="" fetchPriority="high" decoding="async"/><svg className={styles.unlitBulb} viewBox="0 0 820 1230" aria-hidden="true"><defs><radialGradient id="home-unlit-shade" cx="45%" cy="40%" r="65%"><stop stopColor="#625345"/><stop offset=".5" stopColor="#3e3127"/><stop offset="1" stopColor="#201a16"/></radialGradient></defs><ellipse cx="632" cy="362" rx="185" ry="43" transform="rotate(-29 632 362)" fill="url(#home-unlit-shade)"/></svg></button></div>
   <HomeMascot bangla={thoughtLang==="bn"}/></div>
   <div className={`notebook-wrap ${styles.preview}`}><div className="paper back-one"/><div className="paper back-two"/><article className="notebook"><span className={styles.paperclip} aria-hidden="true"/><span className={styles.binderclip} aria-hidden="true"><i/><b/><em/></span><div className="rings" aria-hidden="true">{Array.from({length:8}).map((_,i)=><i key={i}/>)}</div><h2>A peek inside Bujhi?</h2>
    {homeDemo==="map"
     ?<div className="lesson home-map-lesson"><BangladeshMapPreview compact/></div>
     :<div className="lesson"><div className="lesson-copy">
       <p>{homeDemo==="cell"?(thoughtLang==="bn"?"জীববিজ্ঞান":"Biology"):(homeDemo==="solar"?(thoughtLang==="bn"?"অন্বেষণ · মহাবিশ্ব":"Explore · Universe"):(thoughtLang==="bn"?"ইন্টারঅ্যাকটিভ বিজ্ঞান":"Interactive science"))}</p>
       <h3>{homeDemo==="cell"?("DNA"):(homeDemo==="solar"?(thoughtLang==="bn"?"সৌরজগৎ":"The Solar System"):(thoughtLang==="bn"?"লোড হচ্ছে":"Loading"))}</h3>
       <span>{homeDemo==="cell"?(thoughtLang==="bn"?"ঘুরিয়ে দেখুন।":"Drag to explore."):(homeDemo==="solar"?(thoughtLang==="bn"?"গ্রহগুলোকে সূর্যের চারদিকে ঘুরতে দেখুন।":"Watch the planets orbit the Sun."):(thoughtLang==="bn"?"প্রিভিউ প্রস্তুত হচ্ছে…":"Preparing your preview…"))}</span>
      </div>
      {homeDemo==="cell"?<CellZoomPreview running={running} onFact={note}/>:homeDemo==="solar"?<SolarSystemPreview running={running} onFact={note}/>:<div className="science-preview-loading" aria-hidden="true"/>}</div>}
    {homeDemo!=="cell"&&<footer className="book-footer">{homeDemo==="solar"?<button onClick={()=>setRunning(!running)}>{running?<Pause/>:<Play/>}{running?"Pause orbit":"Play orbit"}</button>:homeDemo==="map"?<Link href="/explore/bangladesh">{thoughtLang==="bn"?"পুরো মানচিত্র খুলুন":"Open full map"} <ArrowRight/></Link>:<span/>}<span>{homeDemo==="solar"?"Tap a planet for a fact":homeDemo==="map"?(thoughtLang==="bn"?"জানতে একটি বিভাগে চাপ দিন":"Tap a division to explore"):"Loading preview…"}</span></footer>}
   </article></div>
  </section>
  <section className="touch-strip"><button onClick={openRandomThought} title="Open one of 1,000 learning facts"><BookOpen/><span>Open a thought</span></button><button onClick={openRandomQuiz}><Brain/><span>Try a hidden quiz</span></button><button onClick={openRandomThought} title="Find one of 1,000 tiny facts"><span>Find a tiny fact</span></button><button onClick={()=>{location.href=role==="student"?"/student-dashboard":role==="teacher"?"/teacher-dashboard":"/login?role=student"}}><FlaskConical/><span>Open your learning desk</span></button></section>
  <LearningExperiment bangla={thoughtLang==="bn"}/>
  <footer className="site-footer"><div className="bujhi-brand-lockup"><Link className="brand" href="/"><ResponsiveImage sizes="38px" src="/optimized/bujhi-icon-96.webp" alt=""/>Bujhi</Link><CivicEngagementMark/></div><p>Built around the way students actually learn.</p><nav className="site-socials" aria-label="Bujhi social media"><a href="https://www.facebook.com/profile.php?id=61595613561444" target="_blank" rel="noopener noreferrer">Facebook</a><a href="https://www.instagram.com/projectbujhi/" target="_blank" rel="noopener noreferrer">Instagram</a></nav><div className={styles.footerMeta}><span className={styles.visitorStats} role="status" aria-live="polite" title={thoughtLang==="bn"?"গণনা শুরু হওয়ার পর থেকে পেজ খোলা ও একই ব্রাউজারের আনুমানিক ইউনিক সংখ্যা।":"Counts start from this counter launch. Unique means a browser keeping the same first-party cookie."}>{visitorStats?(thoughtLang==="bn"?`পেজ খোলা: ${visitorStats.opens.toLocaleString("bn-BD")} · ইউনিক ব্রাউজার: ${visitorStats.uniqueBrowsers.toLocaleString("bn-BD")}`:`Page opens: ${visitorStats.opens.toLocaleString()} · Unique browsers: ${visitorStats.uniqueBrowsers.toLocaleString()}`):(visitorUnavailable?(thoughtLang==="bn"?"ভিজিটর পরিসংখ্যান পাওয়া যাচ্ছে না":"Visitor stats unavailable"):(thoughtLang==="bn"?"ভিজিটর পরিসংখ্যান দেখা হচ্ছে…":"Checking visitor statistics…"))}</span><span>© 2026 Bujhi?</span></div></footer>
  {quiz&&<div className="modal" onMouseDown={e=>{if(e.target===e.currentTarget){setQuiz(false);setAnswer(null)}}}><section data-no-translate><button className="close" onClick={()=>{setQuiz(false);setAnswer(null)}}><X/></button><div className="quiz-meta"><p className="eyebrow">{thoughtLang==="bn"?"গোপন ডেস্ক কুইজ":"Hidden desk quiz"}</p><span>{thoughtLang==="bn"?currentQuiz.categoryBn:currentQuiz.categoryEn} · {String(quizIndex+1).padStart(4,"0")} / 1000</span></div><h2>{thoughtLang==="bn"?currentQuiz.questionBn:currentQuiz.questionEn}</h2>{(thoughtLang==="bn"?currentQuiz.optionsBn:currentQuiz.optionsEn).map((item,i)=><button disabled={answer!==null} className={`quiz-option ${answer!==null?(i===currentQuiz.correct?"correct":answer===i?"wrong":""):""}`} key={`${quizIndex}-${i}`} onClick={()=>setAnswer(i)}>{item}</button>)}{answer!==null&&<div className={`result ${answer===currentQuiz.correct?"result-correct":"result-wrong"}`}><strong>{answer===currentQuiz.correct?(thoughtLang==="bn"?"ঠিক!":"Correct!"):(thoughtLang==="bn"?"আরেকটু ভাবি।":"Not quite.")}</strong><p>{thoughtLang==="bn"?currentQuiz.explanationBn:currentQuiz.explanationEn}</p></div>}<button className="quiz-next" onClick={openRandomQuiz}>{thoughtLang==="bn"?"আরেকটি কুইজ":"Another quiz"} <ArrowRight/></button></section></div>}
  {toast&&<div className="toast">{toast}</div>}
 </main>
}

function LearningExperiment({bangla}:{bangla:boolean}){
 const [height,setHeight]=useState(50);
 const [prediction,setPrediction]=useState<"longer"|"shorter"|null>(null);
 const lightY=100-height*.55;
 const shadowEnd=200+80*67/(133-lightY);
 const t=(bn:string,en:string)=>bangla?bn:en;
 return <section className="learning-experiment" aria-labelledby="learning-experiment-title" data-no-translate>
  <div className="experiment-heading">
   <span>{t("বইয়ের বাইরের পাতা","Beyond the textbook")}</span>
   <h2 id="learning-experiment-title">{t("একটু নেড়েচেড়ে দেখি?","What happens if…?")}</h2>
  </div>
  <div className="experiment-spread">
   <div className="experiment-figure">
    <div className="figure-label"><span>{t("আজকের ছোট্ট পরীক্ষা","A little experiment")}</span><span>{t("আলো ও ছায়া","Light & shadow")}</span></div>
    <svg className="shadow-diagram" viewBox="0 0 390 236" role="img" aria-label={t("আলোর উচ্চতা বদলালে ছায়ার দৈর্ঘ্য বদলায়","The shadow changes length as the light source moves")}>
     <defs>
      <pattern id="experiment-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#b3a18b" strokeWidth=".5" opacity=".36"/></pattern>
      <radialGradient id="experiment-glow"><stop stopColor="#ffdb87" stopOpacity=".8"/><stop offset="1" stopColor="#ffdb87" stopOpacity="0"/></radialGradient>
     </defs>
     <rect width="390" height="236" fill="#f9f1e1"/>
     <rect width="390" height="236" fill="url(#experiment-grid)"/>
     <path d="M120 28V200" stroke="#a99a84" strokeDasharray="3 5" fill="none"/>
     <path d={`M120 ${lightY}L${shadowEnd} 200H200Z`} fill="#edbd59" opacity=".26"/>
     <path d={`M120 ${lightY}L${shadowEnd} 200`} stroke="#b26a20" strokeWidth="1.5" strokeDasharray="5 4" fill="none"/>
     <path d={`M120 ${lightY}L200 200`} stroke="#b26a20" strokeWidth="1" opacity=".65"/>
     <circle cx="120" cy={lightY} r="34" fill="url(#experiment-glow)"/>
     <circle cx="120" cy={lightY} r="8" fill="#ffcb51" stroke="#ad681e" strokeWidth="1.5"/>
     <path d="M22 200H368" stroke="#756657" strokeWidth="1.5"/>
     <path d={`M200 200H${shadowEnd}`} stroke="#6b3126" strokeWidth="8" strokeLinecap="round"/>
     <path d="M200 197V145" stroke="#a4291b" strokeWidth="10" strokeLinecap="round"/>
     <path d="M195 145L200 133L205 145Z" fill="#c39c66"/><path d="M198 138L200 133L202 138Z" fill="#382b23"/>
     <path d={`M200 214v7m0-3H${shadowEnd}m0-4v7`} stroke="#8f3227" strokeWidth="1" fill="none"/>
     <text x={(200+shadowEnd)/2} y="233" textAnchor="middle" fill="#7c3228" fontSize="10" fontFamily="inherit">{t("ছায়া","Shadow")}</text>
     <text x="120" y="17" textAnchor="middle" fill="#6f5540" fontSize="11" fontFamily="inherit">{t("আলোর উৎস","Light source")}</text>
    </svg>
    <div className="experiment-control">
     <label htmlFor="experiment-light">{t("আলোটা ওপরে-নিচে সরাও","Move the light up and down")}</label>
     <input id="experiment-light" type="range" min="0" max="100" value={height} onChange={e=>setHeight(Number(e.target.value))} aria-valuetext={t(`আলোর উচ্চতা ${height.toLocaleString("bn-BD")} শতাংশ`,`Light height ${height} percent`)}/>
     <div className="range-labels"><span>{t("নিচে","Lower")}</span><span>{t("ওপরে","Higher")}</span></div>
    </div>
   </div>
   <div className="experiment-notes">
    <div className="mascot-note"><img src="/mascot/bujhi-pointer-320.webp" alt="" width="320" height="390" loading="lazy"/><p>{t("বলো তো, আলোটা নিচে নামালে ছায়া কী হবে?","Can you guess what happens to the shadow when the light moves lower?")}</p></div>
    <div className="prediction" role="group" aria-label={t("তোমার অনুমান","Your prediction")}>
     <button type="button" aria-pressed={prediction==="longer"} onClick={()=>setPrediction("longer")}>{t("লম্বা হবে","It gets longer")}</button>
     <button type="button" aria-pressed={prediction==="shorter"} onClick={()=>setPrediction("shorter")}>{t("ছোট হবে","It gets shorter")}</button>
    </div>
    <p className="experiment-feedback" aria-live="polite">{prediction===null?"":prediction==="longer"?t("ঠিক ধরেছ! আলো নিচে নামলে ছায়া লম্বা হয়।","Exactly! Lowering the light makes the shadow longer."):t("আবার দেখো—আলো নিচে নামিয়ে ছায়ার দৈর্ঘ্য খেয়াল করো।","Try again—lower the light and watch the length of the shadow.")}</p>
    <details className="margin-note"><summary><span>{t("এমন হয় কেন?","Why does that happen?")}</span><ChevronDown size={22} aria-hidden="true"/></summary><p>{t("আলো সরলরেখায় চলে। আলোর উৎস নিচে নামলে পেন্সিলের মাথা ছুঁয়ে যাওয়া আলোকরশ্মি মাটিতে আরও দূরে পৌঁছায়। তাই ছায়া লম্বা হয়।","Light travels in straight lines. As the source moves lower, the ray passing the pencil’s tip reaches farther along the ground. The shadow grows longer.")}</p></details>
   </div>
  </div>
  <div className="experiment-end"><Link href="/about">{t("কেন বুঝি?","Why Bujhi?")} <ArrowRight size={18}/></Link></div>
  <style jsx>{`
   .learning-experiment{max-width:1180px;margin:auto;padding:clamp(68px,8vw,110px) max(20px,3vw);color:var(--ink)}
   .experiment-heading{display:grid;grid-template-columns:1fr;gap:0;margin-bottom:30px}
   .experiment-heading>span{grid-column:1/-1;color:var(--red);font-size:.79rem;font-weight:700;letter-spacing:.06em}
   .experiment-heading h2{font:600 clamp(2.2rem,4.8vw,4.5rem)/1.12 "Fraunces","Bujhi Bangla",serif;letter-spacing:-.035em;margin:12px 0 0}
   .experiment-spread{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.85fr);border:1px solid #c9b8a2;background:#fff9ed;color:#30241c;box-shadow:4px 5px 0 #d2bda53b;position:relative}
   .experiment-figure{min-width:0;padding:clamp(16px,3vw,32px);border-right:1px solid #cfbba2}
   .figure-label{display:flex;flex-wrap:wrap;justify-content:space-between;gap:5px 12px;font-size:.78rem;color:#765c49;font-weight:700;margin-bottom:12px}
   .figure-label span:first-child{color:#9b2018}
   .shadow-diagram{display:block;width:100%;height:auto;border:1px solid #ddc9ac}
   .experiment-control{padding:18px 3px 2px}
   .experiment-control label{display:block;font-weight:700;font-size:.95rem}
   .experiment-control input{display:block;width:100%;height:32px;accent-color:#990000;cursor:ew-resize;margin:8px 0 0}
   .range-labels{display:flex;justify-content:space-between;color:#775f4d;font-size:.78rem}
   .experiment-notes{min-width:0;padding:clamp(20px,3.5vw,40px);background:repeating-linear-gradient(0deg,transparent 0 31px,#d7c4a722 32px),#f6e9d4}
   .mascot-note{display:grid;grid-template-columns:72px minmax(0,1fr);align-items:center;gap:10px;margin-bottom:18px}
   .mascot-note img{width:72px;height:auto;object-fit:contain}
   .mascot-note p{font:600 clamp(1.1rem,1.65vw,1.45rem)/1.5 "Fraunces","Bujhi Bangla",serif;margin:0;color:#87261f}
   .prediction{display:flex;flex-wrap:wrap;gap:8px}
   .prediction button{padding:10px 13px;min-height:44px;border:1px solid #9f5a46;background:#fff9ed;color:#79231a;font-weight:700;text-align:left;border-radius:2px}
   .prediction button:hover,.prediction button[aria-pressed=true]{background:#91251d;color:#fff9ed;border-color:#91251d}
   .prediction button:focus-visible,.experiment-control input:focus-visible{outline:2px solid #91251d;outline-offset:3px}
   .experiment-feedback{font-size:.91rem;line-height:1.65;margin:12px 0 0;color:#604a3c}.experiment-feedback:empty{margin:0}
   .margin-note{border-top:1px solid #b89b7e;margin-top:20px;padding-top:10px}
   .margin-note summary{display:flex;justify-content:space-between;align-items:center;gap:12px;cursor:pointer;list-style:none;min-height:44px;padding:6px 0;font:600 1.3rem/1.4 "Fraunces","Bujhi Bangla",serif;color:#86251d}.margin-note summary::-webkit-details-marker{display:none}.margin-note summary svg{flex:none;transition:transform .2s ease}.margin-note[open] summary svg{transform:rotate(180deg)}.margin-note summary:focus-visible{outline:2px solid #91251d;outline-offset:3px}.margin-note[open] p{padding-top:8px}@media(prefers-reduced-motion:reduce){.margin-note summary svg{transition:none}}
   .margin-note p{font-size:.95rem;line-height:1.8;margin:0;color:#48382c}
   .experiment-end{display:flex;justify-content:flex-end;align-items:center;margin-top:20px}
   .experiment-end :global(a){display:inline-flex;align-items:center;gap:7px;color:var(--red);font-weight:700;border-bottom:1px solid currentColor;padding:5px 0}
   @media(max-width:760px){.experiment-heading{grid-template-columns:1fr;gap:8px}.experiment-spread{grid-template-columns:1fr}.experiment-figure{border-right:0;border-bottom:1px solid #cfbba2}.experiment-feedback{min-height:0}.mascot-note{grid-template-columns:56px minmax(0,1fr)}.mascot-note img{width:56px}}
  `}</style>
 </section>
}
