"use client";
import {useCallback,useEffect,useState} from "react";
import Link from "next/link";
import {UsersRound,MessageCircle,BookOpen,NotebookPen,HelpCircle,ShieldCheck,Timer,Trophy,Flag,EyeOff,Send,RefreshCw} from "lucide-react";
import {useLanguage} from "../components/useLanguage";
import {useStudentSession} from "../components/SiteShell";
import s from "./circle.module.css";
type Group={id:string;school:string;grade:number;teacher:string;supervisor:boolean;members:number};
type Message={id:string;body:string;created_at:string;author:string;mine:boolean;anonymous:boolean;teacher:boolean;hidden:boolean;reports:number};
const tabs=[["chat","Classroom chat","শ্রেণির আলাপ",MessageCircle],["chapter","Chapter discussion","পাঠ আলোচনা",BookOpen],["notes","Notes sharing","নোট শেয়ার",NotebookPen],["doubt","Doubt corner","প্রশ্নের কোণা",HelpCircle],["revision","Revision room","রিভিশন রুম",UsersRound],["challenge","MCQ discussion","MCQ আলোচনা",Trophy]] as const;
type Channel=typeof tabs[number][0];
async function api(p:Record<string,unknown>){
 const r=await fetch("/api/study-circle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p),cache:"no-store"});
 const d=await r.json();if(!r.ok)throw Error(d.error||"Unable to connect.");return d;
}
export default function StudyCircle(){
 const bn=useLanguage()==="bn", t=(en:string,b:string)=>bn?b:en;
 const {session,ready}=useStudentSession();
 const [groups,setGroups]=useState<Group[]>([]),[selected,setSelected]=useState(""),[pending,setPending]=useState(false),[loading,setLoading]=useState(true);
 const [school,setSchool]=useState(""),[district,setDistrict]=useState(""),[grade,setGrade]=useState(""),[channel,setChannel]=useState<Channel>("chat");
 const [messages,setMessages]=useState<Message[]>([]),[draft,setDraft]=useState(""),[anonymous,setAnonymous]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState(""),[busy,setBusy]=useState(false);
 const [deadline,setDeadline]=useState<number|null>(null),[seconds,setSeconds]=useState(25*60);
 const [report,setReport]=useState<string|null>(null),[reason,setReason]=useState("bullying");
 const group=groups.find(g=>g.id===selected);
 const profile=session?.profile;
 useEffect(()=>{setSchool(profile?.school_name||"");setDistrict(profile?.location||"");setGrade(/^(6|7|8|9|10)$/.test(profile?.class_level||"")?profile!.class_level!:"")},[profile?.school_name,profile?.location,profile?.class_level]);
 const loadGroups=useCallback(async()=>{setLoading(true);setError("");try{const d=await api({action:"groups"});setGroups(d.groups);setPending(d.pending);setSelected(old=>d.groups.some((g:Group)=>g.id===old)?old:d.groups[0]?.id||"")}catch(e){setError((e as Error).message)}finally{setLoading(false)}},[]);
 useEffect(()=>{if(ready&&session?.user.id){void loadGroups()}else if(ready){setLoading(false);setGroups([]);setSelected("")}},[ready,session?.user.id,loadGroups]);
 useEffect(()=>{
  setMessages([]);setReport(null);setDraft("");setAnonymous(false);
  if(!selected||!session?.user.id)return;
  let active=true, inFlight=false;
  async function poll(){if(!active||inFlight||document.visibilityState==="hidden")return;inFlight=true;try{const d=await api({action:"feed",group:selected,channel});if(active){setMessages(d.messages);setError("")}}catch(e){if(active){setMessages([]);setError((e as Error).message)}}finally{inFlight=false}}
  void poll();const id=setInterval(poll,4500);document.addEventListener("visibilitychange",poll);
  return()=>{active=false;clearInterval(id);document.removeEventListener("visibilitychange",poll)}
 },[selected,channel,session?.user.id]);
 useEffect(()=>{if(!deadline)return;const tick=()=>{const n=Math.max(0,Math.ceil((deadline-Date.now())/1000));setSeconds(n);if(!n)setDeadline(null)};tick();const id=setInterval(tick,250);return()=>clearInterval(id)},[deadline]);
 async function action(p:Record<string,unknown>,success:string){setBusy(true);setError("");setNotice("");try{await api(p);setNotice(success);return true}catch(e){setError((e as Error).message);return false}finally{setBusy(false)}}
 async function send(e:React.FormEvent){e.preventDefault();if(!group||!draft.trim())return;const ok=await action({action:"post",group:group.id,channel,body:draft,anonymous},t("Posted.","পাঠানো হয়েছে।"));if(ok){setDraft("");setAnonymous(false)}}
 async function moderate(id:string,op:string){if(!group)return;const ok=await action({action:op,group:group.id,message:id,...(op==="report"?{reason}:{})},t("Saved.","সংরক্ষণ করা হয়েছে।"));if(ok){setReport(null);if(op==="block"||op==="hide")setMessages(old=>old.filter(m=>m.id!==id))}}
 const activeTab=tabs.find(x=>x[0]===channel)!;
 return <main className={s.page} data-no-translate lang={bn?"bn":"en"}>
  <header className={s.hero}><div><span className={s.eyebrow}>BUJHI / STUDY CIRCLE</span><h1>{t("Better, together.","একসাথে বুঝি।")}</h1><p>{t("One school. One class. One supervised learning community.","এক স্কুল, এক শ্রেণি, একজন নির্ধারিত শিক্ষকের তত্ত্বাবধানে শেখার জগৎ।")}</p></div><UsersRound size={76} strokeWidth={1.3}/></header>
  {error&&<p className={s.alert} role="alert">{error}</p>}{notice&&<p role="status" className={s.notice}>{notice}</p>}
  {!ready||loading?<section className={s.panel}>{t("Loading your classroom…","তোমার শ্রেণি খোঁজা হচ্ছে…")}</section>:!session?<section className={s.panel}><h2>{t("Sign in to continue","লগইন করো")}</h2><Link className={s.primary} href="/login">{t("Sign in","লগইন")}</Link></section>:!group?<section className={s.panel}>
   <div className={s.heading}><ShieldCheck/><div><h2>{pending?t("Verification pending","যাচাই চলছে"):t("Find your classroom","তোমার শ্রেণি খুঁজে নাও")}</h2><p>{t("Only verified school rosters can join. Your school's assigned teacher must be confirmed before chat opens.","স্কুলের শিক্ষার্থীর তালিকা ও নির্ধারিত শিক্ষক যাচাই না হওয়া পর্যন্ত চ্যাট খোলা হবে না।")}</p></div></div>
   {pending?<button className={s.secondary} onClick={loadGroups}><RefreshCw size={16}/>{t("Check status","অবস্থা দেখো")}</button>:profile?.role==="teacher"?<p>{t("A BUJHI administrator must verify you and assign your classroom.","বুঝির প্রশাসক তোমাকে যাচাই করে শ্রেণি নির্ধারণ করবেন।")}</p>:<form className={s.form} onSubmit={async e=>{e.preventDefault();if(await action({action:"request",school,district,grade},t("Verification requested.","যাচাইয়ের আবেদন পাঠানো হয়েছে।")))setPending(true)}}>
    <label>{t("School name","স্কুলের নাম")}<input required maxLength={160} value={school} onChange={e=>setSchool(e.target.value)}/></label>
    <label>{t("District","জেলা")}<input required maxLength={100} value={district} onChange={e=>setDistrict(e.target.value)}/></label>
    <label>{t("Class","শ্রেণি")}<select required value={grade} onChange={e=>setGrade(e.target.value)}><option value="">{t("Select class","শ্রেণি বাছাই করো")}</option>{[6,7,8,9,10].map(n=><option key={n} value={n}>{n}</option>)}</select></label>
    <button className={s.primary} disabled={busy}>{t("Request verification","যাচাইয়ের আবেদন")}</button>
   </form>}
   {error&&<button className={s.secondary} onClick={loadGroups}>{t("Retry","আবার চেষ্টা")}</button>}
  </section>:<>
   <section className={s.classroom}><div><span className={s.verified}><ShieldCheck size={16}/>{t("Verified classroom","যাচাইকৃত শ্রেণি")}</span><h2>{group.school}</h2><p>{t("Class","শ্রেণি")} {group.grade} · {group.members} {t("students","শিক্ষার্থী")}</p></div><div className={s.supervisor}><small>{t("Teacher supervisor","তত্ত্বাবধায়ক শিক্ষক")}</small><strong>{group.teacher}</strong>{group.supervisor&&<small>{t("You are the supervisor","তুমি তত্ত্বাবধায়ক")}</small>}</div>{groups.length>1&&<select aria-label={t("Choose classroom","শ্রেণি বেছে নাও")} value={selected} onChange={e=>setSelected(e.target.value)}>{groups.map(g=><option key={g.id} value={g.id}>{g.school} · {g.grade}</option>)}</select>}</section>
   <div className={s.workspace}><section className={s.panel}>
    <nav className={s.tabs} aria-label={t("Discussion channels","আলোচনার বিভাগ")}>{tabs.map(([id,en,b,Icon])=><button key={id} aria-pressed={channel===id} onClick={()=>setChannel(id)}><Icon size={19}/>{t(en,b)}</button>)}</nav>
    <h2>{t(activeTab[1],activeTab[2])}</h2><p className={s.muted}>{channel==="doubt"?t("Ask without showing your name to classmates. Your teacher can see your verified identity.","নাম গোপন রেখে প্রশ্ন করো। শিক্ষক তোমার যাচাইকৃত পরিচয় দেখতে পাবেন।"):t("Keep conversations about learning. Your assigned teacher can moderate this space.","আলোচনা পড়াশোনার মধ্যে রাখো। শিক্ষক এই আলোচনা তত্ত্বাবধান করবেন।")}</p>
    <div className={s.feed} role="log" aria-label={t("Classroom messages","শ্রেণির বার্তা")} aria-live="polite">{!messages.length?<div className={s.empty}><MessageCircle size={34}/>{t("No messages here yet.","এখানে এখনো কোনো বার্তা নেই।")}</div>:messages.map(m=><article className={s.message} key={m.id} data-mine={m.mine} data-hidden={m.hidden}><div className={s.meta}><strong>{m.mine?t("You","তুমি"):m.author}{m.teacher&&" · Teacher"}{group.supervisor&&m.anonymous&&" · Anonymous question"}</strong><time dateTime={m.created_at}>{new Date(m.created_at).toLocaleTimeString(bn?"bn-BD":"en",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Dhaka"})}</time></div><p>{m.body}</p>{m.hidden&&<small>{t("Hidden by supervisor","শিক্ষক লুকিয়েছেন")}</small>}{group.supervisor&&m.reports>0&&<small className={s.flag}>{m.reports} {t("open reports","রিপোর্ট")}</small>}<div className={s.messageActions}>
    {!m.mine&&<button disabled={busy} onClick={()=>setReport(m.id)}><Flag size={14}/>{t("Report","রিপোর্ট")}</button>}{!m.mine&&!m.teacher&&!group.supervisor&&<button disabled={busy} onClick={()=>void moderate(m.id,"block")}><EyeOff size={14}/>{t("Block","ব্লক")}</button>}{group.supervisor&&<><button disabled={busy} onClick={()=>void moderate(m.id,m.hidden?"restore":"hide")}>{m.hidden?t("Restore","ফেরাও"):t("Hide","লুকাও")}</button>{m.reports>0&&<button disabled={busy} onClick={()=>void moderate(m.id,"resolve")}>{t("Resolve report","রিপোর্ট নিষ্পত্তি")}</button>}</>}
    </div>{report===m.id&&<div className={s.report}><select aria-label={t("Report reason","রিপোর্টের কারণ")} value={reason} onChange={e=>setReason(e.target.value)}><option value="bullying">{t("Bullying","হয়রানি")}</option><option value="privacy">{t("Privacy","গোপনীয়তা")}</option><option value="spam">Spam</option><option value="other">{t("Other","অন্যান্য")}</option></select><button disabled={busy} onClick={()=>void moderate(m.id,"report")}>{t("Submit","পাঠাও")}</button><button onClick={()=>setReport(null)}>{t("Cancel","বাতিল")}</button></div>}</article>)}</div>
    <form className={s.composer} onSubmit={send}><label className={s.muted} htmlFor="circle-message">{t("Your message","তোমার বার্তা")}</label><textarea id="circle-message" value={draft} onChange={e=>setDraft(e.target.value)} maxLength={1200} rows={3} placeholder={t("Write something useful…","পড়াশোনার কথা লেখো…")} required/>{channel==="doubt"&&!group.supervisor&&<label className={s.check}><input type="checkbox" checked={anonymous} onChange={e=>setAnonymous(e.target.checked)}/>{t("Ask anonymously","নাম গোপন রাখো")}</label>}<button className={s.primary} disabled={busy||!draft.trim()}><Send size={16}/>{t("Send","পাঠাও")}</button></form>
   </section><aside className={s.side}><section className={s.panel}><div className={s.heading}><Timer/><h2>{t("Focus timer","পড়ার টাইমার")}</h2></div><div className={s.clock}>{Math.floor(seconds/60).toString().padStart(2,"0")}:{(seconds%60).toString().padStart(2,"0")}</div><p className={s.muted}>{t("Personal 25-minute focus session","নিজের ২৫ মিনিটের ফোকাস সেশন")}</p><div className={s.buttons}><button className={s.primary} onClick={()=>deadline?setDeadline(null):setDeadline(Date.now()+(seconds||1500)*1000)}>{deadline?t("Pause","বিরতি"):t("Start","শুরু")}</button><button className={s.secondary} onClick={()=>{setDeadline(null);setSeconds(1500)}}>{t("Reset","রিসেট")}</button></div></section><section className={s.panel}><div className={s.heading}><ShieldCheck/><h2>{t("Safe learning","নিরাপদ শেখা")}</h2></div><p>{t("No private messaging. Do not share your address, phone number, or personal links. Report unsafe behavior to your supervisor.","ব্যক্তিগত মেসেজ নেই। ঠিকানা, ফোন নম্বর বা ব্যক্তিগত লিংক দিও না। অনিরাপদ আচরণ শিক্ষকের কাছে রিপোর্ট করো।")}</p></section></aside></div>
  </>}
 </main>
}
