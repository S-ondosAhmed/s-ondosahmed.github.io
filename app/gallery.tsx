"use client";
import {Share} from "./share";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { credentials } from "./content";

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const item = credentials[index];
  const [mounted, mount]=useState(false);
  const [zoom, enlarge]=useState(false);
  const touch=useRef(0), vertical=useRef(0);
  function select(i:number){
    setIndex(i); enlarge(false); mount(true);
    history.replaceState(history.state,"","/?certificate="+credentials[i].id+"#credentials");
    dialog.current?.showModal();
  }
  useEffect(()=>{
    const sync=()=>{
      const id=new URLSearchParams(location.search).get("certificate");
      const i=credentials.findIndex(c=>c.id===id);
      if(i>=0)select(i);
    };
    const frame=requestAnimationFrame(sync);
    window.addEventListener("popstate",sync);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener("popstate",sync)};
  },[]);
  function step(delta:number){select((index+delta+credentials.length)%credentials.length)}
  return (
    <section id="credentials" className="collection">
      <div className="heading"><h2>Certificates &amp; recognition</h2><small>{String(credentials.length).padStart(2,"0")} documents</small></div>
      <div className="cert-grid">
        {credentials.map(({issuer,title,date,id},i)=>
          <button type="button" className="certificate" key={id} aria-haspopup="dialog"
            onClick={()=>select(i)}>
            <span className="scan">
              <Image src={"/credentials/"+id+".webp"} alt="" width={480} height={340} />
              <Maximize2 aria-hidden="true"/>
            </span>
            <span className="cert-copy"><span className="note-label">{issuer}</span>
            <b>{title}</b><span>{date}</span></span>
          </button>
        )}
      </div>
      <dialog ref={dialog} onClose={()=>{mount(false);history.replaceState(history.state,"","/#credentials")}}
        onTouchStart={e=>{touch.current=e.touches[0].clientX;vertical.current=e.touches[0].clientY}}
        onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-touch.current;if(!zoom&&Math.abs(dx)>70&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-vertical.current))step(dx<0?1:-1)}} aria-labelledby="cert-title"
        onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}
        onKeyDown={e=>{if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)}}>
        <div className="viewer">
          <div className="viewer-head">
            <span className="note-label">{item.issuer} · {index+1} / {credentials.length}</span>
            <button type="button" aria-label="Close certificate" onClick={()=>dialog.current?.close()}><X/></button>
          </div>
          {mounted&&<div className="pan" data-zoom={zoom}><Image key={item.id} src={"/credentials/"+item.id+".jpg"} alt={item.title+" certificate for Sondos Ahmed"} width={1400} height={990} loading="eager"/></div>}
          <div aria-live="polite">
            <h3 id="cert-title">{item.title}</h3>
            <p>{item.date} · {item.detail}</p>
          </div>
          <div className="lab-buttons"><button aria-pressed={zoom} onClick={()=>enlarge(!zoom)}>{zoom?"Fit image":"Zoom in"}</button>
          <Share target={"/?certificate="+item.id+"#credentials"}/><a download href={"/credentials/"+item.id+(item.id==="cisco"?".pdf":".jpg")}>Download</a></div>
          <div className="viewer-foot">
            <button type="button" aria-label="Previous certificate" onClick={()=>step(-1)}><ArrowLeft/></button>
            <a href={"/credentials/"+item.id+(item.id==="cisco"?".pdf":".jpg")} target="_blank" rel="noopener noreferrer">View full size ↗</a>
            <button type="button" aria-label="Next certificate" onClick={()=>step(1)}><ArrowRight/></button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
