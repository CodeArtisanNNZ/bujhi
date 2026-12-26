import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const root="app/bgs/class-8/chapter-1/";
const chapter=readFileSync(root+"BgsChapterOne.tsx","utf8"),opening=readFileSync(root+"ChapterOpening.tsx","utf8"),passage=readFileSync(root+"TextbookPassage.tsx","utf8"),css=readFileSync(root+"chapter.module.css","utf8");
const parts=["concept","background","europe","palashi","exploitation","crown","renaissance","movement","lahore"];
const source=readFileSync(root+"textbookChapterOne.ts","utf8");
const full=JSON.parse(source.split("export const chapterOneTextbook=")[1].split(" satisfies Record")[0]);
test("all nine existing learning sections show original textbook content immediately after their headings",()=>{
 for(const part of parts){ const section=chapter.split('<section id="'+part+'"')[1]?.split("</section>")[0];assert.ok(section?.includes('<TextbookPassage part="'+part+'" pdfPath={book.pdfPath}/>'),part); }
 const actual=[...chapter.matchAll(/<TextbookPassage part="([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(actual,Object.keys(full));assert.equal(actual.length,26);assert.equal(new Set(actual).size,actual.length);
});
test("original passages remain visibly distinct without the expandable scan section",()=>{
 assert.ok(opening.includes("originalTextbookLabel"));assert.ok(passage.includes("মূল পাঠ্যবই"));assert.ok(passage.includes("<blockquote"));assert.ok(passage.includes("মূল বইয়ের PDF"));assert.ok(css.includes("background:#edf8f1"));assert.ok(css.includes("color:#173a2e"));
 assert.doesNotMatch(passage,/<details|<summary|originalScan|বইয়ের এই অংশটি সম্পূর্ণ পড়ো|bgs-scenes\/textbook/);
 assert.doesNotMatch(opening,/বইয়ের এই অংশটি সম্পূর্ণ পড়ো/);
 assert.doesNotMatch(css,/\.originalScan/);
});
test("previously removed thought game does not return; exam bank stays",()=>{assert.doesNotMatch(chapter,/ChapterLab|chapter-lab/);assert.ok(chapter.includes('id="exam-question-bank"'));});

test("the complete verified pages 1–10 include all paragraphs, lists and printed activities without duplicates",()=>{
 const entries=Object.values(full);
 const paras=entries.flatMap(p=>p.paragraphs);
 assert.equal(paras.length,28);
 assert.equal(new Set(paras).size,paras.length);
 assert.equal(entries.flatMap(p=>p.list||[]).length,8);
 assert.equal(entries.flatMap(p=>p.activities||[]).length,8);
 assert.match(source,/23cbbce6831061254b563af83f55dd4032ea428b380f3d5e9e858306d4d34089/);
 const covered=new Set();
 const bn="০১২৩৪৫৬৭৮৯";
 for(const {pages} of entries){
   const range=pages.split("–").map(x=>Number([...x].map(d=>bn.indexOf(d)).join("")));
   for(let n=range[0];n<=(range[1]||range[0]);n++)covered.add(n);
 }
 assert.deepEqual([...covered].sort((a,b)=>a-b),[1,2,3,4,5,6,7,8,9,10]);
 assert.ok(chapter.includes('data-textbook-part="chapter-tasks"'));
 assert.ok(chapter.includes('hidden={activeTask!==task.n}'));
 assert.ok(opening.includes("textbookIntroduction"));
 assert.ok(!paras.some(p=>p.startsWith("বাংলায় ইউরোপীয় বণিকদের আগমন ব্যবসা-বাণিজ্যের উদ্দেশ্যে")));
 assert.match(full["background-mughal"].activities.join(" "),/খ্রিষ্টপূর্ব তৃতীয় শতক/);
 assert.match(full["exploitation-tasks"].activities.join(" "),/ছিয়াত্তরের মন্বন্তর কী/);
 assert.match(full["movement-resistance"].paragraphs.join(" "),/মঙ্গল পাণ্ডে/);
 assert.match(full["movement-swadeshi"].paragraphs.join(" "),/বঙ্গভঙ্গ রদ করা হয়/);
 assert.match(full.lahore.paragraphs.join(" "),/প্রকৃত স্বাধীনতা হয়ে উঠতে পারে নি/);
});
