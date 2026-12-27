"use client";
import {useState} from "react";
import {amplifier,bias,conflict,controller,evaluate,manchester,power,resolution,tracePacket} from "./models";
type Check=[input:string,expected:string,run:()=>string];
const checks:Record<string,Check[]>={
 "analog-ic":[
 ["Gate at threshold · VGS 0.50 V, VDS 1 V","Cutoff",()=>bias(.5,1).region],
 ["Just below the boundary · VGS 1.2 V, VDS 0.65 V","Triode",()=>bias(1.2,.65).region],
 ["At the boundary · VGS 1.2 V, VDS 0.70 V","Saturation",()=>bias(1.2,.7).region],
 ["Above the boundary · VGS 1.2 V, VDS 1 V","Saturation",()=>bias(1.2,1).region]],
 "audio-amplifier":([ [.5,3,true,"1.5 V · linear"],[.5,4,true,"2 V · linear"],[1,5,true,"2 V · clipped"],[1,5,false,"5 V · linear"]] as const).map(([v,g,limit,expected])=>[
 v+" V × "+g+(limit?" · ±2 V limit":" · no limit"),expected,()=>{const {out,peak}=amplifier(v,g,limit);return peak+" V · "+(peak<out?"clipped":"linear")}]),
 "soda-controller":([[1,2],[2,2],[2,0,1],[1,2,2],[2,2,0]]).map((coins,i)=>[
 coins.map(x=>x||"reset").join(" → "),["Vend · 0 change","Vend · 1 change","Collect · 1 credit","Vend · 0 change","Idle"][i],()=>{const x=evaluate(coins);return x.vend?"Vend · "+x.change+" change":x.total?"Collect · "+x.total+" credit":"Idle"}]),
 radar:[5,25,50].map((b,i)=>[b+" MHz bandwidth · nominal resolution",["30 m","6 m","3 m"][i],()=>resolution(b)+" m"]),
 "acoustic-modem":["0","1","11","10","1011"].map((bits,i)=>["Manchester encoding · "+bits,["01","10","10 10","10 01","10 01 10 10"][i],()=>manchester(bits)]),
 "smart-home":[[34],[35],[35,34],[35,34,33],[36,32,34]].map((t,i)=>["Proposed hysteresis · "+t.join(" → ")+" °C",["Off","On","On","Off","Off"][i],()=>controller(t)?"On":"Off"]),
 "udp-reliability":[
 ["Lost packet, retry, ACK","1 / 2 / confirmed",()=>tracePacket(["lost","delivered","ACK"])],
 ["Lost ACK, duplicate delivery, ACK","1 / 2 / confirmed",()=>tracePacket(["delivered","delivered","ACK"])],
 ["Original and three retries lost","0 / 4 / unconfirmed",()=>tracePacket(Array(4).fill("lost"))],
 ["Send requested after confirmation","1 / 1 / confirmed",()=>tracePacket(["delivered","ACK","delivered"])]],
 solar:[[100,0],[100,1],[100,.5],[50,.5]].map(([sun,v],i)=>[sun+"% irradiance · relative voltage "+v,["0.000","0.000","0.500","0.250"][i],()=>power(sun,v).toFixed(3)]),
 "exam-scheduling":[
 ["Same hall, same time","Room conflict",()=>conflict("A",9,true)],
 ["Different halls, same student","Student conflict",()=>conflict("B",9,true)],
 ["Different halls, separate cohorts","No conflict",()=>conflict("B",9,false)],
 ["Same hall freed at 11:00","No conflict",()=>conflict("A",11,true)]],
};
const prompts:Record<string,string[][]>={
 protecto:[["A dropped wearable","Check for device removal before treating a change in posture as a fall."],["A fast sit","Compare orientation before and after impact to investigate false alerts."],["An unreachable caregiver","A successful sensor trigger does not establish that anyone received the message."]],
 aleef:[["A provider changes hours","Can the owner check when the listing was last updated?"],["A service is unavailable","Can the owner return to alternatives without losing the selected service?"],["First-time booking","Can a new visitor distinguish a contact request from a confirmed appointment?"]],
 quantum:[["Basis states","Check that the two computational basis states appear at opposite poles."],["Normalization","Check that the squared magnitudes of the two amplitudes sum to one."],["Identity operation","The state direction should remain unchanged after the identity operation."]]
};
export function Scenarios({slug}:{slug:string}){
 const [actual,report]=useState<string[]>([]);
 const tests=checks[slug];
 return <section id="verify" className="scenario-report">
 <div><small>{tests?"Model checks":"Review questions"}</small><h2>{tests?"Verify the example":"Consider the edge cases"}</h2>
 <p>{tests?"Run the illustrated model against predefined cases. These checks apply only to the browser example.":"Open each scenario to see what to check. These are review prompts, not completed tests."}</p>
 {slug==="udp-reliability"&&<p>Read the output as unique deliveries / sends / confirmation. The example assumes duplicate suppression.</p>}</div>
 {tests?<div>
 <button type="button" className="btn solid" onClick={()=>report(tests.map(t=>t[2]()))}>{actual.length?"Run again":"Run "+tests.length+" checks"}</button>
 <div role="status">{actual.length>0&&actual.filter((v,i)=>v===tests[i][1]).length+" of "+tests.length+" passed"}</div>
 {tests.map(([input,expected],i)=><div key={input} className="test-case"><b>{input}</b><span>Expected · {expected}</span>{actual.length>0&&<strong>{actual[i]===expected?"Pass":"Fail"} · {actual[i]}</strong>}</div>)}
 </div>:<div>{prompts[slug].map(([title,copy])=><details key={title}><summary>{title}</summary><p>{copy}</p></details>)}</div>}
 </section>
}