import Image from "next/image";
import {Tracks} from "./tracks";
import Link from "next/link";
import { name, github, degree, email, linkedin, education, projects, experience } from "../content";
import { Print } from "./print";

export const metadata = {
  title: "Recruiter overview",
  description: "Sondos Ahmed’s electronics, communications and embedded systems work, education and internships on one printable page.",
  openGraph: { url: "/overview/", title: "Sondos Ahmed · Recruiter overview" }, alternates: { canonical: "/overview/" }
};

export default function Overview() {
  return <article className="inside briefing">
    <div className="brief-actions"><Print /><a className="btn" download href="/Sondos-Ahmed-CV.pdf">Download CV</a></div>
    <small>Cairo, Egypt · Class of 2028</small>
    <h1>{name}</h1>
    <p>{degree} student · {education.school} · CGPA {education.cgpa}</p>
    <a href={"mailto:"+email}>{email}</a> · <a href={linkedin}>LinkedIn</a>
    {" · "}<a href={github}>GitHub</a>
    <Tracks work={projects.map(({title,slug,summary,tools})=>({title,slug,summary,tools}))}/>
    <h2>Internships</h2>
    {experience.map(([org,,description])=><p key={org}><b>{org}</b> · {description}</p>)}
    <h2>Semiconductor training</h2>
    <p>Siemens Digital Industries Software · MOSFETs: Physical Effects and Models and Explore Next-Generation Transistor Technologies (2026).</p>
    <div className="noprint"><Link className="overview-link" href="/projects">All projects →</Link>{" · "}<Link className="overview-link" href="/#credentials">Certificates →</Link></div>
    <div className="print-address"><Image src="/portfolio-qr.png" unoptimized width={72} height={72} alt="Portfolio QR code"/><a href="https://s-ondosahmed.github.io/">s-ondosahmed.github.io</a></div>
  </article>;
}
