"use client";
import {ChapterTeachingModes} from "../teaching/TeachingModes";
import {PracticeLink} from "../practice/PracticeLink";
import Link from "next/link";
import {Hand, Layers, Bandage, Phone} from "lucide-react";
import {useEffect,useRef,useState} from "react";
import {useLanguage} from "../../../components/useLanguage";
import s from "./home.module.css";

const stops=[["ঘর","Room"],["বাক্স","Kit"],["সিদ্ধান্ত","Decisions"],["যাচাই","Check"]];
const hazards=[
 {x:19,y:82,label:["মেঝের পানি","Puddle"],tip:["রাফির দাদি জানালার পাশে যাবেন। তাঁকে শুকনো পথে যেতে বলো। নিরাপদে পানি মুছে জানালা দিয়ে আবার পানি ঢুকছে কি না দেখো।","Grandma is heading towards the window. Show her a dry route. Dry the spill safely and check whether rain is still coming in."]},
 {x:57,y:77,label:["স্কুলব্যাগ","Schoolbag"],tip:["ব্যাগের ফিতায় পা আটকে যেতে পারে। হাঁটার পথ থেকে ব্যাগটি সরাও। রাতে পথটিতে আলো থাকাও দরকার।","A foot could catch in the strap. Move the bag out of the walkway and make sure the path is lit at night."]},
 {x:90,y:55,label:["নিচু তাকে ওষুধ","Medicine on a low shelf"],tip:["ছোট শিশু বোতলটি ধরতে পারে। বড় কাউকে ওষুধটি মূল পাত্রে রেখে তালাবদ্ধ স্থানে সরাতে বলো।","A small child can reach this bottle. Ask an adult to lock it away in its original labelled container."]}
];
const supplies=[
 [["গ্লাভস","Gloves"],["রক্ত বা শরীরের তরলের সংস্পর্শ থেকে সাহায্যকারীকে রক্ষা করে।","Help protect the first aider from contact with blood or body fluids."]],
 [["জীবাণুমুক্ত গজ","Sterile dressing"],["ক্ষত ঢাকতে ব্যবহার করা যায়। খোলার আগে প্যাকেট অক্ষত আছে কি না দেখো।","Can cover a wound. Check that the packet is intact before opening."]],
 [["ব্যান্ডেজ","Roll bandage"],["ড্রেসিং যথাস্থানে ধরে রাখে। খুব আঁটসাঁট করে বাঁধবে না।","Holds a dressing in place. Avoid wrapping tightly."]],
 [["জরুরি যোগাযোগ","Emergency contacts"],["পরিবারের যোগাযোগ ও ঠিকানা লিখে রাখো। বাংলাদেশে জরুরি সেবার নম্বর ৯৯৯।","Keep family contacts and the address handy. Bangladesh’s emergency service number is 999."]]
];
const kitIcons=[Hand,Layers,Bandage,Phone];
const decisions=[
 [["ছোট আঘাত, কাটা ও কাঁটা","Bruises, cuts and splinters"],["ছোট কাটা পরিষ্কার পানিতে ধুয়ে পরিষ্কার ড্রেসিং দিয়ে ঢাকতে বড়দের সাহায্য নাও। কালশিটেতে কাপড়ে মোড়া ঠান্ডা প্যাক ব্যবহার করা যায়। গভীর কাঁটা বা ক্ষতে গেঁথে থাকা বস্তু টেনে তুলবে না। প্রচুর রক্তপাত হলে দ্রুত জরুরি সাহায্য ডাকো।","Ask an adult to help rinse and cover a small cut. A wrapped cold pack can soothe a bruise. Leave deeply embedded objects in place. Get emergency help for heavy bleeding."]],
 [["হুল, চোখ বা কানে কিছু ঢোকা","Stings and objects in eyes or ears"],["হুল ফোটার পর শ্বাসকষ্ট বা মুখ-গলা ফুললে জরুরি সাহায্য ডাকো। চোখে আলগা ধুলো পড়লে ঘষবে না, পরিষ্কার পানি দিয়ে ধুতে সাহায্য নাও। চোখ বা কানে আটকে থাকা কিছু বের করতে কাঠি ঢোকাবে না।","Breathing trouble or swelling of the mouth or throat after a sting needs emergency help. For loose dust in an eye, avoid rubbing and get help rinsing with clean water. Never probe an eye or ear to remove a stuck object."]],
 [["গলায় খাবার আটকে যাওয়া বা অচেতন হওয়া","Choking or unresponsiveness"],["জোরে কাশতে পারলে কাশতে উৎসাহ দাও। কথা বলতে, কাশতে বা শ্বাস নিতে না পারলে সঙ্গে সঙ্গে বড় কাউকে ও ৯৯৯ ডাকো। কেউ সাড়া না দিলে শ্বাস স্বাভাবিক কি না দেখো, জরুরি সহায়তার নির্দেশ অনুসরণ করো। মুখে পানি বা খাবার দেবে না।","Encourage a strong cough. If someone cannot speak, cough or breathe, call an adult and 999 immediately. If someone is unresponsive, check for normal breathing and follow emergency instructions. Give nothing by mouth."]],
 [["গরম পানি বা আগুনে পোড়া","Scalds and burns"],["নিরাপদে তাপের উৎস থেকে সরে পোড়া স্থান অন্তত ২০ মিনিট ঠান্ডা প্রবাহমান পানিতে রাখো। বরফ, তেল বা টুথপেস্ট লাগাবে না। গুরুতর পোড়ায় জরুরি সেবা নাও।","Move safely away from the heat. Cool the burn under cool running water for at least 20 minutes. Keep ice, oil and toothpaste off it. Get emergency help for a serious burn."]],
 [["সাপে কাটা বা হাড় ভাঙার আশঙ্কা","Snakebite or suspected fracture"],["সাপে কাটলে নড়াচড়া কমিয়ে আক্রান্ত অঙ্গ স্থির রাখো এবং দ্রুত হাসপাতালে নেওয়ার ব্যবস্থা করো। ক্ষত কাটবে না বা শক্ত বাঁধন দেবে না। হাড় ভাঙার আশঙ্কায় অঙ্গটি আরামদায়ক অবস্থায় সমর্থন দাও, সোজা করার চেষ্টা কোরো না।","After a snakebite, keep the person and bitten limb still and arrange urgent hospital care. Do not cut the wound or use a tourniquet. Support a suspected fracture in the position found and seek medical help."]],
 [["পানিতে ডোবা বা তড়িতাহত হওয়া","Drowning or electric shock"],["পাড় থেকে সাহায্য ডাকো ও ভাসে এমন কিছু ছুড়ে দাও। নিজে পানিতে ঝাঁপ দিও না। বিদ্যুতের সংযোগ বিচ্ছিন্ন না হওয়া পর্যন্ত আহত ব্যক্তি বা তার ছুঁয়ো না। নিরাপদ জায়গা থেকে বড় কাউকে ও ৯৯৯ ডাকো।","Call for help from the bank and throw a floating aid. Stay out of the water. For electric shock, keep clear of the person and wire until the supply is isolated. Call an adult and 999 from a safe place."]]
];
const quiz=[
 {q:["মেঝে মোছার পর আবার পানি জমছে। কী দেখবে?","Water returns after the floor is dried. What will you check?"],a:[["পানির উৎস","Where water enters"],["মাদুরের রং","The colour of the mat"]],key:0,why:["উৎস বন্ধ করলে একই বিপদ বারবার তৈরি হয় না।","Removing the source prevents the same hazard recurring."]},
 {q:["পরিষ্কার ড্রেসিং খুলে যাচ্ছে। বাক্সে কী খুঁজবে?","A clean dressing is slipping. What would hold it in place?"],a:[["থার্মোমিটার","Thermometer"],["ব্যান্ডেজ","Bandage"]],key:1,why:["ব্যান্ডেজ ড্রেসিং ধরে রাখে।","A bandage holds the dressing in position."]},
 {q:["কেউ ভেজা মেঝেতে ছেঁড়া বৈদ্যুতিক তারের পাশে পড়ে আছে। তোমার প্রথম কাজ কী?","Someone has fallen near a damaged wire on a wet floor. What comes first?"],a:[["পাশে গিয়ে হাত ধরা","Walk over and take their hand"],["দূরে থেকে জরুরি সাহায্য ডাকা","Keep clear and call for emergency help"]],key:1,why:["বিদ্যুৎ চালু থাকলে আরও একজন আহত হতে পারে।","A live supply can injure a second person."]}
];
export default function HomeSafety({pdf}:{pdf:string}){
 const lang=useLanguage(),bn=lang==="bn",k=bn?0:1,t=(b:string,e:string)=>bn?b:e,n=(v:number)=>v.toLocaleString(bn?"bn-BD":"en");
 const [current,setCurrent]=useState(0),[spot,setSpot]=useState<number|null>(null),[kit,setKit]=useState<number|null>(null),[answers,setAnswers]=useState<Record<number,number>>({});
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{const sections=Array.from(root.current?.querySelectorAll<HTMLElement>("[data-stage]")??[]);
 const update=()=>{let active=0;sections.forEach((node,i)=>{if(node.getBoundingClientRect().top<=window.innerHeight*.4)active=i});setCurrent(active)};
 update();window.addEventListener("scroll",update,{passive:true});return()=>window.removeEventListener("scroll",update)},[]);
 const Tool=kit===null?null:kitIcons[kit];
 const props=(i:number)=>({id:"step-"+i,"data-stage":i,"data-active":current===i,className:s.stage});
 return <main className={s.page} lang={lang} data-no-translate><div className={s.wrap} ref={root}>
 <Link href="/learn/class-8/home-science">← {t("বইয়ের সূচিপত্র","Book contents")}</Link>
 <header className={s.title}><small>{t("গার্হস্থ্যবিজ্ঞান · অধ্যায় ২ · পৃষ্ঠা ১৪–২৩","HOME SCIENCE · CHAPTER 2 · PAGES 14–23")}</small><h1>{t("গৃহ পরিবেশে নিরাপত্তা","Safety at home")}</h1></header>
<ChapterTeachingModes bookId="home-science" chapter={2} fullLessonId="step-0"/>
<PracticeLink book="home-science" chapter={2}/>

 <nav className={s.tabs} data-motion-group aria-label={t("পাঠের ধাপ","Lesson stages")}>{stops.map((v,i)=><a key={i} href={"#step-"+i} aria-current={i===current?"step":undefined}>{v[k]}</a>)}</nav>
 <section {...props(0)}><div className={s.guide}><img src="/mascot/bujhi-pointer-320.webp" alt=""/><h2>{t("বৃষ্টি থেমেছে। ঘরটা কি নিরাপদ?","The rain has stopped. Is the room safe?")}</h2></div>
 <p>{t("রাফি ব্যাগ রেখে দৌড়ে গেল। একটু পর তার ছোট বোন আর দাদি এই ঘর দিয়ে যাবেন। বুঝি দরজায় থামল। ছবির তিনটি চিহ্ন ছুঁয়ে দেখো—কার জন্য কী বদলাবে?","Rafi drops his bag and runs off. His little sister and grandmother will cross this room next. Bujhi pauses in the doorway. Inspect the three markers. What would you change, and for whom?")}</p>
 <div className={s.room}><img src="/home-science/rainy-room.webp" width={760} height={507} alt={t("জানালার নিচে পানি, চলার পথে ব্যাগ, নিচু তাকে ওষুধ।","Water below the window, a bag in the walkway and medicine on a low shelf.")}/>{hazards.map((h,i)=><button key={i} className={s.pin} style={{left:h.x+"%",top:h.y+"%"}} aria-label={h.label[k]} aria-pressed={spot===i} onClick={()=>setSpot(i)}>{n(i+1)}</button>)}</div>
 <div aria-live="polite">{spot!==null&&<p className={s.feedback}><b>{hazards[spot].label[k]} · </b>{hazards[spot].tip[k]}</p>}</div>
 <p>{t("নিজের ঘরে তাকাও। আলো, চলার পথ, ধারালো জিনিস বা চুলার পাশে এমন কী আছে যা আগেই বদলানো যায়?","Look around your own room. What could be changed in advance about lighting, walkways, sharp tools or the area near the stove?")}</p></section>
 <section {...props(1)}><h2>{t("ফার্স্ট এইড বাক্স খুলে দেখি","Open the first-aid box")}</h2><p>{t("দুর্ঘটনা ঠেকানো এক কাজ। ঘটার পর জীবন রক্ষা, অবস্থার অবনতি ঠেকানো এবং চিকিৎসা পৌঁছানো পর্যন্ত আরাম দেওয়া প্রাথমিক চিকিৎসার উদ্দেশ্য। একটি সরঞ্জাম বেছে তার কাজ দেখো।","Prevention comes before an injury. First aid aims to preserve life, prevent deterioration and give comfort until medical care arrives. Choose a supply to discover its purpose.")}</p>
 <div className={s.caseArt} aria-hidden="true"><div className={s.boxLid}/>{Tool&&<span key={kit} className={s.toolTile}><Tool size={30}/></span>}<div className={s.boxBase}>✚</div></div>
 <div className={s.actions}>{supplies.map((v,i)=><button key={i} aria-pressed={kit===i} onClick={()=>setKit(i)}>{v[0][k]}</button>)}</div><div aria-live="polite">{kit!==null&&<p className={s.feedback}>{supplies[kit][1][k]}</p>}</div></section>
 <section {...props(2)}><h2>{t("কখন বড়দের ও জরুরি সাহায্য ডাকবে?","When should you call for help?")}</h2><p>{t("প্রথমে নিজের নিরাপত্তা দেখো। কী ঘটেছে দেখে ঠিক করো কার সাহায্য দরকার। পরিস্থিতি বেছে পড়ো।","Check your own safety first. Use what you observe to decide whose help is needed. Choose a situation.")}</p>{decisions.map(([title,body])=><details key={title[1]}><summary>{title[k]}</summary><p>{body[k]}</p></details>)}</section>
 <section {...props(3)}><h2>{t("তুমি হলে কী করতে?","What would you do?")}</h2>{quiz.map((v,i)=><div key={i}><h3>{n(i+1)}. {v.q[k]}</h3><div className={s.actions}>{v.a.map((a,j)=><button key={j} aria-pressed={answers[i]===j} onClick={()=>setAnswers(old=>({...old,[i]:j}))}>{a[k]}</button>)}</div><div aria-live="polite">{answers[i]!==undefined&&<p className={s.feedback}>{answers[i]===v.key?t("ঠিক। ","Correct. "):t("আবার ভাবো। ","Try again. ")}{v.why[k]}</p>}</div></div>)}
 {Object.keys(answers).length===quiz.length&&<p role="status">{t("সঠিক সিদ্ধান্ত","Correct decisions")} · {n(quiz.filter((v,i)=>v.key===answers[i]).length)}/{n(quiz.length)}</p>}
 <details><summary>{t("বই বন্ধ করে ব্যাখ্যা করো","Explain with the book closed")}</summary><p>{t("বৃষ্টি শেষে বাড়ির এক জায়গা নিরাপদ করতে একটি পরিবর্তন বেছে নাও। সেটি কীভাবে দুর্ঘটনার কারণ দূর করে এবং দুর্ঘটনা ইতিমধ্যে ঘটলে প্রথমে কাকে ডাকবে বলো।","Choose one change to make a place safer after rain. Explain which cause it removes and who you would call first if someone were already hurt.")}</p></details>
 <p><a href={pdf}>{t("মূল পাঠ্যবই · মুদ্রিত পৃষ্ঠা ১৪–২৩","Original textbook · printed pages 14–23")} ↗</a></p>
 <details><summary>{t("প্রাথমিক চিকিৎসার তথ্যসূত্র","First-aid references")}</summary><p><a href="https://www.redcross.org.uk/first-aid/learn-first-aid">British Red Cross</a> · <a href="https://app.dghs.gov.bd/pmr/uploads/publication/418854133_1688623316.pdf">DGHS · Snakebite</a> · <a href="https://www.police.gov.bd/en/hot_line_number">Bangladesh Police · 999</a></p></details>
 <p><Link href="/learn/class-8/home-science">{t("সব অধ্যায় দেখি","All chapters")} →</Link></p></section>
 </div></main>;
}
