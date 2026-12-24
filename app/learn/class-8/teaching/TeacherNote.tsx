"use client";

import {useEffect,useId,useMemo,useRef,useState,type CSSProperties,type ReactNode} from "react";
import {Bookmark,BookOpen,Check,Download,Highlighter,NotebookPen,Pause,Play,RotateCcw,Volume2,ChevronDown,Pencil,Square} from "lucide-react";
import type {StudyEntry} from "../../../data/class8StudyTypes";
import {class8IctChapters,ictTextbookSource} from "../../../data/class8Ict";
import {localizeDeep,translate} from "../../../i18n";
import {makeChecks,makeExamples,makeTerms,misconceptionFor,type NoteQuestion} from "./teacherNoteContent";
import styles from "./TeacherNote.module.css";

export type TeacherNoteProps={
 bookId:string;title:string;entry:StudyEntry;pdfPath:string;accent?:string;scene:string;prompt:string;answer:string;examTip:string;practiceHref:string;
 lessonKey?:string;caseIsWorked?:boolean;chapter?:number;lessonEnd?:number;questions?:NoteQuestion[];
};

type Section={id:string;title:string;text:string;body:ReactNode};
const bengali=(value:number)=>value.toLocaleString("bn-BD",{useGrouping:false});
const hasBengali=(t:string)=>/[\u0980-\u09ff]/.test(t);
const bangla=(t:string)=>translate(t,"bn");
function safeRead<T>(key:string,fallback:T):T{try{const raw=localStorage.getItem(key);return raw?JSON.parse(raw) as T:fallback;}catch{return fallback;}}
function safeWrite(key:string,value:unknown){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}}

type SpeechStatus="idle"|"playing"|"paused"|"finished"|"error";
function splitSpeech(text:string):string[]{
 return text.split(/(?<=[।!?\n])\s*|\n+/u).flatMap(sentence=>{
  const result:string[]=[];let part="";
  for(const word of sentence.trim().split(/\s+/)){if(part.length+word.length>180&&part){result.push(part);part="";}part+=(part?" ":"")+word;}
  if(part)result.push(part);return result;
 }).filter(Boolean);
}
function useBengaliSpeech(text:string){
 const [supported,setSupported]=useState<boolean|null>(null),[voice,setVoice]=useState<SpeechSynthesisVoice|null>(null),[rate,setRate]=useState(1),[status,setStatus]=useState<SpeechStatus>("idle");
 const chunks=useRef<string[]>([]),index=useRef(0),run=useRef(0),utterance=useRef<SpeechSynthesisUtterance|null>(null),alive=useRef(true);
 const active=useRef(false);
 useEffect(()=>{
  alive.current=true;
  if(!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window)){setSupported(false);return;}
  setSupported(true);
  const synth=window.speechSynthesis;
  const refresh=()=>{const voices=synth.getVoices().filter(v=>v.localService&&/^bn(?:[-_]|$)/i.test(v.lang));setVoice(voices.find(v=>/^bn[-_]BD$/i.test(v.lang))??voices[0]??null);};
  refresh();synth.addEventListener("voiceschanged",refresh);const timer=window.setTimeout(refresh,1200);
  return()=>{alive.current=false;run.current++;window.clearTimeout(timer);synth.removeEventListener("voiceschanged",refresh);if(active.current)synth.cancel();active.current=false;};
 },[]);
 function stop(){run.current++;if(active.current)window.speechSynthesis.cancel();active.current=false;utterance.current=null;setStatus("idle");}
 function speakNext(token:number){
  if(!alive.current||token!==run.current||!voice)return;
  if(index.current>=chunks.current.length){active.current=false;utterance.current=null;setStatus("finished");return;}
  const u=new SpeechSynthesisUtterance(chunks.current[index.current]);
  u.lang=voice.lang;u.voice=voice;u.rate=rate;utterance.current=u;
  u.onend=()=>{if(token===run.current){index.current++;speakNext(token);}};
  u.onerror=()=>{if(token===run.current){active.current=false;setStatus("error");}};
  window.speechSynthesis.speak(u);
 }
 function play(){
  if(!voice)return;
  run.current++;const token=run.current;
  if(active.current)window.speechSynthesis.cancel();
  if(window.speechSynthesis.paused)window.speechSynthesis.resume();
  chunks.current=splitSpeech(text);index.current=0;
  if(!chunks.current.length)return;active.current=true;setStatus("playing");speakNext(token);
 }
 function pause(){if(active.current&&status==="playing"){window.speechSynthesis.pause();setStatus("paused");}}
 function resume(){if(active.current&&status==="paused"){window.speechSynthesis.resume();setStatus("playing");}}
 return {supported,voice,rate,setRate,status,play,pause,resume,stop};
}

export default function TeacherNote({bookId,title,entry:source,pdfPath,accent,scene,prompt,answer,examTip,practiceHref,lessonKey,caseIsWorked=true,chapter,lessonEnd,questions}:TeacherNoteProps){
 const entry=localizeDeep(source,"bn"),guide=entry.guide;
 const ictLesson=bookId==="ict"?class8IctChapters.flatMap(c=>c.lessons).find(l=>l.number===entry.number&&l.title===source.title):undefined;
 const id=useId();
 const storageKey="bujhi-teacher-note:v1:"+[bookId,lessonKey||[chapter??entry.number,entry.number,source.title].join(":")].join(":");
 const [saved,setSaved]=useState(false),[highlights,setHighlights]=useState<string[]>([]),[filter,setFilter]=useState(false);
 const [opened,setOpened]=useState<string[]>(["meaning"]);
 const [storageNotice,setStorageNotice]=useState("");
 const [editor,setEditor]=useState<{key:string}|null>(null),[draft,setDraft]=useState<Record<string,string>>({}),[editing,setEditing]=useState(false),[preview,setPreview]=useState(false),[draftNotice,setDraftNotice]=useState("");
 useEffect(()=>{
  setSaved(safeRead<boolean>(storageKey+":bookmarked",false)===true);
  const marks=safeRead<unknown>(storageKey+":highlights",[]);
  setHighlights(Array.isArray(marks)?marks.filter((value):value is string=>typeof value==="string"):[]);
  setOpened(["meaning"]);setFilter(false);setEditing(false);setPreview(false);setEditor(null);setDraft({});setStorageNotice("");setDraftNotice("");
  const controller=new AbortController();
  fetch("/api/me",{cache:"no-store",credentials:"same-origin",signal:controller.signal}).then(r=>r.ok?r.json():null).then(me=>{
   if(controller.signal.aborted||!me?.user?.id||typeof me.user.id!=="string"||!["teacher","admin","administrator"].includes(String(me.profile?.role).toLowerCase()))return;
   const key=storageKey+":draft:"+me.user.id;
   const candidate=safeRead<unknown>(key,{});
   const valid=candidate&&typeof candidate==="object"&&!Array.isArray(candidate)?Object.fromEntries(Object.entries(candidate).filter(([,v])=>typeof v==="string")):{};
   setDraft(valid as Record<string,string>);setEditor({key});
  }).catch(()=>{});
  return()=>controller.abort();
 },[storageKey]);
 function toggleBookmark(){const next=!saved;setSaved(next);setStorageNotice(safeWrite(storageKey+":bookmarked",next)?(next?"এই নোটটি এই ডিভাইসে বুকমার্ক হয়েছে।":"বুকমার্ক সরানো হয়েছে।"):"এই ব্রাউজারে স্থায়ী সংরক্ষণ সম্ভব হয়নি।");}
 function toggleHighlight(section:string){const next=highlights.includes(section)?highlights.filter(x=>x!==section):[...highlights,section];setHighlights(next);setStorageNotice(safeWrite(storageKey+":highlights",next)?"গুরুত্বপূর্ণ অংশগুলোর চিহ্ন হালনাগাদ হয়েছে।":"এই ব্রাউজারে স্থায়ী সংরক্ষণ সম্ভব হয়নি।");}
 const actualScene=bangla(ictLesson?.example??scene);
 const actualPrompt=bangla(prompt),actualAnswer=bangla(answer);
 const examples=makeExamples(bookId,entry,actualScene,actualPrompt,actualAnswer,caseIsWorked);
 const checks=makeChecks(entry,actualPrompt,actualAnswer,caseIsWorked,(questions??ictLesson?.questions)?.map(q=>localizeDeep(q,"bn")));
 const terms=makeTerms(entry);
 const isEnglish=bookId.startsWith("english-");
 const sectionNum=entry.sourceNumber??entry.number;
 const chapterLabel=bookId==="ict"?"পাঠ":isEnglish?"Unit":entry.part?"পাঠ":"অধ্যায় / পাঠ";
 const sectionRange=lessonEnd??ictLesson?.endNumber;
 const referenceNumber=sectionRange&&sectionRange>sectionNum?bengali(sectionNum)+"–"+bengali(sectionRange):bengali(isEnglish?(chapter??sectionNum):sectionNum);
 const pageRange=bengali(entry.pages[0])+"–"+bengali(entry.pages[1]);
 const catalogTitle=bangla(title);
 const refLabel=catalogTitle+" · NCTB ২০২৬ · "+chapterLabel+" "+referenceNumber+" · "+(isEnglish?"ইউনিটের পৃষ্ঠা":"মুদ্রিত পৃষ্ঠা")+" "+pageRange;
 const originalTip=bangla(examTip);
 const misconception=misconceptionFor(bookId,entry);
 const mapLabels=guide.outcomes.slice(0,4);
 const sections:Section[]=[
  {id:"meaning",title:"১. আসলে কী বোঝানো হচ্ছে?",text:guide.summary,body:<><p className={styles.lead}>{guide.summary}</p>{isEnglish&&!hasBengali(guide.summary)&&<p className={styles.soft}>এই ইংরেজি পাঠের বিষয়বস্তু মূল ভাষায় রাখা হয়েছে। বাংলা অনুবাদ যাচাই না থাকায় নতুন অনুবাদ তৈরি করে ভুল অর্থ দেওয়া হয়নি।</p>}</>},
  {id:"outcomes",title:"২. তোমার কী কী বুঝতে হবে?",text:guide.outcomes.join("\n"),body:<ul>{guide.outcomes.map((o,i)=><li key={i}>{o}</li>)}</ul>},
  {id:"examples",title:"৩. বাস্তব জীবনের উদাহরণ",text:examples.map((e,i)=>"উদাহরণ "+(i+1)+": "+e.situation+"\n"+e.explanation).join("\n"),body:<div className={styles.grid}>{examples.map((e,i)=><article className={styles.card} key={i}><span className={styles.kicker}>{e.worked?"সমাধানসহ উদাহরণ":"নিজে তৈরি করো / প্রয়োগ করো"} · {bengali(i+1)}</span><p>{e.situation}</p><div className={styles.explain}><b>{e.worked?"কারণ ও সমাধান":"সহায়ক ইঙ্গিত"}</b><p>{e.explanation}</p></div></article>)}</div>},
  {id:"terms",title:"৪. গুরুত্বপূর্ণ সংজ্ঞা ও শব্দ",text:terms.map(t=>[t.term,t.english,t.bangla,t.meaning].filter(Boolean).join(" — ")).join("\n"),body:<dl className={styles.terms}>{terms.map((t,i)=><div key={i}><dt>{t.term} {t.english&&<span lang="en">({t.english})</span>} {t.bangla&&<span>({t.bangla})</span>}</dt><dd>{t.meaning}</dd></div>)}</dl>},
  {id:"exam",title:"৫. পরীক্ষায় কীভাবে লিখবে?",text:[originalTip,"প্রশ্নের নম্বর ও নির্দেশনা অনুযায়ী দৈর্ঘ্য ঠিক করো।","নমুনা প্রশ্ন: "+guide.question,"নমুনা উত্তর: "+guide.answer].join("\n"),body:<><p>{originalTip}</p><div className={styles.card}><b>নমুনা প্রশ্ন</b><p>{guide.question}</p><details className={styles.reveal}><summary>নমুনা উত্তর দেখো</summary><p>{guide.answer}</p></details></div><p>সংক্ষিপ্ত উত্তরে সরাসরি মূল কথা ও চাইলে একটি প্রাসঙ্গিক উদাহরণ দাও। ব্যাখ্যামূলক উত্তরে কারণ, প্রক্রিয়া বা প্রমাণ যোগ করো। প্রশ্নের নির্দেশনা ও নম্বর অনুযায়ী দৈর্ঘ্য ঠিক করো।</p><p className={styles.soft}>প্রশ্নটি BUJHI-এর শেখার সহায়ক নমুনা; বিগত পরীক্ষার প্রশ্ন বা নির্দিষ্ট নম্বরের নিশ্চয়তা নয়।</p><a className={styles.button} href={practiceHref}><BookOpen size={16}/> অধ্যায়ের অনুশীলন ও MCQ</a></>},
  {id:"mistake",title:"৬. সাধারণ ভুল ধারণা",text:misconception?misconception[0]+"। "+misconception[1]:guide.remember,body:<div className={styles.explain}>{misconception?<><b>ভুল ধারণা</b><p>{misconception[0]}</p><b>সঠিক ব্যাখ্যা</b><p>{misconception[1]}</p></>:<><b>পাঠের গুরুত্বপূর্ণ সতর্কতা</b><p>{guide.remember}</p><p className={styles.soft}>মূল পাঠের নিয়ম বা ঘটনার সঙ্গে উত্তর মিলিয়ে নাও।</p></>}</div>},
  {id:"memory",title:"৭. মনে রাখার সহজ উপায়",text:[entry.title,...mapLabels,guide.remember].join("। "),body:<><figure className={styles.map} aria-label="পাঠের ধারণা মানচিত্র"><div className={styles.mapCenter}>{entry.title}</div><div className={styles.connector} aria-hidden/><div className={styles.mapLeaves}>{mapLabels.map((item,i)=><div key={i}>{item}</div>)}</div><figcaption>পাঠের মূল শিরোনাম থেকে প্রতিটি শেখার উদ্দেশ্য মনে রাখো।</figcaption></figure><p>{guide.remember}</p></>},
  {id:"check",title:"৮. নিজেকে যাচাই করো",text:checks.map(q=>q.prompt).join("\n"),body:<><p>আগে নিজের ভাষায় উত্তর ভাবো বা খাতায় লেখো। তারপর উত্তর খুলে মিলিয়ে নাও।</p>{checks.map((q,i)=><article className={styles.question} key={i}><span className={styles.qNumber}>{bengali(i+1)}</span><div><p>{q.prompt}</p><details className={styles.reveal}><summary>উত্তর ও ব্যাখ্যা</summary><p>{q.answer}</p></details></div></article>)}</>},
  {id:"sources",title:"৯. রেফারেন্স",text:refLabel+"। "+source.title,body:<><p><b>{refLabel}</b></p><p>{entry.title}{entry.author&&" · "+entry.author}{entry.part&&" · "+entry.part}</p><a className={styles.button} href={pdfPath} target="_blank" rel="noopener noreferrer"><BookOpen size={17}/> মূল NCTB পাঠ্যবই খুলে দেখো</a>{bookId==="ict"&&<p><a href={ictTextbookSource.catalogUrl} target="_blank" rel="noopener noreferrer">NCTB-এর বইয়ের তালিকা</a> · {ictTextbookSource.edition}</p>}<p className={styles.soft}>{isEnglish?"ইংরেজির এই ক্ষুদ্র পাঠটি সংশ্লিষ্ট ইউনিটের মধ্যে; আলাদা ছাপা পৃষ্ঠাসীমা নির্ধারিত নেই।":"বইয়ের মুদ্রিত পৃষ্ঠা নম্বর; PDF দেখার অ্যাপের পৃষ্ঠা গণনা ভিন্ন হতে পারে।"} এই নোট ব্যাখ্যা ও অনুশীলনের সহায়িকা; পূর্ণ পাঠ ও শিক্ষকের নির্দেশনার জন্য মূল বই ব্যবহার করো।</p></>}
 ];
 const speechText=useMemo(()=>entry.title+"। "+sections.map(s=>s.title+"। "+(preview&&draft[s.id]?draft[s.id]:s.id==="exam"?originalTip+"। "+guide.question:s.text)).join("\n"),[entry.title,guide.summary,actualScene,actualPrompt,actualAnswer,originalTip,preview,draft,storageKey]); // text is built from the visible lesson, never from hidden check answers
 const speech=useBengaliSpeech(speechText);
 const visibleSections=filter?sections.filter(s=>highlights.includes(s.id)):sections;
 function toggleSection(section:string){setOpened(old=>old.includes(section)?old.filter(x=>x!==section):[...old,section]);}
 function startEditing(){
  if(!editor)return;setDraft(current=>Object.fromEntries(sections.map(s=>[s.id,current[s.id]??s.text])));setEditing(true);setPreview(false);setDraftNotice("");
 }
 function saveDraft(){if(!editor)return;setDraftNotice(safeWrite(editor.key,draft)?"খসড়া এই ডিভাইসে সংরক্ষিত হয়েছে। এখনও প্রকাশিত হয়নি।":"এই ডিভাইসে খসড়া সংরক্ষণ সম্ভব হয়নি। JSON রপ্তানি করতে পারো।");setEditing(false);}
 function exportDraft(){if(!editor)return;const blob=new Blob([JSON.stringify({version:1,bookId,lessonKey:lessonKey??storageKey,lesson:source.title,pages:entry.pages,sections:draft,exportedAt:new Date().toISOString(),status:"local-review-draft"},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="bujhi-teacher-note-"+bookId+"-"+entry.number+".json";a.click();window.setTimeout(()=>URL.revokeObjectURL(url),1000);}
 return <section lang="bn" data-no-translate className={styles.root} style={{"--note-accent":accent??"#8d2d29"} as CSSProperties} aria-label="শিক্ষকের নোট">
  <header className={styles.head}><div className={styles.title}><NotebookPen size={25}/><div><p className={styles.kicker}>TEACHER’S NOTE · শ্রেণি ৮</p><h3>{entry.title}</h3><p className={styles.soft}>মূল ধারণা, প্রয়োগ, পরীক্ষা ও পুনরালোচনা</p></div></div><button type="button" className={styles.button} aria-pressed={saved} onClick={toggleBookmark}><Bookmark size={17} fill={saved?"currentColor":"none"}/>{saved?"বুকমার্ক করা":"বুকমার্ক"}</button></header>
  <div className={styles.audio}><div className={styles.audioHead}><Volume2 size={20}/><b>শুনে বুঝি</b><small>{speech.voice?speech.voice.name:"বাংলা কণ্ঠস্বর"}</small></div>
    <div className={styles.controls}>
      <button type="button" className={styles.primary} disabled={!speech.voice} onClick={speech.status==="paused"?speech.resume:speech.play}>{speech.status==="paused"?<Play size={16}/>:<Volume2 size={17}/>} {speech.status==="paused"?"আবার চালাও":"শুনে বুঝি"}</button>
      <button type="button" className={styles.button} disabled={speech.status!=="playing"} onClick={speech.pause}><Pause size={16}/> বিরতি</button>
      <button type="button" className={styles.iconButton} disabled={!speech.voice} onClick={speech.play} aria-label="শুরু থেকে আবার শোনো" title="শুরু থেকে"><RotateCcw size={18}/></button>
      <button type="button" className={styles.iconButton} disabled={!["playing","paused"].includes(speech.status)} onClick={speech.stop} aria-label="বন্ধ করো" title="বন্ধ"><Square size={16}/></button>
      <label className={styles.speed}>গতি<select value={speech.rate} onChange={e=>speech.setRate(Number(e.target.value))} disabled={["playing","paused"].includes(speech.status)}><option value=".75">০.৭৫×</option><option value="1">১×</option><option value="1.25">১.২৫×</option><option value="1.5">১.৫×</option></select></label>
    </div>
    <p role="status" className={styles.soft}>{speech.supported===null?"কণ্ঠস্বর পরীক্ষা হচ্ছে…":!speech.supported?"এই ব্রাউজারে পড়ে শোনানোর সুবিধা নেই।":!speech.voice?"এই ডিভাইসে বাংলা অফলাইন কণ্ঠস্বর পাওয়া যায়নি। ডিভাইসের ভাষা বা Text-to-speech সেটিংসে বাংলা voice যোগ করে আবার চেষ্টা করো।":speech.status==="error"?"কণ্ঠস্বর চালানো যায়নি। ডিভাইস সেটিংস দেখে আবার চেষ্টা করো।":speech.status==="playing"?"নোট পড়া হচ্ছে…":speech.status==="paused"?"বিরতিতে আছে।":speech.status==="finished"?"নোট পড়া শেষ।":"ডিভাইসের বাংলা কণ্ঠ ব্যবহার করা হবে। গতি পাল্টাতে পড়া বন্ধ করে নতুন গতি বেছে নাও।"}</p>
  </div>
  <div className={styles.toolbar}><button className={styles.button} type="button" aria-pressed={filter} onClick={()=>setFilter(!filter)}><Highlighter size={16}/>{filter?"সব অংশ দেখো":"গুরুত্বপূর্ণ অংশগুলো"} · {bengali(highlights.length)}</button><button type="button" className={styles.button} onClick={()=>setOpened(opened.length===sections.length?[]:sections.map(s=>s.id))}>{opened.length===sections.length?"সব গুটিয়ে রাখো":"সব খুলে দেখো"}</button></div>
  {storageNotice&&<p className={styles.storageNotice} role="status">{storageNotice}</p>}
  {filter&&!visibleSections.length&&<p className={styles.soft}>এখনও কোনো অংশ চিহ্নিত করা হয়নি। সব অংশ খুলে গুরুত্বপূর্ণ অংশে মার্ক চাপো।</p>}
  <div className={styles.sections}>
   {visibleSections.map(section=><article key={section.id} className={styles.section} data-highlight={highlights.includes(section.id)}><div className={styles.sectionHead}><button type="button" className={styles.sectionToggle} aria-expanded={opened.includes(section.id)} aria-controls={id+"-"+section.id} onClick={()=>toggleSection(section.id)}><span>{section.title}</span><ChevronDown size={18}/></button><button className={styles.highlight} type="button" aria-label={section.title+" গুরুত্বপূর্ণ হিসেবে চিহ্নিত"} aria-pressed={highlights.includes(section.id)} title="গুরুত্বপূর্ণ হিসেবে চিহ্নিত" onClick={()=>toggleHighlight(section.id)}><Highlighter size={18}/></button></div><div className={styles.body} id={id+"-"+section.id} hidden={!opened.includes(section.id)}>{preview&&draft[section.id]?<p className={styles.draftText}>{draft[section.id]}</p>:section.body}</div></article>)}
  </div>
  {editor&&<aside className={styles.editor}><h4><Pencil size={17}/> শিক্ষক / প্রশাসকের স্থানীয় খসড়া</h4><p>শুধু এই ডিভাইসে সম্পাদনা করে পর্যালোচনার জন্য JSON রপ্তানি করা যায়। এটি শিক্ষার্থীদের জন্য প্রকাশিত নোট পরিবর্তন করবে না।</p><div className={styles.controls}><button type="button" className={styles.button} onClick={startEditing}><Pencil size={16}/> খসড়া সম্পাদনা</button>{Object.keys(draft).length>0&&<><button type="button" className={styles.button} aria-pressed={preview} onClick={()=>{speech.stop();setPreview(!preview);setEditing(false);}}>{preview?"প্রকাশিত নোট দেখো":"খসড়ার প্রিভিউ"}</button><button type="button" className={styles.button} onClick={exportDraft}><Download size={17}/> JSON রপ্তানি</button></>}</div>{preview&&<p className={styles.warning}>খসড়ার প্রিভিউ চলছে। এই লেখা প্রকাশিত নয়।</p>}{editing&&<div className={styles.form}>{sections.map(section=><label key={section.id}>{section.title}<textarea rows={3} maxLength={8000} value={draft[section.id]??section.text} onChange={e=>setDraft(old=>({...old,[section.id]:e.target.value}))}/></label>)}<div className={styles.controls}><button className={styles.primary} type="button" onClick={saveDraft}><Check size={17}/> স্থানীয় খসড়া সংরক্ষণ</button><button className={styles.button} type="button" onClick={()=>setEditing(false)}>বন্ধ</button></div></div>}{draftNotice&&<p role="status">{draftNotice}</p>}</aside>}
 </section>;
}
