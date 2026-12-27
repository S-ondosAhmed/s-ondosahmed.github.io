"use client";
import { memo, useState } from "react";

const layers = [
  ["Silicon die", "The die holds the transistors and the metal tracks that connect them."],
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
  function inspect(target:EventTarget){
    if(!(target instanceof Element))return;
    if(target.closest(".die"))select(0);
    else if(target.closest(".wires"))select(1);
    else if(target.closest(".routes"))select(2);
  }
  return (
    <figure onPointerOver={e=>{if(e.pointerType==="mouse")inspect(e.target)}} onClick={e=>inspect(e.target)} className="chip" data-exploded={split} data-layer={active}>
      <Drawing/>
      <button className="explode" aria-pressed={split} onClick={()=>expand(!split)}>{split?"Reassemble":"Separate layers"}</button>
      <div className="chip-keys" role="group" aria-label="Explore the chip illustration">
        {layers.map(([name],i)=><button key={name} aria-pressed={active===i}
          onClick={()=>select(i)} onFocus={()=>select(i)} onPointerEnter={e=>{if(e.pointerType==="mouse")select(i)}}>{name}</button>)}
      </div>
      <figcaption key={active} aria-live="polite">{layers[active][1]}</figcaption>
    </figure>
  );
}

const Drawing=memo(function Drawing(){return (
      <svg viewBox="0 0 600 366" role="img" aria-label="Cutaway of a wire-bonded integrated circuit. A patterned silicon die connects to metal leads on all four sides.">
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
                return <g key={x}>
                  <path d={route} stroke="#ae93c0" strokeWidth="1.5"/>
                  <path d={route} className="current" pathLength="1" strokeWidth="3" stroke="#724091" style={{animationDelay:"calc(var(--power-delay, 0ms) + "+i*70+"ms)"}}/>
                  <circle cx={end} cy={y} r="3.6" fill="#faf9f6" stroke="#87659f" strokeWidth="1.6"/>
                </g>;
              })}
            </g>)}
          </g>
          <rect x="-108" y="-108" width="222" height="222" rx="12" fill="#583c71" opacity=".14"/>
          {sides.map(angle=><g key={angle} transform={"rotate("+angle+")"}>
            {tracks.map(x=><g key={x}>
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
            <rect x="-11" y="-11" width="22" height="22" fill="#e6c393" stroke="#fff0dc" strokeWidth="2"/>
          </g>
          {sides.map((angle,k)=><g key={angle} transform={"rotate("+angle+")"}>
            {pads.map((x,i)=>{
              const a=x+[-4,-4,4,4][k], b=65+[-4,4,4,-4][k];
              return <g key={x}>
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
            return <path key={angle+"-"+x} d={"M"+X+" "+Y+"Q"+(X+xx)/2+" "+(Math.min(Y,yy)-23)+" "+xx+" "+yy}/>;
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
