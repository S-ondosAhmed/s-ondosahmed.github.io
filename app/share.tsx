"use client";
import {useState} from "react";
export function Share({target,label="Copy link"}:{target:string;label?:string}){
 const [status,show]=useState("");
 return <button type="button" className="share" aria-live="polite" onClick={async()=>{
 const url=new URL(target,location.href).href;
 try{await navigator.clipboard.writeText(url);show("Copied")}catch{show(url)}
 setTimeout(()=>show(""),3500)
 }}>{status||label}</button>
}