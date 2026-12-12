import {readFile,mkdir,writeFile} from "node:fs/promises";
import {join} from "node:path";
const manifest=JSON.parse(await readFile(new URL("../app/learn/class-8/english-pinned-photos.json",import.meta.url),"utf8"));
const dir=join(process.cwd(),"public","english-photos");
await mkdir(dir,{recursive:true});
const results=await Promise.all(Object.values(manifest).map(async photo=>{
 const name=photo.local.split("/").pop();
 if(!/^[a-z-]+\.jpg$/.test(name)||new URL(photo.url).hostname!=="upload.wikimedia.org")throw Error("Invalid photo manifest");
 try{
  const res=await fetch(photo.url,{headers:{"User-Agent":"Bujhi/1.0 (https://bujhi.page; educational photo caching)","Accept":"image/jpeg"},signal:AbortSignal.timeout(18000)});
  if(!res.ok)throw Error("HTTP "+res.status);
  const bytes=Buffer.from(await res.arrayBuffer());
  if(bytes.length<1000||bytes.length>20_000_000||bytes[0]!==0xff||bytes[1]!==0xd8)throw Error("Invalid JPEG");
  await writeFile(join(dir,name),bytes);
  console.log("[English photo] cached "+name+" ("+bytes.length+" bytes)");
  return true;
 }catch(err){console.warn("[English photo] "+name+" not cached; direct source fallback enabled: "+err.message);return false}
}));
console.log("[English photo] "+results.filter(Boolean).length+"/"+results.length+" locally cached");
