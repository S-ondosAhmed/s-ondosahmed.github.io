import Image from "next/image";
import {Tracks} from "./tracks";
import {Download,ArrowUpRight,Mail,MapPin,GraduationCap} from "lucide-react";
import { name, github, degree, email, linkedin, education, projects } from "../content";
import { Print } from "./print";

export const metadata = {
  title: "Recruiter overview",
  description: "Sondos Ahmed’s electronics, communications and embedded systems work, education and internships on one printable page.",
  openGraph: { url: "/overview/", title: "Sondos Ahmed · Recruiter overview" }, alternates: { canonical: "/overview/" }
};


function Wave(){
 return <svg className="engraving" viewBox="0 0 540 286" aria-hidden="true" fill="none">
  {Array.from({length:37},(_,i)=><path key={i} style={{animationDelay:i*26+"ms"}} stroke={i%12===0?"#97531e":"#765098"} opacity={i%12===0?.82:.55} strokeWidth={i%12===0?1.65:1} d={"M0 "+(143+i/3)+" C110 148 130 "+(54+i*5)+" 207 "+(100+i*3)+" S325 "+(320-i*8)+" 405 "+(130-i*2.5)+" S516 "+(10+i*7)+" 590 "+(124+i*3)}/>)}
 </svg>
}
export default function Overview(){
 return <article className="briefing dossier">
 <div className="brief-banner">
 <Wave/>
 <div className="brief-name"><div className="kicker">Recruiter overview</div>
 <h1>{name}</h1>
 <p>{degree} student</p>
 <div className="brief-meta"><span><MapPin/>Cairo, Egypt</span><span><GraduationCap/>{education.school} · 2028</span><span>CGPA {education.cgpa}</span></div>
 <div className="brief-actions"><a className="btn solid" href="/Sondos-Ahmed-CV.pdf" download><Download/> Download CV</a><Print/></div></div>
 </div>
 <div className="brief-contacts"><a href={"mailto:"+email}><Mail/>{email}</a><a href={linkedin}>LinkedIn <ArrowUpRight/></a><a href={github}>GitHub <ArrowUpRight/></a></div>
 <Tracks work={projects.map(({title,slug,summary,tools})=>({title,slug,summary,tools}))}/>
 <div className="print-address"><Image src="/portfolio-qr.png" unoptimized width={72} height={72} alt="Portfolio QR code"/><a href="https://s-ondosahmed.github.io/">s-ondosahmed.github.io</a></div>
 </article>;
}