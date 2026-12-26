import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
const read=p=>readFileSync(p,"utf8");
const chapter=read("app/bgs/class-8/chapter-1/BgsChapterOne.tsx");
const opening=read("app/bgs/class-8/chapter-1/ChapterOpening.tsx");
test("BGS Chapter 1 is one continuous flow using all existing lesson panels",()=>{
 const ids=["concept","background","europe","palashi","exploitation","crown","renaissance","movement","lahore","tasks","recap"];
 for(const id of ids) assert(chapter.includes('id="'+id+'"'),id);
 assert(!chapter.includes('section==="'));
 assert(!chapter.includes('ChapterLab'));
 assert(!chapter.includes('chapter-lab'));
 assert(!chapter.includes('ভাবনার খেলা'));
 const markers=['<ChapterOpening','id="chapter-map"','id="concept"','<CompareUnderstand','<WordDiscovery','id="recap"','id="exam-question-bank"'];
 for(let i=1;i<markers.length;i++) assert(chapter.indexOf(markers[i])>chapter.indexOf(markers[i-1]),markers[i]);
});
test("chapter opening uses exact supplied textbook introduction and 11 outcomes, real archive assets and linked captions",()=>{
 assert.match(opening,/১৭৫৭ সাল থেকে ১৯৪৭ সাল পর্যন্ত ইংরেজ শাসনামলকে ঔপনিবেশিক যুগ বলি/);
 let start=opening.indexOf("export const objectives=["),end=opening.indexOf("];",start);
 assert.equal(opening.slice(start,end).split("\n").filter(line=>line.trim().startsWith('"')).length,11);
 for(const name of ["cover","muslin","plassey","diwani","proclamation","partition"]) assert(existsSync("public/bgs-scenes/archives/"+name+".webp"));
 assert(opening.includes("commons.wikimedia.org/wiki/File:"));
});
test("the existing question bank handles embedded and standalone rendering without a second data store",()=>{
 const bank=read("app/learn/class-8/QuestionBank.tsx");
 assert(chapter.includes("<QuestionBank book={book} embedded initialChapter={1}/>"));
 assert(bank.includes("class8QuestionResources.filter"));
 assert(bank.includes('const Wrapper=embedded?"div":"main"'));
 assert(bank.includes("অধ্যায় ১-এর আলাদা বিগত প্রশ্ন হিসেবে যাচাই করা হয়নি"));
 assert(read("app/learn/class-8/[bookId]/question-bank/page.tsx").includes("<QuestionBank book={book}/>"));
 const current=read("app/learn/class-8/[bookId]/[chapter]/page.tsx");
 assert(current.includes('book.id==="bangladesh-global-studies" && entry.number === 1'));
 assert(current.includes("<BgsChapterOne book={book}/>"));
 assert(read("app/bgs/class-8/chapter-1/page.tsx").includes("<BgsChapterOne book={book}/>"));
});
