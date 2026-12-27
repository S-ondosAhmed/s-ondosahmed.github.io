import type { ReactNode } from "react";

type Stage=[name:string,explanation:string,visual:ReactNode];
type Plate=[ink:string,tint:string,heading:string,stages:Stage[]];

function label(x:number,y:number,s:string){return <text x={x} y={y}>{s}</text>}
function line(d:string){return <path className="trace-line" pathLength="1" d={d}/>}
function node(x:number,y:number,r:number,s:string){return <><circle className="shade" cx={x} cy={y} r={r}/>{label(x,y+5,s)}</>}
function block(x:number,y:number,w:number,h:number,s:string){return <><rect className="shade" x={x} y={y} width={w} height={h} rx="6"/>{label(x+w/2,y+h/2+5,s)}</>}
function wave(x:number,y:number,width:number,height:number,cycles:number,shape="sine"){
 const points=Array.from({length:145},(_,i)=>{
  const t=i/144,phase=shape==="chirp"?2*t+7*t*t:cycles*t;
  const a=shape==="echo"?Math.sin(Math.PI*t)**6:1;
  return (x+t*width).toFixed(1)+","+(y-height*a*Math.sin(2*Math.PI*phase)).toFixed(1);
 });
 return <polyline className="trace-line" pathLength="1" points={points.join(" ")}/>
}
export const plates:Record<string,Plate>={
 "analog-ic":["#653887","#f2ecfa","Differential signal path",[
 ["Inputs","The two input gates sense opposite voltage changes. The differential pair steers current between its branches.",<>
 {wave(25,85,104,14,2)}{wave(25,171,104,-14,2)}{label(76,54,"Vin+")}{label(76,213,"Vin−")}<path d="M129 85H175M129 171H175"/></>],
 ["Conversion","Near the bias point, transconductance converts a small differential voltage into current.",<>
 <path className="shade" d="M175 39V217L308 128Z"/>{label(190,91,"+")}{label(190,177,"−")}{label(226,132,"gm")}<path d="M232 77V37M232 179V219"/>{label(232,26,"VDD")}{label(232,239,"Bias")}</>],
 ["Output","A mirror combines the branch currents at a single output node. The load determines the voltage swing.",<>
 {line("M308 128H415m-10 -7 10 7-10 7")}<circle cx="358" cy="128" r="4" fill="currentColor"/>{label(359,99,"Iout")}{wave(308,174,105,22,2)}</>]
 ]],
 "audio-amplifier":["#884112","#fbefdf","Voltage gain and speaker drive",[
 ["Voice","The input carries a small alternating voltage. A coupling capacitor isolates the source from the stage bias.",<>
 {wave(18,128,84,10,3)}{label(61,99,"Vin")}<path d="M102 128H121m0 -12v24m6 -24v24m0 -12h15"/></>],
 ["CE stage","The common-emitter stage adds voltage gain and inverts the signal.",<>
 {block(142,85,80,86,"CE")}{line("M222 128H253")}{wave(132,51,100,-22,3)}{label(182,199,"Voltage")}</>],
 ["Buffer","A common-collector stage supplies the current a low-impedance speaker needs.",<>
 {block(253,85,76,86,"CC")}{label(291,199,"Current")}{line("M329 128H355")}<path className="shade" d="M355 112H370L391 90V166L370 144H355Z"/><path d="M400 109q17 19 0 38M409 100q27 28 0 56"/><path d="M143 171V222H328V171"/>{label(237,243,"12 V supply")}</>]
 ]],
 "soda-controller":["#30537b","#eaf1fb","Credit transitions per clock",[
 ["Wait","Each coin in this example is accepted on a clock edge. Reset returns the balance to zero.",<>
 {node(61,112,34,"Idle")}{line("M95 112H163l-9 -6m9 6-9 6")}{label(128,96,"coin")}</>],
 ["Collect","Below three credits the controller keeps the balance and waits for another coin.",<>
 {node(207,112,43,"Collect")}<path d="M189 73C142 13 272 13 225 73l-1 -11m1 11 10-5"/>{label(207,23,"< 3")}{line("M250 112H321l-9 -6m9 6-9 6")}{label(286,97,"≥ 3")}</>],
 ["Vend","Dispense once when the price is reached. Return excess credit and ignore further payment until reset.",<>
 {node(365,112,43,"Vend")}<path d="M365 155V181H61V146l-6 9m6 -9 6 9"/>{label(210,174,"reset")}{line("M30 230H65V210H100V230H135V210H170V230H205V210H240V230H275V210H310V230H345V210H380V230H412")}</>]
 ]],
 radar:["#235376","#e7f2fa","Chirp to compressed echo",[
 ["Transmit","A chirp sweeps across a band of frequencies during transmission.",<>{label(59,42,"Chirp")}{wave(121,38,280,21,0,"chirp")}</>],
 ["Return","Two scatterers produce delayed echoes. The delay difference encodes their separation along the line of sight.",<>
 {label(59,114,"Echoes")}<path className="axis" d="M118 78V214H415M211 92V214M333 92V214"/>{wave(137,110,148,24,8,"echo")}{wave(262,110,142,18,8,"echo")}</>],
 ["Match","A matched filter concentrates energy near each delay. More bandwidth narrows the main lobe.",<>
 {label(59,193,"Matched")}{line("M118 208H174Q183 186 192 208Q199 208 211 145Q223 208 230 208Q239 186 248 208H296Q305 194 314 208Q321 208 333 162Q345 208 352 208Q361 194 370 208H415")}{label(267,240,"Delay →")}</>]
 ]],
 "acoustic-modem":["#25595e","#e5f4f3","Manchester line coding",[
 ["Bits","Read from left to right. Each interval represents one bit of the original message.",<>{[1,0,1,1].map((n,i)=><g key={i}>{block(39+92*i,22,86,35,String(n))}</g>)}</>],
 ["Encode","One transitions from high to low at mid-bit. Zero transitions from low to high.",<>
 {[36,128,220,312,404].map(x=><path key={x} className="axis" d={"M"+x+" 64v94"}/>)}{line("M36 80H82V137H174V80H266V137H312V80H358V137H404")}{label(220,175,"Mid-bit transition")}</>],
 ["Playback","The audio channel adds noise. Align the recovered sequence with the source before counting bit errors.",<>
 {wave(35,210,370,14,9)}<path className="axis" d="M35 210H405"/></>]
 ]],
 "smart-home":["#355835","#edf4e6","Sensor and control network",[
 ["Sense","The Arduino samples two gas sensors, motion, temperature and humidity.",<>{["Gas × 2","PIR","DHT11"].map((s,i)=><g key={s}>{block(13,43+i*63,83,39,s)}<path d={"M96 "+(62+i*63)+"H113V70H135"}/></g>)}</>],
 ["Transfer","Five values travel over a serial connection to the ESP32 at roughly two-second intervals.",<>
 {block(135,37,136,66,"Arduino")}{line("M203 103V153l-6 -9m6 9 6 -9")}{label(237,133,"UART")}{block(135,153,136,66,"ESP32")}</>],
 ["Actuate","The ESP32 operates ventilation and alarms and sends readings to Blynk.",<>{["Blynk","Alarm","Fan","Window"].map((s,i)=><g key={s}>{block(329,21+i*58,97,38,s)}<path d={"M271 186H300V"+(40+i*58)+"H329"}/></g>)}</>]
 ]],
 "udp-reliability":["#334e89","#eaf0ff","Delivery with acknowledgments",[
 ["Loss","The original datagram is lost. The sender waits for an acknowledgment.",<>{label(67,29,"Sender")}{label(369,29,"Receiver")}<path className="axis" d="M67 40V236M369 40V236"/>{line("M67 57L216 90")}<path d="M210 84l12 12m0 -12-12 12"/>{label(162,60,"Lost")}</>],
 ["Retry","The sender retransmits after a timeout. The experiment allowed up to three retries.",<>{line("M67 110L369 163l-9 -8m9 8-11 3")}{label(232,122,"Retry")}</>],
 ["Confirm","The acknowledgment ends retransmission. Recovery adds traffic and can delay delivery.",<>{line("M369 173L67 226l8 -8m-8 8 11 3")}{label(218,225,"ACK")}</>]
 ]],

 protecto:["#883955","#fbeaf0","Wearable alert proposal",[
 ["Impact","An acceleration peak flags a candidate event. Everyday movement can produce a similar peak.",<>
 {label(85,40,"Motion")}{block(20,60,128,128,"")}{line("M26 128h20l7 -12 12 24 10 -63 12 92 9 -41h44")}</>],
 ["Posture","A change in orientation supplies additional context. The decision rule is a proposed design.",<>
 {label(224,40,"Posture")}{node(224,124,48,"")}<path d="M204 144V91m-6 8 6-8 6 8M204 144h49l-7 -6m7 6-7 6"/><path strokeDasharray="4 4" d="M204 103Q242 103 242 144"/>{line("M148 124H176M272 124H309")}</>],
 ["Alert","The proposal uses GSM to notify caregivers. Field performance and message delivery still require testing.",<>
 {label(362,40,"Alert")}{block(310,68,105,112,"")}<path d="M328 103H397V145H328ZM328 103l34 26 35 -26"/>{label(216,226,"Concept · no clinical measurements")}</>]
 ]],
 solar:["#784820","#fcf1da","Panel operating point",[
 ["Light","Irradiance changes how much current a solar panel can supply.",<>
 <circle cx="79" cy="55" r="19" className="shade"/>{Array.from({length:12},(_,i)=><path key={i} d="M79 21V30" transform={"rotate("+30*i+" 79 55)"}/>)}<path className="shade" d="M49 106H155L124 185H18Z"/><path d="M83 106L52 185M119 106L88 185M39 132H145M29 159H134"/>{label(80,216,"PV module")}</>],
 ["Current","Current falls toward zero as terminal voltage approaches the open-circuit value.",<>
 <path className="axis" d="M190 37V194H417"/>{line("M190 61C345 61 394 59 404 194")}{label(234,48,"Current")}</>],
 ["Power","Multiply voltage by current to find power. Its peak lies between short circuit and open circuit.",<>
 <path strokeDasharray="6 4" d="M190 194Q300 88 347 88Q391 88 404 194"/><circle cx="347" cy="88" r="5" fill="currentColor"/>{label(305,145,"Power")}{label(306,218,"Voltage →")}</>]
 ]],
 quantum:["#48428d","#eeedff","Single-qubit representation",[
 ["Basis","The north and south poles represent the two computational basis states.",<>
 <circle className="shade" cx="220" cy="128" r="92"/><ellipse cx="220" cy="128" rx="92" ry="29"/><path d="M220 29V225M96 128H344M148 176L292 80"/>{label(220,22,"|0⟩")}{label(220,246,"|1⟩")}</>],
 ["State","A pure state is a point on the surface. Its direction encodes the relative amplitude and phase.",<>
 {line("M220 128L282 60l-3 13m3 -13-13 4")}<circle cx="282" cy="60" r="5" fill="currentColor"/>{label(315,55,"|ψ⟩")}</>],
 ["Gate","A single-qubit gate can rotate the state vector. The dashed arc illustrates one possible rotation.",<>
 <path d="M282 60Q200 48 145 75L155 62M145 75l16 3" strokeDasharray="5 4"/>{label(76,79,"Rotate")}</>]
 ]],
 "exam-scheduling":["#635135","#f5f1e6","Scheduling conflict",[
 ["Assign","Place two example exams in the same hall and time slot. Both require the same room.",<>
 {label(98,35,"Course")}{block(28,65,112,50,"Exam A")}{block(28,147,112,50,"Exam B")}</>],
 ["Check","A second hall removes the room conflict. A student taking both exams still needs separate time slots.",<>
 <path className="axis" d="M177 56H410V212H177ZM177 134H410M293 56V212"/>{label(235,36,"09:00")}{label(351,36,"11:00")}{node(235,94,24,"A")}{line("M140 90H206")}<path d="M140 172L208 106" strokeDasharray="4 4"/></>],
 ["Resolve","A later slot can accommodate both exams if the first exam has finished and the hall is available.",<>
 {node(351,172,24,"B")}{line("M140 172H327l-10 -6m10 6-10 6")}{label(291,236,"Separate slots")}</>]
 ]],
 aleef:["#813d2b","#fceee7","Pet care service journey",[
 ["Need","A pet owner chooses a service, such as veterinary care, grooming or supplies.",<>
 {node(59,127,42,"")}<path className="shade" d="M40 146Q60 100 78 146Q76 155 61 150Q40 157 40 146Z"/>{[39,52,66,79].map((x,i)=><ellipse key={x} cx={x} cy={i===0||i===3?122:109} rx="5" ry="7"/>)}{label(59,198,"Owner")}</>],
 ["Compare","The owner compares providers. Keeping availability and service information accurate requires ongoing work.",<>
 {["Veterinary","Grooming","Supplies"].map((s,i)=><g key={s}>{block(153,32+i*74,128,42,s)}<path d={"M101 127H126V"+(53+i*74)+"H153M281 "+(53+i*74)+"H310V127H334"}/></g>)}</>],
 ["Connect","The owner contacts a provider. The business plan considers whether repeat use can support the service.",<>
 {block(334,83,83,88,"")}{line("M349 106h53v32h-22l-14 12v-12h-17Z")}{label(375,198,"Contact")}</>]
 ]]
};
