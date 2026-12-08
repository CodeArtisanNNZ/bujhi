import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
const read = f=>readFileSync(new URL("../public/math-buddy/"+f,import.meta.url),"utf8");
const context=vm.createContext({});
vm.runInContext(read("course.js")+"\n"+read("textbook-exercises.js")+"\nthis.result={chapters,textbookExercises,textbookWorkedSolutions,textbookSampleSpans}",context);
const {chapters,textbookExercises,textbookWorkedSolutions,textbookSampleSpans}=context.result;
test("2026 source manifest has twenty exercises and continuous question ids",()=>{
 assert.equal(textbookExercises.length,11);assert.equal(textbookExercises.flat().length,20);const keys=new Set();
 textbookExercises.forEach((list,i)=>list.forEach(([id,spans,lessons,bn,en])=>{let expected=1;let prev=0;for(const [page,start,end] of spans){assert.ok(page>prev);assert.equal(start,expected);assert.ok(end>=start);for(let n=start;n<=end;n++){assert.ok(!keys.has(id+":"+n));keys.add(id+":"+n);}expected=end+1;prev=page;}assert.ok(lessons.every(n=>n>=0&&n<chapters[i].en.length));assert.ok(bn&&en);}));
 assert.equal(keys.size,301);assert.equal(Object.keys(textbookWorkedSolutions).length,55);Object.entries(textbookWorkedSolutions).forEach(([k,v])=>{assert.ok(keys.has(k));assert.equal(v.length,2);assert.ok(v.every(s=>s.length>0));});
});
test("navigator controls and browser script",()=>{assert.doesNotThrow(()=>new vm.Script(read("textbook-tracker.js")));const html=read("index.html");for(const id of ["textbook-exercise","textbook-question","textbook-page","textbook-state","textbook-solution","textbook-progress"])assert.ok(html.includes('id="'+id+'"'));});

test("sample sections have contiguous numbered questions on source pages",()=>{assert.equal(textbookSampleSpans.length,11);let total=0;for(const spans of textbookSampleSpans){let next=1,prev=0;for(const [page,a,b] of spans){assert.equal(a,next);assert.ok(b>=a&&page>prev);total+=b-a+1;next=b+1;prev=page;}}assert.equal(total,82);});
