import {NextResponse} from "next/server";
import {sessionToken,authHeaders,supabaseUrl} from "../../lib/session";

const actions=new Set(["groups","request","feed","post","report","block","hide","restore","resolve"]);
function response(data:unknown,status=200){return NextResponse.json(data,{status,headers:{"Cache-Control":"no-store"}})}
export async function POST(request:Request){
 if(request.headers.get("origin")!==new URL(request.url).origin||request.headers.get("content-type")?.split(";")[0]!=="application/json")return response({error:"Invalid request"},403);
 try{
  const token=await sessionToken();
  if(!token)return response({error:"Please sign in."},401);
  const raw=await request.text();if(raw.length>8000)return response({error:"Request too long."},413);
  const p=JSON.parse(raw);
  if(!p||typeof p!=="object"||Array.isArray(p)||!actions.has(p.action))return response({error:"Invalid action."},400);
  const r=await fetch(supabaseUrl+"/rest/v1/rpc/bujhi_study_circle",{method:"POST",headers:authHeaders(token),body:JSON.stringify({p}),cache:"no-store",signal:AbortSignal.timeout(10000)});
  const data=await r.json().catch(()=>null);
  if(!r.ok){
   if(r.status===401)return response({error:"Please sign in again."},401);
   if(r.status===403||data?.code==="42501")return response({error:"Classroom access denied."},403);
   if(r.status===404||r.status>=500)return response({error:"Study Circle is not available yet. Please try again later."},503);
   const safe=new Set(["Already enrolled","Invalid school or grade","Invalid message","Do not share contact details or external links","Please slow down","Cannot report your own message","Use reporting for supervisor concerns","Supervisor only","Unknown action"]);
   return response({error:safe.has(data?.message)?data.message:"Unable to complete this request."},400);
  }
  return response(data);
 }catch{return response({error:"Study Circle temporarily unavailable."},503)}
}
