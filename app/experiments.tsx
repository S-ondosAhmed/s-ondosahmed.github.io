"use client";

import { useState } from "react";
import {Diagram} from "./diagram";
import {bias,resolution} from "./models";
import { Ota } from "./art";

const parts = [
  ["M1 & M2", "Input pair", "A differential voltage steers the bias current between the two branches."],
  ["M3 & M4", "Current mirror", "The left PMOS sets the mirror voltage. The right PMOS copies its current into the output branch."],
  ["M5", "Tail source", "The bias voltage sets the total current shared by M1 and M2. M5 needs voltage headroom to regulate that current."],
];

export function ExploreOta() {
  const [part, select] = useState(0);
  return (
    <div className="ota-view" data-part={part}>
      <Diagram title="CMOS operational transconductance amplifier"><Ota /></Diagram>
      <div className="parts" role="group" aria-label="Highlight a circuit stage">
        {parts.map(([label, title], i) => (
          <button key={label} type="button" aria-pressed={i === part}
            onClick={() => select(i)} onFocus={() => select(i)}>
            {label} · {title}
          </button>
        ))}
      </div>
      <p aria-live="polite">{parts[part][2]}</p>
    </div>
  );
}

// Drag directly on the model. The paired range control handles keyboard input.
function dragAxis(origin:number, pixelsPerUnit:number, max:number, step:number, update:(n:number)=>void){
  function place(e:React.PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(!m)return;
    const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()).x;
    const value=Math.round((x-origin)/pixelsPerUnit/step)*step;
    update(Math.min(max,Math.max(0,+value.toFixed(2))));
  }
  return {className:"drag-axis",
    onPointerDown(e:React.PointerEvent<SVGSVGElement>){
      if(e.button!==0)return;
      e.currentTarget.setPointerCapture(e.pointerId);
      place(e);
    },
    onPointerMove(e:React.PointerEvent<SVGSVGElement>){
      if(e.currentTarget.hasPointerCapture(e.pointerId))place(e);
    }
  };
}

function Range({label, value, change, max, step, unit}: {
  label:string; value:number; change:(v:number)=>void; max:number; step:number; unit:string
}) {
  return <label className="note-range">{label}
    <input type="range" min={unit === "MHz" ? 5 : 0} max={max} step={step} value={value}
      aria-valuetext={value + " " + unit} onChange={e=>change(Number(e.target.value))}/>
    <b>{value} {unit}</b>
  </label>;
}

export function Bias() {
  const [gate, setGate] = useState(1.2);
  const [drain, setDrain] = useState(1);
  const {region,overdrive}=bias(gate,drain);
  return <div className="experiment">
    <h3>Explore NMOS operating regions</h3>
    <p>Ideal long-channel model with a fixed 0.5 V threshold. Drag the operating point to adjust VDS.</p>
    <svg {...dragAxis(24,140,2,.05,setDrain)} viewBox="0 0 320 145" role="img" aria-label={"Drain current versus drain voltage. Operating point in "+region}>
      <path d="M24 8V121H306" stroke="currentColor" fill="none"/>
      {(() => {const v=Math.max(0,overdrive);const y=(d:number)=>120-46*(2*v*Math.min(d,v)-Math.min(d,v)**2);
       return <><polyline points={Array.from({length:101},(_,i)=>[24+2.8*i,y(i/50)].join(",")).join(" ")} stroke="#6e4386" strokeWidth="3" fill="none"/>
       <circle r="5" cx={24+140*drain} cy={y(drain)} fill="#994010"/></>})()}
      <g fontSize="12" fill="currentColor"><text x="30" y="16">Relative drain current</text><text x="24" y="138">0</text><text x="230" y="138">VDS → 2 V</text></g></svg>
    <Range label="VGS" value={gate} change={setGate} max={2} step={0.05} unit="V"/>
    <Range label="VDS" value={drain} change={setDrain} max={2} step={0.05} unit="V"/>
    <p aria-live="polite"><b>{region}</b> · {overdrive <= 0 ? "Gate voltage is at or below threshold." :
      "Saturation begins at VDS = " + overdrive.toFixed(2) + " V."}</p>
    <button type="button" onClick={()=>{setGate(1.2);setDrain(1)}}>Reset bias</button>
  </div>;
}

export function Pulse() {
  const [band, setBand] = useState(50);
  const [dual,toggle]=useState(false);
  const [delay, setDelay] = useState(0);
  const points = Array.from({length:401}, (_,i)=>{
    const x = Math.PI * band * ((i-200)*2-delay)/1000;
    const y=Math.PI*band*((i-200)*2)/1000;
    const sinc=(t:number)=>t===0?1:Math.sin(t)/t;
    return [i+10,110-94*Math.abs(dual?(sinc(x)+sinc(y))/2:sinc(x))].join(",");
  }).join(" ");
  return <div className="experiment">
    <h3>Explore pulse compression</h3>
    <p>Idealized matched-filter magnitude for a rectangular spectrum. The time axis spans −400 to +400 ns relative to a reference echo. Drag the peak to change the delay.</p>
    <svg {...dragAxis(210,.5,180,10,setDelay)} viewBox="0 0 420 125" role="img" aria-label={(dual?"Two equal in-phase echoes at zero and ":"Normalized pulse centered at ")+delay+" nanoseconds, first nulls at plus and minus "+(1000/band).toFixed(1)+" nanoseconds from the peak"}>
      <path stroke="#9687a1" fill="none" d="M10 10V110H410M210 10V110" />
      <polyline fill="none" stroke="#71468d" strokeWidth="2.5" points={points} />
    </svg>
    <button aria-pressed={dual} onClick={()=>{toggle(!dual);setDelay(40)}}>{dual?"Use one echo":"Compare two echoes"}</button>
    {dual&&<p>Equal in-phase echoes at 0 and {delay} ns · separation {(delay*.15).toFixed(2)} m. The first null of each response is {(1000/band).toFixed(1)} ns from its center.</p>}
    <Range label="Bandwidth" value={band} max={50} step={5} unit="MHz" change={setBand}/>
    <Range label="Delay" value={delay} max={180} step={10} unit="ns" change={setDelay}/>
    <p aria-live="polite">Approximate slant-range resolution in free space · <b>{resolution(band).toFixed(2)} m</b></p>
    <button type="button" onClick={()=>{setBand(50);setDelay(0);toggle(false)}}>Reset pulse</button>
  </div>;
}
