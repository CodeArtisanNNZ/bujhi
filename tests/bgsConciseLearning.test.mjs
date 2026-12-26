import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const s=readFileSync("app/bgs/class-8/chapter-1/BgsChapterOne.tsx","utf8");
const opening=readFileSync("app/bgs/class-8/chapter-1/ChapterOpening.tsx","utf8");
test("requested generic filler, prompts, and life-lesson panels stay absent",()=>{
 for(const term of ["তারিখে যাওয়ার আগে","পরের তিনটি অংশে","জীবনের শিক্ষা","নিজের দেশের ইতিহাস সত্যভাবে","MentorNote","mentorNotes","চোখ বন্ধ করে কল্পনা করো","একটু জীবনের সঙ্গে মিলিয়ে ভাবো","patriotismPanel","respectLine","practiceRule"])assert.ok(!s.includes(term),term);
 assert.ok(!s.includes("বিপ্লবীদের কাছ থেকে আজকের শিক্ষার্থী কী শিখতে পারে?"));
 assert.ok(!s.includes("শুধু নাম মুখস্থ"));assert.ok(!opening.includes("গল্পের মতো বুঝে নাও"));
});
test("actual lessons, textbook extracts, historical profiles, simulations and exam practice remain",()=>{
 for(const id of ["concept","background","europe","palashi","exploitation","crown","renaissance","movement","lahore","tasks","recap","exam-question-bank"])assert.ok(s.includes('id="'+id+'"'),id);
 assert.equal((s.match(/<TextbookPassage part=/g)||[]).length,26);
 for(const marker of ["<CompareUnderstand","<WordDiscovery","<QuestionBank","revolutionaryPeople.map","revolutionaryPeople[selectedRevolutionary].significance","chapterTasks.map","movementTimeline.map","palashiStage"]) assert.ok(s.includes(marker),marker);
 assert.ok(opening.includes("textbookIntroduction"));
});
