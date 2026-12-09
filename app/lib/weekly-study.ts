
import {studentBookCatalog,type StudentClassKey} from "../data/nctbBooks";
import {studyBooks} from "../data/class8StudyBooks";
export type Task={id:string;book:string;chapter:number;title:string;day:number;href:string;revision:boolean};
export type Config={books:string[];midterm:string;final:string;scope:Record<string,string>};
export type Result={start:string;correct:number;total:number};
export type Week={start:string;tasks:Task[];done:string[];marks:Record<string,boolean>};
export type StudyState={version:1;grade:StudentClassKey;config:Config;week:Week;learned:string[];review:string[];days:string[];history:Result[]};
export const todayDhaka=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
export const addDays=(d:string,n:number)=>new Date(Date.parse(d+"T00:00:00Z")+n*86400000).toISOString().slice(0,10);
export const distance=(a:string,b:string)=>Math.round((Date.parse(b+"T00:00:00Z")-Date.parse(a+"T00:00:00Z"))/86400000);
export const validDate=(s:unknown):s is string=>typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s+"T00:00:00Z").toISOString().slice(0,10)===s;
export function streak(days:string[],today:string){
 const set=new Set(days);let d=set.has(today)?today:addDays(today,-1),n=0;
 while(set.has(d)){n++;d=addDays(d,-1)}return n;
}
export function defaultConfig(grade:StudentClassKey,meta:Record<string,unknown>):Config{
 return {books:studentBookCatalog[grade].filter(b=>b.category==="core").map(b=>b.id),midterm:validDate(meta.next_midterm_date)?meta.next_midterm_date:"",final:validDate(meta.next_final_date)?meta.next_final_date:"",scope:{}};
}
export function cleanConfig(grade:StudentClassKey,raw:unknown):Config{
 if(!raw||typeof raw!=="object")throw Error("Invalid study settings");
 const r=raw as Partial<Config>, allowed=studentBookCatalog[grade].map(b=>b.id);
 const books=Array.isArray(r.books)?[...new Set(r.books.filter(b=>typeof b==="string"&&allowed.includes(b)))]:[];
 if(!books.length)throw Error("Choose at least one subject");
 const scope:Record<string,string>={};
 for(const b of books){const s=r.scope?.[b];if(typeof s==="string"&&s.trim()){
  const value=s.trim().slice(0,100);
  const all=grade==="8"?studyBooks.find(x=>x.id===b)?.entries||[]:[];
  if(all.length){
   if(!/^\d+(?:\s*[-,]\s*\d+)*$/.test(value))throw Error("Use chapter numbers, e.g. 1-3,5, for "+b);
   for(const segment of value.split(",")){const [a,z]=segment.split("-").map(Number);if(a<1||a>all.length||(z!==undefined&&(z<a||z>all.length)))throw Error("Chapter range is outside the textbook: "+b)}
  }
  scope[b]=value;
 }}
 return {books,midterm:validDate(r.midterm)?r.midterm:"",final:validDate(r.final)?r.final:"",scope};
}
function entries(grade:StudentClassKey,book:string,scope:string|undefined){
 if(grade!=="8")return [];
 const all=studyBooks.find(b=>b.id===book)?.entries||[];
 if(!scope||!/^\d+(?:\s*[-,]\s*\d+)*$/.test(scope))return all;
 const selected=new Set<number>();
 for(const item of scope.split(",")){const [a,b]=item.split("-").map(Number);for(let n=a;n<=(b??a)&&n<=all.length;n++)selected.add(n)}
 return all.filter(e=>selected.has(e.number));
}
export function makeWeek(s:StudyState,start:string):Week{
 const deadline=[s.config.midterm,s.config.final].filter(d=>d>=start).sort()[0];
 const weeks=deadline?Math.max(1,Math.ceil(distance(start,deadline)/7)):12;
 const queues=s.config.books.map(book=>{
  const e=entries(s.grade,book,s.config.scope[book]);const catalog=studentBookCatalog[s.grade].find(b=>b.id===book)!;
  if(!e.length){
   const sections=(s.config.scope[book]||"").split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean);
   const units=sections.length?sections:[catalog.title];
   const all=units.map((title,index)=>({id:book+":textbook:"+index,book,chapter:0,title,day:0,href:catalog.pdfPath,revision:s.review.includes(book+":textbook:"+index)}));
   const pending=all.filter(t=>!s.learned.includes(t.id)||s.review.includes(t.id));
   return (pending.length?pending.sort((a,b)=>Number(b.revision)-Number(a.revision)):all).slice(0,Math.min(3,Math.max(1,Math.ceil(units.length/weeks))));
  }
  const remaining=e.filter(x=>!s.learned.includes(book+":"+x.number)||s.review.includes(book+":"+x.number));
  const ordered=[...remaining.filter(x=>s.review.includes(book+":"+x.number)),...remaining.filter(x=>!s.review.includes(book+":"+x.number))];
  const count=Math.max(1,Math.ceil(ordered.length/weeks));
  return (ordered.length?ordered.slice(0,Math.min(3,count)):e.slice((Math.floor(Date.parse(start)/604800000)%e.length),(Math.floor(Date.parse(start)/604800000)%e.length)+1)).map(x=>({id:book+":"+x.number,book,chapter:x.number,title:x.title,day:0,href:"/learn/class-8/"+book+"/chapter-"+x.number,revision:s.learned.includes(book+":"+x.number)||s.review.includes(book+":"+x.number)}));
 });
 const tasks:Task[]=[];
 for(let round=0;round<3;round++)for(const q of queues)if(q[round]&&tasks.length<Math.max(24,queues.length))tasks.push({...q[round],day:tasks.length%6});
 return {start,tasks,done:[],marks:{}};
}
export function newState(grade:StudentClassKey,meta:Record<string,unknown>,today:string):StudyState{
 const s:StudyState={version:1,grade,config:defaultConfig(grade,meta),week:{start:today,tasks:[],done:[],marks:{}},learned:[],review:[],days:[],history:[]};
 s.week=makeWeek(s,today);return s;
}
export function rollover(s:StudyState,today:string):StudyState{
 if(distance(s.week.start,today)<7)return s;
 const marks=Object.values(s.week.marks);
 const history=[...s.history,{start:s.week.start,correct:marks.filter(Boolean).length,total:marks.length}].slice(-12);
 const review=[...new Set([...s.review,...s.week.tasks.filter(t=>!s.week.done.includes(t.id)||s.week.marks[t.id]!==true).map(t=>t.id)])].slice(-800);
 const next={...s,history,review};next.week=makeWeek(next,today);return next;
}
export function questionFor(task:Task){
 const guide=task.chapter?studyBooks.find(b=>b.id===task.book)?.entries.find(e=>e.number===task.chapter)?.guide:undefined;
 return guide?{prompt:guide.question,answer:guide.answer,activity:guide.activity,verified:true}:{prompt:"Close the textbook and explain the main idea. Then solve one exercise from your assigned section. / বই বন্ধ করে মূল ধারণা লেখো, তারপর নির্ধারিত অংশের একটি অনুশীলনী সমাধান করো।",answer:"Compare your work with the textbook or ask your teacher. / বই অথবা শিক্ষকের সাহায্যে উত্তর যাচাই করো।",activity:"",verified:false};
}
export function applyAction(s:StudyState,action:Record<string,unknown>,today:string):StudyState{
 if(action.type==="settings"){
  const config=cleanConfig(s.grade,action.config);
  const next={...s,config};const plan=makeWeek(next,s.week.start);
  const ids=new Set(plan.tasks.map(t=>t.id));
  next.week={...plan,done:s.week.done.filter(id=>ids.has(id)),marks:Object.fromEntries(Object.entries(s.week.marks).filter(([id])=>ids.has(id)))};
  return next;
 }
 const task=s.week.tasks.find(t=>t.id===action.id);
 if(!task)throw Error("This task is not in the current plan");
 if(action.type==="complete"){
  if(today<addDays(s.week.start,task.day))throw Error("This task is scheduled for a later day");
  if(s.week.done.includes(task.id))return s;
  return {...s,week:{...s.week,done:[...s.week.done,task.id]},days:[...new Set([...s.days,today])].slice(-400)};
 }
 if(action.type==="assess"){
  if(today<addDays(s.week.start,6))throw Error("Weekly review opens on day seven");
  if(!s.week.done.includes(task.id)||typeof action.correct!=="boolean")throw Error("Complete the lesson before assessing it");
  const correct=action.correct;
  const learned=correct?[...new Set([...s.learned,task.id])].slice(-800):s.learned.filter(id=>id!==task.id);
  const review=correct?s.review.filter(id=>id!==task.id):[...new Set([...s.review,task.id])].slice(-800);
  return {...s,learned,review,days:[...new Set([...s.days,today])].slice(-400),week:{...s.week,marks:{...s.week.marks,[task.id]:correct}}};
 }
 throw Error("Unknown study action");
}
