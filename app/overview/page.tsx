import Link from "next/link";
import { name, degree, email, linkedin, education, projects, experience } from "../content";
import { Print } from "./print";

export const metadata = {
  title: "Recruiter overview",
  description: "Sondos Ahmed’s electronics, communications and embedded systems work, education and internships on one printable page.",
  alternates: { canonical: "/overview" }
};

export default function Overview() {
  return <article className="inside briefing">
    <div className="brief-actions"><Print /><a className="btn" download href="/Sondos-Ahmed-CV.pdf">Download CV</a></div>
    <small>Cairo, Egypt · Class of 2028</small>
    <h1>{name}</h1>
    <p>{degree} student · {education.school} · CGPA {education.cgpa}</p>
    <a href={"mailto:"+email}>{email}</a> · <a href={linkedin}>LinkedIn</a>
    <h2>Selected engineering work</h2>
    {["analog-ic","acoustic-modem","smart-home","udp-reliability"].map(slug=>{
      const p=projects.find(item=>item.slug===slug)!;
      return <section key={slug}><h3><Link href={"/projects/"+slug}>{p.title} ↗</Link></h3><p>{p.summary}</p></section>;
    })}
    <h2>Internships</h2>
    {experience.map(([org,,description])=><p key={org}><b>{org}</b> · {description}</p>)}
    <h2>Semiconductor training</h2>
    <p>Siemens Digital Industries Software · MOSFETs: Physical Effects and Models and Explore Next-Generation Transistor Technologies (2026).</p>
    <Link className="overview-link" href="/projects">All projects →</Link>{" · "}<Link className="overview-link" href="/#credentials">Certificates →</Link>
  </article>;
}
