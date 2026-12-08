import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const read = file => readFileSync(new URL("../public/math-buddy/"+file,import.meta.url),"utf8");
const context=vm.createContext({});
vm.runInContext(read("course.js")+"\n"+read("practice-bank.js")+"\nthis.result={chapters,practiceBank}",context);
const {chapters,practiceBank}=context.result;
test("every textbook lesson has bilingual numerical retrieval practice",()=>{
 assert.equal(chapters.length,11);
 assert.equal(practiceBank.length,11);
 assert.equal(practiceBank.flat().length,56);
 practiceBank.forEach((rows,i)=>{
  assert.equal(rows.length,chapters[i].en.length);
  assert.equal(rows.length,chapters[i].bn.length);
  rows.forEach(row=>{
   assert.equal(row.length,7);
   assert.ok(Number.isFinite(row[2]));
   [0,1,3,4,5,6].forEach(j=>assert.ok(typeof row[j]==="string"&&row[j].trim().length>0));
  });
 });
});
test("practice controls exist and browser scripts parse",()=>{
 const html=read("index.html");
 const script=read("practice.js");
 assert.doesNotThrow(()=>new vm.Script(script));
 for(const id of ["practice-form","practice-question","practice-answer","practice-progress","practice-replay","practice-stop","practice-next","practice-hint","practice-solution","practice-video"])
  assert.ok(html.includes('id="'+id+'"'),id);
 assert.ok(html.includes('src="practice-bank.js"'));
 assert.ok(html.includes('src="practice.js"'));
});
