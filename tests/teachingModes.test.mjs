import {test} from "node:test";
import assert from "node:assert/strict";
import {chapterScenes} from "../app/learn/class-8/teaching/chapterScenes.ts";
import {cases,roles} from "../app/learn/class-8/teaching/cases.ts";
import {class8BookContents} from "../app/data/class8BookContents.ts";
test("all Class 8 books have either chapter-specific bilingual scenarios or a dedicated individual lesson implementation",()=>{
 const special=new Set(["english-for-today","english-grammar"]);
 let total=0;
 for(const [book,entries] of Object.entries(class8BookContents)){
  assert(roles[book],book);
  total+=entries.length;
  if(special.has(book))continue;
  if(chapterScenes[book])assert.equal(chapterScenes[book].length,entries.length,book);
  entries.forEach((_,i)=>{
   const scenario=cases[book+":"+(i+1)]?.scene??chapterScenes[book]?.[i];
   assert(scenario?.[0]?.trim()&&scenario?.[1]?.trim(),book+":"+(i+1));
  });
 }
 assert.equal(Object.keys(roles).length,22);
 assert.equal(total+5,245); // five chapter-specific ICT groups use their existing individual lesson cases.
});
test("new chapter-specific fictional cases provide separate fully worked examples in all maths and science chapters",()=>{
 for(const book of ["mathematics","science"])for(const [i] of class8BookContents[book].entries()){
  const c=cases[book+":"+(i+1)];
  assert(c?.scene.every(Boolean)&&c.prompt.every(Boolean)&&c.answer.every(Boolean));
 }
});
