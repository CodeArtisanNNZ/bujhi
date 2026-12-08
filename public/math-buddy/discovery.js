"use strict";
(() => {
const $=id=>document.getElementById(id),t=discoveryTasks[number-1],tr=(a,b)=>en?b:a;
const set=(id,v)=>{$(id).textContent=v;};
set("tab-explore",tr("আবিষ্কার","Discover"));set("tab-practice",tr("অনুশীলন","Practice"));set("tab-book",tr("মূল বই","Textbook"));
set("story-kicker",tr("ছবি থেকে প্রশ্ন","A picture, a question"));set("story-title",t[en?1:0]);set("story-question",t[en?3:2]);$("story-art").src="/math-buddy/art/story-"+number+".svg";$("story-art").alt=t[en?1:0];
set("notes-label",tr("বিস্তারিত পাঠ","Read lesson notes"));set("extra-lab-label",tr("আরও একটি পরীক্ষা","One more experiment"));
const opts=t[en?5:4];opts.forEach((name,i)=>{const b=document.createElement("button");b.type="button";b.textContent=name;b.setAttribute("aria-pressed","false");b.onclick=()=>{for(const child of $("story-options").children)child.setAttribute("aria-pressed","false");b.setAttribute("aria-pressed","true");set("story-feedback",(i===t[6]?tr("ঠিক ধরেছ! ","You found it! "):tr("আরেকবার ভাবো। ","Think again. "))+t[en?8:7]);$("story-feedback").dataset.correct=String(i===t[6]);};$("story-options").append(b);});
set("transfer-kicker",tr("নতুন সমস্যা","New situation"));set("transfer-title",tr("বুঝে কাজে লাগাই","Use what you discovered"));set("transfer-question",t[en?10:9]);set("transfer-label",tr("উত্তর","Answer"));set("transfer-check",tr("মিলিয়ে দেখি","Check"));set("transfer-reveal",tr("যুক্তিসহ সমাধান","Reasoned solution"));set("transfer-answer",t[en?13:12]);set("teach-title",tr("নিজের ভাষায় বলি","Explain it yourself"));set("teach-question",t[en?15:14]);$("teach-input").setAttribute("aria-labelledby","teach-question");set("teach-note",tr("নিজের ব্যাখ্যা: কারণ বলো, উদাহরণ দাও। লেখা কোথাও পাঠানো হয় না।","Explain why and give an example. Your writing is not submitted."));
$("transfer-form").onsubmit=e=>{e.preventDefault();const raw=$("transfer-input").value.trim().replace(/[০-৯]/g,c=>String("০১২৩৪৫৬৭৮৯".indexOf(c)));const valid=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw);const correct=valid&&Math.abs(Number(raw)-t[11])<1e-8;set("transfer-feedback",!valid?tr("একটি সংখ্যা লেখো।","Enter a number."):correct?tr("সঠিক! এবার কেন, নিজের ভাষায় বলো।","Correct! Explain why in your own words."):tr("আবার চেষ্টা করো। মডেলটি বদলে দেখো।","Try again. Experiment with the model."));};
const tabs=[...$("discovery-tabs").querySelectorAll("button")];
function show(view){for(const name of ["explore","practice","book"]){$("discovery-"+name).hidden=name!==view;} $("discovery-more").hidden=view!=="practice";tabs.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.view===view)));if(view!=="explore"){$("concept-stop").click();$("practice-stop").click();}}
tabs.forEach(b=>b.onclick=()=>show(b.dataset.view));
$("practice-next").addEventListener("click",()=>{if(!$("practice-next").disabled){show("explore");$("concept-heading").scrollIntoView({block:"start"});}});
show("explore");
})();