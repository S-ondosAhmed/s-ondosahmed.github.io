import { featured, evidence, project } from "./catalog";
import { Art } from "./art";
import "./practice.css";
import { Chip } from "./chip";
import { Gallery } from "./gallery";
import Link from "next/link";
import { ArrowRight, Download, Mail, MapPin, Cpu, AudioLines, Layers, FileText, SatelliteDish, Activity, ArrowUpRight, BadgeCheck, ChevronDown } from "lucide-react";
import {
  email,
  github,
  linkedin,
  education,
  degree,
  projects,
  interests,
  experience,
  name,
} from "./content";
import { Card } from "./cards";
import { Amplifier } from "./interactive";
import { base } from "./url";
export const metadata = { openGraph: { url: "/", title: "Sondos Ahmed · Electronics & Communication Engineering" }, alternates: { canonical: "/" } };
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name,
            url: base,
            email,
            sameAs: [linkedin, github],
            affiliation: {
              "@type": "CollegeOrUniversity",
              name: education.school,
            },
            jobTitle: degree + " Student",
          }),
        }}
      />
      <div className="hero intro">
        <div className="identity">
          <small><span aria-hidden="true"/>Electronics &amp; Communication Engineering</small>
          <h1>Sondos <span>Ahmed</span></h1>
          <p>I’m an engineering student at Egypt University of Informatics. I design analog circuits, simulate semiconductor devices and explore how signals travel through real systems.</p>
          <div className="actions">
            <a href="#work" className="btn solid">Explore my work <ArrowRight /></a>
            <a className="btn" href="/Sondos-Ahmed-CV.pdf" download><Download /> Download CV</a>
          </div>
          <div className="social">
            <a href={linkedin}><b>in</b> LinkedIn</a>
            <a href={github}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/></svg> GitHub</a>
            <a href={"mailto:"+email}><Mail/> Email</a>
            <span><MapPin/> Cairo, Egypt</span>
          </div>
        </div>
        <Chip/>
      </div>
      <div className="highlights" role="group" aria-label="Explore engineering work">
        <Link prefetch={false} href="/projects/analog-ic"><Cpu aria-hidden="true"/>Analog IC design</Link>
        <Link prefetch={false} href="/projects?category=signal-processing"><AudioLines aria-hidden="true"/>Signal processing</Link>
        <Link prefetch={false} href="/projects"><Layers aria-hidden="true"/>{projects.length} projects</Link>
        <Link prefetch={false} className="brief-link" href="/overview"><FileText aria-hidden="true"/>Recruiter overview</Link>
      </div>
      <section id="work">
        <div className="heading">
          <h2>Selected projects</h2>
          <Link prefetch={false} href="/projects">
            All projects <ArrowRight />
          </Link>
        </div>

        <div className="cards">
          {featured.map(project).map((p) => (
            <Card key={p.slug} p={p} />
          ))}
        </div>
      </section>
      <section className="notebook" id="more-work" aria-labelledby="originals">
        <div className="section-heading"><h2 id="originals">Inside the lab</h2><span>Measurements &amp; schematics</span></div>
        <div className="records">{Object.entries(evidence).map(([slug,item])=>{
          const p=project(slug);
          return <article key={slug}>
            <Link prefetch={false} className="project" href={"/projects/"+slug}>
              <Art p={p}/>
              <small>{p.category}</small>
              <h3>{p.title} <ArrowUpRight aria-hidden="true"/></h3>
            </Link>
            <p>{item.summary}</p>
            <Link className="record-link" href={"/projects/"+slug+"#evidence"}>View {slug==="acoustic-modem"?item.label:item.label.toLowerCase()} <ArrowRight aria-hidden="true"/></Link>
          </article>
        })}</div>
      </section>
      <section className="placements" id="experience">
        <div className="section-heading"><h2>Internships</h2><span>Industry experience</span></div>
        {experience.map(([org,title,description])=>{
          const satellite=org==="Nilesat";
          const Icon=satellite?SatelliteDish:Activity;
          return <article className="placement" key={org}>
            <div className="institution">
              <Icon aria-hidden="true" strokeWidth={1.5}/>
              <div><h3>{org}</h3><small>{satellite?"120 training hours":"14 Jul – 8 Sep 2025"}</small></div>
            </div>
            <div className="assignment">
              <h4>{title}</h4><p>{description}</p>
              {satellite&&<details>
                <summary>Follow the broadcast signal <ChevronDown aria-hidden="true"/></summary>
                <ol>{[["Uplink","Encode and modulate the broadcast."],["Transponder","Filter, shift frequency and amplify."],["Downlink","Send the signal to the receiving dish."],["Receiver","Demodulate and decode the program."]].map(([step,copy])=>
                  <li key={step}><b>{step}</b>{copy}</li>)}</ol>
              </details>}
            </div>
            {satellite?<a className="record-link" href="?certificate=nilesat#credentials"><BadgeCheck aria-hidden="true"/> View certificate</a>:
             <Link prefetch={false} className="record-link" href="/projects/protecto">Explore Protecto <ArrowRight aria-hidden="true"/></Link>}
          </article>
        })}
      </section>
      <Amplifier guided/>
      <section className="split">
        <h2>Education</h2>
        <div>
          <small>{education.period}</small>
          <h3>{education.school}</h3>
          <p>
            {degree} · CGPA {education.cgpa}
            <br />
            {education.location}
          </p>
        </div>
      </section>
      <Gallery/>
      <section className="split">
        <h2>Skills &amp; interests</h2>
        <div>
          {interests.map(([a, b]) => (
            <div className="row" key={a}>
              <h3>{a}</h3>
              <p>{b}</p>
            </div>
          ))}
        </div>
      </section>

    </>
  );
}
