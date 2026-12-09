
"use client";
import {useEffect,useState} from "react";
import locations from "../data/student-locations.json";
import {useLanguage} from "./useLanguage";
type Props={initialLocation?:string;initialSchool?:string;onChange?:(location:string,school:string)=>void};
export default function SchoolLocationFields({initialLocation="",initialSchool="",onChange}:Props){
 const bn=useLanguage()==="bn",t=(en:string,b:string)=>bn?b:en;
 const initial=locations.districts.find(d=>[d.name,d.bn,d.id].includes(initialLocation));
 const [division,setDivision]=useState(initial?.parent||""),[district,setDistrict]=useState(initial?.name||""),[school,setSchool]=useState(initialSchool),[query,setQuery]=useState(""),[results,setResults]=useState<{name:string;eiin:number|null}[]>([]),[status,setStatus]=useState(""),[manual,setManual]=useState(false);
 useEffect(()=>{if(query.trim().length<2||manual){setResults([]);setStatus("");return}const c=new AbortController();const timer=setTimeout(()=>{setStatus(t("Searching…","খোঁজা হচ্ছে…"));fetch("/api/schools?q="+encodeURIComponent(query),{signal:c.signal}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{setResults(d.schools);setStatus(d.schools.length?"":t("No matches. Try another spelling or enter manually.","মিল পাওয়া যায়নি। অন্য বানান বা নিজে লেখো।"))}).catch(e=>{if(e.name!=="AbortError")setStatus(t("Directory unavailable. Try again or enter manually.","তালিকা পাওয়া যাচ্ছে না। আবার চেষ্টা করো বা নিজে লেখো।"))})},300);return()=>{clearTimeout(timer);c.abort()}},[query,manual,bn]);
 function change(d:string,s:string){setDistrict(d);setSchool(s);onChange?.(d,s)}
 return <div style={{display:"grid",gap:10}}>
 <label><span>{t("Division","বিভাগ")}</span><select className="plain-input" required value={division} onChange={e=>{setDivision(e.target.value);change("",school)}}><option value="">{t("Choose division","বিভাগ বেছে নাও")}</option>{locations.divisions.map(d=><option key={d.id} value={d.id}>{bn?d.bn:d.name}</option>)}</select></label>
 <label><span>{t("District","জেলা")}</span><select className="plain-input" required name="location" disabled={!division} value={district} onChange={e=>change(e.target.value,school)}><option value="">{t("Choose district","জেলা বেছে নাও")}</option>{locations.districts.filter(d=>d.parent===division).sort((a,b)=>a.name.localeCompare(b.name)).map(d=><option key={d.id} value={d.name}>{bn?d.bn:d.name}</option>)}</select></label>
 <label><span>{t("School name","স্কুলের নাম")}</span><input className="plain-input" required={!school} value={manual?school:query} placeholder={school||t("Search school name or EIIN","স্কুলের নাম বা EIIN খোঁজো")} onChange={e=>{if(manual)change(district,e.target.value);else{setQuery(e.target.value);change(district,"")}}} maxLength={160}/></label>
 <input type="hidden" name="school_name" value={school}/>
 {school&&!manual&&<small style={{color:"var(--red)"}}>✓ {school}</small>}
 {status&&!manual&&<small role="status">{status}</small>}
 {!manual&&results.length>0&&<div style={{maxHeight:180,overflow:"auto",border:"1px solid var(--line)",borderRadius:8}}>{results.map((s,i)=><button key={String(s.eiin)+i} type="button" onClick={()=>{change(district,s.name);setQuery("");setResults([])}} style={{display:"block",width:"100%",textAlign:"left",background:"var(--paper)",color:"var(--ink)",border:0,borderBottom:"1px solid var(--line)",padding:10}}>{s.name}{s.eiin?" · "+s.eiin:""}</button>)}</div>}
 <button type="button" onClick={()=>{setManual(!manual);setQuery("");setResults([])}} style={{background:"transparent",color:"var(--red)",border:0,textAlign:"left",padding:0}}>{manual?t("Search directory instead","তালিকা থেকে খোঁজো"):t("Can't find my school? Enter manually","স্কুল খুঁজে পাচ্ছ না? নিজে লেখো")}</button>
 <small style={{color:"var(--muted)"}}>{t("National EIIN snapshot; school results are not district-filtered yet.","জাতীয় EIIN তালিকা; স্কুলের ফলাফল এখনো জেলাভিত্তিক নয়।")}</small>
 </div>
}
