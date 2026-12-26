import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
const root="app/bgs/class-8/chapter-1/";
const chapter=readFileSync(root+"BgsChapterOne.tsx","utf8"),opening=readFileSync(root+"ChapterOpening.tsx","utf8"),passage=readFileSync(root+"TextbookPassage.tsx","utf8"),css=readFileSync(root+"chapter.module.css","utf8");
const parts=["concept","background","europe","palashi","exploitation","crown","renaissance","movement","lahore"];
test("all nine existing learning sections show original textbook content immediately after their headings",()=>{
 for(const part of parts){ const section=chapter.split('<section id="'+part+'"')[1]?.split("</section>")[0];assert.ok(section?.includes('<TextbookPassage part="'+part+'" pdfPath={book.pdfPath}/>'),part); }
 assert.equal((chapter.match(/<TextbookPassage part=/g)||[]).length,9);
});
test("original passage and source scan rendering stay distinguishable and accessible",()=>{
 assert.ok(opening.includes("originalTextbookLabel"));assert.ok(passage.includes("মূল পাঠ্যবই"));assert.ok(passage.includes("<blockquote"));assert.ok(passage.includes("<details"));assert.ok(passage.includes("if")||passage.includes("open&&"));assert.ok(css.includes("background:#edf8f1"));assert.ok(css.includes("color:#173a2e"));
 for(const m of passage.matchAll(/"([a-z]+-\d\d)"/g))assert.ok(existsSync("public/bgs-scenes/textbook/chapter-1/"+m[1]+".webp"),m[1]);
});
test("previously removed thought game does not return; exam bank stays",()=>{assert.doesNotMatch(chapter,/ChapterLab|chapter-lab/);assert.ok(chapter.includes('id="exam-question-bank"'));});
