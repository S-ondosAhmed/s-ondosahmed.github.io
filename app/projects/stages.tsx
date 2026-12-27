"use client";
import {useState,type ReactNode} from "react";
export function Stages({children,steps,caption}:{children:ReactNode,steps:string[][],caption:string}){
 const [index,setIndex]=useState(0);
 return <figure className="case-plate" data-step={index}>
 <figcaption>{caption}<span>Concept diagram</span></figcaption>
 {children}
 <div role="group" aria-label="Explore the diagram">{steps.map(([title],i)=>
 <button type="button" key={title} aria-pressed={index===i} onClick={()=>setIndex(i)}>{title}</button>)}</div>
 <p aria-live="polite"><span key={index}>{steps[index][1]}</span></p>
 </figure>
}