"use strict";
(() => {
const lang=en?1:0,$=id=>document.getElementById(id),tr=(a,b)=>en?b:a;
const choose=$("concept-choice"),range=$("concept-range"),lesson=$("lesson");
let active,stage=1,timer=null;
const put=(id,s)=>{$(id).textContent=s};
put("concept-heading",tr("সূত্র মুখস্থ নয়, চোখের সামনে বুঝি","Understand before memorising"));
put("concept-subtitle",tr("ছবিটি দেখো, নিজের অনুমান লেখো, তারপর মডেল বদলে যুক্তি মিলিয়ে দেখো।","Look at the picture, predict, then change the model and check the reasoning."));
put("concept-choose-label",tr("এই পাঠের দৃশ্য","Model for this lesson"));
put("concept-play",tr("চালিয়ে দেখি","Play changes"));
put("concept-stop",tr("থামাই","Pause"));
put("concept-step",tr("পরের দৃশ্য / ধাপ","Next view / step"));
put("concept-why-label",tr("কেন এমন হয়?","Why does it work?"));
put("concept-mistake-label",tr("যে ভুলটি বেশি হয়","Common mistake"));
put("concept-predict-label",tr("আগে নিজের ভাষায় অনুমান করো","Predict in your own words first"));
$("concept-predict-input").placeholder=tr("আমি মনে করি…","I think…");
put("concept-reveal",tr("মডেল ও যুক্তি দেখি","Reveal model and reasoning"));
const models=new Map(conceptModels.map(d=>[d[0],d]));
function stop(){if(timer!==null)clearInterval(timer);timer=null;$("concept-play").disabled=false;$("concept-stop").disabled=true;}
function draw(){
 const n=Number(range.value),out=ConceptMath.render(active[0],n,stage);
 put("concept-value",String(n));put("concept-formula",out.formula);
 $("concept-visual").innerHTML='<svg viewBox="0 0 320 166" role="img" aria-label="'+(en?'Mathematical model':'গাণিতিক মডেল')+'" xmlns="http://www.w3.org/2000/svg">'+out.draw+'</svg>';
}
function reset(){
 stop();stage=1;active=models.get(choose.value);
 put("concept-prompt",active[8+lang]);put("concept-var",active[3+lang]);
 range.min=active[5];range.max=active[6];range.value=active[7];range.step=active[0]==="right"?15:active[0]==="angles"?5:1;
 put("concept-why",active[10+lang]);put("concept-mistake",active[12+lang]);
 $("concept-predict-input").value="";$("concept-result").hidden=false;$("concept-reveal").hidden=true;draw();
}
function pick(){
 const ids=conceptLessonMap[number-1][Number(lesson.value)];
 choose.replaceChildren();ids.forEach(id=>choose.add(new Option(models.get(id)[1+lang],id)));reset();
}
$("concept-reveal").onclick=()=>{$("concept-result").hidden=false;$("concept-reveal").hidden=true;draw();};
choose.addEventListener("change",reset);lesson.addEventListener("change",pick);
range.addEventListener("input",draw);range.addEventListener("pointerdown",stop);range.addEventListener("keydown",stop);
$("concept-step").onclick=()=>{stop();if(["sequence","stairs","cubesum","cancel","fraction","reciprocal","elimination","trapezoid","mean"].includes(active[0])){stage=stage===1?2:1;}else{const next=Number(range.value)+Number(range.step);range.value=next>Number(range.max)?range.min:next;}draw();};
$("concept-play").onclick=()=>{stop();if(matchMedia("(prefers-reduced-motion: reduce)").matches){$("concept-step").click();return;}range.value=range.min;draw();$("concept-play").disabled=true;$("concept-stop").disabled=false;timer=setInterval(()=>{const next=Number(range.value)+Number(range.step);if(next>Number(range.max)){stop();return;}range.value=next;draw();if(next>=Number(range.max))stop();},650);};
$("concept-stop").onclick=stop;window.addEventListener("pagehide",stop);
stop();pick();
})();