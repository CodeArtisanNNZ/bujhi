
import {cookies} from "next/headers";
import {NextResponse} from "next/server";
import {studentClassKey} from "../../data/nctbBooks";
import {newState,rollover,todayDhaka,applyAction,type StudyState} from "../../lib/weekly-study";
const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL||"https://enaaebxrrqnyfnwigwkz.supabase.co";
const key=process.env.SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY||process.env.SUPABASE_ANON_KEY||"sb_publishable_Z91RkfoBLf5CGuThT5tljQ_kcsneXK0";
const reply=(data:object,status=200)=>NextResponse.json(data,{status,headers:{"Cache-Control":"no-store"}});
async function handle(request:Request,write:boolean){
 try{
  if(write&&(request.headers.get("origin")!==new URL(request.url).origin||request.headers.get("content-type")?.split(";")[0]!=="application/json"))return reply({error:"Invalid origin"},403);
  const token=(await cookies()).get("bujhi_access_token")?.value;
  if(!token)return reply({error:"Sign in again"},401);
  const headers={apikey:key,Authorization:"Bearer "+token,"Content-Type":"application/json"};
  const res=await fetch(url+"/auth/v1/user",{headers,cache:"no-store"});
  if(!res.ok)return reply({error:"Sign in again"},401);
  const user=await res.json();const meta=user.user_metadata||{};
  if(meta.role==="teacher")return reply({error:"Student accounts only"},403);
  const grade=studentClassKey(String(meta.class_level||"8")),today=todayDhaka();
  const old=meta.bujhi_weekly_study as StudyState|undefined;
  const initial=old?.version===1&&old.grade===grade&&Array.isArray(old.week?.tasks)&&Array.isArray(old.days)&&Array.isArray(old.history)&&Array.isArray(old.learned)&&Array.isArray(old.review)?old:newState(grade,meta,today);
  let state=rollover(initial,today);
  if(write){
   const action=await request.json().catch(()=>null);
   if(!action||typeof action!=="object"||Array.isArray(action))return reply({error:"Invalid action"},400);
   try{state=applyAction(state,action,today)}catch(e){return reply({error:e instanceof Error?e.message:"Invalid action"},400)}
  }
  if(write||state!==old){
   const save=await fetch(url+"/auth/v1/user",{method:"PUT",headers,body:JSON.stringify({data:{bujhi_weekly_study:state}}),cache:"no-store"});
   if(!save.ok)return reply({error:"Could not save your study plan. Please retry."},503);
  }
  return reply({state,today});
 }catch{return reply({error:"Study plan temporarily unavailable. Please retry."},503)}
}
export async function GET(request:Request){return handle(request,false)}
export async function POST(request:Request){return handle(request,true)}
