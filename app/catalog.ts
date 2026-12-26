import {projects,credentials} from "./content";
import {notes} from "./notes";

export const featured = ["analog-ic","audio-amplifier","soda-controller","radar"];
export const fieldwork = ["acoustic-modem","udp-reliability","smart-home","protecto"];
export const evidence:Record<string,{label:string,summary:string}> = {
 "acoustic-modem":{label:"MATLAB plot",summary:"Manchester bit errors across four recordings"},
 "udp-reliability":{label:"Loopback trials",summary:"515 → 600 deliveries with retries at 15% configured loss"},
 "smart-home":{label:"Team schematic",summary:"How two controllers share sensors and actuators"}
};
export const trials = [
 {loss:0,received:600,extra:0},
 {loss:5,received:575,extra:39},
 {loss:15,received:515,extra:104}
];
export function project(slug:string){
 const p=projects.find(x=>x.slug===slug);
 if(!p) throw Error("Missing project "+slug);
 return p;
}
if(new Set(projects.map(p=>p.slug)).size!==projects.length)throw Error("Duplicate project");
for(const p of projects){
 if(!notes[p.slug]||!p.role||!p.result)throw Error("Incomplete project "+p.slug);
 p.related.forEach(project);
}
Object.keys(evidence).forEach(project);
if(new Set(credentials.map(c=>c.id)).size!==credentials.length)throw Error("Duplicate credential id");
