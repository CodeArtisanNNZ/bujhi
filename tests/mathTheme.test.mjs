import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
const read=p=>readFileSync(new URL("../public/math-buddy/"+p,import.meta.url),"utf8");
test("embedded theme follows parent in both directions, without reload",()=>{
 const parentRoot={dataset:{theme:"dark"}},root={dataset:{}},listeners={};let callback;
 const parent={document:{documentElement:parentRoot}},window={parent,addEventListener:(name,fn)=>listeners[name]=fn};
 vm.runInNewContext(read("theme.js"),{window,document:{documentElement:root},localStorage:{getItem:()=>"light"},matchMedia:()=>({matches:false,addEventListener(){}}),MutationObserver:class{constructor(fn){callback=fn}observe(){}},location:{origin:"https://bujhi.page"}});
 assert.equal(root.dataset.theme,"dark");parentRoot.dataset.theme="light";callback();assert.equal(root.dataset.theme,"light");parentRoot.dataset.theme="dark";callback();assert.equal(root.dataset.theme,"dark");
 listeners.message({source:{},origin:"https://bujhi.page",data:{type:"bujhi-theme",theme:"light"}});assert.equal(root.dataset.theme,"dark");
});
test("standalone notebook respects stored theme",()=>{const root={dataset:{}},window={addEventListener(){}};window.parent=window;vm.runInNewContext(read("theme.js"),{window,document:{documentElement:root},localStorage:{getItem:()=>"dark"},matchMedia:()=>({matches:false}),location:{origin:"https://bujhi.page"}});assert.equal(root.dataset.theme,"dark");});
test("theme initialization precedes notebook and styles use semantic colors",()=>{const h=read("index.html");assert.ok(h.indexOf('src="theme.js"')<h.indexOf('src="notebook.js"'));assert.ok(h.indexOf('href="theme-overrides.css"')>h.indexOf('href="chapter-layout.css"'));assert.match(read("theme.css"),/data-theme="dark".*--cream:#100d0f/);for(const f of ["notebook.css","concept-labs.css","visual-lessons.css","discovery.css","chapter-layout.css"]){const s=read(f);assert.doesNotMatch(s,/background(?:-color)?:\s*(?:#fffdfa|#fffdf7|#f6efe5|white)\b/i,f);assert.doesNotMatch(s,/color:\s*#241c18\b/i,f);}});
