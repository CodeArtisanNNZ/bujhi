"use strict";
(() => {
 const root=document.documentElement;
 const valid=t=>t==="light"||t==="dark";
 const media=matchMedia("(prefers-color-scheme: dark)");
 let parentRoot=null;
 try{if(window.parent!==window)parentRoot=window.parent.document.documentElement;}catch{}
 function apply(){
  let theme=parentRoot?.dataset.theme;
  if(!valid(theme)){try{theme=localStorage.getItem("bujhi-theme");}catch{}}
  root.dataset.theme=valid(theme)?theme:media.matches?"dark":"light";
 }
 apply();
 if(parentRoot)new MutationObserver(apply).observe(parentRoot,{attributes:true,attributeFilter:["data-theme"]});
 window.addEventListener("storage",apply);
 media.addEventListener?.("change",apply);
 window.addEventListener("message",event=>{if(event.source===window.parent&&event.origin===location.origin&&event.data?.type==="bujhi-theme"&&valid(event.data.theme))root.dataset.theme=event.data.theme;});
})();
