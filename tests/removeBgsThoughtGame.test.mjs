import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(p,"utf8");
test("retired thought game is absent from all shared and direct BGS chapter routes",()=>{
 for(const path of ["app/bgs/class-8/chapter-1/BgsChapterOne.tsx","app/bgs/class-8/[chapter]/page.tsx","app/learn/class-8/StudyBookReader.tsx"]){
  const source=read(path);
  for(const old of ["<ChapterLab","import ChapterLab","chapter-lab","ভাবনার খেলা","ঘাটের খাতা"])assert(!source.includes(old),path+": "+old);
 }
 const first=read("app/bgs/class-8/chapter-1/BgsChapterOne.tsx");
 for(const keep of ["<ChapterOpening","id=\"chapter-map\"","<CompareUnderstand","<WordDiscovery","<QuestionBank","id=\"palashi\"","id=\"recap\""])assert(first.includes(keep),keep);
 const direct=read("app/bgs/class-8/[chapter]/page.tsx");assert(direct.includes("<BgsLessonTracker"));assert(direct.includes("plan.lessons.map"));
 const reader=read("app/learn/class-8/StudyBookReader.tsx");assert(reader.includes("g.summary"));assert(reader.includes("<PracticeLink"));
});
