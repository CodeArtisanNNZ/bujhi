"use client";

import {useId,useState,type CSSProperties} from "react";
import {ChevronDown,NotebookPen} from "lucide-react";
import {localizeDeep} from "../../../i18n";
import {findStudyBook} from "../../../data/class8StudyBooks";
import type {StudyEntry,StudyGuide} from "../../../data/class8StudyTypes";
import {cases,roles,type TeachingCase} from "./cases";
import {chapterScenes} from "./chapterScenes";
import TeacherNote from "./TeacherNote";
import s from "./teaching.module.css";

type Props={bookId:string;title:string;entry:StudyEntry;pdfPath:string;accent?:string;story?:TeachingCase;fullLessonId?:string;caseKey?:string;practiceChapter?:number};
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
// Teacher's Note is an independent, compact control. No learning-mode card,
 // introductory selector, or redundant mini lesson is rendered.
export default function TeachingModes({bookId,title,entry:source,pdfPath,accent,story,caseKey,practiceChapter}:Props){
 const uid=useId();
 const practiceHref=`/learn/class-8/${bookId}/chapter-${practiceChapter??source.number}/practice`;
 const noteEntry=teachingEntry(bookId,source,false);
 const noteCase=buildCase(bookId,noteEntry,story,false,noteEntry.guide,caseKey);
 const [note,setNote]=useState(false);
 return <div className={s.standaloneNote} data-no-translate data-book-id={bookId} style={{"--teaching-accent":accent||"#8d2d29"} as CSSProperties}>
  <div className={s.noteAction}>
   <button className={s.noteButton} type="button" aria-expanded={note} aria-controls={uid+"note"} onClick={()=>setNote(!note)}><NotebookPen size={18}/><span>Teacher’s Note</span><ChevronDown size={15} className={note?s.rotated:""}/></button>
  </div>
  {note&&<div id={uid+"note"} role="region" aria-label="Teacher’s Note">
    <TeacherNote bookId={bookId} title={title} entry={noteEntry} pdfPath={pdfPath} accent={accent} scene={noteCase.scene} prompt={noteCase.prompt} answer={noteCase.answer} caseIsWorked={noteCase.custom} chapter={practiceChapter??source.number} lessonKey={[bookId,practiceChapter??source.number,source.number].join(":")} examTip={examTip(bookId,false)} practiceHref={practiceHref}/>
  </div>}
 </div>;
}
