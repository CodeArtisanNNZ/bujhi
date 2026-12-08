import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
const read=f=>readFileSync(new URL("../public/math-buddy/"+f,import.meta.url),"utf8");
test("ten non-pattern chapters have original accessible illustrations",()=>{const seen=new Set();for(let n=2;n<=11;n++){const svg=read("art/chapter-"+n+".svg");assert.ok(svg.startsWith("<svg "));assert.ok(svg.includes("<title>")&&svg.includes("<desc>"));assert.ok(svg.includes("#990000"));assert.ok(!svg.includes("<script")&&!svg.includes("<image"));assert.ok(!seen.has(svg));seen.add(svg);}});
test("visual chooser is wired after concept labs and model is visible by default",()=>{const html=read("index.html");assert.ok(html.indexOf('src="visual-lessons.js"')>html.indexOf('src="concept-labs.js"'));assert.ok(html.includes('id="visual-gallery"'));assert.doesNotThrow(()=>new vm.Script(read("visual-lessons.js")));assert.ok(read("concept-labs.js").includes('$("concept-result").hidden=false'));});
