
"use client";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {ArrowLeft,BookOpen,ChevronLeft,ChevronRight} from "lucide-react";
import {class8BookContents} from "../../../data/class8BookContents";
import {translate} from "../../../i18n";
import styles from "./chapter-two-feed.module.css";
export default function ScienceFeedHeader({chapter,bn,current,total,bookOnly,setBookOnly}:{chapter:number;bn:boolean;current:number;total:number;bookOnly:boolean;setBookOnly:(v:boolean)=>void}){
 const router=useRouter(),items=class8BookContents.science;
 const go=(n:number)=>router.push("/learn/class-8/science/chapter-"+n);
 return <header className={styles.feedHeader}><div className={styles.topNav}><Link href="/learn/class-8/science" aria-label={bn?"বিজ্ঞানের সূচিপত্র":"Science contents"}><ArrowLeft size={19}/><span>{bn?"বিজ্ঞান":"Science"}</span></Link><button aria-label={bn?"আগের অধ্যায়":"Previous chapter"} disabled={chapter===1} onClick={()=>go(chapter-1)}><ChevronLeft size={19}/></button><select aria-label={bn?"অধ্যায় বেছে নাও":"Choose chapter"} value={chapter} onChange={e=>go(Number(e.target.value))}>{items.map((item,i)=><option key={i} value={i+1}>{(i+1).toLocaleString(bn?"bn-BD":"en")} · {bn?item.title:translate(item.title,"en")}</option>)}</select><button aria-label={bn?"পরের অধ্যায়":"Next chapter"} disabled={chapter===items.length} onClick={()=>go(chapter+1)}><ChevronRight size={19}/></button></div><div className={styles.topModes}><div role="group" aria-label={bn?"পড়ার ধরন":"Reading mode"}><button aria-pressed={!bookOnly} onClick={()=>setBookOnly(false)}>{bn?"বুঝে শিখি":"Discover"}</button><button aria-pressed={bookOnly} onClick={()=>setBookOnly(true)}><BookOpen size={14}/>{bn?"মূল বই":"Textbook"}</button></div><span>{Math.min(current+1,total).toLocaleString(bn?"bn-BD":"en")}/{total.toLocaleString(bn?"bn-BD":"en")}</span></div><div className={styles.progress}><i style={{width:Math.min(100,(current+1)/Math.max(1,total)*100)+"%"}}/></div></header>
}
