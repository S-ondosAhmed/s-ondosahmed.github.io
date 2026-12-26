"use client";
import {useState} from "react";
import {trials} from "./catalog";

const levels=[
 ["L4","0.3","7 × 10⁻²","Highest error rate, close to the reference curve."],
 ["L3","2.9","3 × 10⁻²","Slightly above the theoretical curve."],
 ["L2","4.5","6 × 10⁻³","Below the theoretical curve."],
 ["L1","7.6","2.5 × 10⁻⁴","At the plotting floor. Zero observed errors cannot establish a zero error probability."]
];

function Pick({options,active,choose}:{options:string[];active:number;choose:(n:number)=>void}){
 return <div className="lab-buttons">{options.map((o,i)=><button key={o} aria-pressed={active===i} onClick={()=>choose(i)}>{o}</button>)}</div>
}
function Modem(){
 const [i,set]=useState(3);
 return <><h3>Read the Manchester plot</h3><p>Approximate coordinates read from the original figure. Each vertical decade represents a factor of ten.</p>
 <Pick options={levels.map(l=>l[0])} active={i} choose={set}/>
 <p role="status">{levels[i][0]} · {levels[i][3]}</p>
 <table><caption>Graph estimates, rounded</caption><thead><tr><th>Level</th><th>Eb/N₀ (dB)</th><th>Plotted BER</th></tr></thead>
 <tbody>{levels.map(([label,db,ber],n)=><tr key={label} data-focus={i===n}><th scope="row">{label}</th><td>{db}</td><td>{ber}</td></tr>)}</tbody></table></>
}
function Delivery(){
 const [i,set]=useState(2);
 const t=trials[i];
 return <><h3>What did retries cost?</h3><p>Choose a recorded loss setting. Each comparison covers 600 original messages.</p>
 <Pick options={trials.map(t=>t.loss+"% loss")} active={i} choose={set}/>
 <div key={i} className="bars">{[["UDP",t.received],["With retries",600],["Extra data sends",t.extra]].map(([label,count])=><div key={label}>{label} · {count}<span style={{width:Number(count)/6+"%"}}/></div>)}</div>
 <p role="status">{600-t.received} additional deliveries for {t.extra} retransmissions. {i===2?"At this setting the receiver also sent 600 acknowledgments. Mean first-delivery delay rose from 0.377 to 35.699 ms.":""}</p></>
}
function Heat(){
 const seq=[33,36,34.5,35.5,34.5,33];
 const [i,set]=useState(2);
 return <><h3>Control near a threshold</h3><p>Illustrative sequence · DHT11 → Arduino → UART → ESP32 → fan and window. Compare a single threshold with a proposed two-threshold control.</p>
 <label className="note-range">Sample<input type="range" min="0" max="5" value={i} onChange={e=>set(+e.target.value)}/><b>{i+1} / 6</b></label>
 <p role="status">{seq[i]} °C · Single threshold (above 35 °C) <b>{seq[i]>35?"on":"off"}</b> · Proposed control <b>{i>0&&i<5?"on":"off"}</b></p>
 <p>The alternative switches on at 36 °C and stays on until 34 °C or below. This reduces switching if the temperature fluctuates near 35 °C.</p>
 <details><summary>Other sensor paths</summary><p>Two gas readings and the PIR motion signal travel over the same serial link. The ESP32 handles alarms and remote monitoring through Blynk.</p></details></>
}
function Solar(){
 const [sun,set]=useState(80);
 const current=(x:number)=>sun/100*(1-x**10);
 return <><h3>How does light change power?</h3>
 <p>Normalized teaching curves with fixed open-circuit voltage. The shape is illustrative and independent of the panel dataset.</p>
 <svg viewBox="0 0 360 162" role="img" aria-label="Relative current and power versus normalized voltage"><path d="M20 10V140H340" stroke="currentColor" fill="none"/>
 {[false,true].map(power=><polyline key={String(power)} fill="none" stroke={power?"#8c4817":"#71468d"} strokeDasharray={power?"6 3":undefined} strokeWidth="3" points={Array.from({length:161},(_,i)=>[20+2*i,140-125*current(i/160)*(power?i/160:1)].join(",")).join(" ")}/>)}
 <text x="120" y="157" fontSize="12">Relative voltage →</text></svg>
 <p>Solid · current　Dashed · power</p>
 <label className="note-range">Irradiance<input type="range" min="10" max="100" value={sun} onChange={e=>set(+e.target.value)}/><b>{sun}%</b></label>
 <p role="status">Peak power ≈ {(sun/100*10/11*11**(-.1)).toFixed(2)} relative units · P = V × I</p></>
}
function Cases({fall}:{fall:boolean}){
 const [i,set]=useState(0);
 const rows=fall?[["Quick sit","A peak may occur without a sustained change in posture."],["Dropped device","An impact and rotation can occur even when the wearer is safe."],["Possible fall","An impact followed by a posture change warrants a check. The proposal routes a suspected event to a caregiver."]]:[["Same hall","Two exams compete for Hall A at 09:00."],["Different halls","Moving one exam to Hall B resolves the room conflict. A shared student may still have a clash."],["Separate slots","Moving one exam to 11:00 resolves both conflicts if the earlier exam ends before then."]];
 return <><h3>{fall?"What should trigger an alert?":"Check two exam assignments"}</h3>
 <p>{fall?"Illustrative scenarios · no clinical data.":"Worked example · independent of the C program."}</p>
 <Pick options={rows.map(r=>r[0])} active={i} choose={set}/>
 {fall&&<svg viewBox="0 0 360 92" role="img" aria-label="Illustrative motion peak followed by a posture trace"><path d="M0 32H105L115 8L127 44L140 32H360" stroke="#754299" fill="none" strokeWidth="3"/><path d={["M0 76H115L150 68L180 76H360","M0 76H115L145 52L170 65H360","M0 76H115L170 52H360"][i]} stroke="#824011" strokeDasharray="6 4" strokeWidth="3" fill="none"/></svg>}
 <p role="status">{rows[i][1]}</p></>
}
export function Lab({slug}:{slug:string}){
 const panel=slug==="acoustic-modem"?<Modem/>:slug==="udp-reliability"?<Delivery/>:slug==="smart-home"?<Heat/>:slug==="solar"?<Solar/>:["protecto","exam-scheduling"].includes(slug)?<Cases fall={slug==="protecto"}/>:null;
 return panel?<div className="experiment">{panel}</div>:null
}