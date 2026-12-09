
import {cookies} from "next/headers";
import type {NextResponse} from "next/server";
export const supabaseUrl=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL||"https://enaaebxrrqnyfnwigwkz.supabase.co";
export const supabaseKey=process.env.SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY||process.env.SUPABASE_ANON_KEY||"sb_publishable_Z91RkfoBLf5CGuThT5tljQ_kcsneXK0";
const month=30*86400;
const opts={httpOnly:true,sameSite:"lax" as const,secure:process.env.NODE_ENV==="production",path:"/"};
type Tokens={access_token:string;refresh_token?:string;expires_in?:number};
export function setSession(response:NextResponse,data:Tokens){
 const until=Math.floor(Date.now()/1000)+month;
 response.cookies.set("bujhi_session_until",String(until),{...opts,maxAge:month});
 response.cookies.set("bujhi_access_token",data.access_token.length<=3500?data.access_token:"",{...opts,maxAge:data.access_token.length<=3500?Math.min(data.expires_in||3600,month):0});
 if(data.refresh_token)response.cookies.set("bujhi_refresh_token",data.refresh_token,{...opts,maxAge:month});
}
export function authHeaders(token:string){return {apikey:supabaseKey,Authorization:"Bearer "+token,"Content-Type":"application/json"}}
export async function sessionToken(){
 const jar=await cookies(), now=Math.floor(Date.now()/1000), raw=jar.get("bujhi_session_until")?.value;
 const until=raw?Number(raw):now+month;
 if(!Number.isFinite(until)||until<=now)return null;
 const access=jar.get("bujhi_access_token")?.value;
 if(access){
  try{const claims=JSON.parse(Buffer.from(access.split(".")[1],"base64url").toString());if(claims.exp>now+60)return access}catch{}
 }
 const refresh=jar.get("bujhi_refresh_token")?.value;
 if(!refresh)return null;
 const res=await fetch(supabaseUrl+"/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:{apikey:supabaseKey,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:refresh}),cache:"no-store"});
 if(!res.ok){if(res.status>=500||res.status===429)throw Error("Authentication temporarily unavailable");return null}
 const data=await res.json() as Tokens;if(!data.access_token||!data.refresh_token)return null;
 const remaining=Math.max(1,until-now);
 jar.set("bujhi_session_until",String(until),{...opts,maxAge:remaining});
 jar.set("bujhi_refresh_token",data.refresh_token,{...opts,maxAge:remaining});
 // Large user-metadata JWTs must not be written into a >4 KB browser cookie.
 jar.set("bujhi_access_token",data.access_token.length<=3500?data.access_token:"",{...opts,maxAge:data.access_token.length<=3500?Math.min(data.expires_in||3600,remaining):0});
 return data.access_token;
}
