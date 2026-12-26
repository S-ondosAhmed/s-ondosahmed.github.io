"use client";
import {useState} from "react";

export function Device(){
 const [on,set]=useState(true);
 return <figure className="device" data-channel={on}>
 <svg viewBox="0 0 540 325" role="img" aria-label={"Simplified NMOS cross-section. "+(on?"A channel connects source and drain.":"The inversion channel is absent.")}>
 <defs>
  <pattern id="lattice" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#805589" opacity=".35"/></pattern>
  <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="#61397c" opacity=".24"/></pattern>
 </defs>
 <ellipse cx="266" cy="167" rx="256" ry="150" fill="url(#lattice)"/>
 <g stroke="#513860" strokeWidth="1.6" strokeLinejoin="round">
 <path d="M64 274H390L480 221V105L390 157H64Z" fill="#ad91c8"/>
 <path d="M390 274L480 221V105L390 157Z" fill="url(#hatch)"/>
 <path d="M64 157L154 105H480L390 157Z" fill="#f3eafa"/>
 <path d="M64 157H390V274H64Z" fill="#e4d6ed"/>
 <path d="M64 157H390V274H64Z" fill="url(#lattice)"/>
 {[92,285].map(x=><g key={x} transform={"translate("+x+" 0)"}>
  <path d="M0 157L90 105H167L77 157Z" fill="#c2a8dc"/>
  <path d="M0 157H77V182Q77 202 57 202H20Q0 202 0 182Z" fill="#bb9bd8"/>
  <path d="M30 143V118L80 89H120V114L70 143Z" fill="#c07c42"/>
  <path d="M30 118L80 89H120L70 118Z" fill="#ffe6ad"/>
  <path d="M30 118H70V143H30Z" fill="#e9b168"/>
 </g>)}
 <path d="M169 157V145H285V157Z" fill="#fff"/>
 <path d="M285 157V145L375 93V105Z" fill="#eaddea"/>
 <path d="M169 145V98L259 46H375V93L285 145Z" fill="#654480"/>
 <path d="M169 98L259 46H375L285 98Z" fill="#cbb1e4"/>
 <path d="M169 98H285V145H169Z" fill="#8d67ad"/>
 {Array.from({length:13},(_,i)=><path key={i} d={"M"+(176+i*8)+" 96l82 -47"} stroke="#8764a7" strokeWidth="1"/>)}
 <g className="channel"><path d="M169 165H285" stroke="#8d4e17" strokeWidth="13"/><path d="M169 165H285" stroke="#ffdd84" strokeDasharray="7 8" strokeWidth="5"/></g>
 <g fill="none"><path d="M152 112L98 58H38M264 76V30H325M353 110L406 57H496"/></g>
 </g>
 <g fontSize="17" fill="#422c54" fontFamily="var(--mono)">
 <text x="38" y="49">Source</text><text x="272" y="22">Gate</text><text x="434" y="48">Drain</text>
 <text x="167" y="247">p-type silicon</text>
 <text x="117" y="187" fill="#261034">n+</text><text x="310" y="187" fill="#261034">n+</text>
 </g></svg>
 <div className="device-control"><button onClick={()=>set(!on)}><span aria-hidden="true"/>{on?"Turn gate off":"Turn gate on"}</button><span aria-live="polite">{on?"Channel formed":"Channel absent"}</span></div>
 <figcaption>NMOS cross-section · simplified model</figcaption>
 </figure>
}