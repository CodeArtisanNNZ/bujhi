"use client";
import {useState} from "react";
import {ArrowDown,ArrowRight,BookOpen,CalendarDays,Check,ChevronRight,Compass,Landmark,Ship} from "lucide-react";
import styles from "./chapter.module.css";

// Transcribed from the user-provided NCTB Chapter 1 opening (PDF page 6).
export const textbookIntroduction="বাংলায় ইউরোপীয় বণিকদের আগমন ব্যবসা-বাণিজ্যের উদ্দেশ্যে হলেও পরে তারা আমাদের রাষ্ট্রক্ষমতা দখল করে নেয়। এদের মধ্যে ব্রিটিশ ইস্ট ইন্ডিয়া কোম্পানি প্রতিযোগিতায় এগিয়ে যায়। ১৭৫৭ সালে বাংলা, বিহার ও উড়িষ্যার নবাব সিরাজউদ্দৌলাকে পরাজিত করে তারা ক্ষমতা দখল করে নেয়। বাংলায় ইংরেজদের শাসন চলে ১৯৪৭ সাল পর্যন্ত। এভাবে ১৭৫৭ সালের পরে বাংলায় যে শাসন প্রতিষ্ঠিত হয় সাধারণত আমরা তাকে ঔপনিবেশিক শাসন বলি। আর ১৭৫৭ সাল থেকে ১৯৪৭ সাল পর্যন্ত ইংরেজ শাসনামলকে ঔপনিবেশিক যুগ বলি।";
export const objectives=[
 "উপনিবেশ কী তা ব্যাখ্যা করতে পারব",
 "উপনিবেশ প্রতিষ্ঠার বিস্তার ও অবসানের গুরুত্ব ব্যাখ্যা করতে পারব",
 "বাংলায় ইউরোপীয় ঔপনিবেশিকদের আগমন ও বাণিজ্য বিস্তার সম্পর্কে বর্ণনা করতে পারব",
 "বাংলায় ইংরেজ শাসন প্রতিষ্ঠার কারণ ব্যাখ্যা করতে পারব",
 "বাংলায় ইংরেজ শাসনের কার্যক্রম ব্যাখ্যা ও মূল্যায়ন করতে পারব",
 "ইংরেজ কোম্পানি শাসনের বৈশিষ্ট্য ব্যাখ্যা করতে পারব",
 "ইংরেজ কোম্পানি শাসনকালে বাংলার আর্থ-সামাজিক অবস্থা বর্ণনা করতে পারব",
 "ইংরেজ কোম্পানি শাসনের প্রভাব ব্যাখ্যা করতে পারব",
 "ব্রিটিশ শাসনের বৈশিষ্ট্যসমূহ ব্যাখ্যা করতে পারব",
 "ব্রিটিশ শাসনের প্রভাব মূল্যায়ন করতে পারব",
 "বাংলার জাগরণের ধারণা ব্যাখ্যা করতে পারব",
];
const archive={
 cover:{file:"A View of Chinsura the Dutch settlement in Bengal; by William Hodges, 1787.jpg",caption:"চুঁচুড়া, বাংলার ডাচ বাণিজ্যকেন্দ্র · William Hodges, ১৭৮৭",alt:"নদী ও বাংলার ডাচ বসতির ঐতিহাসিক চিত্র"},
 muslin:{file:"A Tantee or Indian weaver.jpg",caption:"ঢাকার তাঁতি · Charles D’Oyly-এর Antiquities of Dacca-এর পরবর্তী ঐতিহাসিক চিত্র; পলাশীর আগের সরাসরি দৃশ্য নয়",alt:"ঢাকার তাঁতি তাঁতে কাপড় বুনছেন, পুরোনো খোদাইচিত্র"},
 plassey:{file:"Robert Clive and Mir Jafar after the Battle of Plassey, 1757 by Francis Hayman.jpg",caption:"পলাশীর পর ক্লাইভ ও মীর জাফর · Francis Hayman-এর ঐতিহাসিক চিত্রায়ণ",alt:"পলাশীর পর ক্লাইভ ও মীর জাফরের সাক্ষাতের চিত্র"},
 diwani:{file:"Shah 'Alam conveying the grant of the Diwani to Lord Clive.jpg",caption:"১৭৬৫ সালের দেওয়ানি প্রদান · Benjamin West-এর ঐতিহাসিক চিত্রায়ণ",alt:"সম্রাট শাহ আলম দেওয়ানি প্রদানের নথি হস্তান্তর করছেন"},
 proclamation:{file:"Reading the Queen's Proclamation of direct British rule at Calcutta.jpg",caption:"সরাসরি ব্রিটিশ শাসনের ঘোষণা পাঠ, কলকাতা · Illustrated London News, ১৮৫৯",alt:"কলকাতায় ব্রিটিশ শাসনের ঘোষণা পাঠের সমসাময়িক সংবাদচিত্র"},
 partition:{file:"Map of the partition of British India.jpg",caption:"বিভাগের পরে নতুন রাষ্ট্রসীমা · The National Archives (UK), ১৯৪৮-এর নথি",alt:"ভারত ও পাকিস্তান রাষ্ট্রের সীমান্তের ঐতিহাসিক মানচিত্র"},
} as const;
type ArchiveKey=keyof typeof archive;
function ArchiveImage({name,cover=false}:{name:ArchiveKey;cover?:boolean}){
 const entry=archive[name];
 return <figure className={cover?styles.coverArt:styles.archiveFigure}><img loading={cover?"eager":"lazy"} src={`/bgs-scenes/archives/${name}.webp`} width={976} height={659} alt={entry.alt}/><figcaption>{entry.caption} · <a href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(entry.file.replaceAll(" ","_"))}`} target="_blank" rel="noopener noreferrer">উৎস ও লাইসেন্স ↗</a></figcaption></figure>;
}
const moments=[
 {year:"১৭৫৭-এর আগে",title:"বাণিজ্যের বাংলা",detail:"নদীপথ, রেশম ও বস্ত্রের ব্যবসার আকর্ষণে ইউরোপীয় বণিকেরা বাংলায় আসে। তখন ব্যবসা আর শাসন এক ছিল না।",anchor:"europe",image:"muslin" as const},
 {year:"১৭৫৭",title:"পলাশীর মোড়",detail:"পলাশীর পর ইংরেজ ইস্ট ইন্ডিয়া কোম্পানির রাজনৈতিক আধিপত্য বাড়ানোর পথ খুলে যায়।",anchor:"palashi",image:"plassey" as const},
 {year:"১৭৬৫",title:"রাজস্বের ক্ষমতা",detail:"দেওয়ানি লাভের পর কোম্পানি রাজস্ব আদায়ের ক্ষমতা পায়। ক্ষমতা ও দায়িত্বের বিভাজন মানুষের জীবনে প্রভাব ফেলে।",anchor:"exploitation",image:"diwani" as const},
 {year:"১৮৫৮",title:"কোম্পানি থেকে ব্রিটিশ রাজ",detail:"ভারতের শাসন কোম্পানির হাত থেকে সরাসরি ব্রিটিশ সরকারের হাতে যায়; ঔপনিবেশিক শাসন তখনও থাকে।",anchor:"crown",image:"proclamation" as const},
 {year:"১৯৪৭",title:"ব্রিটিশ শাসনের অবসান",detail:"ভারত ও পাকিস্তান স্বাধীন রাষ্ট্র হয়, বাংলা বিভক্ত হয়। পূর্ববাংলার রাজনৈতিক সংগ্রামের নতুন অধ্যায় শুরু হয়।",anchor:"lahore",image:"partition" as const},
];
export function ChapterOpening({pdfPath}:{pdfPath:string}){
 const [moment,setMoment]=useState(0);
 const selected=moments[moment];
 return <>
  <section id="chapter-cover" className={styles.immersiveCover} aria-labelledby="chapter-title">
   <div className={styles.coverCopy}><p>বাংলাদেশ ও বিশ্বপরিচয় · অষ্টম শ্রেণি</p><span className={styles.coverNumber}>প্রথম অধ্যায়</span><h1 id="chapter-title">ঔপনিবেশিক যুগ ও<br/> বাংলার স্বাধীনতা সংগ্রাম</h1><p className={styles.coverSubtitle}>বাণিজ্যের পথ ধরে কীভাবে শাসনের যুগ এলো, আর মানুষ কীভাবে স্বাধীনতার দাবি তুলল?</p><div className={styles.coverActions}><a href="#window-to-the-past">অতীতে প্রবেশ করি <ArrowDown size={18}/></a><a href="#chapter-map">পাঠের মানচিত্র <Compass size={17}/></a></div></div>
   <ArchiveImage name="cover" cover/>
  </section>
  <section id="window-to-the-past" className={styles.flowSection}>
   <p className={styles.kicker}>০১ · Window to the Past</p><h2>অতীতের জানালা</h2><p className={styles.subtle}>একটি সময় বেছে নাও। কী বদলেছিল, গল্পের মতো বুঝে নাও।</p>
   <div className={styles.timeChoices} aria-label="ঐতিহাসিক সময় বেছে নাও">{moments.map((m,i)=><button type="button" key={m.year} aria-pressed={i===moment} onClick={()=>setMoment(i)}><CalendarDays size={19}/><span>{m.year}</span></button>)}</div>
   <article className={styles.eraCard} aria-live="polite"><ArchiveImage name={selected.image}/><div><div className={styles.eraYear}>{selected.year}</div><h3>{selected.title}</h3><p>{selected.detail}</p><a href={"#"+selected.anchor}>সম্পর্কিত পাঠ <ArrowRight size={16}/></a></div></article>
  </section>
  <section id="textbook-intro" className={styles.flowSection}>
   <p className={styles.kicker}>০২ · Original Textbook Introduction</p><h2>মূল পাঠ্যবইয়ের ভূমিকা</h2>
   <aside className={styles.originalTextbook} lang="bn" aria-label="মূল পাঠ্যবইয়ের ভূমিকা"><div className={styles.originalTextbookLabel}><BookOpen size={18} aria-hidden="true"/><strong>মূল পাঠ্যবই</strong><span>এনসিটিবি · পৃষ্ঠা ১</span></div><blockquote className={styles.originalPassage}>{textbookIntroduction}</blockquote></aside>
   <a className={styles.sourceAnchor} href={pdfPath} target="_blank" rel="noopener noreferrer"><BookOpen size={17}/> NCTB · অধ্যায় ১ · পাঠ্যবই পৃষ্ঠা ১ (PDF পৃষ্ঠা ৬) <ChevronRight size={16}/></a>
  </section>
  <section id="meet-the-chapter" className={styles.flowSection}>
   <p className={styles.kicker}>০৩ · Meet the Chapter</p><h2>অধ্যায়টির গল্প এক নজরে</h2>
   <div className={styles.meetGrid}>
    <a href="#europe"><Ship/><strong>বাণিজ্য</strong><span>ইউরোপীয় বণিকেরা কেন এলো?</span></a><a href="#palashi"><Landmark/><strong>ক্ষমতার পরিবর্তন</strong><span>পলাশী ও দেওয়ানি কেন গুরুত্বপূর্ণ?</span></a><a href="#exploitation"><Compass/><strong>শাসন ও শোষণ</strong><span>ক্ষমতা বদলে সাধারণ মানুষের জীবন কীভাবে বদলাল?</span></a><a href="#movement"><BookOpen/><strong>জাগরণ ও অধিকার</strong><span>প্রতিরোধ থেকে স্বাধীনতার দাবি কীভাবে গড়াল?</span></a>
   </div>
  </section>
  <section id="learning-objectives" className={styles.flowSection}>
   <p className={styles.kicker}>০৪ · Learning Objectives</p><h2>এ অধ্যায় শেষে আমরা—</h2>
   <ul className={styles.objectives}>{objectives.map(item=><li key={item}><Check size={17}/><span>{item}।</span></li>)}</ul>
   <p className={styles.subtle}>সূত্র: মূল NCTB পাঠ্যবই, অধ্যায় ১, পৃষ্ঠা ১।</p>
  </section>
 </>;
}
const comparisons=[
 {title:"বিদেশি বাণিজ্য বনাম ঔপনিবেশিক শাসন",left:"বিদেশি বাণিজ্য",right:"ঔপনিবেশিক শাসন",rows:[["উদ্দেশ্য","পণ্য কেনাবেচা","রাজনৈতিক ও অর্থনৈতিক নিয়ন্ত্রণ"],["সিদ্ধান্ত","নিজ অঞ্চলের শাসক সিদ্ধান্ত নেন","বাইরের শক্তি কর্তৃত্ব করে"],["উদাহরণ","ইউরোপীয়দের প্রাথমিক বাণিজ্য","কোম্পানি ও ব্রিটিশ রাজের শাসন"]],question:"শুধু বিদেশি বণিক এলেই কি উপনিবেশ হয়?",answer:"না। শাসন ও সিদ্ধান্ত গ্রহণের ক্ষমতা বাইরের শক্তির হাতে চলে যাওয়াটাই মূল পার্থক্য।"},
 {title:"কোম্পানি শাসন বনাম ব্রিটিশ রাজ",left:"কোম্পানি শাসন",right:"ব্রিটিশ রাজ",rows:[["কে শাসন করে","ইস্ট ইন্ডিয়া কোম্পানি","ব্রিটিশ সরকারের সরাসরি শাসন"],["পরিবর্তনের সাল","১৭৫৭-এর পর প্রভাব বৃদ্ধি","১৮৫৮ থেকে সরাসরি রাজশাসন"],["যা বহাল থাকে","ঔপনিবেশিক আধিপত্য","ঔপনিবেশিক আধিপত্য"]],question:"১৮৫৮ সালে কি ঔপনিবেশিক শাসন শেষ হয়?",answer:"না। শাসন কোম্পানির হাত থেকে ব্রিটিশ সরকারের হাতে যায়। ব্রিটিশ শাসনের অবসান ঘটে ১৯৪৭ সালে।"},
 {title:"পলাশী বনাম দেওয়ানি লাভ",left:"পলাশী",right:"দেওয়ানি লাভ",rows:[["সাল","১৭৫৭","১৭৬৫"],["মূল পরিবর্তন","কোম্পানির রাজনৈতিক প্রভাবের পথ খুলে যায়","রাজস্ব আদায়ের অধিকার লাভ"],["ফল","নবাবি কর্তৃত্ব দুর্বল","কোম্পানির অর্থনৈতিক ক্ষমতা বৃদ্ধি"]],question:"দুই ঘটনাকে এক ঘটনা বলা কি ঠিক?",answer:"না। প্রথমটি রাজনৈতিক ক্ষমতার মোড়; পরেরটি রাজস্ব আদায়ের অধিকার লাভ।"}
];
export function CompareUnderstand(){
 const [index,setIndex]=useState(0);const c=comparisons[index];
 return <section className={styles.flowSection} id="compare-understand"><p className={styles.kicker}>Main learning experience</p><h2>Compare &amp; Understand · তুলনা করে বুঝি</h2><div className={styles.compareTabs}>{comparisons.map((x,i)=><button type="button" key={x.title} aria-pressed={i===index} onClick={()=>setIndex(i)}>{x.title}</button>)}</div><table className={styles.compareTable}><thead><tr><th>বিষয়</th><th>{c.left}</th><th>{c.right}</th></tr></thead><tbody>{c.rows.map(([field,left,right])=><tr key={field}><th scope="row">{field}</th><td>{left}</td><td>{right}</td></tr>)}</tbody></table><details key={index} className={styles.revealAnswer}><summary>{c.question}</summary><p>{c.answer}</p></details></section>;
}
const vocabulary=[
 ["উপনিবেশ","Colonial territory","বাইরের শক্তির নিয়ন্ত্রণাধীন অঞ্চল"],
 ["ঔপনিবেশিক শাসন","Colonial rule","বাইরের শক্তির রাজনৈতিক, অর্থনৈতিক ও প্রশাসনিক কর্তৃত্ব"],
 ["দেওয়ানি","Diwani","রাজস্ব আদায়ের অধিকার"],
 ["দ্বৈত শাসন","Dual government","ক্ষমতা ও শাসনের দায়িত্ব পৃথক কর্তৃপক্ষের হাতে থাকা"],
 ["মন্বন্তর","Famine","খাদ্যের ভয়াবহ সংকট ও দুর্ভিক্ষ"],
 ["নবজাগরণ","Renaissance","শিক্ষা, সংস্কৃতি ও চিন্তার নতুন বিকাশ"],
 ["জাতীয়তাবাদ","Nationalism","জাতীয় পরিচয়, ঐক্য ও রাজনৈতিক অধিকারের চেতনা"],
 ["স্বদেশী","Swadeshi","দেশীয় পণ্য ও উদ্যোগকে সমর্থনের আন্দোলন"],
 ["বয়কট","Boycott","প্রতিবাদ হিসেবে পণ্য বা প্রতিষ্ঠান বর্জন"],
 ["স্বাধিকার","Self-rule","নিজেদের রাজনৈতিক অধিকার ও শাসনের দাবি"],
 ["বঙ্গভঙ্গ","Partition of Bengal","১৯০৫ সালে বাংলাকে ভাগ করার সিদ্ধান্ত; ১৯১১ সালে রদ হয়"],
 ["লাহোর প্রস্তাব","Lahore Resolution","১৯৪০ সালে গৃহীত ভবিষ্যৎ রাষ্ট্রকাঠামো বিষয়ক রাজনৈতিক প্রস্তাব"],
];
export function WordDiscovery(){
 const [query,setQuery]=useState("");const [revealed,setRevealed]=useState<string[]>([]);const matches=vocabulary.filter(row=>row.join(" ").toLowerCase().includes(query.trim().toLowerCase()));
 return <section className={styles.flowSection} id="word-discovery"><p className={styles.kicker}>Chapter completion · ০১</p><h2>Word Discovery · শব্দের খোঁজ</h2><p className={styles.subtle}>শব্দের অর্থ মনে করে কার্ড চাপো। ভুলে গেলে আবার দেখো।</p><label className={styles.wordSearch}>শব্দ খুঁজে নাও<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="বাংলা বা English"/></label><div className={styles.wordGrid}>{matches.map(([term,en,meaning])=>{const open=revealed.includes(term);return <button type="button" key={term} aria-expanded={open} onClick={()=>setRevealed(old=>open?old.filter(t=>t!==term):[...old,term])}><strong>{term}</strong><small>{en}</small><span>{open?meaning:"অর্থ দেখো ↴"}</span></button>})}</div>{matches.length===0&&<p role="status">মিল পাওয়া যায়নি। অন্য শব্দ লিখে দেখো।</p>}</section>;
}
