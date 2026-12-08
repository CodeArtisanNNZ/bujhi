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
test("theme initialization precedes notebook and styles use semantic colors",()=>{const h=read("index.html");assert.ok(h.indexOf('src="theme.js"')<h.indexOf('src="notebook.js"'));assert.ok(h.indexOf('href="theme-overrides.css"')>h.indexOf('href="chapter-layout.css"'));assert.match(read("theme.css"),/data-theme="dark".*--cream:#21181e/);for(const f of ["notebook.css","concept-labs.css","visual-lessons.css","discovery.css","chapter-layout.css"]){const s=read(f);assert.doesNotMatch(s,/background(?:-color)?:\s*(?:#fffdfa|#fffdf7|#f6efe5|white)\b/i,f);assert.doesNotMatch(s,/color:\s*#241c18\b/i,f);}});

test("dark wine palette maintains WCAG AA contrast for text, controls and chart labels",()=>{const css=read("theme.css"),dark=css.match(/:root\[data-theme="dark"\]\{([^}]+)\}/)[1];const color=k=>dark.match(new RegExp("--"+k+":(#[0-9a-f]{6})(?:;|$)"))[1];const lum=h=>{const v=h.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]};for(const [a,b] of [["ink","paper"],["muted","paper"],["red","paper"],["gold","paper"],["on-accent","accent-solid"],["diagram-ink","diagram-blue"],["diagram-ink","diagram-amber"],["diagram-ink","diagram-green"],["diagram-ink","diagram-red"]]){const x=lum(color(a)),y=lum(color(b));assert.ok((Math.max(x,y)+.05)/(Math.min(x,y)+.05)>=4.5,a+"/"+b);}});
