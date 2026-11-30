import {createHmac,timingSafeEqual} from "node:crypto";
import {NextResponse} from "next/server";

export const challengeCookie="bujhi_aware_challenge";
export const awareEnabled=()=>process.env.AWARE_AUTH_ENABLED==="true";
const purpose="signup";
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function normalizeEmail(value:unknown){
 if(typeof value!=="string")return null;
 const email=value.trim().toLowerCase();
 return email.length<=254&&/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)?email:null;
}
function config(){
 const key=process.env.AWARE_AUTH_KEY;
 const raw=process.env.AWARE_AUTH_URL;
 if(!key||!/^aa_[A-Za-z0-9_-]{43}$/.test(key)||!raw)throw new Error("Aware Auth is not configured");
 const base=new URL(raw);
 if(base.protocol!=="https:"||base.username||base.password||base.search||base.hash||base.pathname!=="/")throw new Error("Invalid Aware Auth URL");
 return {key,base:base.origin};
}
function mac(value:string){
 return createHmac("sha256",config().key).update("bujhi/signup/v1:"+value).digest("hex");
}
export function signChallenge(email:string,id:string){
 if(!uuid.test(id))throw new Error("Invalid challenge");
 const payload=Buffer.from(JSON.stringify({id,eh:mac(email),exp:Date.now()+300000})).toString("base64url");
 return payload+"."+mac(payload);
}
export function readChallenge(cookie:string|undefined,email:string):string|null{
 if(!cookie||cookie.length>1000)return null;
 const [payload,sig,extra]=cookie.split(".");
 if(extra||!payload||!sig||! /^[a-f0-9]{64}$/.test(sig))return null;
 try{
  if(!timingSafeEqual(Buffer.from(sig,"hex"),Buffer.from(mac(payload),"hex")))return null;
  const obj=JSON.parse(Buffer.from(payload,"base64url").toString("utf8"));
  if(!uuid.test(obj.id)||obj.eh!==mac(email)||!Number.isFinite(obj.exp)||obj.exp<=Date.now())return null;
  return obj.id;
 }catch{return null}
}
export const challengeOptions={httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict" as const,path:"/api/auth",maxAge:300};
export function sameOrigin(request:Request){
 const origin=request.headers.get("origin");
 return origin===new URL(request.url).origin&&request.headers.get("content-type")?.split(";")[0].trim()==="application/json";
}
export function response(body:object,status=200){
 return NextResponse.json(body,{status,headers:{"Cache-Control":"no-store"}});
}
export async function callAware(action:"send"|"verify",payload:Record<string,string>){
 const {key,base}=config();
 const res=await fetch(base+"/api/v1/"+action,{method:"POST",headers:{"Authorization":"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({...payload,purpose}),signal:AbortSignal.timeout(12000),redirect:"error",cache:"no-store"});
 const data=await res.json().catch(()=>({}));
 return {status:res.status,ok:res.ok,data};
}
