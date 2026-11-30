import {awareEnabled,normalizeEmail,callAware,challengeCookie,challengeOptions,signChallenge,sameOrigin,response} from "../../../../lib/aware-auth";

export async function POST(request:Request){
 if(!awareEnabled())return response({error:"Email verification is not enabled."},404);
 if(!sameOrigin(request))return response({error:"Invalid request."},403);
 try{
  const body=await request.json();
  const email=normalizeEmail(body?.email);
  if(!email)return response({error:"Enter a valid email address."},400);
  const result=await callAware("send",{email});
  if(result.status===429)return response({error:"Please wait before requesting another code."},429);
  if(!result.ok||typeof result.data.challenge_id!=="string")return response({error:"Email verification is temporarily unavailable."},503);
  const res=response({ok:true,expiresIn:300});
  res.cookies.set(challengeCookie,signChallenge(email,result.data.challenge_id),challengeOptions);
  return res;
 }catch{return response({error:"Email verification is temporarily unavailable."},503)}
}
