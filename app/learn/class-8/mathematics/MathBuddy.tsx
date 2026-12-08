"use client";

import {useEffect, useRef, useState} from "react";
import {useLanguage} from "../../../components/useLanguage";

export default function MathBuddy({chapter,reviewOnly=false,chapterLayout=false}: {chapter: number;reviewOnly?:boolean;chapterLayout?:boolean}) {
  const language = useLanguage();
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(760);
  const src = `/math-buddy/index.html?chapter=${chapter}&lang=${language === "en" ? "en" : "bn"}${reviewOnly ? "&mode=review" : chapterLayout ? "&mode=chapter" : ""}`;

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    let observer: ResizeObserver | undefined;
    function fit() {
      observer?.disconnect();
      const main = element?.contentDocument?.querySelector("main");
      if (!main) return;
      const measure = () => setHeight(Math.ceil(main.getBoundingClientRect().height) + 2);
      measure();
      observer = new ResizeObserver(measure);
      observer.observe(main);
    }
    element.addEventListener("load", fit);
    fit();
    return () => {
      element.removeEventListener("load", fit);
      observer?.disconnect();
    };
  }, [src]);

  return <iframe ref={frame} src={src} title={language === "en" ? "Math with Bujhi" : "বুঝির সঙ্গে গণিত"}
    style={{width: "100%", height, border: chapterLayout ? "0" : "1px solid var(--line)", borderRadius: chapterLayout ? 0 : 12, display: "block", background: "var(--cream)"}} />;
}
