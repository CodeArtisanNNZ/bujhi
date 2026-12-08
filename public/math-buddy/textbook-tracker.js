"use strict";
(() => {
 const p = new URLSearchParams(location.search);
 const english = p.get("lang") === "en";
 const tr = (bn,en) => english ? en : bn;
 const lang = english ? 1 : 0;
 const num = n => String(n).replace(/[0-9]/g,c=>english?c:"০১২৩৪৫৬৭৮৯"[Number(c)]);
 const c = Math.max(1,Math.min(textbookExercises.length,Math.trunc(Number(p.get("chapter")))||1));
 const sampleGroup=(ci)=>["sample-"+(ci+1),textbookSampleSpans[ci],Array.from({length:chapters[ci].en.length},(_,i)=>i),"নমুনা প্রশ্ন","Sample questions"];
 const allGroups=textbookExercises.map((group,ci)=>[...group,sampleGroup(ci)]);
 const entries=allGroups[c-1];
 const $ = id => document.getElementById(id);
 const set = (id,bn,en) => { $(id).textContent=tr(bn,en); };
 const source = "https://drive.google.com/file/d/1Gd3eWnUsnTey63B4mjTyLfb5iYLD1J-p/view";
 const key = "bujhi-nctb-2026-exercise-tracker-v1";
 let stored = {};
 try { const old=JSON.parse(localStorage.getItem(key)||"{}"); if(old && typeof old==="object" && !Array.isArray(old)) stored=old; } catch {}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify(stored));}catch{}};
 const statuses=["new","retry","done"];
 set("textbook-title","মূল বইয়ের অনুশীলনী","Textbook exercise navigator");
 set("textbook-intro","২০২৬ এনসিটিবি বাংলা সংস্করণ। বই খুলে নির্দিষ্ট প্রশ্নটি করো, তারপর নিজের অগ্রগতি চিহ্নিত করো।","2026 NCTB Bangla edition. Open the book, work on the numbered question, and record your progress.");
 set("textbook-choose","অনুশীলনী বেছে নাও","Choose exercise");
 set("textbook-full","মূল বই খুলে দেখি","Open original textbook");
 $("textbook-full").href=source;
 set("textbook-chapter","অধ্যায়ের PDF","Chapter PDF");
 $("textbook-chapter").href=chapter.book;
 set("textbook-question-label","প্রশ্ন নম্বর","Question number");
 set("textbook-state-label","নিজের অগ্রগতি","Your progress");
 set("textbook-state-new","এখনও শুরু করিনি","Not started");
 set("textbook-state-retry","আবার অনুশীলন করব","Needs review");
 set("textbook-state-done","নিজে সমাধান করেছি","Solved by me");
 set("textbook-video","এই প্রশ্নের ভিডিও খুঁজি","Search videos for this question");
 set("textbook-video-note","ভিডিও অনুসন্ধানের ফল স্বয়ংক্রিয়; বইয়ের সংস্করণ ও প্রশ্ন মিলিয়ে নাও।","Video results are search suggestions; confirm the edition and problem before watching.");
 set("textbook-review-title","সহায়ক পাঠ","Related BUJHI lessons");
 set("textbook-solution-label","বুঝির ধাপে ধাপে সমাধান","BUJHI worked solution");
 set("textbook-source-note","প্রতিটি মূল নম্বর আলাদা করে চিহ্নিত করা যায়। উপপ্রশ্নগুলো শেষ করে তবেই সমাধান করা হয়েছে বলে চিহ্নিত করো। এটি নিজস্ব অগ্রগতি, স্বয়ংক্রিয় নম্বর নয়।","Each printed main question has its own record. Mark it solved only after all subparts are complete. This is self-reported progress, not automatic grading.");
 const exercise=$("textbook-exercise"),question=$("textbook-question"),state=$("textbook-state");
 const valid=(span,n)=>n>=span[1]&&n<=span[2];
 const selected=()=>entries[Number(exercise.value)];
 const recordId=(id,n)=>id+":"+n;
 entries.forEach((e,i)=>exercise.add(new Option(e[0].startsWith("sample-")?e[3+lang]:tr("অনুশীলনী ","Exercise ")+num(e[0])+" — "+e[3+lang],String(i))));
 function progress(){
  let total=0,done=0,chTotal=0,chDone=0, sampleTotal=0,sampleDone=0;
  allGroups.forEach((group,ci)=>group.forEach(e=>e[1].forEach(([page,a,b])=>{for(let n=a;n<=b;n++){total++;const d=stored[recordId(e[0],n)]==="done";if(d)done++;if(e[0].startsWith("sample-")){sampleTotal++;if(d)sampleDone++;}if(ci===c-1){chTotal++;if(d)chDone++;}}})));
  $("textbook-progress").max=total;$("textbook-progress").value=done;
  $("textbook-progress-label").textContent=tr("এই অধ্যায় ","Chapter ")+num(chDone)+"/"+num(chTotal)+tr(" · পুরো বই "," · Whole book ")+num(done-sampleDone)+"/"+num(total-sampleTotal)+tr(" অনুশীলনী · নমুনা "," exercise · samples ")+num(sampleDone)+"/"+num(sampleTotal);
 }
 function display(){
  const e=selected(),n=Number(question.value),span=e[1].find(s=>valid(s,n));
  if(!span)return;
  const record=recordId(e[0],n);
  const prev=stored[record];state.value=statuses.includes(prev)?prev:"new";
  $("textbook-page").textContent=tr("বইয়ের পৃষ্ঠা ","Printed page ")+num(span[0])+tr(" · পূর্ণ PDF-এর পৃষ্ঠা "," · Full PDF page ")+num(span[0]+5)+tr(" (প্রশ্নটি পরের পৃষ্ঠায় চলতে পারে)"," (the question may continue on the next page)");
  $("textbook-full").href=source+"#page="+(span[0]+5);
  const query=tr("অষ্টম শ্রেণি গণিত ২০২৬ ","NCTB class 8 mathematics 2026 ")+(e[0].startsWith("sample-")?tr("নমুনা প্রশ্ন অধ্যায় ","sample questions chapter ")+c:tr("অনুশীলনী ","exercise ")+e[0])+tr(" প্রশ্ন "," question ")+n;
  $("textbook-video").href="https://www.youtube.com/results?search_query="+encodeURIComponent(query);
  const solution=textbookWorkedSolutions[record];
  $("textbook-answer-key").hidden=e[0].startsWith("sample-");
  $("textbook-answer-key").href=source+"#page=180";
  $("textbook-answer-key").textContent=tr("বইয়ের উত্তরমালা (পৃষ্ঠা ১৭৫–১৮৪)","Textbook answer key (printed pp. 175–184)");
  $("textbook-solution").open=false;
  $("textbook-solution").hidden=!solution;
  $("textbook-solution-text").textContent=solution?solution[lang]:"";
  $("textbook-no-solution").hidden=!!solution;
  $("textbook-no-solution").textContent=tr("এই প্রশ্নের নিজস্ব সমাধান এখনও যোগ হয়নি। বই ও সহায়ক পাঠ ব্যবহার করো।","An original BUJHI solution is not yet available for this question. Use the book and related lessons.");
  progress();
 }
 function pick(){
  const e=selected();question.replaceChildren();
  e[1].forEach(([page,a,b])=>{for(let n=a;n<=b;n++)question.add(new Option(tr("প্রশ্ন ","Question ")+num(n),String(n)));});
  $("textbook-review").replaceChildren();
  e[2].forEach(i=>{const button=document.createElement("button");button.type="button";button.textContent=tr("পাঠ ","Lesson ")+num(i+1);button.addEventListener("click",()=>{if(p.get("mode")==="chapter"){const target=$("chapter-discovery-"+(i+1));if(target){target.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});target.focus({preventScroll:true});return;}}if(c===1&&p.get("mode")==="review"&&window.parent!==window){const nativeLesson=[2,3,5,7,9][i];const target=window.parent.document.getElementById("pattern-lesson-"+nativeLesson);if(target){target.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});return;}}const select=$("lesson");select.value=String(i);select.dispatchEvent(new Event("change"));document.querySelector('#discovery-tabs [data-view="explore"]:not([hidden])')?.click();if(!select.closest("[hidden]")){select.scrollIntoView({block:"center"});select.focus({preventScroll:true});}});$("textbook-review").append(button);});
  display();
 }
 exercise.addEventListener("change",pick);
 question.addEventListener("change",display);
 state.addEventListener("change",()=>{stored[recordId(selected()[0],Number(question.value))]=state.value;save();progress();});
 pick();
})();
