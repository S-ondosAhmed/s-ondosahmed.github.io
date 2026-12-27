"use client";
import {trackNavigation} from "./navigation";
import { useEffect, useState, useRef, useSyncExternalStore } from "react";
import { LayoutGrid, CircuitBoard, Binary, AudioWaveform, CodeXml, Cpu, Radio, Shapes, Menu, X, RotateCcw, Copy, Check } from "lucide-react";

import {usePathname} from "next/navigation";
import {amplifier} from "./models";
import Link from "next/link";
import { email, categories } from "./content";
export function Navigation({ children }: { children: React.ReactNode }) {
  const path=usePathname();
  const nav=useRef<HTMLElement>(null);
  useEffect(()=>{if(nav.current)return trackNavigation(nav.current,path)},[path]);
  const [open, set] = useState(false),
    button = useRef<HTMLButtonElement>(null);
  return (
    <div
      className="navigation"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          button.current?.focus();
        }
      }}
    >
      <button
        className="toggle"
        ref={button}
        aria-expanded={open}
        aria-controls="links"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}Menu
      </button>
      <nav ref={nav} aria-label="Main navigation"
        data-route={path.split("/")[1]||"home"}
        id="links"
        className={open ? "opened" : ""}
        onClick={() => set(false)}
      >
        {children}
      </nav>
    </div>
  );
}
export function CopyEmail() {
  const [msg, set] = useState("");
  return (
    <button
      className="copy"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          set("Copied");
        } catch {
          set("Select address to copy");
        }
        setTimeout(() => set(""), 3000);
      }}
    >
      {msg === "Copied" ? <Check /> : <Copy />}
      {msg || "Copy email"}
    </button>
  );
}
function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  window.addEventListener("categorychange", notify);
  return () => {
    window.removeEventListener("popstate", notify);
    window.removeEventListener("categorychange", notify);
  };
}
function filterName() {
  const value = new URLSearchParams(location.search).get("category");
  return (
    categories.find((c) => c.toLowerCase().replaceAll(" ", "-") === value) ??
    "All"
  );
}
function selectCategory(category: string) {
  const url = new URL(location.href);
  if (category === "All") url.searchParams.delete("category");
  else
    url.searchParams.set(
      "category",
      category.toLowerCase().replaceAll(" ", "-"),
    );
  history.replaceState(null, "", url);
  window.dispatchEvent(new Event("categorychange"));
}
const categoryIcons = {
  All: LayoutGrid, Electronics: CircuitBoard, "Digital Design": Binary,
  "Signal Processing": AudioWaveform, Computing: CodeXml, "Embedded Systems": Cpu,
  Communications: Radio, Other: Shapes,
};
export function Filters({
  items,
}: {
  items: { category: string; card: React.ReactNode }[];
}) {
  const filter = useSyncExternalStore(subscribe, filterName, () => "All");
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by category">
        {categories.map((c) => {
          const Icon = categoryIcons[c];
          return (
          <button
            key={c}
            aria-pressed={c === filter}
            onClick={() => selectCategory(c)}
          >
            <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
            {c}
          </button>
          );
        })}
      </div>
      <div className="sr-only" role="status">{items.filter(i=>filter==="All"||i.category===filter).length} projects in {filter}</div>
      <div className="cards">
        {items
          .filter((i) => filter === "All" || i.category === filter)
          .map((i) => i.card)}
      </div>
    </>
  );
}
const notes = [
  "Input peak is the largest voltage above zero.",
  "Voltage gain is a ratio (V/V). It changes amplitude, preserving frequency in linear operation.",
  "Real amplifiers have limited output swing. Peaks flatten when the signal exceeds that range.",
];
function wave(x: number, peak: number, scale: number, limit = Infinity, frequency = 1) {
  const points = [],
    clipped = [];
  let drawing = false;
  for (let i = 0; i <= 336; i++) {
    const voltage = peak * Math.sin((Math.PI * i * frequency) / 56);
    const point =
      x +
      i / 2 +
      "," +
      (110 - scale * Math.max(-limit, Math.min(voltage, limit))).toFixed(2);
    points.push(point);
    const cut = Math.abs(voltage) > limit;
    if (cut) clipped.push((drawing ? "L" : "M") + point);
    drawing = cut;
  }
  return { points: points.join(" "), clipped: clipped.join(" ") };
}
export function Amplifier({guided=false}:{guided?:boolean}) {
  const [amp, A] = useState(0.5),
    [gain, G] = useState(3),
    [active, set] = useState(-1);
  const resetIcon = useRef<HTMLSpanElement>(null);
  const [limit, enable] = useState(true);
  const {out,peak}=amplifier(amp,gain,limit);
  const [frequency, tune] = useState(1);
  const [overlay, compare] = useState(false);
  const span = limit ? 2 : 5;
  const scale = 68 / span;
  const output = wave(382, out, scale, limit ? 2 : Infinity, frequency);
  const clipped = out > peak;
  const [keyboard,announce]=useState(false);
  const [sample,probe]=useState<number|null>(null);
  const at=sample??0;
  const sine=Math.sin(Math.PI*at*frequency/56);
  const volts=[amp*sine,Math.max(-peak,Math.min(peak,out*sine))];
  function inspect(e:React.PointerEvent<HTMLDivElement>){
    announce(false);
    const svg=e.currentTarget.querySelector("svg");
    const m=svg?.getScreenCTM();
    if(!m)return;
    const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()).x;
    const pos=x<280?x-10:x-382;
    probe(pos>=0&&pos<=168?Math.round(pos*2):null);
  }
  const instrument=(
    <section className="amp" id="amplifier" aria-label="Explore an amplifier">
      <div className="flex justify-between items-center">
        <div>
          <h2>Explore an amplifier</h2>
          <small>Simplified educational model</small>
        </div>
        <button
          className="reset"
          aria-label="Reset amplifier"
          onClick={() => {
            if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
              const icon=resetIcon.current;
              if(icon)void import("motion/mini").then(({animate})=>{
                if(icon.isConnected)animate(icon,{transform:["rotate(-90deg)","rotate(0deg)"]},{duration:0.22});
              }).catch(()=>{/* Reset also works offline without animation. */});
            }
            probe(null);A(0.5);
            G(3); tune(1); compare(false);
            enable(true);
            set(-1);
          }}
        >
          <span ref={resetIcon}>
            <RotateCcw />
          </span>
        </button>
      </div>
      <div className="scope" onPointerDown={inspect} onPointerMove={inspect}
        onPointerLeave={e=>{if(e.pointerType==="mouse")probe(null)}} onPointerCancel={()=>probe(null)}
        onKeyDown={e=>{
          if(e.key==="Escape")probe(null);
          if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
            e.preventDefault();
            announce(true);
            probe(Math.max(0,Math.min(336,(sample??28)+(e.key==="ArrowRight"?2:-2))));
          }
        }}>
        <svg
          viewBox="0 0 560 220"
          role="img"
          aria-label={
            "Input " +
            amp +
            " volts, gain " +
            gain +
            ", output peak " +
            peak.toFixed(2) +
            " volts" +
            (clipped ? ", clipped" : "")
          }
        >
          <g
            strokeWidth="3"
            fill="none"
            strokeLinejoin="round"
            strokeLinecap="round"
          >
            <g stroke={active === 0 ? "#54266f" : "#8b65ae"}>
              <polyline points={wave(10, amp, scale, Infinity, frequency).points} />
              <path d="M178 110H224" />
            </g>
            <g stroke="#412d50">
              <path
                fill={active === 1 ? "#e0ceef" : "#faf9f6"}
                d="M224 38V182L350 110Z"
              />
            </g>
            <g stroke={active === 2 ? "#502064" : "#8551a5"}>
              <path d="M350 110h32" />
              <polyline
                key={out + ":" + limit}
                className="trace"
                points={output.points}
              />
              {overlay && <polyline stroke="#794314" strokeDasharray="5 4" points={wave(382,amp,scale,Infinity,frequency).points}/>}
              {clipped && (
                <path d={output.clipped} stroke="#a43835" strokeWidth="5" />
              )}
            </g>
          </g>
          <g textAnchor="middle" fill="currentColor">
            <text x="268" y="117">
              {gain}×
            </text>
            <text x="94" y="27">
              In · {amp} V
            </text>
            <text x="466" y="27">
              Out · {peak} V
            </text>
          </g>
          {sample!==null&&[10,382].map((start,i)=>
            <g key={start} className="probe">
              <path d={"M"+(start+at/2)+" 36v148"} stroke="#674580" strokeDasharray="4 4" strokeWidth="1.5"/>
              <circle cx={start+at/2} cy={110-scale*volts[i]} r="6" fill="#934515" stroke="white" strokeWidth="2"/>
            </g>)}
        </svg>
        {["Input", "Gain", "Output"].map((n, i) => (
          <button
            key={n}
            aria-label={n + " ⓘ explanation"}
            aria-description="Use left and right arrows to sample both waves. Escape clears the cursor."
            aria-keyshortcuts="ArrowLeft ArrowRight Escape"
            aria-pressed={active === i}
            onFocus={() => set(i)}
            onClick={() => set(i)}
            onBlur={() => {set(-1);probe(null)}}
            onMouseEnter={() => set(i)}
            onMouseLeave={(e) => {
              if (document.activeElement !== e.currentTarget) set(-1);
            }}
          >{n} ⓘ</button>
        ))}
      </div>
      {[
        {
          label: "Input peak",
          val: amp,
          min: 0.1,
          max: 1,
          set: A,
          unit: " V",
        },
        { label: "Voltage gain", val: gain, min: 1, max: 5, set: G, unit: "×" },
      ].map(({ label, val, min, max, set: change, unit }) => (
        <label key={label}>
          {label}
          <input
            type="range"
            aria-label={label}
            step={0.1}
            min={min}
            max={max}
            value={val}
            aria-valuetext={val + unit}
            style={{
              backgroundSize:
                ((val - min) / (max - min)) * 100 + "% 4px,100% 4px",
            }}
            onChange={(e) => change(+e.target.value)}
          />
          <b>
            {val}
            {unit}
          </b>
        </label>
      ))}
      <label>Frequency<input type="range" min="1" max="3" step="1" style={{backgroundSize:((frequency-1)*50)+"% 4px,100% 4px"}} value={frequency} aria-valuetext={frequency+" kHz"} onChange={e=>tune(+e.target.value)}/><b>{frequency} kHz</b></label>
      <div className="limitline">
        <span>
          V<sub>ideal</sub> = A<sub>v</sub> × V<sub>in</sub>
        </span>
        <label>
          <input
            type="checkbox"
            checked={limit}
            onChange={(e) => enable(e.target.checked)}
          />
          Clip at ±2 V
        </label>
      </div>
      <div className="readings" aria-live={keyboard?"polite":"off"}>{sample===null?<>3 ms · ±{span} V scale · {out} V requested · {peak} V delivered</>:<>{(at/112).toFixed(2)} ms · In {volts[0].toFixed(2)} V · Out {volts[1].toFixed(2)} V</>}</div>
      <div className="lab-buttons"><button aria-pressed={overlay} onClick={()=>compare(!overlay)}>Overlay input {overlay?"✓":""}</button><button onClick={()=>{A(1);G(5);enable(true)}}>Try clipping</button></div>
      <p aria-live="polite" className={clipped ? "clipped" : ""}>
        {notes[active] ??
          (clipped
            ? "Clipping · " + out + " V requested, limited to 2 V peak."
            : "Adjust the gain to see how it changes the output peak.")}
      </p>
      <Link prefetch={false} href="/projects/audio-amplifier">
        See the BJT audio amplifier →
      </Link>
    </section>
  );
  if(!guided)return instrument;
  return <section className="lab guided" aria-labelledby="guided-heading">
    <div className="lesson">
      <small>Interactive experiment</small>
      <h2 id="guided-heading">When does a sine wave lose its shape?</h2>
      <p>Each example starts with a 0.5 V peak input and a ±2 V limit. Watch the crests as you change the gain.</p>
      <div className="presets" role="group" aria-label="Amplifier examples">
        {["Clean signal","At the limit","Clipped peaks"].map((label,i)=>{
           const g=i+3;
           const points=Array.from({length:73},(_,j)=>j+","+(16-Math.max(-12,Math.min(12,g*3*Math.sin(j*Math.PI/18)))).toFixed(2));
           return <button key={label} type="button" aria-pressed={limit&&amp===.5&&gain===g&&frequency===1}
             onClick={()=>{A(.5);G(g);enable(true);tune(1);compare(false);probe(null);set(-1)}}>
             <svg viewBox="0 0 72 32" aria-hidden="true"><path d="M0 16H72" stroke="currentColor" opacity=".22"/><polyline points={points.join(" ")} fill="none" stroke="currentColor" strokeWidth="2"/></svg>
             <span>{label}</span><b>{g}×</b></button>
        })}
      </div>
      <p className="observation" aria-live="polite">
        {!limit?<>With clipping off, {amp} V × {gain} gives a {out} V peak. The display now uses a ±5 V scale.</>:
         clipped?<>The model asks for {out} V peak. The ±2 V limit cuts {+(out-2).toFixed(2)} V from each peak, leaving a flat top and bottom.</>:
         out===2?<>At {gain}×, the peaks just touch ±2 V. Increase the input or gain and the waveform starts to flatten.</>:
         <>At {gain}×, the output peaks at {peak} V. That leaves {+(2-peak).toFixed(2)} V of headroom before clipping.</>}
      </p>
      <div className="other-labs"><Link prefetch={false} href="/projects/analog-ic#note">MOSFET bias ↗</Link><Link prefetch={false} href="/projects/radar#note">Pulse compression ↗</Link></div>
    </div>
    {instrument}
  </section>;
}
