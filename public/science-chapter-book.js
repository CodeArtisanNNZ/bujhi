
/* Render the original same-origin NCTB PDF, page-by-page, on mobile and desktop.
   Pinned PDF.js, loaded only on this lesson. The source remains independently accessible. */
const version="4.10.38";
let documentPromise;
function getBook(){
 if(!documentPromise)documentPromise=import("https://cdn.jsdelivr.net/npm/pdfjs-dist@"+version+"/build/pdf.min.mjs").then(pdf=>{
  pdf.GlobalWorkerOptions.workerSrc="https://cdn.jsdelivr.net/npm/pdfjs-dist@"+version+"/build/pdf.worker.min.mjs";
  return pdf.getDocument({url:"/nctb/2026/class-8/science.pdf",isEvalSupported:false,disableAutoFetch:true}).promise;
 });
 return documentPromise;
}
async function render(el){
 if(el.dataset.loading||el.dataset.loaded)return;
 el.dataset.loading="true";
 const status=el.querySelector("[data-pdf-status]");
 try{
  const pdf=await getBook(),page=await pdf.getPage(Number(el.dataset.chapterPdfPage)),canvas=el.querySelector("canvas");
  const original=page.getViewport({scale:1}),scale=Math.min(2.4,Math.max(1.4,(el.clientWidth||600)*Math.min(devicePixelRatio||1,2)/original.width));
  const viewport=page.getViewport({scale});
  canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
  await page.render({canvasContext:canvas.getContext("2d"),viewport}).promise;
  el.dataset.loaded="true";if(status)status.hidden=true;
 }catch{if(status)status.textContent=document.documentElement.lang==="bn"?"পৃষ্ঠা লোড হয়নি। নিচের লিংক থেকে মূল বই পড়ো।":"Page could not load. Open the original textbook using the link below."}
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){observer.unobserve(e.target);void render(e.target)}}),{rootMargin:"500px"});
function scan(){document.querySelectorAll("[data-chapter-pdf-page]").forEach(el=>{if(!el.dataset.loading)observer.observe(el)})}
scan();
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
