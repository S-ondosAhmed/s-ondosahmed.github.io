// The current section and the pointer preview are independent.
export function trackNavigation(nav:HTMLElement,path:string){
 const links=Array.from(nav.querySelectorAll<HTMLAnchorElement>("a:not([download])"));
 const controls=new AbortController(),{signal}=controls;
 const media=matchMedia("(prefers-reduced-motion: reduce)");
 let active:HTMLAnchorElement|undefined,preview:HTMLAnchorElement|undefined;
 let frame=0,timer=0;
 for(const a of links)a.removeAttribute("aria-current");
 nav.style.removeProperty("--indicator");
 function align(){
   const link=preview??active;
   if(!link){nav.style.removeProperty("--indicator");return}
   const r=link.getBoundingClientRect();
   nav.style.setProperty("--start",r.left-nav.getBoundingClientRect().left+"px");
   nav.style.setProperty("--length",r.width+"px");
   nav.style.setProperty("--indicator","1");
 }
 function update(){
   frame=0;
   const atEnd=window.scrollY+innerHeight>=document.documentElement.scrollHeight-3;
   const section=[...links].reverse().find(link=>{
     const el=link.hash&&document.getElementById(link.hash.slice(1));
     return el&&(el.id==="contact"?atEnd:el.getBoundingClientRect().top<=Math.max(145,innerHeight*.32));
   });
   const current=section??links.find(a=>!a.hash&&path.split("/")[1]===a.pathname.split("/")[1]);
   if(active!==current){
     active=current;
     for(const a of links){
       if(a===current)a.setAttribute("aria-current",a.hash?"location":"page");
       else a.removeAttribute("aria-current");
     }
     align();
   }
 }
 function scroll(){if(!frame)frame=requestAnimationFrame(update)}
 function accent(){
   timer=0;
   if(media.matches)return;
   const section=document.getElementById(location.hash.slice(1));
   const title=section?.querySelector("h2");
   if(!title||title.getBoundingClientRect().top>innerHeight)return;
   title.animate([{color:"#855297",translate:"-7px 0"},{color:"#382b45",translate:"0 0"}],
     {duration:470,easing:"cubic-bezier(.2,.8,.3,1)"});
 }
 function settle(){clearTimeout(timer);timer=window.setTimeout(accent,130)}
 for(const link of links){
   const show=()=>{preview=link;align()};
   const hide=()=>{preview=undefined;align()};
   link.addEventListener("pointerenter",show,{signal});
   link.addEventListener("pointerleave",hide,{signal});
   link.addEventListener("focus",show,{signal});
   link.addEventListener("blur",hide,{signal});
   link.addEventListener("click",e=>{
     hide();
     if(!link.hash||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
     const dest=document.getElementById(link.hash.slice(1));
     if(!dest)return;
     e.preventDefault();
     if(location.hash!==link.hash)history.pushState(null,"",link.hash);
     dest.tabIndex=-1;
     dest.focus({preventScroll:true});
     const edge=document.querySelector("header")?.getBoundingClientRect().bottom??0;
     const heading=dest.querySelector("h2")??dest;
     const offset=window.scrollY+heading.getBoundingClientRect().top-edge-40;
     window.scrollTo({top:Math.max(0,offset),behavior:media.matches?"instant":"smooth"});
     settle();
   },{signal});
 }
 const resize=new ResizeObserver(()=>{update();align()});
 resize.observe(nav);
 window.addEventListener("scroll",()=>{scroll();if(timer)settle()},{signal,passive:true});
 if(location.hash)settle();
 update();
 return ()=>{cancelAnimationFrame(frame);clearTimeout(timer);resize.disconnect();controls.abort()};
}