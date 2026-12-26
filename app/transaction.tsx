"use client";
import { useEffect, useState } from "react";
function evaluate(coins:number[]){
 let total=0;
 for(const input of coins){
  if(input===0)total=0;
  else if(total<3)total+=input;
 }
 return {total,vend:total>=3,change:Math.max(0,total-3)};
}
const tests:[string,number[],number,boolean,number][]=[
 ["Insufficient credit",[1,1],2,false,0],["Exact price",[1,2],3,true,0],
 ["Overpayment",[2,2],4,true,1],["Reset mid-sale",[2,0,1],1,false,0],
 ["Ignore coin after vend",[1,2,2],3,true,0],["Reset after vend",[2,2,0],0,false,0]
];
export function Transaction() {
  const [coins, set] = useState<number[]>([]);
  const [playing,play]=useState(false);
  useEffect(()=>{
    if(!playing)return;
    const timer=setTimeout(()=>{
      set([...coins,1]);
      if(coins.length===2)play(false);
    },850);
    return ()=>clearTimeout(timer);
  },[playing,coins]);
  const [report,verify]=useState<string[]>([]);
  const {total,vend,change}=evaluate(coins);
  const state = vend ? 2 : total ? 1 : 0;
  return (
    <div className="transaction" id="transaction">
      <svg viewBox="0 0 420 148" aria-hidden="true" className="states">
        <defs>
          <marker
            id="tip"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0 0L6 3L0 6Z" fill="#705285" />
          </marker>
        </defs>
        <g stroke="#705285" strokeWidth="2" fill="none" markerEnd="url(#tip)">
          <path d="M112 74H153" />
          <path d="M266 74H307" />
          <path d="M182 51C165 5 255 5 238 51" />
          <path d="M362 97V130H58V97" />
        </g>
        <g textAnchor="middle" fontSize="17" fill="#382b45">
          <text x="210" y="42">
            &lt; 3
          </text>
          <text x="286" y="61">
            ≥ 3
          </text>
          <rect x="174" y="117" width="72" height="26" fill="white" />
          <text x="210" y="136">
            Reset
          </text>
          {["Idle", "Collect", "Dispense"].map((name, i) => (
            <g key={name} data-active={state === i}>
              <rect
                x={3 + i * 152}
                y="52"
                width="110"
                height="44"
                rx="12"
                stroke="#65477b"
                fill={state === i ? "#49305e" : "#eee8f5"}
              />
              <text
                x={58 + i * 152}
                y="80"
                fill={state === i ? "white" : "#382b45"}
              >
                {name}
              </text>
            </g>
          ))}
        </g>
      </svg>
      <div className="mb-3">
        Price · 3 credits. Add one coin per clock cycle.
      </div>
      <div className="flex flex-wrap gap-3">
        {[1, 2].map((n) => (
          <button
            className="btn"
            key={n}
            disabled={vend||playing}
            onClick={() => set([...coins, n])}
          >
            +{n} credit{n > 1 ? "s" : ""}
          </button>
        ))}
        <button className="btn" onClick={() => {play(false);set([])}}>
          Reset
        </button>
      </div>
      <p aria-live="polite">
        State · <b>{vend ? "Dispense" : total ? "Collect" : "Idle"}</b> —{" "}
        {total} / 3 credits · Change {change}
      </p>
      <svg viewBox="0 0 354 112" role="img" aria-label={"Clock diagram. Accepted credits "+(coins.join(", ")||"none")+". Dispense "+(vend?"high":"low")}>
        <g fontSize="14" fill="#382b45"><text x="4" y="25">Clock</text><text x="4" y="60">Input</text><text x="4" y="96">Vend</text></g>
        {[0,1,2].map(i=><g key={i} transform={"translate("+(92+i*84)+" 0)"} opacity={i<coins.length?1:.45}>
          <path fill="none" stroke="#75568d" strokeWidth="2" d="M0 31V10H42V31H84"/>
          <path d="M0 6V108" stroke="#9176a1" strokeDasharray="2 4"/>
          <text x="31" y="61" fill="currentColor">{coins[i]??"–"}</text>
          <path fill="none" stroke="#4b2c5a" strokeWidth="3" d={vend&&i===coins.length-1?"M0 102V81H84":"M0 102H84"}/>
        </g>)}
      </svg>
      <div className="lab-buttons"><button onClick={()=>{if(vend||coins.includes(2))set([]);play(!playing)}}>{playing?"Pause":coins.length&&!vend&&!coins.includes(2)?"Continue with 1s":"Play 1 + 1 + 1"}</button>
      <button disabled={playing} onClick={()=>set([2,2])}>Test 2 + 2</button></div>
      <ol>
        {coins.map((n, i) => (
          <li key={i}>
            Clock {i + 1} · Accepted {n} {n === 1 ? "credit" : "credits"}
            {vend && i === coins.length - 1 ? " → Dispense soda" : ""}
          </li>
        ))}
      </ol>
      <button className="share" onClick={()=>verify(tests.map(([label,input,balance,sale,returned])=>{
       const result=evaluate(input);
       return (result.total===balance&&result.vend===sale&&result.change===returned?"Pass · ":"Fail · ")+label;
      }))}>Run verification</button>
      <div role="status" className="verification">{report.length>0&&<><b>{report.filter(x=>x.startsWith("Pass")).length} of {tests.length} checks passed · educational model</b>
      <ul>{report.map(line=><li key={line}>{line}</li>)}</ul></>}</div>
    </div>
  );
}
