import {studentFields} from "../../lib/student-signup";
import {cookies} from "next/headers";
import {NextResponse} from "next/server";

const url=process.env.SUPABASE_URL||process.env.NEXT_PUBLIC_SUPABASE_URL||"https://enaaebxrrqnyfnwigwkz.supabase.co";
const key=process.env.SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY||process.env.SUPABASE_ANON_KEY||"sb_publishable_Z91RkfoBLf5CGuThT5tljQ_kcsneXK0";

export async function GET(){
 if(!url||!key)return NextResponse.json({error:"Database is not configured yet."},{status:503});
 const token=(await cookies()).get("bujhi_access_token")?.value;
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
 const profile=storedProfile||fallbackProfile;
 const studentDetails=profile.role==="student"
  ?Object.fromEntries(studentFields.map(field=>[field,metadata[field]??null])):{};
 return NextResponse.json({
  user:{id:user.id,email:user.email},
  profile:{...profile,...studentDetails},
  profileSource:storedProfile?"profiles":"auth_metadata"
 });
}
