"use client";
import {useEffect,useState} from "react";
import s from "./english-studio.module.css";

const reading=[["Baul musician Bangladesh ektara","Nakshi Kantha embroidery Bangladesh","ethnic festival Bangladesh traditional clothing","Bangladesh traditional pitha food","children singing school choir Bangladesh"],["Bangladesh rice fish vegetables meal","lentils rice fruit vegetables food","fruit and water healthy lunch","vegetables cooking kitchen","seedling emerging soil"],["physical exercise outdoor walking","quiet garden bench trees","handwashing soap water","doctor examining patient clinic","handwritten letter envelope","children playing football field","family eating meal Bangladesh","students school committee classroom"],["book table of contents open book","English dictionary open book","dictionary alphabetical entries closeup","river bank landscape","students reading vocabulary classroom"],["small bird perched branch","rain green trees nature","brown bear sanctuary","students school garden seedlings","Bangladesh ethnic community cultural festival"],["airport check in counters","paper form pen writing","airport passport control counters","boarding passengers airport gate","airplane cabin seat belts","airplane cabin seats landing","Bangkok Suvarnabhumi Airport terminal","Thailand rural town market","Tha Kha floating market Thailand"],["pearl oyster shell photograph","Ama divers Japan diving","Bede people boats Bangladesh river","Bede boat community Bangladesh","refugee camp temporary shelters Bangladesh"],["school library Bangladesh students","historic printed newspaper","television news reporter microphone","job interview office desk","volunteer teaching children reading"],["wooden cart wheel","historic wooden wheel museum","racing car wheel","airplane taking off runway","aircraft wing experimental airplane","paper notebook bicycle wheel","clouds peaceful landscape"],["white dove perched branch","white dove garden bird","white dove flying","summer afternoon tree shade"],["women participating July 2024 Bangladesh student protest"]];
const grammar=[["school classroom students reading","teacher carrying bag school","cups and glass of water table","red kite green field","person writing letter notebook","person walking in rain","students sharing notebook","pencil underneath book","rain outside classroom window"],["swimming pool swimmer"],["owl perched near house"],["three bags different sizes"],["wall clock school study desk"],["child swimming pool"],["open window room"],["students cleaning classroom"],["two people talking classroom"],["handwritten notebook word letters"],["question mark handwritten notebook"],["person writing draft notebook"],["handwritten formal letter envelope"],["laptop email writing desk"],["school garden students plants"]];
const exact:Record<string,string>={"english-for-today:1:0":"File:A Baul Singer’s Journey.jpg","english-for-today:1:1":"File:Nakshi Kantha of Bangla.png","english-for-today:1:3":"File:The traditional Pitha of Bangladesh.jpg","english-for-today:6:8":"File:Samutsongkram Tha Kha Floating Market 1.jpg"};
type Meta={value?:string};
type Info={url?:string;thumburl?:string;descriptionurl?:string;mime?:string;width?:number;height?:number;extmetadata?:Record<string,Meta>;metadata?:{name:string;value:unknown}[]};
type Page={title?:string;index?:number;imageinfo?:Info[]};
type Photo={url:string;page:string;name:string;credit:string;license:string;licenseUrl:string};
const pinned:Record<string,Photo>={
  "english-for-today:1:0": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Baul_singing_his_folk_song.jpg/1280px-Baul_singing_his_folk_song.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Baul_singing_his_folk_song.jpg",
    "name": "Baul singer playing an ektara (West Bengal, India)",
    "credit": "Ardour art",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "english-for-today:1:1": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/a/a3/Nakshi_Kantha_craftswoman.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Nakshi_Kantha_craftswoman.jpg",
    "name": "Bangladeshi craftswoman stitching Nakshi Kantha",
    "credit": "Faizul Latif Chowdhury",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "english-for-today:1:3": {
    "url": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Bangladeshi_pitha.jpg",
    "page": "https://commons.wikimedia.org/wiki/File:Bangladeshi_pitha.jpg",
    "name": "Traditional homemade Bangladeshi pitha",
    "credit": "Md. Nurunnabi",
    "license": "Public domain",
    "licenseUrl": ""
  }
};
const cache=new Map<string,Promise<Photo[]>>();
function plain(value?:string){if(!value)return "";return new DOMParser().parseFromString(value,"text/html").body.textContent?.trim()||""}
function safeUrl(v?:string){try{const u=new URL(v||"");return u.protocol==="https:"?u.href:""}catch{return ""}}
function wikimedia(v?:string){const u=safeUrl(v);return u&&new URL(u).hostname==="upload.wikimedia.org"?u:""}
function photoFrom(p:Page,known:boolean):Photo|null{
 const info=p.imageinfo?.[0],m=info?.extmetadata||{};
 if(!info||!["image/jpeg","image/png","image/webp"].includes(info.mime||"")||(info.width||0)<350||(info.height||0)<220)return null;
 const license=plain(m.LicenseShortName?.value),licenseUrl=safeUrl(m.LicenseUrl?.value);
 if(!/^(CC BY(?:-SA)?(?: [0-9.]+)?|CC0(?: [0-9.]+)?|Public domain|PDM)$/i.test(license))return null;
 const credit=plain(m.Artist?.value)||plain(m.Credit?.value);
 if(!credit&&/^CC BY/i.test(license))return null;
 const name=(p.title||"").replace(/^File:/,"");
 const description=plain(m.ImageDescription?.value);
 const categories=plain(m.Categories?.value);
 if(!known){
  if(/(?:illustration|drawing|diagram|logo|icon|screenshot|poster|painting|AI.generated|generated by AI|rendering|map of)/i.test(name+" "+categories))return null;
  const camera=info.metadata?.some(x=>/^(Make|Model|ExposureTime|FNumber|FocalLength)$/i.test(x.name));
  const photographic=/photograph|photos taken|photography|taken with/i.test(description+" "+categories);
  if(!camera&&!photographic)return null;
 }
 const url=wikimedia(info.thumburl)||wikimedia(info.url),page=safeUrl(info.descriptionurl);
 return url&&page?{url,page,name,credit:credit||"See source",license,licenseUrl}:null;
}
async function loadPhotos(key:string,query:string):Promise<Photo[]>{
 if(pinned[key])return [pinned[key]];
 const cached=cache.get(key);if(cached)return cached;
 const request=(async()=>{
  const common={action:"query",format:"json",formatversion:"2",origin:"*",prop:"imageinfo",iiprop:"url|mime|size|extmetadata|metadata",iiurlwidth:"900",iiextmetadatafilter:"Artist|Credit|LicenseShortName|LicenseUrl|ImageDescription|Categories"};
  async function fetchPages(params:Record<string,string>,known:boolean){
   const url="https://commons.wikimedia.org/w/api.php?"+new URLSearchParams({...common,...params});
   const response=await fetch(url,{signal:AbortSignal.timeout(12000)});
   if(!response.ok)throw Error("Photo source unavailable");
   const data=await response.json() as {query?:{pages?:Page[]}};
   return (data.query?.pages||[]).sort((a,b)=>(a.index??0)-(b.index??0)).map(p=>photoFrom(p,known)).filter((p):p is Photo=>!!p);
  }
  let curated:Photo[]=[];
  if(exact[key])try{curated=await fetchPages({titles:exact[key]},true)}catch{}
  if(curated.length)return curated;
  return fetchPages({generator:"search",gsrnamespace:"6",gsrlimit:"12",gsrsearch:query+" filetype:bitmap"},false);
 })();
 cache.set(key,request);
 try{const photos=await request;if(!photos.length)cache.delete(key);return photos}catch(e){cache.delete(key);throw e}
}
export default function EnglishPicture({bookId,chapter,index,title,compact=false}:{bookId:"english-for-today"|"english-grammar";chapter:number;index:number;title:string;compact?:boolean}){
 const key=bookId+":"+chapter+":"+index;
 const query=(bookId==="english-for-today"?reading:grammar)[chapter-1]?.[index]||title+" photograph";
 const [photos,setPhotos]=useState<Photo[]>(()=>pinned[key]?[pinned[key]]:[]),[failed,setFailed]=useState(false),[current,setCurrent]=useState(0),[direct,setDirect]=useState(false);
 useEffect(()=>{let active=true;setPhotos(pinned[key]?[pinned[key]]:[]);setCurrent(0);setDirect(false);setFailed(false);loadPhotos(key,query).then(p=>{if(active){setPhotos(p);setFailed(!p.length)}}).catch(()=>{if(active)setFailed(true)});return()=>{active=false}},[key,query]);
 const photo=photos[current];
 const searchUrl="https://commons.wikimedia.org/w/index.php?title=Special:MediaSearch&type=image&search="+encodeURIComponent(query);
 return <div className={compact?s.realPhotoCompact:s.realPhoto}>
  {photo?<><img src={direct?photo.url:"/_next/image?url="+encodeURIComponent(photo.url)+"&w="+(compact?384:1080)+"&q=75"} alt={photo.name.replace(/\.[^.]+$/,"")} loading={compact?"lazy":"eager"} decoding="async" onError={()=>{if(!direct){setDirect(true);return}if(current+1<photos.length){setDirect(false);setCurrent(v=>v+1)}else{setPhotos([]);setFailed(true)}}}/><div className={s.photoCredit}><a href={photo.page} target="_blank" rel="noopener noreferrer">{photo.credit} · Wikimedia Commons</a>{" · "}{photo.licenseUrl?<a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a>:photo.license}{" · displayed at reduced size"}{!compact&&photos.length>1&&<button type="button" onClick={()=>{setDirect(false);setCurrent(v=>(v+1)%photos.length)}}>Another photo</button>}</div></>:<div className={s.photoUnavailable} role="status">{failed?<><span>Photo unavailable for this lesson.</span><a href={searchUrl} target="_blank" rel="noopener noreferrer">Browse related photographs ↗</a></>:<span>Loading real photograph…</span>}</div>}
 </div>
}
