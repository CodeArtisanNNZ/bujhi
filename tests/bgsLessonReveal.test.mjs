import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isLongSection } from "../app/bgs/class-8/chapter-1/lessonReveal.ts";
const base="app/bgs/class-8/chapter-1/";
const chapter=readFileSync(base+"BgsChapterOne.tsx","utf8"),css=readFileSync(base+"chapter.module.css","utf8"),logic=readFileSync(base+"lessonReveal.ts","utf8");
test("large lessons reveal smaller content blocks instead of an entire long page",()=>{
 assert.equal(isLongSection(2100,844),true);
 assert.equal(isLongSection(640,844),false);
 assert.equal(isLongSection(1000,1280),false);
});
test("native chapter reading flow is restored; only newly entering blocks animate",()=>{
 assert.match(chapter,/mountLessonReveal\(contentRef.current\)/);
 assert.doesNotMatch(chapter,/lessonStack|data-stack-anchor/);
 assert.doesNotMatch(css,/lessonStack|lesson-pin-top/);
 assert.match(logic,/IntersectionObserver/);
 assert.match(logic,/box.top < viewport/);
 assert.match(logic,/unobserve\(element\)/);
 assert.doesNotMatch(logic,/addEventListener\("(wheel|touchmove|scroll)"|scrollTo\(|preventDefault\(/);
 assert.match(css,/lessonRevealIn 340ms/);
});
test("visible content works without JS, on keyboard focus and with reduced motion",()=>{
 assert.doesNotMatch(css,/data-lesson-reveal="pending"/);
 assert.match(logic,/motion.matches/);
 assert.match(css,/data-lesson-reveal="entering"\]:focus-within\{animation:none\}/);
 assert.match(css,/prefers-reduced-motion:reduce/);
 assert.match(logic,/animationend/);
});
