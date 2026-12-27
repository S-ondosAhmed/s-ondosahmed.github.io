"use client";
import {useState} from "react";
// A conceptual low-pass filter. The high-frequency component decays at each plane.
function trace(shift:number) {
  const points = [];
  for (let x = 13; x <= 507; x += 1) {
    const phase = (x - 260) * Math.PI / 38 + shift;
    // Ease each attenuation step across the filter face to keep the line continuous.
    const depth = (at:number)=>Math.min(1,Math.max(0,(x-at+5)/10));
    const y = 118 - 36 * Math.sin(phase) - (13 - 6*depth(222) - 4*depth(260) - 3*depth(298)) * Math.sin(phase * 9);
    points.push((x === 13 ? "M" : "L") + x + " " + y.toFixed(2));
  }
  return points.join("");
}


export function SignalFigure() {
  const [phase,move]=useState(0);
  const shift=phase*Math.PI/180;
  const signal=trace(shift);
  return (
    <svg className="signal-figure" role="slider" tabIndex={0}
      aria-label="Signal phase. Drag across the filters or use the arrow keys"
      aria-valuemin={-180} aria-valuemax={180} aria-valuenow={phase} aria-valuetext={phase+" degrees"}
      onKeyDown={e=>{
        const keys:Record<string,number>={ArrowRight:phase+10,ArrowUp:phase+10,ArrowDown:phase-10,ArrowLeft:phase-10,Home:-180,End:180,Escape:0};
        if(Object.hasOwn(keys,e.key)){e.preventDefault();move(Math.max(-180,Math.min(180,keys[e.key])))}
      }}
      onPointerDown={e=>{
        e.currentTarget.setPointerCapture(e.pointerId);
        const box=e.currentTarget.getBoundingClientRect();
        move(Math.round(360*((e.clientX-box.left)/box.width-.5)));
      }}
      onPointerMove={e=>{
        if(e.pointerType!=="mouse"&&!e.buttons)return;
        const box=e.currentTarget.getBoundingClientRect();
        move(Math.max(-180,Math.min(180,Math.round(360*((e.clientX-box.left)/box.width-.5)))));
      }}
      onDoubleClick={()=>move(0)}
      viewBox="0 0 520 236" fill="none">
      <defs>
        <path id="sf-wave" pathLength="1" d={signal} />
        <pattern id="sf-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="1" fill="#866799" opacity=".32" />
        </pattern>
        <radialGradient id="sf-fade">
          <stop offset=".62" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="sf-mask"><rect width="520" height="236" fill="url(#sf-fade)" /></mask>
        <linearGradient id="sf-layer" x2=".8" y2="1">
          <stop stopColor="#f7f3fc" />
          <stop offset=".5" stopColor="#c4a8e0" />
          <stop offset="1" stopColor="#9d76be" />
        </linearGradient>
        <linearGradient id="sf-line">
          <stop stopColor="#a45c27" />
          <stop offset=".48" stopColor="#75429a" />
          <stop offset="1" stopColor="#422455" />
        </linearGradient>
        <g id="sf-plane">
          <rect x="-52" y="-74" width="104" height="148" rx="10" fill="#6b408a" opacity=".44" transform="translate(3 1)" />
          <rect x="-52" y="-74" width="104" height="148" rx="10" fill="url(#sf-layer)" stroke="#724691" strokeWidth="1.5" />
          <rect x="-48" y="-70" width="96" height="140" rx="7" stroke="#fff" opacity=".86" />
          <path d="M-36 -48H36M-36 -24H36M-36 0H36M-36 24H36M-36 48H36M-24 -60V60M0 -60V60M24 -60V60" stroke="#6b4486" strokeWidth=".75" opacity=".44" />
          <circle r="24" stroke="#fff" strokeWidth="1.5" />
          <circle r="16" stroke="#694181" strokeDasharray="2 3" />
          {[-38,38].flatMap(x=>[-59,59].map(y=><circle key={x+"."+y} cx={x} cy={y} r="2.5" fill="#fcf5db" stroke="#855637" />))}
        </g>
      </defs>
      <rect width="520" height="236" fill="url(#sf-dots)" mask="url(#sf-mask)" />
      <path d="M10 118H510M26 82H486M26 154H486" stroke="#9986ac" strokeDasharray="3 5" opacity=".65" />
      <path d="M188 19H264M256 217H332M188 167H264M256 69H332" stroke="#a389bd" strokeDasharray="4 4" />
      {[298,260,222].map((x,i)=>
        <use key={x} href="#sf-plane" transform={"matrix(.7 .5 0 1 "+x+" 118)"} opacity={.74+i*.1} />
      )}
      <g strokeLinecap="round" strokeLinejoin="round">
        <use href="#sf-wave" stroke="#faf9f6" strokeWidth="6" opacity=".82"/>
        <use className="sf-trace" href="#sf-wave" stroke="url(#sf-line)" strokeWidth="2.8" />
      </g>
      {[222,260,298].map(x=><circle key={x} cx={x} cy={118-(x===260?1:-1)*(36*Math.sin(shift)+(x===222?10:x===260?5:1.5)*Math.sin(9*shift))} r="4.5" fill="#542f70" stroke="white" strokeWidth="2" />)}
      {phase!==0&&<text className="phase-label" x="456" y="56" fontSize="14" fill="#633781" textAnchor="middle">φ {phase}°</text>}
      <g className="sf-caption" fontSize="11" letterSpacing="1.4">
        <path d="M22 59h21l10 10" stroke="#a45c27" />
        <text x="22" y="51" fill="#89491e">INPUT</text>
        <path d="M498 177h-21l-10-10" stroke="#724691" />
        <text x="498" y="194" textAnchor="end" fill="#613882">OUTPUT</text>
      </g>
    </svg>
  );
}