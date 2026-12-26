import { featured, fieldwork, evidence, project } from "./catalog";
import { Chip } from "./chip";
import { Gallery } from "./gallery";
import Link from "next/link";
import { ArrowRight, Download, Mail, MapPin, Cpu, AudioLines, Layers, FileText } from "lucide-react";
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
      <section className="evidence-strip" aria-labelledby="originals">
        <h2 id="originals">Inside the lab</h2>
        <div>{Object.entries(evidence).map(([slug,item],i)=>
         <Link prefetch={false} key={slug} href={"/projects/"+slug+"#evidence"}>
           <small>0{i+1} / {item.label}</small>
           <strong>{item.summary} ↗</strong>
         </Link>)}</div>
      </section>
      <section className="split" id="experience">
        <h2>Internships</h2>
        <div>
          {experience.map(([a, b, c]) => (
            <article className="timeline" key={a}>
              <small>{a} · {a==="NAID"?"14 Jul – 8 Sep 2025":"120 hours"}</small>
              <h3>{b}</h3>
              <p>{c}</p>{a==="Nilesat"&&<details><summary>Trace a satellite TV signal</summary>
      <ol className="flow"><li>Uplink station · encode and modulate the broadcast</li><li>Satellite transponder · filter, translate and amplify</li><li>Downlink · deliver the signal to a receiving dish</li><li>Receiver · demodulate and decode the program</li></ol>
      <a href="?certificate=nilesat#credentials">Training certificate ↗</a></details>}{a==="NAID" && <Link prefetch={false} className="overview-link" href="/projects/protecto">Explore Protecto →</Link>}
            </article>
          ))}
        </div>
      </section>
      <section className="lab">
        <div>
          <small>Interactive experiment · 01</small>
          <h2>When does a sine wave lose its shape?</h2>
          <p>Raise the gain until the output reaches the voltage limit. The flat peaks show where the amplifier clips.</p>
          <Link prefetch={false} href="/projects/analog-ic#note">Explore MOSFET bias ↗</Link>
          <Link prefetch={false} href="/projects/radar#note">Try pulse compression ↗</Link>
        </div>
        <Amplifier/>
      </section>
      <section className="split lab-list" aria-labelledby="more-work">
        <h2 id="more-work">Lab &amp; fieldwork</h2>
        <div>{fieldwork.map(project).map(p => (
          <Link prefetch={false} className="lab-link" key={p.slug} href={"/projects/" + p.slug}>
            <span className="note-label">{p.category}</span>
            <h3>{p.title} ↗</h3>
            <p>{p.summary}</p>
          </Link>
        ))}</div>
      </section>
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
