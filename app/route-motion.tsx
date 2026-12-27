"use client";
import {usePathname} from "next/navigation";
import {useEffect,useLayoutEffect,useRef} from "react";
export function RouteMotion(){
 const path=usePathname(),last=useRef(path),direction=useRef(0);
 useEffect(()=>{
   function navigate(e:MouseEvent){
    if(e.button!==0||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||!(e.target instanceof Element))return;
    const link=e.target.closest("a");
    if(!link||link.hasAttribute("download")||link.target||link.origin!==location.origin)return;
    direction.current=link.closest(".paging")?(link.matches(":first-child")?-1:1):0;
   }
   function back(){direction.current=-1}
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
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const a=document.querySelector("main")?.animate([{opacity:.45,transform:sign?"translateX("+sign*12+"px)":"translateY(10px)"},{opacity:1,transform:"none"}],{duration:270,easing:"cubic-bezier(.2,.75,.3,1)"});
  return ()=>a?.cancel();
 },[path]);
 return null;
}