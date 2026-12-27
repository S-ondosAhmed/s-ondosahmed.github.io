"use client";
import {animateArrival,rememberArtwork,type Artwork} from "./arrival";
import {watchWaves} from "./wave-response";
import {usePathname} from "next/navigation";
import {useEffect,useLayoutEffect,useRef} from "react";
export function RouteMotion(){
 const path=usePathname(),last=useRef(path),direction=useRef(0);
 const artwork=useRef<Artwork|null>(null);
 useEffect(watchWaves,[path]);
 useEffect(()=>{
   function navigate(e:MouseEvent){
    if(e.button!==0||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!(e.target instanceof Element))return;
    const link=e.target.closest("a");
    if(!link||link.hasAttribute("download")||link.target||link.origin!==location.origin)return;
    artwork.current=rememberArtwork(link);
    direction.current=link.closest(".paging")?(link.matches(":first-child")?-1:1):0;
   }
   function back(){direction.current=-1;artwork.current=null}
   document.addEventListener("click",navigate,true);
   window.addEventListener("popstate",back);
   return ()=>{document.removeEventListener("click",navigate,true);window.removeEventListener("popstate",back)};
 },[]);
 useEffect(()=>{
   if(!("IntersectionObserver" in window))return;
   const seen=new IntersectionObserver(entries=>{
     for(const entry of entries)if(entry.isIntersecting){
       entry.target.classList.add("in-view");
       seen.unobserve(entry.target);
     }
   },{threshold:.3});
   function watch(){
     document.querySelectorAll(".signal-art:not(.in-view),.signal-divider:not(.in-view)").forEach(el=>seen.observe(el));
   }
   watch();
   const changes=new MutationObserver(watch);
   const cards=document.querySelector(".project-atlas .cards");
   if(cards)changes.observe(cards,{childList:true});
   return ()=>{seen.disconnect();changes.disconnect()};
 },[path]);
 useLayoutEffect(()=>{
  if(last.current===path)return;
  last.current=path;
  const sign=direction.current;
  direction.current=0;
  const source=artwork.current;
  artwork.current=null;
  return animateArrival(sign,source);
 },[path]);
 return <svg className="route-sweep" aria-hidden="true" viewBox="0 0 210 36" fill="none">
   <path stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" d="M2 18H69Q76 18 80 14T90 18T100 18C105 -2 108 -2 113 18S121 38 126 18S133 10 139 18Q144 23 150 18H202"/>
   <circle cx="205" cy="18" r="3" fill="currentColor"/>
 </svg>;
}