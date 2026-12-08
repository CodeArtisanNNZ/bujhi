"use strict";
(() => {
if(number===1||params.get("mode")!=="chapter")return;
const $=id=>document.getElementById(id),lang=en?1:0,tr=(a,b)=>en?b:a,models=new Map(conceptModels.map(d=>[d[0],d]));
const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
const button=(label,fn)=>{const b=make("button","",label);b.type="button";b.addEventListener("click",fn);return b;};
const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const seek=(node)=>{if(!node)return;node.scrollIntoView({block:"start",behavior:reduced()?"auto":"smooth"});node.focus({preventScroll:true});};
const groups=conceptLessonMap[number-1],bank=practiceBank[number-1],root=document.querySelector("main"),explore=$("discovery-explore"),tabs=$("discovery-tabs");
document.body.classList.add("full-chapter");
const story=explore.querySelector(".story-mystery"),transfer=explore.querySelector(".story-transfer");
root.insertBefore(story,tabs);
const opening=make("section","chapter-opening"),label=make("small","chapter-kicker",tr("আগে দেখি, তারপর নাম দিই","Observe before naming")),heading=make("h2","",tr("কোন নিয়মটি লুকিয়ে আছে?","What rule is hiding here?"));
opening.append(label,heading,make("p","chapter-muted",tr("ছবিগুলো দেখে যে পাঠে যেতে চাও বেছে নাও।","Look at the pictures and choose a discovery.")));
const rail=make("nav","chapter-mini-rail");rail.setAttribute("aria-label",tr("অধ্যায়ের পাঠ","Chapter discoveries"));
const stream=make("div","chapter-stream");stream.id="chapter-stream";
const gallery=make("div","chapter-gallery");
const timers=new Set();
function stopAll(){for(const fn of [...timers])fn();}
function detail(title,content){const d=make("details","chapter-detail");d.append(make("summary","",title),make("p","",content));return d;}
function createLab(id,host,lessonIndex){
 const d=models.get(id);let value=d[7],stage=(id==="fraction"&&lessonIndex===3)?2:1,timer=null;
 const lab=make("div","chapter-lab"),top=make("div","chapter-lab-heading"),canvas=make("div","chapter-canvas"),formula=make("p","chapter-formula");
 top.append(make("h3","",d[1+lang]),make("p","chapter-muted",d[8+lang]));lab.append(top,canvas);
 const controls=make("div","chapter-controls"),range=make("input"),varLabel=make("label"),readout=make("output");
 range.type="range";range.min=d[5];range.max=d[6];range.step=id==="right"?15:id==="angles"?5:1;range.value=value;range.id="stream-"+lessonIndex+"-"+id;varLabel.htmlFor=range.id;varLabel.append(make("span","",d[3+lang]),readout);
 const action=make("div","chapter-playback");
 function draw(){value=Number(range.value);const out=ConceptMath.render(id,value,stage);canvas.innerHTML='<svg viewBox="0 0 320 166" role="img" xmlns="http://www.w3.org/2000/svg">'+out.draw+'</svg>';canvas.firstElementChild.setAttribute("aria-label",d[1+lang]);readout.textContent=String(value);formula.textContent=out.formula;}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;timers.delete(stop);play.disabled=false;pause.disabled=true;}
 function step(){if(["sequence","stairs","cubesum","cancel","fraction","reciprocal","elimination","trapezoid","mean"].includes(id)){stage=stage===1?2:1;}else{const n=Number(range.value)+Number(range.step);range.value=n>Number(range.max)?range.min:String(n);}draw();}
 const play=button(tr("▷ চলন দেখি","▷ Animate"),()=>{stopAll();if(reduced()){step();return;}range.value=range.min;draw();play.disabled=true;pause.disabled=false;timers.add(stop);timer=setInterval(()=>{const n=Number(range.value)+Number(range.step);if(n>Number(range.max)){stop();return;}range.value=String(n);draw();if(n>=Number(range.max))stop();},600);});
 const pause=button(tr("থামাই","Pause"),stop);pause.disabled=true;
 const next=button(tr("এক ধাপ →","Step →"),()=>{stop();step();});
 const reset=button(tr("আবার শুরু","Reset"),()=>{stop();range.value=String(d[7]);stage=(id==="fraction"&&lessonIndex===3)?2:1;draw();});
 action.append(play,pause,next,reset);controls.append(varLabel,range,action);lab.append(controls,formula);range.addEventListener("input",()=>{stop();draw();});draw();host.append(lab);
}
groups.forEach((ids,i)=>{
 const d=models.get(ids[0]),card=make("section","chapter-lesson");card.id="chapter-discovery-"+(i+1);card.tabIndex=-1;
 const header=make("div","chapter-lesson-heading"),n=make("span","chapter-number",String(i+1).padStart(2,"0")),copy=make("div");
 let title=d[1+lang];if(number===5&&i===3)title=tr("বীজগাণিতিক ভগ্নাংশের বিয়োগ","Subtracting algebraic fractions");if(number===7&&i===2)title=tr("সেটের পূরক","Complement of a set");if(number===7&&i===3)title=tr("ছেদ ও সংযোগ","Intersection and union");if(number===7&&i===4)title=tr("ভেনচিত্রের বাস্তব সমস্যা","Venn diagram word problems");if(number===9&&i===2)title=tr("অজানা বাহু খুঁজি","Find an unknown side");if(number===10&&i===2)title=tr("জ্যার দৈর্ঘ্য ও দূরত্ব","Chord length and distance");
 copy.append(make("small","chapter-kicker",tr("দেখি · আন্দাজ করি","Observe · Predict")),make("h2","",title),make("p","chapter-muted",d[8+lang]));header.append(n,copy);card.append(header);
 const body=make("div","chapter-lesson-body"),experiments=make("div","chapter-experiments"),aside=make("aside","chapter-reasoning");experiments.append(make("small","chapter-muted",tr("দেখি → চলন দেখি → নিজে বদলাই","Observe → Animate → Experiment")));ids.forEach(id=>createLab(id,experiments,i));
 ids.forEach(id=>{const model=models.get(id);aside.append(detail(tr("কেন এমন হয়?","Why does it work?"),model[10+lang]),detail(tr("যে ভুলটি বেশি হয়","Common mistake"),model[12+lang]));});
 aside.append(detail(tr("উদাহরণসহ বুঝি","Worked example"),chapter[en?"en":"bn"][i]));
 const q=bank[i],challenge=make("div","chapter-challenge"),form=make("form"),input=make("input"),feedback=make("p","chapter-feedback");feedback.setAttribute("role","status");input.type="text";input.inputMode="decimal";input.required=true;input.setAttribute("aria-label",tr("তোমার উত্তর","Your answer"));const check=make("button","",tr("মিলিয়ে দেখি →","Check →"));check.type="submit";form.append(input,check);form.addEventListener("submit",e=>{e.preventDefault();const raw=input.value.trim().replace(/[০-৯]/g,c=>String("০১২৩৪৫৬৭৮৯".indexOf(c)));const ok=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)&&Math.abs(Number(raw)-q[2])<1e-8;feedback.textContent=ok?tr("সঠিক! কেন হলো, নিজের ভাষায় বলো।","Correct! Explain why in your own words."):tr("আবার চেষ্টা করো, মডেলটি বদলে দেখো।","Try again; change the model.");feedback.dataset.correct=String(ok);});challenge.append(make("small","chapter-kicker",tr("ছোট চ্যালেঞ্জ","Mini challenge")),make("strong","",q[lang]),form,feedback,detail(tr("ইঙ্গিত","Hint"),q[3+lang]),detail(tr("যুক্তিসহ সমাধান","Worked solution"),q[5+lang]));aside.append(challenge);
 body.append(experiments,aside);card.append(body);stream.append(card);
 const tile=button("",()=>seek(card));tile.className="chapter-gallery-tile";const pic=make("div","chapter-tile-art");pic.innerHTML='<svg viewBox="0 0 320 166" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+ConceptMath.render(ids[0],d[7],1).draw+'</svg>';tile.append(pic,make("strong","",title),make("small","chapter-kicker",tr("পরীক্ষা করি →","Explore →")));gallery.append(tile);
 const link=button("",()=>seek(card));link.append(make("span","",String(i+1).padStart(2,"0")),make("b","",title));rail.append(link);
});
opening.append(gallery);root.insertBefore(opening,tabs);root.insertBefore(rail,tabs);root.insertBefore(stream,tabs);root.insertBefore(transfer,tabs);
$("story-start").onclick=()=>{const i=groups.findIndex(ids=>ids.includes(discoveryTasks[number-1][16]));seek($("chapter-discovery-"+(Math.max(0,i)+1)));};
const review=make("section","chapter-review-heading");review.append(make("small","chapter-kicker",tr("আবিষ্কার থেকে প্রয়োগ","From discovery to application")),make("h2","",tr("অনুশীলন ও মূল বই","Practice and textbook")));root.insertBefore(review,tabs);
tabs.querySelector('[data-view="explore"]').hidden=true;
tabs.querySelector('[data-view="practice"]').click();
$("practice-next").addEventListener("click",()=>{tabs.querySelector('[data-view="practice"]').click();});
window.addEventListener("pagehide",stopAll);
})();
