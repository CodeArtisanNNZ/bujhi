"use client";

import {useEffect} from "react";
import {useRouter} from "next/navigation";
import {useStudentSession} from "../components/SiteShell";
import StudentHome from "../components/StudentHome";

export default function MyHome(){
 const {session,ready}=useStudentSession();
 const router=useRouter();
 const role=session?.profile?.role;
 useEffect(()=>{
  if(!ready||role==="student")return;
  router.replace(role==="teacher"?"/teacher-dashboard":"/login?role=student");
 },[ready,role,router]);
 if(ready&&session&&role==="student")return <StudentHome key={session.user.id} session={session}/>;
 return <main style={{minHeight:"60vh",display:"grid",placeItems:"center",color:"var(--muted)"}}>Bujhi…</main>;
}
