import {projects,credentials} from "./content";
import {notes} from "./notes";

export const featured = ["analog-ic","audio-amplifier","soda-controller","radar"];
export const fieldwork = ["acoustic-modem","udp-reliability","smart-home","protecto"];
export const evidence:Record<string,{label:string,summary:string}> = {
 "acoustic-modem":{label:"MATLAB plot",summary:"I compared the measured bit error rate of a Manchester-coded signal with theory at four playback levels."},
 "udp-reliability":{label:"Loopback trials",summary:"At 15% configured packet loss, retries raised delivery from 515 to 600 messages at the cost of 104 extra sends."},
 "smart-home":{label:"Team schematic",summary:"I integrated gas, motion and climate sensors into a prototype that passes readings from an Arduino to an ESP32."}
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
