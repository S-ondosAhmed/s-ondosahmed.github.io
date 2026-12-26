"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { credentials } from "./content";

export function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const item = credentials[index];
  function step(delta:number) {
    setIndex(i => (i + delta + credentials.length) % credentials.length);
  }
  return (
    <section id="credentials" className="collection">
      <div className="heading"><h2>Certificates &amp; recognition</h2><small>06 documents</small></div>
      <div className="cert-grid">
        {credentials.map(({issuer,title,date,id},i)=>
          <button type="button" className="certificate" key={id} aria-haspopup="dialog"
            onClick={()=>{setIndex(i);dialog.current?.showModal()}}>
            <span className="scan">
              <Image src={"/credentials/"+id+".jpg"} alt="" width={480} height={340} />
              <Maximize2 aria-hidden="true"/>
            </span>
            <span className="cert-copy"><span className="note-label">{issuer}</span>
            <b>{title}</b><span>{date}</span></span>
          </button>
        )}
      </div>
      <dialog ref={dialog} aria-labelledby="cert-title"
        onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}
        onKeyDown={e=>{if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)}}>
        <div className="viewer">
          <div className="viewer-head">
            <span className="note-label">{item.issuer} · {index+1} / {credentials.length}</span>
            <button type="button" aria-label="Close certificate" onClick={()=>dialog.current?.close()}><X/></button>
          </div>
          <Image key={item.id} src={"/credentials/"+item.id+".jpg"} alt={item.title+" certificate for Sondos Ahmed"} width={1400} height={990} loading="eager"/>
          <div aria-live="polite">
            <h3 id="cert-title">{item.title}</h3>
            <p>{item.date} · {item.detail}</p>
          </div>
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
