"use strict";
const params = new URLSearchParams(location.search);
const number = Math.min(11, Math.max(1, Math.trunc(Number(params.get("chapter"))) || 1));
const chapter = chapters[Number.isInteger(number) ? number-1 : 0];
const en = params.get("lang")==="en";
const t = (bn,english)=>en?english:bn;
const el = id=>document.getElementById(id);
const put = (id,value)=>{el(id).textContent=value};
const fmt = n=>Number(n.toFixed(2)).toLocaleString(en?"en":"bn-BD",{useGrouping:false});
document.documentElement.lang=t("bn","en");
put("eyebrow",t("বুঝির গণিত খাতা","Bujhi’s math notebook"));
put("title",chapter.title[en?1:0]);
put("study",t("ধাপে ধাপে বুঝি","Worked examples"));
put("pick",t("পাঠ বেছে নাও","Choose a lesson"));
const lessons=en?chapter.en:chapter.bn;
lessons.forEach((_,i)=>el("lesson").add(new Option(t("পাঠ ","Lesson ")+fmt(i+1),String(i))));
el("lesson").onchange=()=>put("example",lessons[Number(el("lesson").value)]);
el("lesson").onchange();
put("lab",t("আমার সঙ্গে পরীক্ষা করো","Experiment with me"));
put("try",t("এবার নিজে করি","Independent challenge"));
put("challenge",en?chapter.challenge:chapter.local[0]);
put("hintLabel",t("বুঝি, একটু ইঙ্গিত দাও","Bujhi, give me a hint"));
put("hint",chapter.local[en?3:2]);put("solutionLabel",t("সমাধান মিলিয়ে দেখি","Compare my reasoning"));
put("answer",en?chapter.answer:chapter.local[1]);
el("reason").placeholder=t("তোমার যুক্তি লেখো…","Write your reasoning…");
el("reason").setAttribute("aria-label",el("reason").placeholder);
put("check",t("মিলিয়ে দেখি","Check"));
for(const [id,url,label] of [["video",chapter.video,t("সম্পর্কিত ভিডিও ↗","Related video ↗")],["book",chapter.book,t("মূল অধ্যায় ↗","Textbook chapter ↗")]]){
 el(id).href=url;put(id,label);
}
const buddyLines=[
 ["এক পাশ আমি ধরে আছি। পাশের ঘরে কয়টি নতুন কাঠি লাগবে?","I’ll hold the shared edge. How many fresh sticks does the next square need?"],
 ["আমার প্রথম বছরের মুনাফা রেখে দিলাম। পরের বছর কোন টাকার ওপর হিসাব হবে?","I kept last year’s profit. Which balance now earns the next year’s profit?"],
 ["আমি মেঝেটা মেপেছি। তুমি আমার জন্য টাইল গুনবে?","I measured our floor. Can you count the tiles for me?"],
 ["বর্গটা কেটে দেখো। মাঝের সরু অংশ দুটো কোথায়?","Split my square. Can you find both strips?"],
 ["আমি কাটার আগে হরটা যাচাই করতে চাই।","Let’s test the denominator before cancelling."],
 ["একই কলমের দাম ধরে আমার দুই রসিদ মিলিয়ে দাও।","Use one pen price to balance my receipts."],
 ["দুই ক্লাবের তালিকায় কিছু নাম দুবার এসেছে। ধরতে পারবে?","Some names appear on both my club lists. Can you count each person once?"],
 ["বাহুগুলো একই রেখে আমি কোণটা বদলালাম। পাশের কোণটা কত হবে?","I tilted the frame without changing its sides. What happens to the next angle?"],
 ["আমার ফ্রেমে একটা কর্ণ বসবে। দৈর্ঘ্য বেছে দাও।","I need a diagonal brace. How long should I cut it?"],
 ["চাকাটার কিনারায় দাগ দিয়েছি। এক পাকের পথটা মাপো।","I marked the rim. Measure one full turn."],
 ["একজনের সময় বদলালাম। পুরো দলের গড়ে কতটা বদল এল?","I changed one commute. How does that change our average?"]
];
put("buddy",buddyLines[number-1]?.[en?1:0]??"");
const line=(x,y,a,b)=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'"/>';
const rect=(x,y,w,h,c="#f7dfaf")=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const polygon=points=>'<polygon points="'+points+'" fill="#efd6aa"/>';
let expected;
function render(){
 const i=number,n=Number(el("slider").value);
 let drawing="",value=n,description="",variable="",question="";
 switch(i){
 case 1:
 variable=t("ঘরের সংখ্যা","Squares");drawing=Array.from({length:n},(_,k)=>rect(10+22*k,45,22,22)).join("");value=3*n+1;question=t("মোট কয়টি আলাদা কাঠি?","How many distinct sticks?");description=t("পাশাপাশি ঘর একই পাশ ব্যবহার করে।","Neighbouring squares share an edge.");break;
 case 2:{
 variable=t("বছর","Years");let balance=1000;const balances=[balance];for(let k=0;k<n;k++){balance*=1.1;balances.push(balance)}
 drawing=balances.map((v,k)=>rect(15+k*30,105-v/30,20,v/30)).join("");value=balance;description=t("আসল ১০০০ টাকা, বছরে ১০% চক্রবৃদ্ধি।","Tk 1,000 initially, compounded annually at 10%.");question=t("শেষে মোট কত টাকা? দুই দশমিক পর্যন্ত লেখো।","What is the final balance, rounded to two decimals?");break}
 case 3:
 variable=t("দৈর্ঘ্য (মিটার)","Length (m)");for(let j=0;j<4;j++)for(let k=0;k<2*n;k++)drawing+=rect(6+k*12,24+j*12,12,12);value=8*n;description=t("প্রস্থ ২ মিটার। প্রতিটি টাইলের বাহু ৫০ সেমি।","Width 2 m. Each square tile has a side of 50 cm.");question=t("মোট কত টাইল?","How many tiles cover the floor?");break;
 case 4:{
 variable="x";const s=n*7;drawing=rect(20,10,s,s)+rect(20+s,10,21,s,"#cae2cf")+rect(20,10+s,s,21,"#cae2cf")+rect(20+s,10+s,21,21,"#eec4be");value=(n+3)**2;description=t("বাহু x+3। রঙিন অংশের মাপ x², 3x, 3x ও 9।","Side x+3. The four areas are x², 3x, 3x and 9.");question=t("পুরো বর্গের ক্ষেত্রফল কত?","What is the whole area?");break}
 case 5:
 variable="x";drawing=line(16,60,244,60)+circle(30+n*16,60,6,"#954332");value=n-2;description="(x² − 4) / (x + 2),  x ≠ −2";question=t("এই x-এর জন্য ভগ্নাংশের মান কত?","Evaluate the fraction at this x.");break;
 case 6:
 variable=t("কলমের দাম","Pen price");drawing=rect(10,22,120,26)+rect(10,58,60,26)+rect(130,22,n*4,26,"#b8d7c2")+rect(70,58,n*8,26,"#b8d7c2");value=30;description=t("২ খাতা + ১ কলম = ","2 notebooks + 1 pen = ")+fmt(60+n)+t(" টাকা। ১ খাতা + ২ কলম = "," Tk. 1 notebook + 2 pens = ")+fmt(30+2*n)+t(" টাকা।"," Tk.");question=t("একটি খাতার দাম কত?","What is one notebook’s price?");break;
 case 7:
 variable=t("উভয় ক্লাবে","In both clubs");drawing=circle(80,59,43,"#eecaa8")+circle(135,59,43,"#96c5ae99");value=16+14-n;description=t("আঁকায় ১৬, গানে ১৪। উভয় দলে ","Art 16, music 14. In both: ")+fmt(n);question=t("অন্তত একটি ক্লাবে কতজন?","How many belong to at least one club?");break;
 case 8:{
 variable=t("কোণ (ডিগ্রি)","Angle (degrees)");const rad=n*Math.PI/180,dx=52*Math.cos(rad),dy=52*Math.sin(rad);drawing=polygon('70,88 180,88 '+(180+dx)+','+(88-dy)+' '+(70+dx)+','+(88-dy));value=180-n;description=t("সামান্তরিকের বাঁ দিকের নিচের কোণ ","Lower-left angle of parallelogram ")+fmt(n)+"°";question=t("পাশের কোণ কত ডিগ্রি?","How many degrees is the adjacent angle?");break}
 case 9:
 variable=t("স্কেল গুণক","Scale factor");drawing=polygon('15,100 '+(15+12*n)+',100 15,'+(100-9*n))+line(22,100,22,93)+line(22,93,15,93);value=5*n;description=t("লম্ব বাহু ","Perpendicular legs ")+fmt(3*n)+" m, "+fmt(4*n)+" m";question=t("কর্ণ কত মিটার?","How long is the diagonal in metres?");break;
 case 10:
 variable=t("ব্যাসার্ধ","Radius");drawing=circle(68,57,4*n,"#f7dfaf")+line(68,57,68+4*n,57)+line(120,80,120+8*n,80);value=2*n;description=t("এক পাকের পথ 2πr।","One full turn covers 2πr.");question=t("পরিধি কত π একক? শুধু সহগ লেখো।","Circumference in units of π? Enter the coefficient.");break;
 default:{
 variable=t("শেষ শিক্ষার্থীর সময়","Last commute");const vals=[10,12,12,14,n];drawing=vals.map((v,k)=>rect(10+k*38,99-v,24,v)).join("");value=(48+n)/5;description=vals.map(fmt).join(", ")+t(" মিনিট"," minutes");question=t("গড় সময় কত মিনিট?","What is the mean in minutes?");}
 }
 expected=Number(value.toFixed(2));put("current",fmt(n));put("variable",variable);put("question",question);put("description",description);
 el("model").innerHTML='<svg viewBox="0 0 260 116" fill="none" stroke="#654a36" stroke-width="2">'+drawing+'</svg>';
 put("feedback","");el("prediction").value="";
}
const slider=el("slider");
if(number===8){slider.min=30;slider.max=150;slider.step=5;slider.value=60}
else if(number===11){slider.min=17;slider.max=67;slider.value=17}
else{slider.max=number===2?7:10;slider.value=number===2?2:3}
slider.oninput=render;render();
el("attempt").onsubmit=event=>{
 event.preventDefault();
 const raw=el("prediction").value.trim().replace(/[০-৯]/g,c=>String("০১২৩৪৫৬৭৮৯".indexOf(c)));
 const correct=/^-?\d+(?:\.\d+)?$/.test(raw)&&Math.abs(Number(raw)-expected)<0.00001;
 put("feedback",correct?t("মিলেছে। মান বদলে আবার পরীক্ষা করো।","That fits. Change the input and try again."):t("আবার চেষ্টা করো। ","Try another calculation. ")+[t("প্রথম ঘরে চার, পরে তিন।","Four for the first, then three."),"1000 × 1.1ⁿ",t("প্রতি মিটারে দুই টাইল।","Two tiles per metre."),"(x+3) × (x+3)","(x−2)(x+2)/(x+2)",t("প্রথম রসিদ থেকে কলম বাদ দিয়ে দুই দিয়ে ভাগ করো।","Subtract the pen from receipt one and halve the result."),"16 + 14 − n","180° − n","√((3n)² + (4n)²)","2 × r","(48+n)/5"][number-1]);
};
if(number===11){
 el("mixed").hidden=false;put("mixedTitle",t("প্রদর্শনীর অঙ্ক","Exhibition challenge"));
 const items=[
 ["৩×৪ মিটার আয়তাকার স্টলের কর্ণ কত?","Find the diagonal of a 3 m by 4 m rectangular booth.","√(3²+4²) = 5 m"],
 ["৫০ সেমি বাহুর ১২টি টাইল স্টলের কত অংশ ঢাকে?","What fraction of the booth do twelve 0.5 m square mats cover?","12 × 0.5² / 12 = ¼"],
 ["১০,১০,১৫,১৫,১৫,৮৫ টাকার কেনাকাটায় সাধারণ খরচ বোঝাতে কী নেবে?","Which statistic represents typical spending for 10,10,15,15,15,85? ",t("মধ্যক ও প্রচুরক ১৫ টাকা। ৮৫ টাকার জন্য গড় বেড়ে ২৫।","Median and mode are Tk 15. The Tk 85 purchase lifts the mean to Tk 25.")],
 ["৩০ ও ১০ টাকার মোট ৮টি টিকিটে ১৪০ টাকা। কয়টি করে?","Eight tickets priced Tk 30 or Tk 10 bring in Tk 140. How many of each?","3 × 30 + 5 × 10 = 140"]];
 for(const item of items){const details=document.createElement("details"),summary=document.createElement("summary");summary.textContent=item[en?1:0];details.append(summary,document.createTextNode(item[2]));el("tasks").append(details)}
}