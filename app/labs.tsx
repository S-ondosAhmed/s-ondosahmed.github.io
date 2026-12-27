"use client";
import {useState} from "react";
import {controller,power,conflict,manchester} from "./models";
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
 return <><h3>Read the Manchester plot</h3><p>Example bits 1011 → half-bit levels {manchester("1011")}</p><p>Approximate coordinates read from the original figure. Each vertical decade represents a factor of ten.</p>
 <Pick options={levels.map(l=>l[0])} active={i} choose={set}/>
 <p role="status">{levels[i][0]} · {levels[i][3]}</p>
 <table><caption>Graph estimates, rounded</caption><thead><tr><th>Level</th><th>Eb/N₀ (dB)</th><th>Plotted BER</th></tr></thead>
 <tbody>{levels.map(([label,db,ber],n)=><tr key={label} data-focus={i===n}><th scope="row">{label}</th><td>{db}</td><td>{ber}</td></tr>)}</tbody></table></>
}
function Packet(){
 const [step,advance]=useState(0);
 const labels=["Send a packet","Retry packet","Return acknowledgment","Reset example"];
 return <div className="delivery-path" data-packet={step}>
 <h3>Follow one packet</h3>
 <p>Illustrative loss and retry sequence · step {step+1} of 4</p>
 <svg viewBox="0 0 340 144" role="img" aria-label="The sender retries a lost packet and the receiver returns an acknowledgment.">
 <g fontSize="15" fill="#49305e" textAnchor="middle"><text x="45" y="18">Sender</text><text x="292" y="18">Receiver</text></g>
 <path d="M45 24V140M292 24V140" stroke="#bda9cd" strokeDasharray="4 5"/>
 {["Lost","Retry","ACK"].map((name,i)=><g key={name} opacity={step>i?1:0} transform={"translate(0 "+(52+i*38)+")"}>
 <path className={step===i+1?"live-trace":""} d={["M45 0H167","M45 0H292","M292 0H45"][i]} pathLength="1" fill="none" stroke={i===0?"#9d3c20":"#654185"} strokeWidth="3"/>
 <path stroke="#43344f" strokeWidth="2.5" fill="none" d={["M163 -5l10 10m0 -10l-10 10","M283 -6l9 6-9 6","M54 -6l-9 6 9 6"][i]}/>
 <text x="90" y="-7" fontSize="13" fill="#412f50">{name}</text></g>)}</svg>
 <div role="status">{["Ready to send.","The first send was lost. The sender waits until timeout.","The retry arrives. The receiver can now acknowledge it.","The acknowledgment arrives. The sender stops retrying."][step]}</div>
 <button onClick={()=>advance((step+1)%4)}>{labels[step]}</button></div>
}
function Delivery(){
 const [i,set]=useState(2);
 const t=trials[i];
 return <><h3>What did retries cost?</h3><p>Choose a recorded loss setting. Each comparison covers 600 original messages.</p>
 <Pick options={trials.map(t=>t.loss+"% loss")} active={i} choose={set}/>
 <div key={i} className="bars">{[["UDP",t.received],["With retries",600],["Extra data sends",t.extra]].map(([label,count])=><div key={label}>{label} · {count}<span style={{width:Number(count)/6+"%"}}/></div>)}</div>
 <p role="status">{600-t.received} additional deliveries for {t.extra} retransmissions. {i===2?"At this setting the receiver also sent 600 acknowledgments. Mean first-delivery delay rose from 0.377 to 35.699 ms.":""}</p><Packet/></>
}
function Heat(){
 const seq=[34,35,34,35,33];
 const [i,set]=useState(2);
 return <><h3>Control near a threshold</h3><p>Illustrative sequence · DHT11 → Arduino → UART → ESP32 → fan and window. Compare a single threshold with a proposed two-threshold control.</p>
 <label className="note-range">Sample<input type="range" min="0" max="4" value={i} onChange={e=>set(+e.target.value)}/><b>{i+1} / 5</b></label>
 <p role="status">{seq[i]} °C · Single threshold (at 35 °C) <b>{seq[i]>=35?"on":"off"}</b> · Proposed control <b>{controller(seq.slice(0,i+1))?"on":"off"}</b></p>
 <p>The alternative switches on at 35 °C and stays on until 33 °C or below. This reduces switching if the temperature fluctuates near 35 °C.</p>
 <details><summary>Other sensor paths</summary><p>Two gas readings and the PIR motion signal travel over the same serial link. The ESP32 handles alarms and remote monitoring through Blynk.</p></details></>
}
function Solar(){
 const [sun,set]=useState(80);
 const current=(x:number)=>sun/100*(1-x**10);
 function light(e:React.PointerEvent<SVGSVGElement>){
   const matrix=e.currentTarget.getScreenCTM();
   if(!matrix)return;
   const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
   set(Math.min(100,Math.max(10,Math.round((140-point.y)/1.25))));
 }
 return <><h3>How does light change power?</h3>
 <p>Normalized teaching curves with fixed open-circuit voltage. The shape is illustrative and independent of the panel dataset.</p>
 <svg className="sun-axis" onPointerDown={e=>{if(e.button===0){e.currentTarget.setPointerCapture(e.pointerId);light(e)}}}
 onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))light(e)}} viewBox="0 0 360 162" role="img" aria-label="Relative current and power versus normalized voltage"><path d="M20 10V140H340" stroke="currentColor" fill="none"/>
 {[false,true].map(power=><polyline key={String(power)} fill="none" stroke={power?"#8c4817":"#71468d"} strokeDasharray={power?"6 3":undefined} strokeWidth="3" points={Array.from({length:161},(_,i)=>[20+2*i,140-125*current(i/160)*(power?i/160:1)].join(",")).join(" ")}/>)}
 <text x="120" y="157" fontSize="12">Relative voltage →</text></svg>
 <p>Solid · current　Dashed · power. Tap higher on the chart to increase irradiance.</p>
 <label className="note-range">Irradiance<input type="range" min="10" max="100" value={sun} onChange={e=>set(+e.target.value)}/><b>{sun}%</b></label>
 <p role="status">Peak power ≈ {(power(sun,11**(-.1))).toFixed(2)} relative units · P = V × I</p></>
}
function Cases({fall}:{fall:boolean}){
 const [i,set]=useState(0);
 const rows=fall?[["Quick sit","A peak may occur without a sustained change in posture."],["Dropped device","An impact and rotation can occur even when the wearer is safe."],["Possible fall","An impact followed by a posture change warrants a check. The proposal routes a suspected event to a caregiver."]]:[["Same hall","Two exams compete for Hall A at 09:00."],["Different halls","Moving one exam to Hall B resolves the room conflict. A shared student may still have a clash."],["Separate slots","Moving one exam to 11:00 resolves both conflicts if the earlier exam ends before then."]];
 return <><h3>{fall?"What should trigger an alert?":"Check two exam assignments"}</h3>
 <p>{fall?"Illustrative scenarios · no clinical data.":"Worked example · independent of the C program."}</p>
 <Pick options={rows.map(r=>r[0])} active={i} choose={set}/>
 {fall&&<svg viewBox="0 0 360 92" role="img" aria-label="Illustrative motion peak followed by a posture trace"><path d="M0 32H105L115 8L127 44L140 32H360" stroke="#754299" fill="none" strokeWidth="3"/><path d={["M0 76H115L150 68L180 76H360","M0 76H115L145 52L170 65H360","M0 76H115L170 52H360"][i]} stroke="#824011" strokeDasharray="6 4" strokeWidth="3" fill="none"/></svg>}
 <p role="status">{!fall&&<b>{conflict(i===0?"A":"B",i===2?11:9,true)} · </b>}{rows[i][1]}</p></>
}
export function Lab({slug}:{slug:string}){
 const panel=slug==="acoustic-modem"?<Modem/>:slug==="udp-reliability"?<Delivery/>:slug==="smart-home"?<Heat/>:slug==="solar"?<Solar/>:["protecto","exam-scheduling"].includes(slug)?<Cases fall={slug==="protecto"}/>:null;
 return panel?<div className="experiment">{panel}</div>:null
}