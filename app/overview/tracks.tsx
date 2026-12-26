"use client";
import {useSyncExternalStore} from "react";
import {useReducedMotion} from "motion/react";
import {Share} from "../share";
import Link from "next/link";

const paths=[
 ["Overview","analog-ic","acoustic-modem","smart-home","udp-reliability"],
 ["Analog","analog-ic","audio-amplifier"],
 ["Communications","acoustic-modem","radar","udp-reliability"],
 ["Embedded","smart-home","soda-controller","protecto"]
];
function subscribe(fn:()=>void){window.addEventListener("popstate",fn);return ()=>window.removeEventListener("popstate",fn)}
function view(){return new URLSearchParams(location.search).get("focus")||""}
export function Tracks({work}:{work:{slug:string,title:string,summary:string,tools:string}[]}){
 const reduced=useReducedMotion();
 const focus=useSyncExternalStore(subscribe,view,()=>"");
 const track=paths.find(([name])=>name.toLowerCase()===focus)||paths[0];
 return <>
 <div className="lab-buttons noprint">{paths.map(([name])=><a key={name} aria-current={name===track[0]?"page":undefined} href={name==="Overview"?"/overview/":"/overview/?focus="+name.toLowerCase()}>{name}</a>)}
 <Share label="Copy this view" target={focus?"?focus="+focus:"/overview/"}/></div>
 <div className="noprint">{track===paths[1]?<Link href={"/?certificate=mosfets#credentials"}>Siemens · MOSFET physics ↗</Link>:track===paths[2]?<Link href={"/?certificate=nilesat#credentials"}>Nilesat · Satellite communications ↗</Link>:track===paths[3]?<Link href="/projects/protecto/#contribution">NAID · Protecto leadership ↗</Link>:null}</div>
 <h2 key={track[0]} style={{animation:reduced?"none":"enter .22s ease-out"}}>{track===paths[0]?"Selected engineering work":track[0]+" engineering"}</h2>
 {track.slice(1).map(slug=>{
 const p=work.find(x=>x.slug===slug)!;
 return <section key={slug}><h3><Link href={"/projects/"+slug}>{p.title} ↗</Link></h3>
 <p>{p.summary} {slug==="udp-reliability"?"At 15% configured loss, retries recovered 85 messages in 600 at a cost of 104 extra data sends.":slug==="smart-home"?"The team recorded fan activation and window opening at 36°C.":""}</p>
 {track!==paths[0]&&<small>{p.tools}</small>}</section>})}
 </>;
}