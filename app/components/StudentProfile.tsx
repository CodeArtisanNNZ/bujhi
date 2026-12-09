
"use client";
import {useEffect,useState} from "react";
import {Camera,Settings,X,UserRound} from "lucide-react";
import SchoolLocationFields from "./SchoolLocationFields";
import {useLanguage} from "./useLanguage";
import {genderOptions,dhakaToday} from "../lib/student-signup";
import styles from "./student-profile.module.css";
export type StudentProfileData={full_name?:string;role?:string;class_level?:string;school_name?:string;location?:string;age?:number|string;gender?:string;next_midterm_date?:string;next_final_date?:string};
export default function StudentProfile({profile,userId,onSave}:{profile:StudentProfileData;userId:string;onSave:(p:StudentProfileData)=>void}){
 const bn=useLanguage()==="bn",t=(en:string,b:string)=>bn?b:en;
 const [open,setOpen]=useState(false),[draft,setDraft]=useState(profile),[photo,setPhoto]=useState(""),[pendingPhoto,setPendingPhoto]=useState(""),[busy,setBusy]=useState(false),[message,setMessage]=useState("");
 const key="bujhi-private-avatar:"+userId;
 useEffect(()=>{if(!userId)return;try{setPhoto(localStorage.getItem(key)||"")}catch{}if(!profile.school_name||!profile.age||!profile.location){setDraft(profile);setOpen(true)}},[userId,profile.school_name,profile.age,profile.location]);
 function show(){setDraft(profile);setPendingPhoto(photo);setMessage("");setOpen(true)}
 async function image(file:File|undefined){
  if(!file)return;if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>8*1024*1024){setMessage(t("Choose a JPG, PNG or WebP under 8 MB.","৮ MB-এর ছোট JPG, PNG বা WebP ছবি বেছে নাও।"));return}
  try{const bitmap=await createImageBitmap(file);const canvas=document.createElement("canvas");canvas.width=canvas.height=256;const ctx=canvas.getContext("2d");if(!ctx)throw Error();const s=Math.min(bitmap.width,bitmap.height);ctx.drawImage(bitmap,(bitmap.width-s)/2,(bitmap.height-s)/2,s,s,0,0,256,256);bitmap.close();setPendingPhoto(canvas.toDataURL("image/jpeg",.78));setMessage("")}catch{setMessage(t("Could not read the photo.","ছবিটি পড়া যায়নি।"))}
 }
 async function save(e:React.FormEvent){e.preventDefault();setBusy(true);setMessage("");try{
  const response=await fetch("/api/me",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(draft)});const data=await response.json();if(!response.ok)throw Error(data.error);
  if(userId){try{if(pendingPhoto)localStorage.setItem(key,pendingPhoto);else localStorage.removeItem(key);setPhoto(pendingPhoto)}catch{setMessage(t("Profile saved, but this browser could not save the photo.","প্রোফাইল সংরক্ষিত, তবে ছবি রাখা যায়নি।"));onSave(data.profile);return}}
  onSave(data.profile);setOpen(false);window.dispatchEvent(new Event("bujhi-profile-updated"));
 }catch(e){setMessage(e instanceof Error?e.message:"Could not save profile")}finally{setBusy(false)}}
 const field=(k:keyof StudentProfileData,label:string,type="text",required=false)=><label>{label}<input required={required} type={type} min={type==="number"?1:type==="date"?dhakaToday():undefined} max={type==="number"?120:undefined} maxLength={k==="school_name"?160:100} value={draft[k]??""} onChange={e=>setDraft({...draft,[k]:e.target.value})}/></label>;
 return <><button type="button" className={styles.trigger} onClick={show} aria-label={t("Profile settings","প্রোফাইল সেটিংস")}>{photo?<img src={photo} alt=""/>:<UserRound size={18}/>}<Settings size={17}/></button>
 {open&&<div className={styles.overlay} onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false)}}><section role="dialog" aria-modal="true" aria-labelledby="student-profile-title" className={styles.dialog}><button className={styles.close} onClick={()=>setOpen(false)} aria-label="Close"><X/></button><h2 id="student-profile-title">{t("My profile","আমার প্রোফাইল")}</h2><p>{t("Make your study desk yours.","নিজের পড়ার ডেস্ক সাজিয়ে নাও।")}</p>
 <form onSubmit={save}><div className={styles.avatar}>{pendingPhoto?<img src={pendingPhoto} alt="Profile preview"/>:<UserRound size={45}/>}<label><Camera size={18}/>{t("Choose photo","ছবি বেছে নাও")}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>void image(e.target.files?.[0])}/></label>{pendingPhoto&&<button type="button" onClick={()=>setPendingPhoto("")}>{t("Remove","মুছে ফেলো")}</button>}</div><small>{t("Photo stays in this browser only. Other profile details sync to your account.","ছবি শুধু এই ব্রাউজারে থাকে। অন্য তথ্য অ্যাকাউন্টে সংরক্ষিত হয়।")}</small>
 {field("full_name",t("Full name","পুরো নাম"),"text",true)}
 <SchoolLocationFields initialLocation={draft.location} initialSchool={draft.school_name} onChange={(location,school_name)=>setDraft(prev=>({...prev,location,school_name}))}/>
 {field("age",t("Age","বয়স"),"number",true)}
 <label>{t("Class","শ্রেণি")}<select value={draft.class_level||"8"} onChange={e=>setDraft({...draft,class_level:e.target.value})}>{["6","7","8","9","10","9-10"].map(n=><option key={n} value={n}>{n}</option>)}</select></label>
 <label>{t("Gender (optional)","লিঙ্গ (ঐচ্ছিক)")}<select value={draft.gender||""} onChange={e=>setDraft({...draft,gender:e.target.value})}><option value="">{t("Not specified","উল্লেখ নেই")}</option>{genderOptions.map((g,i)=><option key={g} value={g}>{(bn?["নারী","পুরুষ","নন-বাইনারি","অন্যান্য","জানাতে চাই না"]:["Female","Male","Nonbinary","Other","Prefer not to say"])[i]}</option>)}</select></label>
 {field("next_midterm_date",t("Next midterm","অর্ধবার্ষিক পরীক্ষা"),"date")}
 {field("next_final_date",t("Next final","বার্ষিক পরীক্ষা"),"date")}
 {message&&<p role="alert">{message}</p>}<button className={styles.save} disabled={busy}>{busy?t("Saving…","সংরক্ষণ হচ্ছে…"):t("Save profile","প্রোফাইল সংরক্ষণ করো")}</button></form></section></div>}</>
}
