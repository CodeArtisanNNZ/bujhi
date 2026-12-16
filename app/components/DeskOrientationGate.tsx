"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { RotateCw } from "lucide-react";
import styles from "../dashboard/dashboard.module.css";

type LockableOrientation = ScreenOrientation & {
  lock?: (orientation: "landscape") => Promise<void>;
};

export default function DeskOrientationGate({bangla}:{bangla:boolean}) {
  const [canLock,setCanLock]=useState(false);
  const [failed,setFailed]=useState(false);
  const [busy,setBusy]=useState(false);
  const ownsFullscreen=useRef(false);
  const ownsLock=useRef(false);
  const mounted=useRef(false);
  const t=(en:string,bn:string)=>bangla?bn:en;

  useEffect(()=>{
    mounted.current=true;
    setCanLock(typeof (screen.orientation as LockableOrientation | undefined)?.lock==="function");
    return ()=>{
      mounted.current=false;
      if(ownsLock.current)screen.orientation?.unlock?.();
      if(ownsFullscreen.current&&document.fullscreenElement===document.documentElement){
        void document.exitFullscreen().catch(()=>{});
      }
    };
  },[]);

  async function enableLandscape(){
    const orientation=screen.orientation as LockableOrientation | undefined;
    if(!orientation?.lock)return;
    setBusy(true);
    setFailed(false);
    try{
      // Most mobile browsers require a user-initiated fullscreen session.
      if(!document.fullscreenElement&&document.fullscreenEnabled&&document.documentElement.requestFullscreen){
        await document.documentElement.requestFullscreen();
        ownsFullscreen.current=true;
      }
      if(!mounted.current){
        if(ownsFullscreen.current&&document.fullscreenElement===document.documentElement)await document.exitFullscreen().catch(()=>{});
        return;
      }
      await orientation.lock("landscape");
      if(!mounted.current){orientation.unlock();return;}
      ownsLock.current=true;
    }catch{
      if(ownsFullscreen.current&&document.fullscreenElement===document.documentElement){
        await document.exitFullscreen().catch(()=>{});
      }
      ownsFullscreen.current=false;
      if(mounted.current)setFailed(true);
    }finally{
      if(mounted.current)setBusy(false);
    }
  }

  return <section className={styles.orientationGate} data-no-translate lang={bangla?"bn":"en"} aria-labelledby="desk-orientation-title">
    <div className={styles.orientationMessage}>
      <svg width="108" height="86" viewBox="0 0 108 86" fill="none" aria-hidden="true">
        <rect x="27" y="17" width="58" height="42" rx="5" stroke="currentColor" strokeWidth="2.5"/>
        <path d="M34 24h44v28H34z" stroke="currentColor" strokeWidth="1.4" opacity=".5"/>
        <path d="M48 66h16M56 59v7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M17 44a39 39 0 0 1 26-34M35 5l10 4-5 10M91 36A39 39 0 0 1 66 76m8 5-10-4 5-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <h1 id="desk-orientation-title">{t("Turn your device sideways","ডিভাইসটি আড়াআড়ি করুন")}</h1>
      <p>{t("Your study desk is designed for landscape mode only. Rotate your phone or tablet to open it.","পড়ার ডেস্কটি শুধু ল্যান্ডস্কেপ মোডে ব্যবহার করা যাবে। ডেস্ক খুলতে ফোন বা ট্যাবটি আড়াআড়ি করুন।")}</p>
      {canLock&&<button type="button" className={styles.orientationButton} onClick={enableLandscape} disabled={busy}><RotateCw size={18} aria-hidden="true"/>{busy?t("Opening…","খুলছে…"):t("Open in landscape","ল্যান্ডস্কেপ মোডে খুলুন")}</button>}
      <p className={styles.orientationHint} role="status">{failed?t("Your browser could not lock the orientation. Enable auto-rotate and turn your device sideways.","ব্রাউজার থেকে মোড লক করা যায়নি। অটো রোটেট চালু করে ডিভাইসটি আড়াআড়ি করুন।"):t("Make sure auto-rotate is enabled in your device settings.","ডিভাইসের সেটিংসে অটো রোটেট চালু রাখুন।")}</p>
      <Link href="/my-home">{t("Back to My Home","আমার হোমে ফিরে যান")}</Link>
    </div>
  </section>;
}
