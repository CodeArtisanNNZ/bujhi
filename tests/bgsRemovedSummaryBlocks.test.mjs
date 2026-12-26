import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const base="app/bgs/class-8/chapter-1/",s=readFileSync(base+"BgsChapterOne.tsx","utf8"),css=readFileSync(base+"chapter.module.css","utf8");
test("the three owner-identified summary blocks are absent",()=>{
 for(const label of ["শাসক কাঠামো বদলেছে","BRITISH ACTION","UNINTENDED / WIDER EFFECT","BENGALI RESPONSE","প্রতিক্রিয়া এক রকম ছিল না","সমাজ → সংস্কৃতি → রাজনীতি → প্রতিরোধ","styles.actionReaction","styles.responseSpectrum"])assert.ok(!s.includes(label),label);
 for(const selector of [".actionReaction",".responseSpectrum",".crownSwitch>div"])assert.ok(!css.includes(selector),selector);
});
test("original textbook passages and the surrounding actual learning content remain",()=>{
 assert.equal((s.match(/<TextbookPassage part=/g)||[]).length,26);
 for(const marker of ["styles.crownTimeline","styles.viceroyCard","প্রথম ভাইসরয়","styles.awakeningTimeline","styles.partitionAnimation","styles.revolutionarySection","<QuestionBank","<CompareUnderstand","<WordDiscovery","id=\"exam-question-bank\""])assert.ok(s.includes(marker),marker);
});

test("six explicitly removed comparison and explanatory panels stay absent",()=>{
 for(const name of ["process","dualHook","responsibilityTest","nationalismBuilder","partitionPerspectives","crownSwitch","controlDoors"]){
   assert.ok(!s.includes("<div className={styles."+name+"}>"),name);
 }
 assert.ok(s.includes("সবচেয়ে সহজ ভাষায়"));
 assert.ok(s.includes("styles.curzonFeature"));
 assert.ok(s.includes("styles.governorSection"));
});
