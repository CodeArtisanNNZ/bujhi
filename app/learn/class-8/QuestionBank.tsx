"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {ArrowLeft,ArrowUpRight,FileText,NotebookPen,Search} from "lucide-react";
import type {StudyBook} from "../../data/class8StudyBooks";
import {class8Boards,class8QuestionResources,examLabels,questionSubject,resourceLabels} from "../../data/class8QuestionBank";
import {bookLanguage} from "../../i18n";
import {useLanguage} from "../../components/useLanguage";
import styles from "./QuestionBank.module.css";
const years=[2026,2025,2019,2018,2017,2016,2015,2014,2013,2012,2011,2010];
export default function QuestionBank({book,embedded=false,initialChapter=1}:{book:StudyBook;embedded?:boolean;initialChapter?:number}){
 const en=bookLanguage(book.id,useLanguage())==="en";
 const ui=(bn:string,english:string)=>en?english:bn;
 const n=(num:number)=>num.toLocaleString(en?"en":"bn-BD",{useGrouping:false});
 const [year,setYear]=useState("all"),[exam,setExam]=useState("all"),[board,setBoard]=useState("all"),[kind,setKind]=useState("all"),[query,setQuery]=useState("");
 const [chapter,setChapter]=useState(String(initialChapter));
 const subject=questionSubject(book.id);
 const resources=useMemo(()=>class8QuestionResources.filter(r=>r.subject===subject),[subject]);
 const matches=useMemo(()=>resources.filter(r=>(year==="all"||String(r.year)===year)&&(exam==="all"||r.exam===exam)&&(board==="all"||r.board===board)&&(kind==="all"||r.kind===kind)&&(!query.trim()||[r.title,r.source,r.board,r.note,String(r.year),r.year.toLocaleString("bn-BD",{useGrouping:false})].some(s=>s.toLowerCase().includes(query.trim().toLowerCase())))).sort((a,b)=>b.year-a.year||a.board.localeCompare(b.board,"bn")),[resources,year,exam,board,kind,query]);
 const grouped=Array.from(new Set(matches.map(r=>r.year)));
 const reset=()=>{setYear("all");setExam("all");setBoard("all");setKind("all");setQuery("");};
 const Wrapper=embedded?"div":"main";
 return <Wrapper className={embedded?styles.embedded:styles.page} lang={en?"en":"bn"}><div className={styles.container}>
  {!embedded&&<><Link href={`/learn/class-8/${book.id}`} className={styles.back}><ArrowLeft size={18}/>{ui("বইটিতে ফিরি","Back to book")}</Link>
  <header className={styles.hero}><p>{ui("অষ্টম শ্রেণি","Class 8")} · {en?book.englishTitle:book.title}</p><h1>{ui("প্রশ্ন ব্যাংক","Question bank")}</h1><p>{ui("সাল ও বোর্ড অনুযায়ী বিগত পরীক্ষার প্রকাশিত প্রশ্নপত্র, নমুনা ও সমাধানের উৎস।","Past papers, sample materials and solution sources organised by year and board.")}</p></header></>}
  {embedded&&<div className={styles.chapterQuick}><Link href={`/learn/class-8/${book.id}/chapter-${initialChapter}/practice`}><NotebookPen size={20}/>{ui("এই অধ্যায়ের MCQ ও লিখিত অনুশীলন","Practise this chapter")}</Link><Link href={`/learn/class-8/${book.id}/question-bank`}><FileText size={20}/>{ui("সম্পূর্ণ প্রশ্ন ব্যাংক","Full question bank")}</Link><span>{ui("নিচের উৎসগুলো বিষয়ভিত্তিক; অধ্যায় ১-এর আলাদা বিগত প্রশ্ন হিসেবে যাচাই করা হয়নি।","Sources below are subject-wide, not verified as Chapter 1-specific papers.")}</span></div>}
  <section className={styles.filters} aria-label={ui("প্রশ্ন খুঁজি","Filter resources")}>
   <label>{ui("সাল","Year")}<select value={year} onChange={e=>setYear(e.target.value)}><option value="all">{ui("সব সাল","All years")}</option>{years.map(y=><option key={y} value={y}>{n(y)}</option>)}</select></label>
   <label>{ui("পরীক্ষা","Exam")}<select value={exam} onChange={e=>setExam(e.target.value)}><option value="all">{ui("সব পরীক্ষা","All exams")}</option><option value="jsc">{ui(examLabels.jsc,"JSC")}</option><option value="scholarship">{ui(examLabels.scholarship,"Junior scholarship")}</option></select></label>
   <label>{ui("বোর্ড","Board")}<select value={board} onChange={e=>setBoard(e.target.value)}><option value="all">{ui("সব বোর্ড","All boards")}</option>{class8Boards.map(b=><option key={b} value={b}>{b}</option>)}</select></label>
   <label>{ui("ধরন","Type")}<select value={kind} onChange={e=>setKind(e.target.value)}><option value="all">{ui("সব ধরনের উৎস","All resource types")}</option>{Object.entries(resourceLabels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
   <label className={styles.search}><span><Search size={15}/>{ui("খুঁজি","Search")}</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={ui("বোর্ড, সাল বা প্রকাশক","Board, year or publisher")}/></label>
   <button type="button" className={styles.reset} onClick={reset}>{ui("ফিল্টার মুছি","Clear filters")}</button>
  </section>
  <div className={styles.resultHead} aria-live="polite"><strong>{n(matches.length)} {ui("টি উৎস পাওয়া গেছে","resources found")}</strong><span>{ui("সংগ্রহ আরও সম্পূর্ণ করা হচ্ছে","Archive is not exhaustive")}</span></div>
  {grouped.length===0&&<div className={styles.empty}><FileText size={27}/><h2>{ui("এই নির্বাচনে প্রশ্নপত্র পাওয়া যায়নি","No resources match this selection")}</h2><p>{ui("যাচাইযোগ্য উৎস যোগ হলে এখানে দেখা যাবে। অনুশীলনের প্রশ্নকে বিগত পরীক্ষার প্রশ্ন বলা হয় না।","Verified sources will appear here as they are added. Practice questions are not presented as past exam papers.")}</p><button type="button" onClick={reset}>{ui("সব উৎস দেখি","View all resources")}</button></div>}
  {grouped.map(y=><section className={styles.year} key={y}><h2>{n(y)}</h2><div className={styles.list}>{matches.filter(r=>r.year===y).map(r=><article className={styles.paper} key={r.id}><div className={styles.paperIcon}><FileText size={21}/></div><div className={styles.paperText}><div className={styles.meta}>{examLabels[r.exam]} · {r.board}</div><h3>{r.title}</h3><p>{r.note}</p><small>{resourceLabels[r.kind]} · {r.source}</small></div><a className={styles.open} href={r.url} target="_blank" rel="noopener noreferrer">{ui("উৎস খোলো","Open source")} <ArrowUpRight size={16}/></a></article>)}</div></section>)}
  {!embedded&&<aside className={styles.practice}><NotebookPen size={25}/><div><h2>{ui("অধ্যায়ভিত্তিক অনুশীলন","Chapter practice")}</h2><p>{ui("এগুলো বুঝি-এর নিজস্ব MCQ ও লিখিত অনুশীলনী, বিগত পরীক্ষার প্রশ্ন নয়।","Bujhi's original MCQs and written practice, separate from past papers.")}</p><div className={styles.practiceControls}><label>{ui("পাঠ বেছে নাও","Choose a chapter")}<select value={chapter} onChange={e=>setChapter(e.target.value)}>{book.entries.map(c=><option key={c.number} value={c.number}>{c.title}</option>)}</select></label><Link href={`/learn/class-8/${book.id}/chapter-${chapter}/practice`}>{ui("অনুশীলন করি","Practise")}</Link></div></div></aside>}
  <p className={styles.disclaimer}>{ui("বাইরের উৎসের পাঠ ও উত্তর প্রকাশকের। পুরোনো প্রশ্নে বর্তমান পাঠ্যসূচির বাইরে কিছু বিষয় থাকতে পারে; এই সংগ্রহ সব বোর্ড ও সালের পূর্ণাঙ্গ তালিকা নয়।","External materials belong to their respective publishers. Older papers may not align with the current curriculum; this is not a complete all-board, all-year archive.")}</p>
 </div></Wrapper>;
}
