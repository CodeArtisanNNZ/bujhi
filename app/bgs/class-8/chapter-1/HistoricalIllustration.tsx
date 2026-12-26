import type { ReactNode } from "react";

type ObjectName = "ship"|"cargo"|"coins"|"scales"|"crown"|"fort"|"swords"|"letter"|"meeting"|"ledger"|"office"|"rice"|"house"|"loom"|"shop"|"factory"|"dry"|"wilt"|"field"|"people"|"gate"|"river";
type Relation = "forward"|"both"|"plus"|"down"|"none";
type Scene = {objects:readonly ObjectName[]; relations?:readonly Relation[]; label?:string; description:string};

const scenes = {
  tradeArrival:{objects:["ship","cargo"],relations:["forward"],description:"পালতোলা বাণিজ্য জাহাজ থেকে বাংলার পণ্য"},
  tradeGrowth:{objects:["cargo","cargo","cargo"],description:"মালপত্রের বাণিজ্য ক্রমশ বিস্তৃত হচ্ছে"},
  tradeDispute:{objects:["coins","scales"],relations:["both"],description:"শুল্ক ও রাজস্ব নিয়ে দ্বন্দ্ব"},
  authority:{objects:["crown","fort"],relations:["both"],description:"নবাবের কর্তৃত্বের সঙ্গে কোম্পানির দুর্গের ক্ষমতার দ্বন্দ্ব"},
  conflict:{objects:["scales","swords"],relations:["forward"],description:"বাণিজ্যিক ও রাজনৈতিক বিরোধ থেকে সামরিক সংঘর্ষ"},
  conspiracy:{objects:["meeting","letter"],relations:["forward"],description:"গোপন বৈঠক ও যোগাযোগ"},
  palashi:{objects:["swords","swords"],relations:["none"],label:"১৭৫৭",description:"১৭৫৭ সালের পলাশীর যুদ্ধের প্রতীকী চিত্র"},
  shift:{objects:["ledger","office"],relations:["forward"],description:"বাণিজ্যিক প্রতিষ্ঠান থেকে রাজনৈতিক কর্তৃত্ব"},
  revenue:{objects:["rice","coins","office"],relations:["forward","forward"],description:"কৃষি থেকে রাজস্ব, রাজস্ব থেকে ঔপনিবেশিক কোষাগার"},
  landRevenue:{objects:["field","house","office"],relations:["forward","forward"],label:"কৃষক → জমিদার → ঔপনিবেশিক রাজস্ব",description:"কৃষি উৎপাদন থেকে জমিদার হয়ে ঔপনিবেশিক রাজস্ব"},
  control:{objects:["scales","coins","office"],relations:["plus","plus"],label:"CONTROL",description:"আইন, রাজস্ব ও প্রশাসনের সমন্বিত ঔপনিবেশিক নিয়ন্ত্রণ"},
  capital:{objects:["fort","river","office"],relations:["forward","forward"],label:"মুর্শিদাবাদ → কলকাতা",description:"প্রশাসনের কেন্দ্র মুর্শিদাবাদ থেকে কলকাতায়"},
  inequality:{objects:["field","house"],relations:["both"],description:"বিপুল কৃষক জনগোষ্ঠী ও সুবিধাপ্রাপ্ত জমিদার শ্রেণির বৈপরীত্য"},
  agricultureWeaving:{objects:["loom","wilt"],relations:["down"],label:"চাপের মধ্যে",description:"কৃষি ও তাঁতশিল্পের দুর্বলতা"},
  industry:{objects:["shop","factory"],relations:["down"],label:"বাইরে",description:"স্থানীয় শিল্পের দুর্বলতা ও বিদেশি শিল্পের প্রাধান্য"},
  participation:{objects:["gate","people"],relations:["forward"],label:"সুযোগ কম → অংশগ্রহণ কম",description:"সীমিত সুযোগের কারণে সামাজিক অংশগ্রহণ কম"},
  empire:{objects:["cargo","ship"],relations:["forward"],label:"উপনিবেশের সম্পদ → সাম্রাজ্য",description:"উপনিবেশের সম্পদ সাম্রাজ্যের দিকে প্রবাহিত"},
  drought:{objects:["dry"],description:"অনাবৃষ্টি ও শুষ্ক ফেটে যাওয়া মাটি"},
  cropLoss:{objects:["wilt"],description:"পানির অভাবে ক্ষতিগ্রস্ত ধান"},
  taxBurden:{objects:["coins"],description:"রাজস্বের বোঝা"},
  famine:{objects:["wilt","ledger"],relations:["none"],label:"১৭৭০",description:"১৭৭০ সালের খাদ্য ও অর্থ সংকটের প্রতীকী চিত্র"},
  bucketTrade:{objects:["coins"],description:"বাণিজ্য ও রাজস্ব"},
  bucketPower:{objects:["scales"],description:"ক্ষমতা ও আইন"},
  bucketPlot:{objects:["letter"],description:"গোপন সমঝোতা"},
} satisfies Record<string,Scene>;

export type HistoricalScene=keyof typeof scenes;

// Original vector artwork; simplified contextual objects, not reconstructed archival photographs.
const ink="#53443a", red="#922d2b", brass="#ba8150", paper="#f0dcc0", sage="#647c6d", shadow="#744f3f", light="#fff8e9";
function ObjectArt({name}:{name:ObjectName}){
  let art:ReactNode;
  switch(name){
    case "ship": art=<><path d="M7 75Q50 85 94 74L81 89H25Z" fill={shadow}/><path d="M14 70h77l-9 10H25Z" fill={brass}/><path d="M31 69V17M57 70V8M79 70V27" stroke={ink} strokeWidth="2.4"/><path d="M30 20Q11 40 16 58H32Z" fill={paper}/><path d="M34 24Q48 39 47 58H34Z" fill={light}/><path d="M59 14Q36 32 41 49H59Z" fill={paper}/><path d="M61 16Q84 32 77 50H61Z" fill={light}/><path d="M76 31Q65 48 70 59H79Z" fill={paper}/><path d="M81 31Q94 40 92 56H81Z" fill={light}/><path d="M57 8l21 5-21 8Z" fill={red}/><path d="M19 74l9-11M27 74l4-13M79 74l-5-14M57 70L31 21M57 70l21-41" fill="none" stroke={ink} strokeWidth=".9"/><path d="M4 93q10-4 20 0t20 0t20 0t20 0t15 0" fill="none" stroke={sage} strokeWidth="2"/></>;break;
    case "cargo": art=<><path d="M11 67l32-14 25 10-31 16Z" fill={paper}/><path d="M11 67v20l26 11V79Z" fill={brass}/><path d="M37 79l31-16v21L37 98Z" fill={shadow}/><path d="M46 50l26-10 24 12-27 11Z" fill={paper}/><path d="M46 50v22l23 11V63Z" fill={brass}/><path d="M69 63l27-11v20L69 83Z" fill={shadow}/><path d="M21 40l31-12 21 10-30 13Z" fill={light}/><path d="M21 40v22l22 13V51Z" fill={brass}/><path d="M43 51l30-13v20L43 75Z" fill={shadow}/><path d="M26 45l12 21M26 58l12-6M49 53l18-8M49 63l18-9M16 73l15 18M16 86l15-7M43 86l18-10M74 66l17-7" stroke="#e8c797" fill="none" strokeWidth="1.2"/><path d="M7 34q12-8 21 0l6 7-24 6-8-6Z" fill={sage}/><path d="M8 39l20-4M13 43l18-5" stroke={light} fill="none" strokeWidth="1.1"/></>;break;
    case "coins": art=<><path d="M13 78c0-10 13-15 24-15s24 5 24 15v9c0 7-12 12-24 12S13 94 13 87Z" fill={brass}/><ellipse cx="37" cy="78" rx="24" ry="11" fill={paper}/><path d="M13 86c12 8 35 9 48 0M19 88v5M27 91v5M43 91v5M52 89v5" fill="none" stroke={shadow} strokeWidth="1.2"/><path d="M44 59c0-8 11-13 21-13s23 5 23 13v11c0 7-10 12-23 12S44 77 44 70Z" fill={brass}/><ellipse cx="66" cy="59" rx="22" ry="11" fill={light}/><path d="M46 68q20 10 41 0" fill="none" stroke={shadow}/><circle cx="35" cy="45" r="22" fill={brass}/><circle cx="35" cy="45" r="17.5" fill={paper}/><text x="35" y="52" fontSize="20" fontWeight="700" textAnchor="middle" fill={red}>৳</text><path d="M62 27h26v17H62z" fill={paper}/><path d="M66 32h18m-18 5h14" stroke={ink} strokeWidth="1.4"/></>;break;
    case "scales": art=<><path d="M49 20v65M28 91h44l-5-7H33Z" fill={brass} stroke={ink} strokeWidth="2"/><circle cx="50" cy="19" r="5" fill={red}/><path d="M13 32h74M50 26l-17 6M50 26l17 6" stroke={ink} strokeWidth="2.5"/><path d="M20 32L6 63h28Zm60 0L66 63h28Z" fill="none" stroke={ink} strokeWidth="1.6"/><path d="M5 63h30q-4 15-15 15T5 63Zm60 0h30q-4 15-15 15T65 63Z" fill={brass}/><path d="M10 64q10 5 20 0M70 64q10 5 20 0" fill="none" stroke={light} strokeWidth="1.1"/><path d="M39 91h22M46 38v40" stroke={light} strokeWidth="1.2"/></>;break;
    case "crown": art=<><path d="M14 74L7 34l27 21 16-32 16 32 27-21-7 40Z" fill={brass} stroke={ink} strokeWidth="2"/><path d="M14 74h72v13H14z" fill={red}/><path d="M18 76h64v6H18z" fill={paper}/><path d="M15 50l19 16 16-29 16 29 19-16" fill="none" stroke={light} strokeWidth="2"/><circle cx="8" cy="33" r="5" fill={red}/><circle cx="50" cy="22" r="6" fill={red}/><circle cx="92" cy="33" r="5" fill={red}/><path d="M45 59l5-7 5 7-5 7Z" fill={red}/><circle cx="28" cy="70" r="3" fill={sage}/><circle cx="72" cy="70" r="3" fill={sage}/></>;break;
    case "fort": art=<><path d="M9 87V40h12V27h9v8h9v-8h9v13h7V27h9v8h9v-8h9v13h9v47Z" fill={paper}/><path d="M9 48h82v39H9z" fill={brass}/><path d="M6 40h27v47H6zM68 40h26v47H68z" fill={paper}/><path d="M6 36V23h8v8h10v-8h9v13Zm62 0V23h8v8h10v-8h8v13Z" fill={shadow}/><path d="M40 87V69q0-17 10-17t10 17v18" fill={shadow}/><path d="M49 58v29M14 52h10m-10 7h10m54-7h10m-10 7h10M10 78h20M70 78h21M35 47h30M35 51h30" stroke={ink} strokeWidth="1.2"/><path d="M3 91h95" stroke={sage} strokeWidth="2"/><path d="M55 24V8l22 5-22 7" stroke={ink} fill={red}/></>;break;
    case "swords": art=<><path d="M16 15L78 81l-6 5-62-66-3-11Z" fill={paper}/><path d="M84 15L22 81l6 5 62-66 3-11Z" fill={light}/><path d="M12 16l61 65M88 16L27 81" stroke={sage} strokeWidth="1.8"/><path d="M62 78l18-15M20 63l18 15" stroke={brass} strokeWidth="6" strokeLinecap="round"/><path d="M77 80l10 13m-64-13L13 93" stroke={shadow} strokeWidth="6" strokeLinecap="round"/><path d="M81 89l4-4m-69 4l-4-4" stroke={light} strokeWidth="1.2"/></>;break;
    case "letter": art=<><rect x="10" y="28" width="81" height="56" rx="3" fill={paper}/><path d="M11 29l40 33 39-33M11 83l29-30m50 30L61 53" fill="none" stroke={brass} strokeWidth="2"/><circle cx="50" cy="61" r="11" fill={red}/><path d="M44 61q6-4 11 0m-6-4v8" fill="none" stroke={paper} strokeWidth="1.5"/><path d="M22 22h48M18 18h28" stroke={sage} strokeWidth="1.4" strokeDasharray="3 3"/></>;break;
    case "meeting": art=<><path d="M9 82V27Q50 5 91 27v55" fill={paper} stroke={brass}/><circle cx="29" cy="35" r="9" fill={shadow}/><circle cx="71" cy="35" r="9" fill={shadow}/><path d="M14 67q0-23 15-23t17 23M55 67q1-23 16-23t15 23" fill={sage}/><path d="M18 66h65l8 11H9Z" fill={brass}/><path d="M17 77v15m65-15v15" stroke={ink} strokeWidth="3"/><path d="M40 60l19-3 9 10-22 3Z" fill={light}/><path d="M43 63l18-3M47 67l13-2" stroke={ink} strokeWidth="1.1"/><path d="M32 58l13 5m22-5-7 5" stroke={shadow} strokeWidth="3" strokeLinecap="round"/></>;break;
    case "ledger": art=<><path d="M10 21q20-6 40 5 20-11 40-5v61q-20-6-40 5-20-11-40-5Z" fill={shadow}/><path d="M14 23q18-7 36 5v54q-18-12-36-6Z" fill={paper}/><path d="M50 28q18-12 36-5v53q-18-6-36 6Z" fill={light}/><path d="M21 36q10-2 22 3M21 45q10-2 22 3M21 54q10-2 22 3M21 63q10-2 22 3M57 37q10-6 22-5M57 46q10-6 22-5M57 55q10-6 22-5M57 64q10-6 22-5" stroke={brass} strokeWidth="1.4" fill="none"/><path d="M50 29v54" stroke={red} strokeWidth="2"/><path d="M23 42v22M63 42v21" stroke={red} strokeWidth="1.2"/></>;break;
    case "office": art=<><path d="M11 32L50 10 89 32Z" fill={red}/><path d="M12 33h76v8H12Z" fill={paper}/><path d="M20 42h60v43H20Z" fill={shadow}/><path d="M23 42h9v39h-9Zm22 0h9v39h-9Zm23 0h9v39h-9Z" fill={paper}/><path d="M27 45v34m22-34v34m23-34v34" fill="none" stroke={brass} strokeWidth="1.1"/><path d="M13 81h74v6H13zM7 87h86v7H7z" fill={brass}/><circle cx="50" cy="24" r="5" fill={paper}/><path d="M24 34h52" stroke={shadow} strokeWidth="1.3"/></>;break;
    case "rice":case "wilt":case "field": {const dry=name==="wilt";art=<><path d="M4 82q46-13 92 0v10H4Z" fill={dry?"#c3a475":sage}/><path d="M5 88q39-8 90-3M14 94l24-10m26 9 22-8" fill="none" stroke={paper} strokeWidth="1.2"/>{(name==="field"?[13,30,46,63,81]:[23,49,75]).map((x,i)=><g key={x} transform={`translate(${x} ${dry?20+i*3:8+i*2}) rotate(${dry?22+i*8:0})`}><path d="M0 73V11M0 47Q-14 36-14 29M0 60Q15 42 15 37M0 32Q-12 22-12 17" stroke={dry?shadow:sage} strokeWidth="2.5" fill="none"/><path d="M0 13Q-8 6-8 2M0 18Q8 10 9 4M0 24Q-7 18-11 11" stroke={brass} strokeWidth="3.5" strokeLinecap="round" fill="none"/><path d="M0 18l7-5M0 31l-8-7" stroke={brass} strokeWidth="2.4"/></g>)}</>;break;}
    case "house": art=<><path d="M10 40L50 13 90 40Z" fill={red}/><path d="M15 42h70v45H15z" fill={paper}/><path d="M12 39h76M16 47h68" stroke={shadow} strokeWidth="2"/><path d="M42 87V58q8-10 16 0v29Z" fill={shadow}/><path d="M23 55h12v18H23zM65 55h12v18H65z" fill={sage}/><path d="M29 55v18m42-18v18M23 64h12m30 0h12" stroke={paper} strokeWidth="1.1"/><path d="M10 87h80v7H10zM17 77h22m22 0h22" fill={brass} stroke={shadow} strokeWidth="1"/><path d="M18 38l32-21 32 21" stroke={light} fill="none" strokeWidth="1.4"/></>;break;
    case "loom":art=<><path d="M12 14h76v9H12zM16 20v71m68-71v71M13 90h10m54 0h10" fill={brass} stroke={ink} strokeWidth="2"/><path d="M21 43h59v38H21z" fill={paper}/><path d="M24 45h55M24 51h55M24 57h55M24 63h55M24 69h55M24 75h55" stroke={red} strokeWidth="1"/><path d="M27 24v56m8-56v56m8-56v56m8-56v56m8-56v56m8-56v56m8-56v56" stroke={shadow} strokeWidth=".8"/><path d="M17 41h66v6H17zM18 79h65v6H18z" fill={brass}/><path d="M31 35l29-6 9 6-34 5Z" fill={red}/><path d="M4 95h92" stroke={sage}/></>;break;
    case "shop":art=<><path d="M12 36h76v48H12z" fill={paper}/><path d="M16 48h68v14H16z" fill={sage}/><path d="M10 24h80l7 21H3Z" fill={red}/><path d="M20 24l-3 21m17-21-1 21m17-21v21m16-21 2 21m15-21 4 21" stroke={light} strokeWidth="5"/><path d="M24 63v21m52-21v21M7 84h86v8H7Z" fill={brass} stroke={ink}/><path d="M29 62l-7-9h15l-6 9m20 0-8-9h15l-6 9m19 0-7-9h15l-6 9" fill={paper}/></>;break;
    case "factory":art=<><path d="M7 49l25-16v15l26-15v15l24-12v50H7Z" fill={shadow}/><path d="M12 52h66v31H12z" fill={brass}/><path d="M17 57h15v15H17zM43 57h15v15H43zM67 57h9v15h-9z" fill={sage}/><path d="M24 57v15m26-15v15M16 64h17m9 0h17m8 0h9" stroke={paper} strokeWidth="1.1"/><path d="M66 35V8h11v33m7 1V19h10v67" fill={shadow}/><path d="M64 10h15m3 10h14" stroke={ink} strokeWidth="2"/><path d="M68 5q-5-6 4-8m16 9q-5-4 4-7" stroke={sage} strokeWidth="2" fill="none"/><path d="M4 86h93v8H4Z" fill={paper}/></>;break;
    case "dry":art=<><circle cx="71" cy="24" r="15" fill={brass}/><path d="M71 4v-4m0 45v5M50 24h-5m48 0h5M55 8l-4-4m36 36 4 4M55 40l-4 4m36-36 4-4" stroke={brass} strokeWidth="2"/><path d="M8 48q-4-15 10-17 2-15 18-14 13 1 15 13 15-2 18 10-1 8-10 8Z" fill="#b5afa0" stroke={ink}/><path d="M23 56l-3 8m15-8-3 8m15-8-3 8" stroke={sage} strokeWidth="2.4" strokeDasharray="3 5"/><path d="M20 50l28 20m-28 0 28-20" stroke={red} strokeWidth="2.5"/><path d="M4 77h92v17H4Z" fill={paper}/><path d="M18 77l11 9-9 8m24-17-3 8 10 9m15-17 9 6-9 11m19-10 11 2M29 86l12-1m34-2 10 1" stroke={shadow} fill="none" strokeWidth="1.5"/></>;break;
    case "people":art=<>{[18,50,82].map((x,i)=><g key={x}><circle cx={x} cy={22+(i%2)*7} r="9" fill={shadow}/><path d={`M${x-12} 66V49q0-18 12-18t12 18v17Z`} fill={i===1?red:sage}/><path d={`M${x-8} 66v24m16-24v24`} stroke={shadow} strokeWidth="4" strokeLinecap="round"/></g>)}</>;break;
    case "gate":art=<><path d="M12 90V41q0-28 38-28t38 28v49" fill="none" stroke={brass} strokeWidth="14"/><path d="M24 90V46q0-18 26-18t26 18v44" fill={paper}/><path d="M29 90V43h42v47Z" fill={shadow}/><path d="M41 44v44m18-44v44" stroke={paper} strokeWidth="1.3"/><path d="M35 59h30M35 73h30" stroke={brass} strokeWidth="2"/><path d="M42 58a8 8 0 0 1 16 0v8H42z" fill="none" stroke={ink} strokeWidth="3"/><rect x="39" y="65" width="22" height="15" rx="3" fill={red}/></>;break;
    case "river":art=<><path d="M5 14q25 17 14 35t15 46h32q-21-22-10-43T85 9Z" fill={sage}/><path d="M16 13q23 17 12 36t15 39M68 24q-20 16-20 34t11 28" fill="none" stroke={paper} strokeWidth="2"/><path d="M47 30l29 13-15 7-29-13Z" fill={brass}/><path d="M50 30v-18l12 16Z" fill={light}/></>;break;
    default: art=null;
  }
  return <g stroke={ink} strokeWidth="1.15" strokeLinejoin="round" strokeLinecap="round">{art}</g>;
}

function Connector({x,y,type}:{x:number;y:number;type:Relation}){
  if(type==="none")return null;
  if(type==="plus")return <path d={`M${x-7} ${y}h14M${x} ${y-7}v14`} stroke={red} strokeWidth="2.3" strokeLinecap="round"/>;
  if(type==="down")return <path d={`M${x} ${y-12}v24m-6-6 6 6 6-6`} fill="none" stroke={red} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/>;
  return <path d={`M${x-14} ${y}h28m-7-6 7 6-7 6${type==="both"?` M${x-7} ${y-6}l-7 6 7 6`:""}`} fill="none" stroke={red} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/>;
}

export default function HistoricalIllustration({name,className}:{name:HistoricalScene;className?:string}){
  const scene:Scene=scenes[name];
  const single=scene.objects.length===1;
  const width=single?112:scene.objects.length===2?268:348;
  const positions=single?[6]:scene.objects.length===2?[14,154]:[4,124,244];
  return <svg className={className} viewBox={`0 0 ${width} 122`} role="img" aria-label={scene.description} focusable="false" preserveAspectRatio="xMidYMid meet">
    <rect x="1" y="1" width={width-2} height="120" rx="8" fill="#f4e8d5" stroke="#d4bea4" strokeWidth=".8"/>
    <path d={`M8 12H${width-8}M8 100H${width-8}`} stroke="#c7ae8b" strokeWidth=".6" strokeDasharray="2 3"/>
    {scene.objects.map((obj,i)=><g key={i} transform={`translate(${positions[i]} 4) scale(.96)`}><ellipse cx="50" cy="97" rx="45" ry="3.5" fill="#774d3620"/><ObjectArt name={obj}/></g>)}
    {scene.relations?.map((type,i)=><Connector key={i} type={type} x={(positions[i]+96+positions[i+1])/2} y={53}/>)}
    {scene.label&&<text x={width/2} y="114" textAnchor="middle" fill={red} fontSize={scene.label.length>26?8.5:11} fontWeight="700" fontFamily="Bujhi Bangla, Georgia, serif">{scene.label}</text>}
  </svg>;
}
