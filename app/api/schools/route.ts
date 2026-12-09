
import {NextResponse} from "next/server";
type School={name:string;eiin?:number|string;institutionType?:string};
const base="https://raw.githubusercontent.com/chaudhuree/bd-all-institutes/26bbfd714058ab2bc56e8de8c0f72d9fd64495de/data/";
let cache:School[]|undefined;
export async function GET(request:Request){
 const q=new URL(request.url).searchParams.get("q")?.trim().toLowerCase().slice(0,100)||"";
 if(q.length<2)return NextResponse.json({schools:[]});
 try{
  if(!cache){const responses=await Promise.all(["bd_schoolName_data.json","english_medium_data.json","bd_collegeName_data.json"].map(p=>fetch(base+p,{next:{revalidate:86400},signal:AbortSignal.timeout(15000)})));if(responses.some(r=>!r.ok))throw Error();const rows=(await Promise.all(responses.map(r=>r.json()))).flat() as School[];cache=rows.filter(x=>typeof x.name==="string"&&(x.institutionType!=="college"||/school|high school/i.test(x.name)));}
  const schools=cache.filter(s=>s.name.toLowerCase().includes(q)||String(s.eiin||"")===q).slice(0,35).map(s=>({name:s.name,eiin:s.eiin||null}));
  return NextResponse.json({schools},{headers:{"Cache-Control":"public, max-age=300"}});
 }catch{return NextResponse.json({error:"School directory unavailable. Try again or enter school manually."},{status:503})}
}
