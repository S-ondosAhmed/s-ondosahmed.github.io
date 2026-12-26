"use client";
import {useRef, useState, type ReactNode} from "react";
import {Maximize2, X} from "lucide-react";
export function Diagram({children,title}:{children:ReactNode;title:string}){
 const ref=useRef<HTMLDialogElement>(null);
 const [large,zoom]=useState(false);
 return <>
 {children}
 <button type="button" className="share enlarge" aria-haspopup="dialog" onClick={()=>{zoom(false);ref.current?.showModal()}}><Maximize2/>Enlarge diagram</button>
 <dialog ref={ref} className="diagram-sheet" aria-label={title} onClick={e=>{if(e.currentTarget===e.target)ref.current?.close()}}>
 <div><div className="diagram-actions"><button type="button" aria-pressed={large} onClick={()=>zoom(!large)}>{large?"Fit to screen":"Zoom in"}</button><button aria-label="Close diagram" onClick={()=>ref.current?.close()}><X/></button></div>
 <div className="diagram-pan" role="region" aria-label="Diagram viewport" tabIndex={0}><div style={{width:large?"max(155%,780px)":"100%"}}>{children}</div></div>
 <p>{title} · conceptual diagram</p></div></dialog>
 </>
}