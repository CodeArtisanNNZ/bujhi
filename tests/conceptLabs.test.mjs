import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
const read=f=>readFileSync(new URL("../public/math-buddy/"+f,import.meta.url),"utf8");
const ctx=vm.createContext({});
vm.runInContext(read("course.js")+"\n"+read("concept-models.js")+"\n"+read("concept-math.js")+"\nthis.data={chapters,conceptModels,conceptLessonMap,ConceptMath}",ctx);
const {chapters,conceptModels,conceptLessonMap,ConceptMath}=ctx.data;
test("every lesson has a defined concept model with bilingual guidance",()=>{
 assert.equal(conceptLessonMap.length,11);
 assert.equal(conceptLessonMap.flat().length,56);
 const ids=new Set(conceptModels.map(d=>d[0]));
 assert.equal(ids.size,conceptModels.length);
 conceptLessonMap.forEach((c,i)=>{assert.equal(c.length,chapters[i].en.length);c.forEach(list=>{assert.ok(list.length);list.forEach(id=>assert.ok(ids.has(id),id));});});
 conceptModels.forEach(d=>{assert.equal(d.length,14);assert.ok(d.slice(8).every(s=>typeof s==="string"&&s.length>10));});
});
test("every model renders at every integer control value in both views",()=>{
 for(const d of conceptModels)for(let n=d[5];n<=d[6];n++)for(const step of [1,2]){
  const out=ConceptMath.render(d[0],n,step);
  assert.ok(out.draw.includes("<"),d[0]);assert.ok(out.formula.length,d[0]);assert.ok(!/NaN|Infinity|undefined"/.test(out.draw),d[0]);
 }
});
test("concept script parses and all key nodes exist",()=>{
 assert.doesNotThrow(()=>new vm.Script(read("concept-labs.js")));
 for(const id of ["concept-choice","concept-range","concept-play","concept-stop","concept-step","concept-reveal","concept-result","concept-formula","concept-why","concept-mistake"])assert.ok(read("index.html").includes('id="'+id+'"'),id);
});

test("representative formulas handle ties, forbidden values and compound growth",()=>{assert.match(ConceptMath.render("median",2,1).formula,/mode=2, 3/);assert.match(ConceptMath.render("median",8,1).formula,/mode=3, 8/);assert.match(ConceptMath.render("domain",2,1).formula,/undefined/);assert.match(ConceptMath.render("compound",2,1).formula,/1,210/);assert.match(ConceptMath.render("converse",14,1).formula,/degenerate/);});
