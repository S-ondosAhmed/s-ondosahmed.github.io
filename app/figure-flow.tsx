// Short highlights follow the existing vector artwork in its native 560 × 200 coordinates.
type Mark = [path: string, delay: number, mode?: "flash"];
const marks: Record<string,Mark[]> = {
 "analog-ic":[0,1,2].flatMap((i):Mark[]=>[
  ["M60 "+(58+42*i)+"h66l24 "+(24-24*i)+"h14",i*135],
  ["M396 "+(82+i*18)+"h14l24 "+(24*i-24)+"h66",680+i*135]
 ]),
 "audio-amplifier":[["M48 105H161",0],["M460 86q18 20 0 40",500,"flash"],["M475 73q29 33 0 66",730,"flash"],["M490 60q40 46 0 92",960,"flash"]],
 "soda-controller":[["M116 90H232",0],["M320 90H436",590],["M480 134V160H72V134",1180]],
 radar:[["M228 109q44 15 88 0",0,"flash"],["M212 124q61 15 122 0",260,"flash"],["M196 139q78 15 156 0",520,"flash"],["M175 170H371",800,"flash"]],
 "acoustic-modem":[["M60 73H115V145H225V73H335V145H390V73H445V145H500",0]],
 "smart-home":[["M160 97H227",0],["M339 97H406",550],["M455 49a48 48 0 1 1-0.1 0",1040]],
 "udp-reliability":[["M85 85H223",0],["M337 85H475",480],["M475 125H337",1000],["M223 125H85",1480]],
 protecto:[["M130 103H175L190 90L202 113L218 42L235 137L248 103H288",0],["M302 103H366",700],["M427 77H479M427 90H456",1250,"flash"]],
 solar:[0,1,2,3].map((i)=>["M"+(163-i*2)+" "+(43+i*12)+"l"+(44-i*4)+" 8",i*180]),
 quantum:[["M280 100L227 45",0],["M232 45a5 5 0 1 1-10 0a5 5 0 1 1 10 0",600,"flash"]],
 "exam-scheduling":[["M165 52H237V100H317",0],["M165 148H237V100H317",370],["M358 91l6 6 13-16",1090,"flash"]],
 aleef:[["M225 100H150",0],["M108 79v42m-21-21h42",570,"flash"],["M335 100H410",900],["M430 87h44v35h-44Z",1460,"flash"]]
};
export function FigureFlow({slug}:{slug:string}){
 const length=slug==="acoustic-modem"?1900:840+Math.max(0,...(marks[slug]??[]).map(mark=>mark[1]));
 return <svg data-length={length} aria-hidden="true" className="figure-flow" viewBox="0 0 560 200" fill="none" strokeLinecap="round" strokeLinejoin="round">
  {marks[slug]?.map(([d,delay,mode],i)=>
    <path key={i} d={d} pathLength="1" style={{animationDelay:"calc("+delay+"ms - var(--scrub,0ms))"}} data-mode={mode} />
  )}
 </svg>
}