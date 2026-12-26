import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {lessonStickyTop} from "../app/bgs/class-8/chapter-1/lessonStack.ts";

const root="app/bgs/class-8/chapter-1/";
const chapter=readFileSync(root+"BgsChapterOne.tsx","utf8");
const css=readFileSync(root+"chapter.module.css","utf8");
const lessons=["concept","background","europe","palashi","exploitation","crown","renaissance","movement","lahore"];

test("short lesson cards pin below the sticky two-row reading headers",()=>{
 assert.equal(lessonStickyTop(500,1000,140,0),148);
 assert.equal(lessonStickyTop(500,1000,140,3),163);
 assert.equal(lessonStickyTop(500,1000,140,8),168);
});
test("long lesson pins at its readable bottom, not at its heading",()=>{
 const h=3500,viewport=844;
 const top=lessonStickyTop(h,viewport,140,6);
 assert.equal(top+h,viewport-14);
 assert.ok(top<0);
});
test("stack wraps only actual lesson sections, retains natural anchor and heading order",()=>{
 const start=chapter.indexOf("<div className={styles.lessonStack}");
 const end=chapter.indexOf('<section id="tasks"',start);
 const stack=chapter.slice(start,end);
 assert.deepEqual([...stack.matchAll(/data-stack-anchor="([^"]+)"/g)].map(m=>m[1]),lessons);
 assert.deepEqual([...stack.matchAll(/<section id="([^"]+)"/g)].map(m=>m[1]),lessons);
 for(const id of lessons)assert.equal((chapter.match(new RegExp('id="'+id+'"','g'))||[]).length,1);
 assert.ok(chapter.includes("mountLessonStack(lessonStackRef.current,chapterBarRef.current)"));
});
test("sticky effect defaults off, honors reduces motion and keyboard focus",()=>{
 assert.match(css,/\.lessonStack\[data-stack-ready="true"\]>section\{\s*position:sticky/);
 assert.match(css,/has\(:focus-visible\)>section\{\s*position:relative/);
 assert.match(css,/@media\(prefers-reduced-motion:reduce\),\(max-height:420px\)/);
});
