export function bias(gate:number,drain:number){
 const overdrive=Math.round((gate-0.5)*100)/100;
 const region=overdrive<=0?"Cutoff":drain<overdrive?"Triode":"Saturation";
 return {region,overdrive};
}
export function amplifier(input:number,gain:number,limited:boolean){
 const out=Number((input*gain).toFixed(2));
 return {out,peak:limited?Math.min(out,2):out};
}
export const resolution=(bandMHz:number)=>150/bandMHz;
export const power=(sun:number,x:number)=>sun/100*x*(1-x**10);
export function controller(samples:number[]){
 return samples.reduce((on,t)=>t>=35||(on&&t>33),false);
}
export function evaluate(coins:number[]){
 let total=0;
 for(const input of coins){
   if(input===0)total=0;
   else if(total<3)total+=input;
 }
 return {total,vend:total>=3,change:Math.max(0,total-3)};
}
export function conflict(room:string,start:number,shared:boolean){
 if(start>=11)return "No conflict";
 return room==="A"?"Room conflict":shared?"Student conflict":"No conflict";
}
export function manchester(bits:string){
 return [...bits].map(bit=>bit==="1"?"10":"01").join(" ");
}
export function tracePacket(events:string[]){
 let deliveries=0,sends=0,confirmed=false;
 for(const e of events){
   if(confirmed)break;
   if(e==="ACK"){confirmed=deliveries>0;continue}
   sends++;
   if(e==="delivered")deliveries=1;
 }
 return [deliveries,sends,confirmed?"confirmed":"unconfirmed"].join(" / ");
}