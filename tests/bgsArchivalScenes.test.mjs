import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync,existsSync } from "node:fs";
const source=readFileSync("app/bgs/class-8/chapter-1/HistoricalIllustration.tsx","utf8");
const assets=JSON.parse(source.match(/const assets = ([\s\S]*?) as const;/)[1]);
const scenes=JSON.parse(source.match(/const scenes = ([\s\S]*?) as const satisfies/)[1]);
const credits=readFileSync("public/bgs-scenes/archives/ATTRIBUTION.md","utf8");
test("all 24 previous educational scenes use actual locally hosted and sourced images",()=>{
 assert.equal(Object.keys(scenes).length,24);
 for(const keys of Object.values(scenes)) for(const key of keys){
  const asset=assets[key];
  assert.ok(asset);
  assert.ok(existsSync("public"+asset.src),asset.src);
  assert.match(asset.source,/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
  assert.ok(credits.includes(asset.src.split("/").pop()));
  assert.ok(asset.caption.length>5);
 }
 assert.doesNotMatch(source,/<svg|ObjectArt|<path/);
});
test("dated modern or later famine images are not mislabeled as 1770 documentary evidence",()=>{
 assert.match(assets.dry.caption,/২০২১/);
 assert.match(assets.scarcity.caption,/১৭৯৪.*প্রত্যক্ষ চিত্র নয়/);
 assert.match(assets.irrigation.caption,/১৮৭৪/);
 assert.match(assets.dry.license,/by\/4.0/);
 assert.match(assets.palace.license,/by-sa\/4.0/);
});
