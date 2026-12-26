"use client";
import {useSyncExternalStore} from "react";
import {useReducedMotion} from "motion/react";
import {Share} from "../share";
import {ArrowUpRight,ArrowRight} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const paths=[
 ["Overview","analog-ic","acoustic-modem","smart-home","udp-reliability"],
 ["Analog","analog-ic","audio-amplifier"],
 ["Communications","acoustic-modem","radar","udp-reliability"],
 ["Embedded","smart-home","soda-controller","protecto"]
];
function subscribe(fn:()=>void){window.addEventListener("popstate",fn);window.addEventListener("focuschange",fn);return ()=>{window.removeEventListener("popstate",fn);window.removeEventListener("focuschange",fn)}}
function view(){return new URLSearchParams(location.search).get("focus")||""}
export function Tracks({work}:{work:{slug:string,title:string,summary:string,tools:string}[]}){
 const reduced=useReducedMotion();
 const focus=useSyncExternalStore(subscribe,view,()=>"");
 const track=paths.find(([name])=>name.toLowerCase()===focus)||paths[0];
 const focusLabel=track[0];
 const pathFor=(label:string)=>label==="Overview"?"/overview/":"/overview/?focus="+label.toLowerCase();
 return <>
 <div className="track-picker noprint">
 <div role="group" aria-label="Choose a focus">
 {paths.map(([name])=><button key={name} type="button" aria-pressed={name===focusLabel} onClick={()=>{
   if(name===focusLabel)return;
   history.pushState(null,"",pathFor(name));
   window.dispatchEvent(new Event("focuschange"));
 }}>{name}</button>)}</div>
 <Share label="Copy this view" target={pathFor(focusLabel)}/></div>
 <div className="dossier-grid">
 <div className="profile-list" key={focusLabel} data-track={focusLabel} style={{animation:reduced?"none":"enter .24s ease-out"}}>
 <h2 aria-live="polite">{focusLabel==="Overview"?"Selected engineering work":focusLabel+" engineering"}</h2>
 {track.slice(1).map(slug=>{
 const p=work.find(x=>x.slug===slug)!;
 return <section key={slug}>
 <div className="profile-thumb"><Image width={560} height={200} src={"/figures/"+slug+".svg"} alt=""/></div>
 <div><h3><Link href={"/projects/"+slug}>{p.title} <ArrowUpRight/></Link></h3>
 <p>{slug==="udp-reliability"?"I measured the cost of retries at 15% configured loss. Delivery rose from 515 to 600 of 600 messages with 104 extra data sends.":slug==="smart-home"?"I integrated sensors and programmed control logic. Our prototype started the fan and opened a window at a reported 36 °C.":p.summary}</p>
 <div className="brief-tools">{p.tools}</div></div></section>})}
 <Link className="overview-link" href="/projects">All projects <ArrowRight/></Link>
 </div>
 <aside><h2>Experience &amp; training</h2>
 <div className="rail-entry"><small>120 hours · Internship</small><h3>Nilesat</h3><p>Satellite communications, DVB, VSAT networks, RF systems and ground stations.</p>
 <Link href={"/?certificate=nilesat#credentials"}>View certificate ↗</Link></div>
 <div className="rail-entry"><small>Jul – Sep 2025 · Internship</small><h3>NAID</h3><p>Studied biosignals and led the Protecto team’s wearable fall detection simulation and proposal.</p><Link href="/projects/protecto">Explore Protecto ↗</Link></div>
 {focusLabel==="Communications"?<div className="rail-entry"><small>Networking · 2024</small><h3>Cisco &amp; NTI</h3><p>Networking Essentials and 60 hours of NTI training.</p><Link href={"/?certificate=nti#credentials"}>View training ↗</Link></div>:
 <div className="rail-entry"><small>Semiconductors · 2026</small><h3>Siemens</h3><p>MOSFETs: Physical Effects and Models and Explore Next-Generation Transistor Technologies.</p><Link href={"/?certificate=mosfets#credentials"}>View course ↗</Link></div>}
 <Link className="overview-link" href="/#credentials">All certificates <ArrowRight/></Link></aside>
 </div></>;
}