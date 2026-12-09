import {studentSignupDetails,studentFields} from "../../lib/student-signup";
import {sessionToken,authHeaders} from "../../lib/session";
import {NextResponse} from "next/server";

const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL||"https://enaaebxrrqnyfnwigwkz.supabase.co";
const key=process.env.SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY||process.env.SUPABASE_ANON_KEY||"sb_publishable_Z91RkfoBLf5CGuThT5tljQ_kcsneXK0";

export async function GET(){
 if(!url||!key)return NextResponse.json({error:"Database is not configured yet."},{status:503});
 const token=await sessionToken().catch(()=>undefined);
 if(!token)return NextResponse.json({error:"Not signed in."},{status:401});
 const userRes=await fetch(`${url}/auth/v1/user`,{headers:{apikey:key,Authorization:`Bearer ${token}`},cache:"no-store"});
 if(!userRes.ok)return NextResponse.json({error:"Session expired."},{status:401});
 const user=await userRes.json();
 const profileRes=await fetch(`${url}/rest/v1/profiles?id=eq.${user.id}&select=*`,{headers:{apikey:key,Authorization:`Bearer ${token}`},cache:"no-store"});
 const profiles=profileRes.ok?await profileRes.json():[];
 const storedProfile=profiles?.[0]||null;
 const metadata=user.user_metadata||{};
 const fallbackProfile={
  full_name:String(metadata.full_name||""),
  role:metadata.role==="teacher"?"teacher":"student",
  class_level:metadata.class_level??null,
  subject:metadata.subject??null
 };
 const profile={...(storedProfile||fallbackProfile),full_name:metadata.full_name??storedProfile?.full_name??"",class_level:metadata.class_level??storedProfile?.class_level??null};
 const studentDetails=profile.role==="student"
  ?Object.fromEntries(studentFields.map(field=>[field,metadata[field]??null])):{};
 return NextResponse.json({
  user:{id:user.id,email:user.email},
  profile:{...profile,...studentDetails},
  profileSource:storedProfile?"profiles":"auth_metadata"
 },{headers:{"Cache-Control":"no-store"}});
}

export async function PATCH(request:Request){
 if(request.headers.get("origin")!==new URL(request.url).origin||request.headers.get("content-type")?.split(";")[0]!=="application/json")return NextResponse.json({error:"Invalid request"},{status:403});
 try{
  const token=await sessionToken();if(!token)return NextResponse.json({error:"Sign in again"},{status:401});
  const headers=authHeaders(token);
  const current=await fetch(url+"/auth/v1/user",{headers,cache:"no-store"});
  if(!current.ok)return NextResponse.json({error:"Sign in again"},{status:401});
  const user=await current.json(),body=await request.json();
  if(!body||typeof body!=="object"||Array.isArray(body))return NextResponse.json({error:"Invalid profile"},{status:400});
  const full_name=typeof body.full_name==="string"?body.full_name.trim():"";
  if(!full_name||full_name.length>100)return NextResponse.json({error:"Enter a name (1–100 characters)."},{status:400});
  const class_level=String(body.class_level||"");
  if(!["6","7","8","9","10","9-10"].includes(class_level))return NextResponse.json({error:"Choose your class."},{status:400});
  let details;try{details=studentSignupDetails(body);if(!details.school_name||!details.age||!details.location)throw Error("Enter your school, age and district.")}catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Invalid profile"},{status:400})}
  const fields={...Object.fromEntries(studentFields.map(k=>[k,null])),...details,full_name,class_level};
  const metadata=user.user_metadata||{};
  // Exam dates are updated without resetting completed learning history.
  const plan=metadata.bujhi_weekly_study;
  const data={...fields,...(plan?.config?{bujhi_weekly_study:{...plan,config:{...plan.config,midterm:details.next_midterm_date||"",final:details.next_final_date||""}}}:{})};
  const result=await fetch(url+"/auth/v1/user",{method:"PUT",headers,body:JSON.stringify({data}),cache:"no-store"});
  if(!result.ok)return NextResponse.json({error:"Unable to save profile."},{status:503});
  return NextResponse.json({profile:{...fields,role:metadata.role||"student"}},{headers:{"Cache-Control":"no-store"}});
 }catch{return NextResponse.json({error:"Profile temporarily unavailable."},{status:503})}
}
