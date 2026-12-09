import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {resolve,dirname} from "node:path";
import ts from "typescript";
const cache=new Map();
function load(file){
 if(cache.has(file))return cache.get(file).exports;
 const module={exports:{}};cache.set(file,module);
 const js=ts.transpileModule(readFileSync(file,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
 new Function("require","module","exports",js)(p=>load(resolve(dirname(file),p+".ts")),module,module.exports);
 return module.exports;
}
const m=load(resolve("app/lib/weekly-study.ts"));
const start="2026-12-09";
test("first login creates tasks for every core book and uses exam dates",()=>{
 const s=m.newState("8",{next_midterm_date:"2026-12-23"},start);
 assert.equal(s.config.midterm,"2026-12-23");
 assert.ok(s.week.tasks.length>0);
 assert.deepEqual(new Set(s.week.tasks.map(t=>t.book)),new Set(s.config.books));
 assert.ok(s.week.tasks.every(t=>t.day>=0&&t.day<6&&t.href));
});
test("streak requires work, assessment unlocks on day seven and mistakes carry forward",()=>{
 let s=m.newState("8",{},start);
 const task=s.week.tasks[0];
 assert.equal(m.streak(s.days,start),0);
 s=m.applyAction(s,{type:"complete",id:task.id},start);
 assert.equal(m.streak(s.days,start),1);
 assert.throws(()=>m.applyAction(s,{type:"assess",id:task.id,correct:false},start));
 s=m.applyAction(s,{type:"assess",id:task.id,correct:false},m.addDays(start,6));
 s=m.rollover(s,m.addDays(start,7));
 assert.ok(s.review.includes(task.id));
 assert.equal(s.history[0].correct,0);
 assert.ok(s.week.tasks.some(t=>t.id===task.id));
});
test("school chapter ranges are respected; invalid class 8 ranges are rejected",()=>{
 let s=m.newState("8",{},start);
 s=m.applyAction(s,{type:"settings",config:{books:["mathematics"],scope:{mathematics:"2-3"},midterm:"2026-12-16",final:""}},start);
 assert.deepEqual(s.week.tasks.map(t=>t.chapter),[2,3]);
 assert.throws(()=>m.cleanConfig("8",{books:["mathematics"],scope:{mathematics:"999"}}));
 const fallback=m.newState("7",{},start);
 assert.ok(fallback.week.tasks.every(t=>t.chapter===0));
});
