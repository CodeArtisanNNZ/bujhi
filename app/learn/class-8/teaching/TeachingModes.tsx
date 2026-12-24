"use client";

import {useId,useState,type CSSProperties} from "react";
import {ArrowDown,ArrowRight,BookOpen,Check,ChevronDown,Compass,GraduationCap,Lightbulb,NotebookPen,RotateCcw} from "lucide-react";
import {useLanguage} from "../../../components/useLanguage";
import {bookLanguage,localizeDeep} from "../../../i18n";
import {findStudyBook} from "../../../data/class8StudyBooks";
import type {StudyEntry,StudyGuide} from "../../../data/class8StudyTypes";
import {cases,roles,type TeachingCase} from "./cases";
import {chapterScenes} from "./chapterScenes";
import TeacherNote from "./TeacherNote";
import s from "./teaching.module.css";

type Mode="teacher"|"story"|"discovery";
type Props={bookId:string;title:string;entry:StudyEntry;pdfPath:string;accent?:string;story?:TeachingCase;fullLessonId?:string;caseKey?:string;practiceChapter?:number};
const modes=[
 {id:"teacher",name:["Teacher-led","Teacher-led"],desc:["শিক্ষকের মতো ধাপে ধাপে","Explain, example, practise"],Icon:GraduationCap},
 {id:"story",name:["Story-led","Story-led"],desc:["গল্পে সিদ্ধান্ত নিয়ে শেখো","A story, a choice, a consequence"],Icon:BookOpen},
 {id:"discovery",name:["Discovery-led","Discovery-led"],desc:["নিজে খুঁজে নিয়ম বের করো","Predict, investigate, explain"],Icon:Compass}
] as const;
const examTips:Record<string,readonly [string,string]> = {
 mathematics:["প্রদত্ত তথ্য লেখো → উপযুক্ত সূত্র বা নিয়ম → ধাপে হিসাব → এককসহ উত্তর। হিসাবটি উল্টোভাবে যাচাই করো।","Write the given values → suitable rule/formula → working → answer with units. Check your result."],
 science:["মূল ধারণা সংজ্ঞায়িত করো, কীভাবে বা কেন ঘটে তা কারণসহ লেখো; প্রাসঙ্গিক চিত্রে লেবেল দাও। পর্যবেক্ষণ ও অনুমান আলাদা রাখো।","Define the concept, explain how or why it happens, and label a relevant diagram. Distinguish observation from prediction."],
 "bangladesh-global-studies":["প্রশ্নের মূল শব্দ চিহ্নিত করে কারণ, ঘটনা ও ফলাফল আলাদা করো; পাঠ্যবই থেকে প্রাসঙ্গিক তথ্য ও সময়রেখা দিয়ে উত্তর সমর্থন করো।","Identify the question's key terms; separate causes, events and effects. Support your answer with textbook evidence and dates where relevant."],
 "english-for-today":["Answer in a complete English sentence, refer to evidence in the passage and use your own words. Check tense, spelling and punctuation.","Answer in a complete English sentence, refer to evidence in the passage and use your own words. Check tense, spelling and punctuation."],
 "english-grammar":["Name the rule, show an original example and apply the rule in context. Check the word's function, meaning and sentence structure.","Name the rule, show an original example and apply the rule in context. Check the word's function, meaning and sentence structure."],
 "bangla-grammar":["সংজ্ঞা, নিয়ম ও নিজের একটি শুদ্ধ উদাহরণ লেখো; বানান ও বিরামচিহ্ন যাচাই করো।","State the definition and rule with an original correct example; check spelling and punctuation."],
 "sahitya-kanika":["প্রশ্নের উত্তর আগে সরাসরি দাও; চরিত্র, ঘটনার প্রমাণ বা কবিতার ভাব দিয়ে বক্তব্য ব্যাখ্যা করো। অপ্রাসঙ্গিক গল্প লিখবে না।","Answer directly, then support your interpretation with an event, character action or poetic idea. Avoid irrelevant retelling."],
 anandapath:["চরিত্রের কাজ → কারণ → পরিণাম → পাঠের মূলভাব। নিজের মতের পক্ষে পাঠের ঘটনা ব্যবহার করো।","Connect character action → cause → consequence → central idea. Support interpretations with evidence from the reading."],
 ict:["সংজ্ঞা, বাস্তব ব্যবহার ও সুবিধা/সীমাবদ্ধতা লেখো। প্রক্রিয়ার প্রশ্নে ধাপগুলো সঠিক ক্রমে সাজাও।","Give a definition, practical use and benefits/limitations. For process questions, put steps in order."],
 "arts-crafts":["উপকরণ, রেখা/রং/নকশা ও কাজের উদ্দেশ্য চিহ্নিত করো; প্রয়োজন হলে পরিষ্কার স্কেচ দাও।","Identify materials, line/colour/pattern and purpose; add a clear sketch if relevant."],
 music:["সংগীতের ধারণা ও বৈশিষ্ট্য বোঝাও; পাঠ্যবইয়ের উদাহরণ দিয়ে পার্থক্য দেখাও। ব্যবহারিক কাজ আলাদাভাবে চর্চা করো।","Explain musical concepts and characteristics using a textbook example. Practise the practical component separately."],
};
function examTip(bookId:string,en:boolean){
 const religion=["islamic-studies","hindu-religion","christian-religion","buddhist-religion"].includes(bookId);
 const language=["arabic","sanskrit","pali"].includes(bookId);
 const pair=examTips[bookId]??(religion?["পাঠ্যবইয়ের ধারণা সঠিকভাবে ব্যাখ্যা করো; প্রাসঙ্গিক উৎস ও নিজের উদাহরণ আলাদা রাখো। অযাচাইকৃত উদ্ধৃতি লিখবে না।","Explain the textbook's concept accurately, separate source references from your own examples, and avoid unverified quotations."]:language?["মূল শব্দের অর্থ, ব্যাকরণগত ভূমিকা ও বাক্যের অর্থ দেখাও। মূল পাঠের সঙ্গে মিলিয়ে অনুবাদ যাচাই করো।","Give word meanings, grammatical roles and sentence meaning. Check translations against the source text."]:["প্রশ্ন অনুযায়ী মূল ধারণা, কারণ বা ধাপ এবং বাস্তব উদাহরণ দাও। সুবিধা ও সীমাবদ্ধতা থাকলে আলাদা লেখো।","Answer the exact question with the concept, reasons or steps, and a practical example. Distinguish benefits and limitations when relevant."]);
 return pair[en?1:0];
}
function buildCase(bookId:string,entry:StudyEntry,story:TeachingCase|undefined,en:boolean,guide:StudyGuide,caseKey?:string){
 const custom=story??cases[caseKey??(bookId+":"+entry.number)];
 if(custom)return {scene:localizeDeep(custom.scene[en?1:0],en?"en":"bn"),prompt:localizeDeep(custom.prompt[en?1:0],en?"en":"bn"),answer:localizeDeep(custom.answer[en?1:0],en?"en":"bn"),custom:true};
 const scene=chapterScenes[bookId]?.[entry.number-1];
 if(scene)return {scene:scene[en?1:0],prompt:guide.activity,answer:guide.summary+" "+guide.remember,custom:false};
 const role=roles[bookId]?.[en?1:0]??(en?"Learning partner":"শেখার সঙ্গী");
 return {scene:en?`Imagine you are the ${role}. A classmate asks for help with “${entry.title}”. Your group needs a clear example and explanation for its display.`:`ভাবো, তুমি একজন ${role}। এক সহপাঠী “${entry.title}” বুঝতে তোমার সাহায্য চাইল। দলের প্রদর্শনীর জন্য একটি পরিষ্কার উদাহরণ ও ব্যাখ্যা তৈরি করতে হবে।`,prompt:guide.activity,answer:guide.answer,custom:false};
}
export function ChapterTeachingModes({bookId,chapter,fullLessonId}:{bookId:string;chapter:number;fullLessonId?:string}){
 const book=findStudyBook(bookId),entry=book?.entries.find(e=>e.number===chapter);
 if(!book||!entry)return null;
 return <TeachingModes key={bookId+":"+chapter} bookId={bookId} title={book.title} entry={entry} pdfPath={book.pdfPath} accent={book.accent} fullLessonId={fullLessonId}/>;
}
export function TeachingStylesIntro({bookId}:{bookId?:string}){
 const lang=useLanguage();const en=(bookId?bookLanguage(bookId,lang):lang)==="en";
 return <aside className={s.intro} aria-label={en?"Three learning styles":"শেখার তিনটি পদ্ধতি"}>
  <div><strong>{en?"One lesson. Three ways to understand.":"একই পাঠ, বুঝে শেখার তিনটি পথ।"}</strong><p>{en?"Choose any lesson, then choose Teacher-led, Story-led or Discovery-led. Every lesson includes Teacher’s Note.":"পাঠ বেছে Teacher-led, Story-led বা Discovery-led পদ্ধতিতে শুরু করো। প্রতিটি পাঠে Teacher’s Note আছে।"}</p></div>
  <div className={s.introIcons} aria-hidden>{modes.map(({id,Icon})=><Icon key={id} size={21}/>)}</div>
 </aside>;
}
// The existing brief chapter guide concentrates on simple interest. This
// companion guide covers the profit/loss model and the growth concepts that
// are actually demonstrated in the existing chapter's four Math Buddy labs.
function teachingEntry(bookId:string,source:StudyEntry,en:boolean):StudyEntry{
 const entry=localizeDeep(source,en?"en":"bn");
 if(bookId!=="mathematics"||source.number!==2)return entry;
 const guide:StudyGuide=en?{
  summary:"Profit and loss compare selling price with cost price; use cost price as the base for percentages. Simple interest adds the same amount each year, while compound growth adds interest on the accumulated balance.",
  outcomes:["Calculate profit, loss and percentage using cost price.","Explain how principal, annual rate and time affect simple interest.","Compare simple and compound growth using the same starting amount."],
  remember:"Divide profit or loss by cost price, not selling price. Convert time and annual rate to compatible units.",
  question:"A notebook costs ৳80 and sells for ৳100. What is the profit percentage, and why?",
  answer:"Profit = ৳20. Profit rate = (20 ÷ 80) × 100 = 25%. The cost price is the base.",
  activity:"Change the shop's selling price to 60, 80 and 120 taka. Predict and compare loss, break-even and profit. Then try simple and compound growth in the full chapter lab.",
  terms:[["Profit / loss","Selling price minus cost price; a negative result is a loss."],["Profit / loss percentage","Difference ÷ cost price × 100."],["Simple interest","Principal × annual rate × time ÷ 100."],["Compound growth","Interest is added to the updated balance each period."]]
 }:{
  summary:"ক্রয়মূল্যের চেয়ে বিক্রয়মূল্য বেশি হলে লাভ, কম হলে ক্ষতি। শতকরা লাভ-ক্ষতিতে ক্রয়মূল্যই ভিত্তি। সরল মুনাফায় প্রতি বছর একই আসলের ওপর মুনাফা হয়; চক্রবৃদ্ধিতে আগের মুনাফাসহ নতুন মোট টাকার ওপর মুনাফা হয়।",
  outcomes:["ক্রয়মূল্য ব্যবহার করে লাভ, ক্ষতি ও শতকরা হার নির্ণয় করা।","আসল, বার্ষিক হার ও সময় দিয়ে সরল মুনাফা হিসাব করা।","একই আসলে সরল ও চক্রবৃদ্ধি মুনাফার পার্থক্য বুঝানো।"],
  remember:"লাভ বা ক্ষতিকে ক্রয়মূল্য দিয়ে ভাগ করতে হয়, বিক্রয়মূল্য দিয়ে নয়। সময় ও বার্ষিক হারের একক মিলিয়ে হিসাব করো।",
  question:"একটি খাতা ৮০ টাকায় কিনে ১০০ টাকায় বিক্রি করলে লাভের হার কত এবং কেন?",
  answer:"লাভ = ২০ টাকা। লাভের হার = (২০ ÷ ৮০) × ১০০ = ২৫%। কারণ ক্রয়মূল্যই শতকরা হিসাবের ভিত্তি।",
  activity:"দোকানের বিক্রয়মূল্য ৬০, ৮০ ও ১২০ টাকা করে ক্ষতি, সমান দাম ও লাভের হার আগে অনুমান করে যাচাই করো। তারপর সম্পূর্ণ অধ্যায়ের ল্যাবে সরল ও চক্রবৃদ্ধি মুনাফা তুলনা করো।",
  terms:[["লাভ / ক্ষতি","বিক্রয়মূল্য থেকে ক্রয়মূল্য বাদ দিলে পার্থক্য পাওয়া যায়; ঋণাত্মক হলে ক্ষতি।"],["শতকরা লাভ / ক্ষতি","পার্থক্য ÷ ক্রয়মূল্য × ১০০।"],["সরল মুনাফা","আসল × বার্ষিক হার × সময় ÷ ১০০।"],["চক্রবৃদ্ধি মুনাফা","প্রতি পর্বে নতুন মোট টাকার ওপর মুনাফা যোগ হয়।"]]
 };
 return {...entry,guide};
}
export default function TeachingModes({bookId,title,entry:source,pdfPath,accent,story,fullLessonId,caseKey,practiceChapter}:Props){
 const en=bookLanguage(bookId,useLanguage())==="en",t=(bn:string,english:string)=>en?english:bn;
 const entry=teachingEntry(bookId,source,en);const guide=entry.guide;
 const c=buildCase(bookId,entry,story,en,guide,caseKey);
 const uid=useId();
 const practiceHref=`/learn/class-8/${bookId}/chapter-${practiceChapter??source.number}/practice`;
 const noteEntry=teachingEntry(bookId,source,false);
 const noteCase=buildCase(bookId,noteEntry,story,false,noteEntry.guide,caseKey);
 const [mode,setMode]=useState<Mode|null>(null);
 const [stage,setStage]=useState(0);
 const [response,setResponse]=useState("");
 const [observation,setObservation]=useState("");
 const [done,setDone]=useState<Mode[]>([]);
 const [note,setNote]=useState(false);
 const [price,setPrice]=useState(100);
 const [showPrice,setShowPrice]=useState(false);
 const objective=guide.outcomes[0]||entry.title;
 const tip=examTip(bookId,en);
 const num=(value:number)=>value.toLocaleString(en?"en":"bn-BD",{useGrouping:false,maximumFractionDigits:2});
 function choose(m:Mode){setMode(m);setStage(0);setResponse("");setObservation("");setShowPrice(false);}
 function finish(){if(mode)setDone(d=>d.includes(mode)?d:[...d,mode]);setStage(3);}
 const field=(label:string,value:string,setter:(v:string)=>void,id:string)=><label className={s.field} htmlFor={uid+id}><span>{label}</span><textarea id={uid+id} value={value} onChange={e=>setter(e.target.value)} rows={3} maxLength={1200} placeholder={t("নিজের ভাষায় লিখো…","Write in your own words…")}/></label>;
 const jump=<>{fullLessonId&&<a className={s.secondary} href={"#"+fullLessonId}>{t("সম্পূর্ণ পাঠ / ল্যাব","Full lesson / lab")} <ArrowDown size={16}/></a>}</>;
 const labels=mode==="teacher"?[t("ব্যাখ্যা","Explain"),t("উদাহরণ","Example"),t("নিজে করি","Practise")]:mode==="story"?[t("ঘটনা","Scene"),t("সিদ্ধান্ত","Decision"),t("ফল ও শিক্ষা","Consequence")]:[t("অনুমান","Predict"),t("অনুসন্ধান","Investigate"),t("ব্যাখ্যা","Explain")];
 return <section className={s.root} lang={en?"en":"bn"} data-no-translate data-bujhi-teaching data-book-id={bookId} style={{"--teaching-accent":accent||"#8d2d29"} as CSSProperties} aria-label={t("শেখার পদ্ধতি ও শিক্ষকের নোট","Learning styles and teacher’s note")}>
  <div className={s.heading}><div><small>BUJHI · CLASS 8</small><h2>{t("কীভাবে শিখতে চাও?","Choose how you learn")}</h2><p>{entry.title}</p></div>
   <button className={s.noteButton} type="button" aria-expanded={note} aria-controls={uid+"note"} onClick={()=>setNote(!note)}><NotebookPen size={18}/><span>Teacher’s Note</span><ChevronDown size={15} className={note?s.rotated:""}/></button>
  </div>
  {note&&<div id={uid+"note"} role="region" aria-label="Teacher’s Note">
    <TeacherNote bookId={bookId} title={title} entry={noteEntry} pdfPath={pdfPath} accent={accent} scene={noteCase.scene} prompt={noteCase.prompt} answer={noteCase.answer} caseIsWorked={noteCase.custom} chapter={practiceChapter??source.number} lessonKey={[bookId,practiceChapter??source.number,source.number].join(":")} examTip={examTip(bookId,false)} practiceHref={practiceHref}/>
  </div>}
  <div className={s.modeGrid} aria-label={t("তিনটি পদ্ধতি","Three teaching styles")}>
   {modes.map(({id,name,desc,Icon})=><button type="button" key={id} onClick={()=>choose(id)} aria-pressed={mode===id} aria-controls={uid+"mode"} className={s.modeButton}><Icon size={24}/><span><b>{name[en?1:0]}</b><small>{desc[en?1:0]}</small></span>{done.includes(id)?<Check size={17}/>:<ArrowRight size={16}/>}</button>)}
  </div>
  {mode&&<div id={uid+"mode"} className={s.lesson} data-mode={mode}>
   <div className={s.lessonTop}><div><small>{modes.find(m=>m.id===mode)?.name[0]} · {t("ছোট শিখনযাত্রা","Mini learning path")}</small><h3>{stage===3?t("এবার নিজের ভাষায় বোঝাও","Now explain it yourself"):labels[stage]}</h3></div><button className={s.icon} type="button" aria-label={t("এই পদ্ধতি আবার শুরু","Restart this style")} onClick={()=>choose(mode)}><RotateCcw size={19}/></button></div>
   <ol className={s.steps}>{labels.map((label,i)=><li key={label} data-current={i===stage} data-done={i<stage}><span>{i<stage?<Check size={14}/>:num(i+1)}</span>{label}</li>)}</ol>
   {stage===3?<div className={s.completion}><Check size={25}/><p>{t("মিনি-পাঠটি শেষ। নিজে যাচাই করো, তারপর সম্পূর্ণ পাঠ ও অনুশীলন দেখো।","Mini lesson finished. Self-check your understanding, then continue with the full lesson and practice.")}</p><p><strong>{objective}</strong></p><div className={s.buttons}>{jump}<a href={practiceHref} className={s.primary}>{t("অনুশীলন","Practise")} <ArrowRight size={16}/></a></div></div>:
    mode==="teacher"?<>
      {stage===0?<><p className={s.lead}>{guide.summary}</p><dl className={s.terms}>{guide.terms.map(([term,meaning],i)=><div key={i}><dt>{term}</dt><dd>{meaning}</dd></div>)}</dl><p className={s.callout}><Lightbulb size={18}/>{guide.remember}</p></>:stage===1?<><p>{c.scene}</p><p className={s.lead}>{c.prompt}</p><div className={s.callout}><strong>{t("শিক্ষকের ব্যাখ্যা","Worked explanation")}</strong><p>{c.custom?c.answer:guide.summary}</p></div></>:<><p className={s.lead}>{guide.question}</p>{field(t("উত্তর লেখো","Your answer"),response,setResponse,"teacher")}<details className={s.reveal}><summary>{t("নিজে লেখার পর নমুনা উত্তর মিলাও","Compare with the model answer after trying")}</summary><p>{guide.answer}</p></details><p>{guide.activity}</p></>}
    </>:mode==="story"?<>
      {stage===0?<><p className={s.tag}>{t("কাল্পনিক পরিস্থিতি","Fictional scenario")}</p><p className={s.lead}>{c.scene}</p><p>{t("চরিত্রটির জায়গায় নিজেকে ভাবো।","Imagine yourself in the character's place.")}</p>{bookId==="sahitya-kanika"&&source.number===1&&<a href="/animations/class-8/atithir-smriti/index.html" className={s.secondary}>অতিথির স্মৃতি · অ্যানিমেটেড গল্প <ArrowRight size={16}/></a>}</>:stage===1?<><p className={s.lead}>{c.prompt}</p>{field(t("তুমি কী করবে, কেন?","What would you do, and why?"),response,setResponse,"story")}</>:<><p className={s.tag}>{t("গল্পের শিক্ষা","What the story teaches")}</p>{response.trim()&&<blockquote>{response}</blockquote>}<p className={s.lead}>{c.answer}</p><p>{t("মূল পাঠের সঙ্গে যোগসূত্র:","Connection to the lesson:")} {guide.summary}</p></>}
    </>:<>
      {stage===0?<><p>{c.scene}</p><p className={s.lead}>{c.prompt}</p>{field(t("আগে অনুমান করো","Make a prediction first"),response,setResponse,"prediction")}</>:stage===1?<><p className={s.lead}>{guide.activity}</p>{bookId==="mathematics"&&source.number===2&&<div className={s.experiment}><strong>{t("দোকানের মডেল: ক্রয়মূল্য ৮০ টাকা","Shop model: cost ৳80")}</strong><label>{t("বিক্রয়মূল্য","Selling price")} · ৳{num(price)}<input type="range" min={40} max={160} step={5} value={price} onChange={e=>{setPrice(Number(e.target.value));setShowPrice(false)}}/></label><button type="button" className={s.secondary} onClick={()=>setShowPrice(true)}>{t("ফল যাচাই","Check the result")}</button>{showPrice&&<p aria-live="polite">{t("লাভ/ক্ষতি","Profit/loss")}: ৳{num(price-80)} · {num((price-80)/80*100)}%</p>}</div>}{jump}{field(t("যা দেখলে বা হিসাব করলে, লিখে রাখো","Record the evidence or result you found"),observation,setObservation,"observe")}</>:<><p className={s.tag}>{t("অনুমান বনাম প্রমাণ","Prediction versus evidence")}</p>{response.trim()&&<blockquote>{response}</blockquote>}{observation.trim()&&<blockquote>{observation}</blockquote>}<p className={s.lead}>{c.answer}</p><p>{guide.remember}</p><p>{t("কোন প্রমাণ তোমার ধারণা বদলেছে? নিজের ভাষায় ব্যাখ্যা করো।","Which evidence changed your idea? Explain in your own words.")}</p></>}
    </>}
   {stage<3&&<div className={s.buttons}><button type="button" className={s.secondary} disabled={stage===0} onClick={()=>setStage(n=>n-1)}>{t("আগের ধাপ","Back")}</button><button type="button" className={s.primary} onClick={()=>stage===2?finish():setStage(n=>n+1)}>{stage===2?t("শেষ করি","Finish"):t("পরের ধাপ","Next step")}<ArrowRight size={16}/></button></div>}
  </div>}
 </section>;
}
