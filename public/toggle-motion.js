/* Opt-in segmented controls; preserve existing React state and accessibility. */
(() => {
 "use strict";
 const selector="[data-motion-group]";
 const options='button[aria-pressed],button[aria-selected],a[aria-current],a[data-motion-option]';
 const groups=new Set();
 let frame=0;
 const resize=typeof ResizeObserver==="function"?new ResizeObserver(schedule):null;
 function schedule(){if(!frame)frame=requestAnimationFrame(sync);}
 function sync(){
  frame=0;
  for(const group of groups){
   if(!group.isConnected){resize?.unobserve(group);groups.delete(group);continue;}
   const buttons=Array.from(group.children).filter(el=>el.matches(options)||(el.tagName==="A"&&el.getAttribute("href")?.startsWith("#step-")));
   const active=buttons.filter(el=>el.matches('[aria-pressed="true"],[aria-selected="true"],[aria-current="step"]'));
   if(active.length!==1||!group.getClientRects().length){group.removeAttribute("data-motion-ready");continue;}
   const selected=active[0],g=group.getBoundingClientRect();
   if(!selected.offsetWidth||!selected.offsetHeight)continue;
   for(const button of buttons){button.setAttribute("data-motion-option","");button.toggleAttribute("data-motion-active",button===selected);}
   const initial=!group.hasAttribute("data-motion-ready");
   if(initial)group.setAttribute("data-motion-initial","");
   // offset coordinates exclude temporary squash transforms and work inside scrolling rails.
   let x=selected.offsetLeft,y=selected.offsetTop,p=selected.offsetParent;
   while(p&&p!==group){x+=p.offsetLeft;y+=p.offsetTop;p=p.offsetParent;}
   if(p!==group){const a=selected.getBoundingClientRect();x=a.left-g.left-group.clientLeft+group.scrollLeft;y=a.top-g.top-group.clientTop+group.scrollTop;}
   const props={"--motion-x":x+"px","--motion-y":y+"px","--motion-w":selected.offsetWidth+"px","--motion-h":selected.offsetHeight+"px","--motion-radius":getComputedStyle(selected).borderRadius};
   for(const [key,value] of Object.entries(props))if(group.style.getPropertyValue(key)!==value)group.style.setProperty(key,value);
   group.setAttribute("data-motion-ready","");
   if(initial)requestAnimationFrame(()=>requestAnimationFrame(()=>group.removeAttribute("data-motion-initial")));
  }
 }
 function discover(root){
  if(!(root instanceof Element))return;
  const found=[...(root.matches(selector)?[root]:[]),...root.querySelectorAll(selector)];
  for(const group of found)if(!groups.has(group)){groups.add(group);resize?.observe(group);}
 }
 function start(){
  discover(document.body);
  const observer=new MutationObserver(records=>{
   let dirty=false;
   for(const record of records){
    if(record.type==="attributes"){if(record.target.closest(selector)||record.attributeName==="hidden")dirty=true;}
    else{
     if(record.target instanceof Element&&record.target.closest(selector))dirty=true;
     for(const node of record.addedNodes)if(node instanceof Element){discover(node);dirty=true;}
     if(record.removedNodes.length)dirty=true;
    }
   }
   if(dirty)schedule();
  });
  observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["aria-pressed","aria-selected","aria-current","hidden"]});
  window.addEventListener("resize",schedule,{passive:true});
  document.fonts?.ready.then(schedule);schedule();
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();
