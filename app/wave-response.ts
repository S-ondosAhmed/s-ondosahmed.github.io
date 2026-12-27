// Decorative feedback never changes a measurement or intercepts a link.
export function watchWaves(){
 const reduced=matchMedia("(prefers-reduced-motion: reduce)");
 const controller=new AbortController();
 const signal=controller.signal;
 const rail=document.querySelector<HTMLElement>(".launch-rail");
 const header=rail?.closest("header");
 const runner=rail?.querySelector<SVGSVGElement>(".wave-run svg");
 if(rail&&header&&runner){
   const clear=()=>{
     if(rail.hasAttribute("data-follow")){
       rail.removeAttribute("data-follow");
       rail.setAttribute("data-rest","");
     }
   };
   const follow=(e:PointerEvent)=>{
     if(reduced.matches||!document.querySelector(".hero.intro"))return;
     const box=header.getBoundingClientRect();
     if(e.clientY<box.bottom-22 && !(e.target instanceof Element&&e.target.closest(".signature"))){clear();return}
     const track=runner.parentElement!.getBoundingClientRect();
     const t=Math.min(1,Math.max(0,(e.clientX-track.left)/track.width));
     rail.style.setProperty("--cursor",t*100+"%");
     rail.dataset.follow="";
   };
   header.addEventListener("pointermove",follow,{signal});
   header.addEventListener("pointerdown",follow,{signal});
   for(const event of ["pointercancel","pointerleave","pointerup"])header.addEventListener(event,clear,{signal});
   const link=rail.closest("a");
   link?.addEventListener("focus",()=>{
     if(link.matches(":focus-visible")&&!reduced.matches){
       rail.style.setProperty("--cursor","50%");
       rail.dataset.follow="";
     }
   },{signal});
   link?.addEventListener("blur",clear,{signal});
   signal.addEventListener("abort",clear);
 }
 document.querySelectorAll<SVGSVGElement>(".engraving,.signal-divider").forEach(svg=>{
   const region=svg.parentElement!;
   const lines=Array.from(svg.querySelectorAll("path"));
   const clear=()=>lines.forEach(line=>line.style.removeProperty("translate"));
   function ripple(e:PointerEvent){
     if(reduced.matches)return;
     const rect=svg.getBoundingClientRect();
     const x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
     if(x<0||x>1||y<0||y>1){clear();return}
     lines.forEach((line,i)=>{
       const t=i/(lines.length-1);
       const strength=Math.sin(t*Math.PI);
       line.style.translate="0 "+(strength*(30*(y-.5)+12*Math.sin(7*t-8*x))).toFixed(1)+"px";
     });
   }
   region.addEventListener("pointermove",ripple,{signal,passive:true});
   region.addEventListener("pointerdown",ripple,{signal,passive:true});
   for(const event of ["pointercancel","pointerleave","pointerup"])region.addEventListener(event,clear,{signal});
   signal.addEventListener("abort",clear);
 });
 // Scrub each card's own sequence, including the delays between signals.
 let active:HTMLElement|null=null;
 function resume(){
   if(active){active.style.removeProperty("--scrub");delete active.dataset.scrub}
   active=null;
 }
 function scrub(e:PointerEvent){
   const art=e.target instanceof Element?e.target.closest<HTMLElement>(".project .signal-art"):null;
   if(art!==active)resume();
   if(!art||reduced.matches)return;
   active=art;
   art.dataset.scrub="";
   const box=art.getBoundingClientRect();
   const t=Math.max(0,Math.min(1,(e.clientX-box.left)/box.width));
   const length=Number(art.querySelector(".figure-flow")?.getAttribute("data-length"));
   art.style.setProperty("--scrub",Math.round(t*length)+"ms");
 }
 document.addEventListener("pointermove",scrub,{signal,passive:true});
 document.addEventListener("pointerdown",scrub,{signal,passive:true});
 for(const event of ["pointercancel","pointerleave","pointerup"])document.addEventListener(event,resume,{signal});
 signal.addEventListener("abort",resume);
 return ()=>controller.abort();
}