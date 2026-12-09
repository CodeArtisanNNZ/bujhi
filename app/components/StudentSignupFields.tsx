"use client";
import {useLanguage} from "./useLanguage";
import {dhakaToday, genderOptions} from "../lib/student-signup";

export default function StudentSignupFields() {
  const bn = useLanguage() === "bn";
  const text = (en: string, bangla: string) => bn ? bangla : en;
  const genders = [
    text("Female","নারী"), text("Male","পুরুষ"), text("Nonbinary","নন-বাইনারি"),
    text("Other","অন্যান্য"), text("Prefer not to say","জানাতে চাই না")
  ];
  return <>
    <label><span>{text("School name","স্কুলের নাম")}</span><input className="plain-input" required name="school_name" maxLength={160} autoComplete="organization"/></label>
    <label><span>{text("City or district","শহর বা জেলা")}</span><input className="plain-input" required name="location" maxLength={100} autoComplete="address-level2"/></label>
    <label><span>{text("Age in years","বয়স (বছর)")}</span><input className="plain-input" required name="age" type="number" inputMode="numeric" min={1} max={120} step={1}/></label>
    <label><span>{text("Gender (optional)","লিঙ্গ (ঐচ্ছিক)")}</span><select className="plain-input" name="gender" defaultValue="">
      <option value="">{text("Choose an option","বেছে নাও")}</option>
      {genderOptions.map((value,i)=><option key={value} value={value}>{genders[i]}</option>)}
    </select></label>
    <label><span>{text("Next midterm exam","পরবর্তী অর্ধবার্ষিক পরীক্ষার তারিখ")}</span><input className="plain-input" type="date" name="next_midterm_date" min={dhakaToday()}/></label>
    <label><span>{text("Next final exam","পরবর্তী বার্ষিক পরীক্ষার তারিখ")}</span><input className="plain-input" type="date" name="next_final_date" min={dhakaToday()}/></label>
    <p className="auth-preview-note">{text("You can leave unannounced exam dates blank.","পরীক্ষার তারিখ ঘোষণা না হলে ঘরটি খালি রাখতে পারো।")}</p>
  </>;
}
