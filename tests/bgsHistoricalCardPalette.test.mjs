import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const css=readFileSync("app/bgs/class-8/chapter-1/chapter.module.css","utf8");
const rule=s=>{const start=css.indexOf(s+"{");assert.ok(start>=0,s);return css.slice(start,css.indexOf("}",start)+1)};
test("historical portrait focus uses existing theme surfaces and contrast rather than dark-brown gradient",()=>{
 assert.match(rule(".revolutionaryFocus"),/background:var\(--paper\)/);
 assert.match(rule(".revolutionaryFocus"),/color:var\(--ink\)/);
 assert.doesNotMatch(rule(".revolutionaryFocusMartyr"),/background:|gradient/);
 assert.match(rule(".revolutionaryFocus dd"),/color:var\(--ink\)/);
 assert.match(rule(".revolutionaryFocus dt"),/color:var\(--red\)/);
 assert.match(rule(".revolutionaryFocus .identity"),/color:var\(--muted\)/);
 assert.ok(css.includes(".revolutionaryFocus{grid-template-columns:1fr}"));
});
