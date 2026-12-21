"use client";

import {useEffect,useState,type CSSProperties} from "react";
import {createPeekSchedule,PEEK_DURATION} from "./peekSchedule";
import {nextPeekSide,peekEdgeOffset,type PeekSide} from "./peekSides";
import styles from "./bujhi-peek.module.css";

function Paw({x,side}:{x:number;side:"left"|"right"}){
  return <g transform={`translate(${x} 381)`}>
    <g className={side==="left"?styles.leftHand:styles.rightHand}>
      <g className={side==="left"?styles.leftFade:styles.rightFade}>
        <path d="M-52 2C-55-19-31-36-3-36C26-36 49-18 52 3C55 24 30 39 0 39C-29 39-54 25-52 2Z" fill="url(#bujhi-peek-paw)" stroke="#c7c5cd" strokeWidth="1.5"/>
      </g>
    </g>
  </g>;
}

type PeekVisit={side:PeekSide;offset:number};

export default function BujhiPeek(){
  const [visit,setVisit]=useState<PeekVisit|null>(null);

  useEffect(()=>{
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    let previousSide:PeekSide|null=null;
    const schedule=createPeekSchedule(
      ()=>{
        const side=nextPeekSide(previousSide,Math.random);
        previousSide=side;
        setVisit({
          side,
          offset:peekEdgeOffset(side,window.innerWidth,window.innerHeight,Math.random)
        });
      },
      ()=>setVisit(null),
      {
        now:()=>performance.now(),random:Math.random,
        setTimer:(callback,delay)=>window.setTimeout(callback,delay),
        clearTimer:timer=>window.clearTimeout(timer),
        canShow:()=>!document.querySelector('dialog[open],[aria-modal="true"],.modal,.bujhi-menu[aria-expanded="true"]')
          &&!document.activeElement?.matches('input,textarea,select,[contenteditable="true"]')
      }
    );
    const sync=()=>{if(document.hidden||motion.matches)schedule.pause();else schedule.resume();};
    document.addEventListener("visibilitychange",sync);
    motion.addEventListener("change",sync);
    sync();
    return()=>{
      document.removeEventListener("visibilitychange",sync);
      motion.removeEventListener("change",sync);
      schedule.dispose();
    };
  },[]);

  if(!visit)return null;
  const vertical=visit.side==="left"||visit.side==="right";
  const style: CSSProperties & {"--peek-duration": string} = {
    top: vertical ? `${visit.offset}px` : undefined,
    left: vertical ? undefined : `${visit.offset}px`,
    "--peek-duration": `${PEEK_DURATION}ms`
  };
  const edgeClass = visit.side==="left" ? styles.left : visit.side==="right" ? styles.right : visit.side==="top" ? styles.top : styles.bottom;
  return <div className={`${styles.peek} ${edgeClass}`} style={style} aria-hidden="true" data-no-translate data-bujhi-peek data-side={visit.side}>
    <svg viewBox="0 0 300 780" width="300" height="780" focusable="false">
      <defs>
        <clipPath id="bujhi-peek-edge"><rect width="960" height="388"/></clipPath>
        <clipPath id="bujhi-peek-hands"><rect width="960" height="434"/></clipPath>
        <radialGradient id="bujhi-peek-paw" cx=".35" cy=".23" r=".9"><stop stopColor="#fff"/><stop offset=".55" stopColor="#f4f1f4"/><stop offset="1" stopColor="#b9b2bd"/></radialGradient>
      </defs>
      <g transform="translate(388 -90) rotate(90)">
        <g clipPath="url(#bujhi-peek-edge)">
          <g className={styles.lift}><g className={styles.tilt}>
            <image x="200" y="101.02" width="560" height="286.98" href="/mascot/bujhi-peek-head.webp"/>
          </g></g>
        </g>
        <g clipPath="url(#bujhi-peek-hands)"><Paw x={244} side="left"/><Paw x={716} side="right"/></g>
      </g>
    </svg>
  </div>;
}
