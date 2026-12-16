"use client";
import {useEffect,useRef,useState} from "react";
import {Headphones,Volume2,Square,BookOpen,Mic,PenLine,RotateCcw,CheckCircle2} from "lucide-react";
import {reading,grammar,type EnglishPractice} from "./englishPractice";
import ReadingMission from "./ReadingMission";
import {missions} from "./missions";
import s from "./english-studio.module.css";
import EnglishPicture,{lessonPhoto} from "./EnglishPicture";

type Review={stage:number;due:number};
const gaps=[1,3,7,14,30];
const normal=(v:string)=>v.toLowerCase().trim().replace(/[.!?]+$/,"").replace(/\s+/g," ");
export default function EnglishStudio({bookId,chapter,pdfPath,pages}:{bookId:"english-for-today"|"english-grammar";chapter:number;pdfPath:string;pages:[number,number]}){
 const lessons=(bookId==="english-for-today"?reading:grammar)[chapter-1];
 const [index,setIndex]=useState(0);
 const detail=useRef<HTMLDivElement>(null);
 useEffect(()=>{const read=()=>{const n=Number(new URLSearchParams(window.location.search).get("lesson"));if(Number.isInteger(n)&&n>=1&&n<=(lessons?.length||0))setIndex(n-1);else setIndex(0)};read();window.addEventListener("popstate",read);return()=>window.removeEventListener("popstate",read)},[bookId,chapter,lessons]);
 function choose(i:number){setIndex(i);const url=new URL(window.location.href);url.searchParams.set("lesson",String(i+1));window.history.replaceState(window.history.state,"",url);requestAnimationFrame(()=>detail.current?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"}))}
 if(!lessons?.length)return null;
 return <section id="study-summary" className={s.studio} aria-label="English practice studio">
  <header className={s.heading}><div><small>BUJHI · ENGLISH STUDIO</small><h2>{bookId==="english-for-today"?"Step into the story":"English is something you do."}</h2><p>{bookId==="english-for-today"?"ছবি থেকে গল্পটা ভাবো। বই থেকে সূত্র খুঁজে নিজের ভাষায় উত্তর দাও।":"Hear it. Understand it. Use it. Come back to it."}</p></div><img src="/mascot/bujhi-320.webp" width="72" height="88" alt=""/></header>
  <nav className={s.photoLessons} aria-label="Choose a lesson">{lessons.map((item,i)=>{const scene=bookId==='english-for-today'?missions[item[0]]:undefined;const photo=scene?{local:scene.src,url:''}:lessonPhoto(bookId,chapter,i);return <button type="button" key={i} aria-pressed={index===i} onClick={()=>choose(i)}>{photo&&<img src={photo.local||photo.url} alt="" loading={chapter===1&&bookId==="english-for-today"?"eager":"lazy"} decoding="async" onError={e=>{const img=e.currentTarget;if(!img.dataset.fallback&&photo.local&&photo.url){img.dataset.fallback="1";img.src=photo.url}else img.style.display="none"}}/>}<span><small>{bookId==="english-for-today"?"Lesson "+(i+1):"Practice "+(i+1)}</small><strong>{item[0]}</strong></span></button>})}</nav>
  <div ref={detail} className={s.lessonDetail}>
  <Practice key={bookId+":"+chapter+":"+index} item={lessons[index]} reviewKey={"bujhi-english-review:"+bookId+":"+chapter+":"+index} pdfPath={pdfPath} pages={pages} bookId={bookId} chapter={chapter} index={index}/>
  </div>
 </section>
}
function Practice({item,reviewKey,pdfPath,pages,bookId,chapter,index}:{item:EnglishPractice;reviewKey:string;pdfPath:string;pages:[number,number];bookId:"english-for-today"|"english-grammar";chapter:number;index:number}){
 const [title,script,word,meaning,question,answer,task]=item;
 const mission=bookId==='english-for-today'?missions[title]:undefined;
 const [rate,setRate]=useState(1),[playing,setPlaying]=useState(false),[available,setAvailable]=useState(false),[audioError,setAudioError]=useState("");
 const [transcript,setTranscript]=useState(false),[guess,setGuess]=useState(""),[reference,setReference]=useState(false),[vocab,setVocab]=useState(""),[checked,setChecked]=useState(false),[written,setWritten]=useState(""),[spoken,setSpoken]=useState(false),[review,setReview]=useState<Review|null>(null),[saveError,setSaveError]=useState(false);
 const [bookOpen,setBookOpen]=useState(false),[bookText,setBookText]=useState("");
 const driveId=pdfPath.match(/drive\.google\.com\/file\/d\/([\w-]+)/)?.[1];
 const preview=driveId?"https://drive.google.com/file/d/"+driveId+"/preview":pdfPath;
 const utterance=useRef<SpeechSynthesisUtterance|null>(null);
 useEffect(()=>{setAvailable("speechSynthesis" in window&&"SpeechSynthesisUtterance" in window);try{const saved=JSON.parse(localStorage.getItem(reviewKey)||"null");if(saved&&Number.isInteger(saved.stage)&&saved.stage>=0&&Number.isFinite(saved.due))setReview(saved)}catch{}return()=>{if(utterance.current&&"speechSynthesis" in window){utterance.current.onend=null;utterance.current.onerror=null;window.speechSynthesis.cancel()}}},[reviewKey]);
 function play(text:string){
  if(!available)return;const synth=window.speechSynthesis;
  if(utterance.current){utterance.current.onend=null;utterance.current.onerror=null;}synth.cancel();setAudioError("");
  const u=new SpeechSynthesisUtterance(text);u.lang="en-GB";u.rate=rate;
  const voices=synth.getVoices(),voice=voices.find(v=>v.lang.toLowerCase()==="en-gb"&&v.localService)||voices.find(v=>v.lang.toLowerCase().startsWith("en")&&v.localService)||voices.find(v=>v.lang.toLowerCase()==="en-gb")||voices.find(v=>v.lang.toLowerCase().startsWith("en"));
  if(voice){u.voice=voice;u.lang=voice.lang;}
  utterance.current=u;setPlaying(true);u.onend=()=>setPlaying(false);u.onerror=()=>{setPlaying(false);setAudioError("Audio could not play. Check your device's English speech voice and try again.")};synth.speak(u);
 }
 function stop(){if(utterance.current){utterance.current.onend=null;utterance.current.onerror=null;}window.speechSynthesis.cancel();setPlaying(false)}
 function schedule(remembered:boolean){const stage=remembered?Math.min(gaps.length-1,(review?.stage??-1)+1):0;const next={stage,due:Date.now()+gaps[stage]*86400000};try{localStorage.setItem(reviewKey,JSON.stringify(next));setReview(next);setSaveError(false)}catch{setSaveError(true)}}
 const right=normal(vocab)===normal(word);
 return <div className={s.flow}>
  {mission?<figure className={s.scene}>
   <img src={mission.src} alt={mission.alt} width={500} height={327}/>
   <figcaption><small>LESSON {index+1} / {title}</small><h3>{mission.hook}</h3><p>{mission.hunt}</p><small>AI-generated scene · BUJHI</small></figcaption>
  </figure>:<figure className={s.picturePage}><EnglishPicture bookId={bookId} chapter={chapter} index={index} title={title}/><figcaption><div><small>LOOK FIRST · PICTURE TALK</small><h3>{title}</h3><p>Look closely at the photograph. Name two things you can see. What might happen next? Say your ideas aloud before you read.</p></div><span>REAL-WORLD PHOTO</span></figcaption></figure>}
  <section className={s.bookSpread} aria-label="Original textbook"><div className={s.kicker}><BookOpen size={18}/> FROM THE BOOK</div><h3>Read the NCTB text.</h3><p>Open the original textbook and find <strong>{title}</strong> or its corresponding practice topic in printed pages {pages[0]}–{pages[1]} of this unit or section. Read the text, pictures and exercises in their original form.</p><div className={s.bookActions}><button className={s.secondary} type="button" aria-expanded={bookOpen} aria-controls="english-book-viewer" onClick={()=>setBookOpen(v=>!v)}>{bookOpen?"Close textbook":"Read textbook here"}</button><a href={pdfPath} target="_blank" rel="noopener noreferrer">Open full PDF ↗</a></div>{bookOpen&&<div id="english-book-viewer" className={s.bookViewer}><iframe src={preview} title="Original NCTB textbook" loading="lazy" allowFullScreen/><p>If the preview does not load, use Open full PDF. Page numbering in the viewer may differ from printed pages.</p></div>}
   <details className={s.readAloud}><summary>Listen to a textbook paragraph</summary><p>Paste a passage from your textbook to hear its exact words. The text stays in this open lesson; it is not saved to Bujhi.</p><label className={s.field}>Text from your book<textarea rows={4} maxLength={5000} value={bookText} onChange={e=>setBookText(e.target.value)} placeholder="Paste the paragraph you are reading…"/></label><div className={s.audio}><button type="button" disabled={!available||!bookText.trim()} onClick={()=>playing?stop():play(bookText)}>{playing?<Square size={18}/>:<Volume2 size={18}/>} {playing?"Stop":"Listen to textbook text"}</button></div></details>
  </section>
  {mission&&<ReadingMission title={title} mission={mission}/>}
  <section className={s.listening} id="english-listen"><div className={s.kicker}><Headphones size={18}/> THE LISTENING ROOM</div><h3>{title}</h3><p>Listen for the meaning before reading. Can you answer the question below?</p>
   <div className={s.audio}><button type="button" disabled={!available} onClick={()=>playing?stop():play(script)}>{playing?<Square size={20}/>:<Volume2 size={20}/>} {playing?"Stop":"Listen to this lesson"}</button><label>Speed <select value={rate} onChange={e=>setRate(Number(e.target.value))}><option value={.75}>Slow</option><option value={1}>Normal</option></select></label></div>
   <small>Original Bujhi practice audio · generated using your browser’s English voice, not an official recording.</small>{!available&&<p role="status">Speech playback is unavailable on this device. You can still read the transcript.</p>}{audioError&&<p role="alert">{audioError}</p>}
   <label className={s.field}>{question}<input value={guess} onChange={e=>{setGuess(e.target.value);setReference(false)}} placeholder="Write what you understood"/></label>
   <button type="button" className={s.linkButton} onClick={()=>setTranscript(v=>!v)} aria-expanded={transcript}>{transcript?"Hide transcript":"Read the transcript"}</button>
   {transcript&&<div className={s.transcript}>{script}<button type="button" disabled={!available} onClick={()=>play(script)} aria-label="Replay transcript"><Volume2 size={18}/></button></div>}
   <button type="button" className={s.secondary} disabled={!guess.trim()} onClick={()=>setReference(true)}>Compare with reference</button>
   {reference&&<p role="status" className={s.feedback}>Reference: {answer}. Check the meaning of your answer; different wording can also be correct.</p>}
  </section>
  <section className={s.paper}><div className={s.kicker}><BookOpen size={18}/> LANGUAGE DETECTIVE</div><h3>Find the word.</h3><div className={s.pictureWord}>{mission?<img className={s.clueImage} src={mission.src} alt={mission.alt}/>:<EnglishPicture bookId={bookId} chapter={chapter} index={index} title={title} compact/>}<div><small>PICTURE CLUE</small><p>{meaning}</p></div></div><label className={s.field}>Recall the word or phrase<input value={vocab} onChange={e=>{setVocab(e.target.value);setChecked(false)}} onKeyDown={e=>{if(e.key==="Enter"&&vocab.trim())setChecked(true)}} placeholder="Type from memory"/></label><button type="button" className={s.secondary} disabled={!vocab.trim()} onClick={()=>setChecked(true)}>Check</button>
   {checked&&<div className={s.feedback} role="status">{right?"Correct!":"The target is: "+word+". Try again from memory."}<button type="button" className={s.linkButton} disabled={!available} onClick={()=>play(word)}><Volume2 size={16}/> Hear the word</button></div>}
   <details><summary>See the word and meaning</summary><p><strong>{word}</strong> — {meaning} <button type="button" className={s.linkButton} disabled={!available} onClick={()=>play(word)} aria-label={"Hear "+word}><Volume2 size={16}/></button></p></details>
  </section>
  <section className={s.paper}><div className={s.kicker}><Mic size={18}/> SAY IT YOURSELF</div><h3>Listen, pause, repeat.</h3><p>Play the model again. Pause between sentences, imitate the rhythm, then speak without looking. No microphone recording is required.</p><button type="button" className={s.secondary} disabled={!available} onClick={()=>play(script)}>Replay model <Volume2 size={17}/></button><p><strong>Speaking mission:</strong> {task}</p><label className={s.check}><input type="checkbox" checked={spoken} onChange={e=>setSpoken(e.target.checked)}/> I said my own answer aloud.</label></section>
  <section className={s.paper}><div className={s.kicker}><PenLine size={18}/> WRITER'S CORNER</div><h3>Make it yours.</h3><p>{task}</p><p className={s.note}>Use the picture at the start of the lesson for inspiration, or connect the prompt to your own life.</p><label className={s.field}>Your own English<textarea rows={4} maxLength={2000} value={written} onChange={e=>setWritten(e.target.value)} placeholder="Write in English. Make your meaning clear."/></label><details><summary>Self-check your writing</summary><p>Did I answer the task? Are the ideas in a clear order? Did I use appropriate vocabulary, sentence forms and punctuation? Read it aloud and revise.</p></details><p className={s.note}>Drafts stay in this open lesson. This is self-practice, not automated grading.</p><a className={s.textbook} href={pdfPath} target="_blank" rel="noopener noreferrer"><BookOpen size={18}/> Open the original NCTB passage and exercises</a></section>
  <section className={s.review}><div className={s.kicker}><RotateCcw size={18}/> REMEMBER TOMORROW</div><h3>Try again without looking.</h3><p>Recall the target word and retell the idea. Rate your recall after trying.</p><div className={s.audio}><button type="button" disabled={!checked} onClick={()=>schedule(false)}>Need practice</button><button type="button" disabled={!checked||!right||!spoken||!written.trim()} onClick={()=>schedule(true)}><CheckCircle2 size={18}/> Remembered</button></div>
   {review&&<p role="status">{review.due<=Date.now()?"Review due now.":"Next review: "+new Date(review.due).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}</p>}{saveError&&<p role="alert">Could not save the review on this device.</p>}<small>Review dates are stored only in this browser. No notification is scheduled.</small>
  </section>
 </div>
}
