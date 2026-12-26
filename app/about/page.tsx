import Link from "next/link";
import {Device} from "./device";
import {ArrowUpRight, ArrowRight, MapPin, Download, AudioLines, Cpu, Radio} from "lucide-react";
import { education } from "../content";
export const metadata = {
  title: "About",
  description:
    "Sondos Ahmed Abdullah Ali studies electronics and communication engineering in Cairo, with a focus on analog IC design and signal processing.",
  openGraph: { url: "/about/", title: "Sondos Ahmed · About" }, alternates: { canonical: "/about/" },
};

const interests=[
 {Icon:Cpu,title:"Analog circuits",story:"I start by checking where each transistor is biased. In my CMOS amplifier, I compared hand calculations with Cadence Virtuoso simulations to see when the small-signal model held.",link:"analog-ic",label:"Explore the amplifier"},
 {Icon:AudioLines,title:"Signal processing",story:"I like seeing what survives a noisy channel. For an acoustic modem, I estimated signal quality and compared bit errors across four recordings with a theoretical curve.",link:"acoustic-modem",label:"Read the BER plot"},
 {Icon:Radio,title:"Assistive technology",story:"As team lead for Protecto at NAID, I helped plan how a wearable could distinguish falls from everyday movement and alert a caregiver. We tested the concept in simulation.",link:"protecto",label:"See the proposal"}
];
export default function About(){
 return <article className="bio">
 <div className="bio-lead">
 <div><div className="kicker">About me <span/><MapPin/>Cairo, Egypt</div>
 <h1>I’m Sondos <em>Ahmed.</em></h1>
 <p className="intro-line">I study electronics and communication engineering at {education.school}.</p>
 <p>When I look at an amplifier, I start with a transistor. How does a change in gate voltage affect the signal we hear? I follow questions like that from circuit theory to simulation and hands-on experiments.</p>
 <div className="bio-links"><Link className="btn solid" href="/projects">Explore my work <ArrowRight/></Link><a href="/Sondos-Ahmed-CV.pdf" download><Download/> Download CV</a></div>
 </div>
 <Device/>
 </div>
 <section className="bio-work"><h2>Engineering interests</h2>
 <div>{interests.map(({Icon,title,story,label,link})=><article key={link}>
 <Icon aria-hidden="true"/><h3>{title}</h3><p>{story}</p>
 <Link href={"/projects/"+link}>{label} <ArrowUpRight/></Link></article>)}</div></section>
 <section className="bio-path"><div><small>Education &amp; experience</small><h2>Beyond the classroom</h2>
 <p>At Nilesat, I spent 120 hours studying how a signal travels from a ground station through a satellite and back to a receiver. I also explored how radar echoes carry information in my <Link href="/projects/radar">MATLAB radar simulation</Link>.</p></div>
 <dl><dt>University</dt><dd>{education.school}</dd><dt>Degree period</dt><dd>{education.period}</dd><dt>CGPA</dt><dd>{education.cgpa}</dd><dt>Languages</dt><dd>English · B1+　French · A2</dd></dl></section>
 <Link className="next-spread" href="/overview">Recruiter overview <ArrowRight/></Link>
 </article>
}