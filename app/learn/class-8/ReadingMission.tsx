"use client";
import {useEffect,useState} from "react";
import type {Mission} from "./missions";
import s from "./english-studio.module.css";

export default function ReadingMission({mission,title}:{mission:Mission;title:string}){
 const key="bujhi:eft:8:"+title;
 const [note,setNote]=useState("");
 const [status,setStatus]=useState("Saved only in this browser");
 const [count,setCount]=useState(0);
 const [hint,setHint]=useState("");
 const words=mission.sentence.split(" ");
 const tiles=words.map((word,i)=>({word,i}));
 const order=[...tiles.filter(t=>t.i%2),...tiles.filter(t=>!(t.i%2)).reverse()];
 const done=count===words.length;
 useEffect(()=>{
   try { setNote(localStorage.getItem(key)||""); }
   catch { setStatus("Storage unavailable. Copy your answer before leaving."); }
 },[key]);
 function write(value:string){
   setNote(value);
   try {
     if(value) localStorage.setItem(key,value);
     else localStorage.removeItem(key);
     setStatus(value?"Saved in this browser":"Note cleared");
   } catch { setStatus("Could not save. Copy your answer before leaving."); }
 }
 function choose(word:string){
   if(words[count]===word){setCount(count+1);setHint("");}
   else setHint("Try another word. Look for a word starting with “"+words[count][0]+"”.");
 }
 return <section className={s.mission}>
   <div className={s.kicker}>01 / READING JOURNAL</div>
   <h3>{mission.hunt}</h3>
   <label className={s.field}>Which detail helped you decide?
     <textarea rows={3} maxLength={800} placeholder="I noticed … so I think …" value={note} onChange={e=>write(e.target.value)}/>
   </label>
   <small role="status">{status} · {note.length}/800</small>
   <hr/>
   <div className={s.kicker}>02 / SENTENCE PUZZLE · {count} OF {words.length}</div>
   <h3>Build the sentence</h3>
   <p lang="bn">শব্দগুলো সাজিয়ে বাক্যটি তৈরি করো। আটকে গেলে Hint চাপো।</p>
   <div className={s.answerLine} aria-live="polite">{words.slice(0,count).join(" ")}{done?" ✓":" …"}</div>
   <div className={s.tiles}>{order.map(({word,i})=>
     <button type="button" key={i} disabled={i<count} onClick={()=>choose(word)}>{word}</button>)}</div>
   <p role="status">{done?"Sentence complete! Now say it with one detail changed.":hint}</p>
   {!done&&<button type="button" className={s.secondary} onClick={()=>setHint("Next word — "+words[count])}>Hint</button>}
   <button type="button" className={s.linkButton} onClick={()=>{setCount(0);setHint("")}}>Start over</button>
 </section>
}
