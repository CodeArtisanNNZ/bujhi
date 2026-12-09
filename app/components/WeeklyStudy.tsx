
"use client";
import {useEffect,useState,useRef} from "react";
import {Flame,ChevronLeft,ChevronRight,Check} from "lucide-react";
import {studentBookCatalog} from "../data/nctbBooks";
import {addDays,streak,distance,questionFor,type StudyState,type Config} from "../lib/weekly-study";
import {useLanguage} from "./useLanguage";
import styles from "./weekly-study.module.css";

export default function WeeklyStudy(){
 const bn=useLanguage()==="bn",tr=(en:string,b:string)=>bn?b:en;
 const [state,setState]=useState<StudyState|null>(null),[today,setToday]=useState(""),[error,setError]=useState(""),[busy,setBusy]=useState(false),[edit,setEdit]=useState<Config|null>(null),[revealed,setRevealed]=useState<Record<string,boolean>>({}),[answers,setAnswers]=useState<Record<string,string>>({});
 const inFlight=useRef(false);
 const [selectedDay,setSelectedDay]=useState<number|null>(null);
 async function request(action?:Record<string,unknown>){
  if(inFlight.current)return;inFlight.current=true;setBusy(true);setError("");
  try{
   const r=await fetch("/api/study-plan",action?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(action)}:{cache:"no-store"});
   const data=await r.json();if(!r.ok)throw Error(data.error||"Could not load study plan");
   setState(data.state);setToday(data.today);if(action?.type==="settings")setEdit(null);
  }catch(e){setError(e instanceof Error?e.message:"Could not load study plan")}finally{setBusy(false);inFlight.current=false}
 }
 useEffect(()=>{void request();const refresh=()=>{if(document.visibilityState==="visible")void request()};document.addEventListener("visibilitychange",refresh);window.addEventListener("bujhi-profile-updated",refresh);const interval=window.setInterval(refresh,60000);return()=>{document.removeEventListener("visibilitychange",refresh);window.removeEventListener("bujhi-profile-updated",refresh);clearInterval(interval)}},[]);
 useEffect(()=>{setAnswers({});setRevealed({})},[state?.week.start]);
 if(!state)return <section className={styles.sheet}><h2>{tr("Your weekly study journal","সাপ্তাহিক পড়ার খাতা")}</h2><p role="status">{error||tr("Preparing your personalized plan…","তোমার পড়ার পরিকল্পনা তৈরি হচ্ছে…")}</p>{error&&<button onClick={()=>void request()} disabled={busy}>Retry / আবার চেষ্টা</button>}</section>;
 const {week,config,grade}=state, books=studentBookCatalog[grade],day=distance(week.start,today),marks=Object.values(week.marks),score=marks.filter(Boolean).length;
 const activeDay=selectedDay??Math.min(6,Math.max(0,day));
 const dateLabel=(d:string)=>new Date(d+"T00:00:00Z").toLocaleDateString(bn?"bn-BD":"en-GB",{day:"numeric",month:"short",timeZone:"UTC"});
 const bookName=(id:string)=>{const b=books.find(x=>x.id===id);return bn?b?.title:b?.englishTitle};
 return <section id="weekly-study" className={styles.sheet} aria-label="Weekly study plan">
  <header className={styles.header}><div><small>BUJHI / NCTB 2026 · {grade}</small><h2>{tr("My weekly study journal","আমার সাপ্তাহিক পড়ার খাতা")}</h2><p>{dateLabel(week.start)} – {dateLabel(addDays(week.start,6))}</p></div><div className={styles.streak}><b><Flame aria-hidden="true" size={29} fill="currentColor"/> {streak(state.days,today)}</b><span>{tr("Day streak","দিনের ধারাবাহিকতা")}</span></div></header>
  <div className={styles.companion}><img src="/mascot/bujhi-320.webp" alt="Bujhi"/><div><strong>{week.done.length===week.tasks.length?tr("You finished the trail!","পড়ার পথ শেষ!"):tr("Let’s discover something today.","আজ নতুন কিছু বুঝে নিই!")}</strong><p>{week.done.length===0?tr("One small step is enough to begin.","শুরু করতে একটি ছোট পদক্ষেপই যথেষ্ট।"):tr("You’ve completed ","তুমি শেষ করেছ ")+week.done.length+"/"+week.tasks.length+tr(" lessons. Keep going!","টি পাঠ। চলো এগোই!")}</p></div></div>
  <progress max={Math.max(1,week.tasks.length)} value={week.done.length} aria-label="Weekly completion"/>
  <div className={styles.controls}><span>{week.done.length}/{week.tasks.length} {tr("complete","শেষ")} · {state.review.length} {tr("to revisit","আবার পড়তে হবে")}</span><button onClick={()=>setEdit(edit?null:{...config,scope:{...config.scope}})}>{tr("Plan settings","পরিকল্পনা সেটিংস")}</button></div>
  {error&&<p role="alert">{error}</p>}
  {edit&&<form className={styles.settings} onSubmit={e=>{e.preventDefault();void request({type:"settings",config:edit})}}>
   <p>{tr("Select only the books assigned by your school, including your elective and religion book. For Class 8 enter chapter numbers (e.g. 1-3,5); leave blank for all. Other grades: enter the school's chapter or page range.","স্কুলের নির্ধারিত বইগুলো বেছে নাও। অষ্টম শ্রেণির অধ্যায় নম্বর (যেমন 1-3,5) লেখো; সব হলে খালি রাখো। অন্য শ্রেণির অধ্যায় বা পৃষ্ঠা লেখো।")}</p>
   <div className={styles.dates}><label>{tr("Midterm","অর্ধবার্ষিক")}<input type="date" value={edit.midterm} onChange={e=>setEdit({...edit,midterm:e.target.value})}/></label><label>{tr("Final","বার্ষিক")}<input type="date" value={edit.final} onChange={e=>setEdit({...edit,final:e.target.value})}/></label></div>
   {books.map(b=><div className={styles.choice} key={b.id}><label><input type="checkbox" checked={edit.books.includes(b.id)} onChange={e=>setEdit({...edit,books:e.target.checked?[...edit.books,b.id]:edit.books.filter(id=>id!==b.id)})}/>{bn?b.title:b.englishTitle}</label>{edit.books.includes(b.id)&&<input aria-label={"Syllabus: "+b.englishTitle} placeholder={grade==="8"?"1-3,5":"Chapter / pages"} maxLength={100} value={edit.scope[b.id]||""} onChange={e=>setEdit({...edit,scope:{...edit.scope,[b.id]:e.target.value}})}/>}</div>)}
   <button disabled={busy||!edit.books.length} type="submit">{tr("Save and update plan","পরিকল্পনা বদলাও")}</button>
  </form>}
  <p className={styles.notice} hidden={!edit}>{grade==="8"?tr("Chapter-level plan from BUJHI’s NCTB 2026 library. Select your school’s exact exam chapters above.","NCTB ২০২৬ বইভিত্তিক অধ্যায় পরিকল্পনা। স্কুলের পরীক্ষার অধ্যায়গুলো নির্ধারণ করো।"):tr("Textbook-based mode: verified chapter guides are not available for this grade yet. Set your school’s chapter/page ranges and use the linked books.","এই শ্রেণির যাচাইকৃত অধ্যায় গাইড এখনও নেই। স্কুলের অধ্যায়/পৃষ্ঠা নির্ধারণ করে বই থেকে পড়ো।")}</p>
  <div className={styles.trail} aria-label="Choose a study day">{Array.from({length:7},(_,i)=><button key={i} type="button" aria-pressed={activeDay===i} data-active={activeDay===i} data-complete={i<6&&week.tasks.some(t=>t.day===i)&&week.tasks.filter(t=>t.day===i).every(t=>week.done.includes(t.id))} onClick={()=>setSelectedDay(i)}><span>{i===6?tr("Quiz","কুইজ"):i+1}</span><small>{dateLabel(addDays(week.start,i))}</small></button>)}</div>
  <div className={styles.days}>{Array.from({length:6},(_,i)=>i).filter(i=>i===activeDay).map(i=><article key={i} className={styles.day} data-today={day===i}><div><small>{tr("DAY","দিন")} {i+1}</small><strong>{dateLabel(addDays(week.start,i))}</strong></div><div>{week.tasks.filter(t=>t.day===i).map(t=><div key={t.id} className={styles.task}><div><small>{bookName(t.book)}{t.revision?" · "+tr("Review","পুনরাবৃত্তি"):""}</small><a href={t.href} target="_blank" rel="noreferrer">{t.title}</a></div><button disabled={busy||week.done.includes(t.id)||day<i} onClick={()=>void request({type:"complete",id:t.id})}>{week.done.includes(t.id)?"✓":tr("Done","শেষ")}</button></div>)}{!week.tasks.some(t=>t.day===i)&&<p>{tr("Catch up or rest","বাকি পড়া শেষ করো অথবা বিশ্রাম")}</p>}</div></article>)}</div>
  <article className={styles.review} hidden={activeDay!==6}><h3>{tr("Day 7 · Weekly knowledge check","৭ম দিন · সাপ্তাহিক যাচাই")}</h3><p>{tr("Write an answer first, reveal the reference, then mark your own understanding. These are practice self-checks, not official grades.","আগে উত্তর লেখো, পরে নমুনা উত্তর দেখে নিজের বোঝাপড়া যাচাই করো। এটি অনুশীলন, স্কুলের নম্বর নয়।")}</p>
   {day<6?<p>{tr("Opens on","শুরু হবে")} {dateLabel(addDays(week.start,6))}</p>:week.tasks.filter(t=>week.done.includes(t.id)).map(t=>{const q=questionFor(t);return <div className={styles.question} key={week.start+t.id}><small>{bookName(t.book)} · {t.title}</small><p>{q.prompt}</p>{t.id in week.marks?<strong>{week.marks[t.id]?tr("Understood","বুঝেছি"):tr("Needs revision","আবার পড়তে হবে")}</strong>:<><textarea aria-label="Your practice answer" value={answers[t.id]||""} maxLength={2000} onChange={e=>setAnswers({...answers,[t.id]:e.target.value})}/><button disabled={!answers[t.id]?.trim()} onClick={()=>setRevealed({...revealed,[t.id]:true})}>{tr("Reveal reference","উত্তর দেখো")}</button>{revealed[t.id]&&<><p>{q.answer}</p>{q.activity&&<p>{q.activity}</p>}<div className={styles.controls}><button disabled={busy} onClick={()=>void request({type:"assess",id:t.id,correct:true})}>{tr("I understood","বুঝেছি")}</button><button disabled={busy} onClick={()=>void request({type:"assess",id:t.id,correct:false})}>{tr("Need revision","আবার পড়ব")}</button></div></>}</>}</div>})}
   {day>=6&&!week.done.length&&<p>{tr("Complete a lesson first.","আগে একটি পাঠ শেষ করো।")}</p>}
   {marks.length>0&&<p>{tr("Self-check result","যাচাইয়ের ফল")}: {score}/{marks.length} · {tr("Weak topics return next week.","দুর্বল বিষয় পরের সপ্তাহে ফিরে আসবে।")}</p>}
  </article>
  <div className={styles.pager}><button type="button" disabled={activeDay===0} onClick={()=>setSelectedDay(activeDay-1)}><ChevronLeft size={18}/>{tr("Previous","আগের দিন")}</button><button type="button" disabled={activeDay===6} onClick={()=>setSelectedDay(activeDay+1)}>{tr("Next","পরের দিন")}<ChevronRight size={18}/></button></div>
  {state.history.length>0&&<details><summary>{tr("Previous weekly results","আগের সপ্তাহের ফল")}</summary>{state.history.map(h=><p key={h.start}>{dateLabel(h.start)}: {h.total?h.correct+"/"+h.total:tr("Not assessed","যাচাই হয়নি")}</p>)}</details>}
  <a className={styles.source} href="https://nctb.gov.bd/pages/static-pages/695b98afc4774958d7b7044c" target="_blank" rel="noreferrer">{tr("Official NCTB textbook reference","এনসিটিবি মূল বইয়ের তালিকা")}</a>
 </section>
}
