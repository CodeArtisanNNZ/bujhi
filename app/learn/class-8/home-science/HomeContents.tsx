"use client";
import {TeachingStylesIntro} from "../teaching/TeachingModes";
import Link from "next/link";
import {ArrowRight,House,HeartHandshake,Utensils,Scissors} from "lucide-react";
import {useLanguage} from "../../../components/useLanguage";
import {localizeBook} from "../../../i18n";
import type {StudyBook} from "../../../data/class8StudyBooks";
import s from "./home.module.css";

const units=[
  ["গৃহ ব্যবস্থাপনা ও গৃহসম্পদ","Household management and resources"],
  ["শিশুবিকাশ ও ব্যক্তিগত নিরাপত্তা","Child development and personal safety"],
  ["খাদ্য ও পুষ্টি ব্যবস্থাপনা","Food and nutrition"],
  ["পোশাক-পরিচ্ছদ ও বস্ত্র","Clothing and textiles"]
];
const icons=[House,HeartHandshake,Utensils,Scissors];

export default function HomeContents({book}:{book:StudyBook}){
 const lang=useLanguage(),bn=lang==="bn",localized=localizeBook(book,lang);
 const parts=[...new Set(book.entries.map(e=>e.part))];
 const number=(n:number)=>n.toLocaleString(bn?"bn-BD":"en");
 return <main className={s.page} lang={lang}><div className={s.wrap}>
 <Link href="/learn/class-8">← {bn?"অষ্টম শ্রেণির বই":"Class 8 books"}</Link>
 <header className={s.title}><small>{bn?"অষ্টম শ্রেণি · NCTB ২০২৬":"CLASS 8 · NCTB 2026"}</small><h1>{bn?"গার্হস্থ্যবিজ্ঞান":"Home Science"}</h1>
 <a href={book.pdfPath}>{bn?"মূল বই খুলে পড়ি":"Open the textbook"} ↗</a></header>
 <TeachingStylesIntro bookId={book.id}/><nav className={s.tabs} aria-label={bn?"বইয়ের বিভাগ":"Book units"}>{parts.map((_,i)=>{const Icon=icons[i];return <a key={i} href={"#unit-"+(i+1)}><Icon size={18}/>{number(i+1)}</a>})}</nav>
 {parts.map((part,i)=>{const Icon=icons[i];return <section key={part} id={"unit-"+(i+1)} className={s.unit}><h2><Icon/>{units[i][bn?0:1]}</h2>
 {book.entries.map((e,j)=>e.part===part&&<Link key={e.number} href={`/learn/class-8/home-science/chapter-${e.number}`} className={s.row}><b>{number(e.number)}</b><span>{localized.entries[j].title}{e.number===2&&<small>{bn?"বুঝির সঙ্গে ইন্টার‌্যাক্টিভ পাঠ":"Interactive lesson with Bujhi"}</small>}</span><small>{number(e.pages[0])}–{number(e.pages[1])}</small><ArrowRight size={17}/></Link>)}</section>})}
 </div></main>;
}
