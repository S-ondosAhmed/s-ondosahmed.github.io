"use client";
import { memo, useState } from "react";

const layers = [
  ["Silicon die", "The die holds the transistors. Select a gold wire to trace a connection."],
  ["Bond wires", "Fine wires connect the pads on the die to the package leads."],
  ["Board traces", "Copper traces carry signals between the package and other components."],
];

const sides = [0,90,180,270];
const tracks = [-75,-45,-15,15,45,75];
const pads = [-48,-28,-8,12,32,52];

// The projection maps chip layout coordinates onto the board plane.
export function Chip() {
  const [split, expand] = useState(false);
  const [active, select] = useState(0);
  const [connection,trace]=useState<number|null>(null);
  function inspect(target:EventTarget){
    if(target instanceof Element){
      const pin=target.closest("[data-pin]")?.getAttribute("data-pin");
      if(pin){
        trace(Number(pin));
        if(target.closest(".pads"))select(0);
      }
    }
    if(!(target instanceof Element))return;
    if(target.closest(".die"))select(0);
    else if(target.closest(".wires"))select(1);
    else if(target.closest(".routes,.leads"))select(2);
  }
  return (
    <figure onKeyDown={e=>{
      if(e.key==="Escape")trace(null);
      if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
        e.preventDefault();
        const delta=e.key==="ArrowRight"?1:-1;
        trace(pin=>((pin??3)+delta+24)%24);
      }
    }} onPointerLeave={e=>{if(e.pointerType==="mouse"&&!split&&!e.currentTarget.contains(document.activeElement))trace(null)}} onPointerOver={e=>{if(e.pointerType==="mouse")inspect(e.target)}} onClick={e=>inspect(e.target)} className="chip" data-exploded={split} data-layer={active}>
      <Drawing connection={connection}/>
      <button className="explode" aria-pressed={split} onClick={()=>{if(split)trace(null);else trace(connection??3);expand(!split)}}>{split?"Reassemble":"Separate layers"}</button>
      <div className="chip-keys" role="group" aria-label="Explore the chip illustration">
        {layers.map(([name],i)=><button key={name} aria-pressed={active===i}
          aria-keyshortcuts="ArrowLeft ArrowRight Escape" aria-description="Left and right arrows trace adjacent connections. Escape clears the trace." onClick={()=>{select(i);trace(connection??3)}} onFocus={()=>select(i)} onPointerEnter={e=>{if(e.pointerType==="mouse")select(i)}}>{name}</button>)}
      </div>
      <figcaption key={active} aria-live="polite">{connection===null?layers[active][1]:<>Connection {connection+1} of 24 · {["The square pad connects the die to a bond wire.","The raised wire bridges the die pad and the package lead.","The lead meets the copper track on the board."][active]}</>}</figcaption>
    </figure>
  );
}

const Drawing=memo(function Drawing({connection}:{connection:number|null}){return (
      <svg viewBox="0 0 600 366" role="img" aria-label="Cutaway of a wire-bonded integrated circuit. A patterned silicon die connects to metal leads on all four sides. Select a wire or lead to trace its connection.">
        <defs>
          <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#9a80ae" opacity=".38"/>
          </pattern>
          <pattern id="fingers" width="5" height="8" patternUnits="userSpaceOnUse">
            <rect width="5" height="8" fill="#644879"/>
            <path d="M1 0V8" stroke="#d6bdeb" strokeWidth="2"/>
          </pattern>
          <linearGradient id="silicon" x2="1" y2="1">
            <stop stopColor="#39274e"/><stop offset=".58" stopColor="#76578e"/><stop offset="1" stopColor="#493157"/>
          </linearGradient>
          <linearGradient id="pin" x2=".2" y2="1">
            <stop stopColor="#fff"/><stop offset=".5" stopColor="#bcb2c9"/><stop offset="1" stopColor="#ebe5f0"/>
          </linearGradient>
        </defs>
        <rect width="600" height="366" fill="url(#dots)" className="dotplane"/>
        <g transform="matrix(1 .54 -1 .54 300 202)" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g className="routes">
            {sides.map(angle=><g key={angle} transform={"rotate("+angle+")"}>
              {tracks.map((x,i)=>{
                const d = 145 + 6*(i%3), y = d + 27 + (i%2)*8;
                const end = x + (x<0?-25:25);
                const route = "M"+x+" 120V"+d+"L"+end+" "+(d+25)+"V"+y;
                return <g key={x} data-pin={angle/90*6+i} data-lit={connection===angle/90*6+i}>
                  <path d={route} stroke="#ae93c0" strokeWidth="1.5"/>
                  <path d={route} className="current" pathLength="1" strokeWidth="3" stroke="#724091" style={{animationDelay:"calc(var(--power-delay, 0ms) + "+i*70+"ms)"}}/>
                  <path d={route} stroke="transparent" strokeWidth="12"/>
                  <circle cx={end} cy={y} r="3.6" fill="#faf9f6" stroke="#87659f" strokeWidth="1.6"/>
                </g>;
              })}
            </g>)}
          </g>
          <rect x="-108" y="-108" width="222" height="222" rx="12" fill="#583c71" opacity=".14"/>
          {sides.map(angle=><g key={angle} className="leads" transform={"rotate("+angle+")"}>
            {tracks.map((x,i)=><g key={x} data-pin={angle/90*6+i} data-lit={connection===angle/90*6+i}>
              <rect x={x-7} y="92" width="14" height="48" rx="2" fill="url(#pin)" stroke="#766484"/>
              <path d={"M"+(x-7)+" 129h14"} stroke="#9889a7" strokeWidth="3"/>
            </g>)}
          </g>)}
          <path d="M-125 87L-106 106H106V-106L87 -125Z" fill="#422e55" stroke="#382845"/>
          <path d="M-125 87H87L106 106H-106Z" fill="#654d78"/>
        </g>
        <g className="silicon-stack"><g transform="matrix(1 .54 -1 .54 300 181)" strokeLinejoin="round">
          <rect x="-106" y="-106" width="212" height="212" rx="5" fill="#e8ddf1" stroke="#523862" strokeWidth="2"/>
          <rect x="-98" y="-98" width="196" height="196" rx="3" fill="#f6f1fb" stroke="#ac93c0"/>
          <circle cx="-97" cy="97" r="3" fill="#4a315f"/>
          <rect x="-75" y="-75" width="150" height="150" fill="#4b375c"/>
          <g className="die" transform="translate(-4 -4)">
            <rect x="-72" y="-72" width="144" height="144" fill="url(#silicon)" stroke="#39254a"/>
            <rect x="-58" y="-58" width="116" height="116" stroke="#dcc4ef" strokeWidth="1.8" fill="none"/>
            {sides.map(angle=><g key={angle} transform={"rotate("+angle+")"}>
              <rect x="-52" y="-52" width="60" height="23" fill="url(#fingers)" stroke="#f2e8ff"/>
              <path d="M-52 -24H10L16 -30V-51H23V-23L13 -14H-29" fill="none" stroke="#dabcec" strokeWidth="2"/>
              <path d="M-50 -19H-8L-3 -14" stroke="#f6d7a2" strokeWidth="2" fill="none"/>
              <rect x="-52" y="-9" width="20" height="14" fill="#c4a5dd"/>
            </g>)}
            {/* The same SA trace as the header, etched into the die artwork. */}
            <g transform="rotate(-45) scale(.49 .61) translate(-39 -20)" fill="none" stroke="#ffe1ac" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M25 9C20 4 6 5 6 13C6 21 24 17 24 26C24 34 10 36 4 30M29 34L42 6L55 34M35 23H66"/>
              <circle cx="70" cy="23" r="4" strokeWidth="3.5"/>
            </g>
          </g>
          {sides.map((angle,k)=><g key={angle} transform={"rotate("+angle+")"}>
            {pads.map((x,i)=>{
              const a=x+[-4,-4,4,4][k], b=65+[-4,4,4,-4][k];
              return <g key={x} className="pads" data-pin={k*6+i} data-lit={connection===k*6+i}>
                <rect x={a-4} y={b-4} width="8" height="8" fill="#ffe2ac"/>
                <rect x={tracks[i]-6} y="84" width="12" height="11" fill="#d5badf" stroke="#805791"/>
              </g>;
            })}
          </g>)}
        </g>
        </g><g className="wires" fill="none" stroke="#9d5d23" strokeWidth="1.55">
          {sides.flatMap((angle,k)=>pads.map((x,i)=>{
            const map=(u:number,v:number)=>[u-v,-u-v,-u+v,u+v][k];
            const X=300+map(x,65), Y=176.68+.54*map(65,-x), xx=300+map(tracks[i],89), yy=181+.54*map(89,-tracks[i]);
            const d="M"+X+" "+Y+"Q"+(X+xx)/2+" "+(Math.min(Y,yy)-23)+" "+xx+" "+yy;
            return <g key={angle+"-"+x} data-pin={k*6+i} data-lit={connection===k*6+i}>
              {connection===k*6+i&&<path className="pin-guide" d={"M"+X+" "+(Y-28)+"v28M"+xx+" "+yy+"v28"} strokeDasharray="3 4"/>}
              <path className="bond" d={d}/><path d={d} strokeWidth="9" stroke="transparent"/>
            </g>;
          }))}
        </g>
        <g className="callouts" fill="#533b64" fontSize="15" fontFamily="var(--mono),monospace">
          <path d="M239 144L150 55H56M405 198L475 128H561M389 291L429 331H532" stroke="#73548a" strokeWidth="1.2" fill="none"/>
          <text x="56" y="45">01 / DIE</text><text x="561" y="118" textAnchor="end">02 / BONDS</text>
          <text x="532" y="321" textAnchor="end">03 / PCB</text>
          <circle cx="239" cy="144" r="4" stroke="white"/><circle cx="405" cy="198" r="4" stroke="white"/><circle cx="389" cy="291" r="4" stroke="white"/>
        </g>
      </svg>
)});
