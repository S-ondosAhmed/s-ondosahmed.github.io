import Link from "next/link";
import { ArrowRight, Download, Mail, MapPin, Plus } from "lucide-react";
import {
  email,
  linkedin,
  education,
  degree,
  projects,
  interests,
  experience,
  credentials,
  name,
} from "./content";
import { Card } from "./cards";
import { Amplifier } from "./interactive";
import { base } from "./url";
export const metadata = { alternates: { canonical: "/" } };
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
            sameAs: [linkedin],
            affiliation: {
              "@type": "CollegeOrUniversity",
              name: education.school,
            },
            jobTitle: degree + " Student",
          }),
        }}
      />
      <div className="hero">
        <div>
          <small>Analog ICs · Digital design · Signal processing</small>
          <h1>Sondos Ahmed</h1>
          <div className="role">{degree} Student</div>
          <p>
            I explore semiconductor physics through circuit design, from a CMOS
            amplifier in Cadence Virtuoso to a BJT speaker driver. I also build
            and test digital controllers in Verilog.
          </p>
          <div className="academic">
            {education.school}
            <br />
            <span>CGPA {education.cgpa} · Expected graduation 2028</span>
          </div>
          <div className="actions">
            <a href="#work" className="btn solid">
              Explore my work <ArrowRight />
            </a>
            <a className="btn" href="/Sondos-Ahmed-CV.pdf" download>
              <Download />
              Download CV
            </a>
          </div>
          <Link className="overview-link" href="/overview">One-page overview for recruiters →</Link>
          <div className="social">
            <a href={linkedin}>
              <b className="text-lg">in</b> LinkedIn
            </a>
            <a href={"mailto:" + email}>
              <Mail />
              Email
            </a>
            <span>
              <MapPin />
              Cairo, Egypt
            </span>
          </div>
        </div>
        <Amplifier />
      </div>
      <section id="work">
        <div className="heading">
          <h2>Selected projects</h2>
          <Link prefetch={false} href="/projects">
            View all projects <ArrowRight />
          </Link>
        </div>
        <p className="caption">
          Open a case study for my contribution, or follow a project note to explore one design question. Illustrations are conceptual.
        </p>
        <div className="cards">
          {projects.slice(0, 4).map((p) => (
            <Card key={p.slug} p={p} />
          ))}
        </div>
      </section>
      <section className="split" aria-labelledby="more-work">
        <h2 id="more-work">From the lab</h2>
        <div>{projects.slice(4, 7).map(p => (
          <Link className="lab-link" key={p.slug} href={"/projects/" + p.slug}>
            <span className="note-label">{p.category}</span>
            <h3>{p.title} ↗</h3>
            <p>{p.summary}</p>
          </Link>
        ))}</div>
      </section>
      <section className="split" id="experience">
        <h2>Internships</h2>
        <div>
          {experience.map(([a, b, c]) => (
            <article className="timeline" key={a}>
              <small>{a}</small>
              <h3>{b}</h3>
              <p>{c}</p>
            </article>
          ))}
        </div>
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
      <section className="split">
        <h2>Credentials</h2>
        <div>
          {credentials.map(([a, b, url]) => (
            <details key={a}>
              <summary>
                {a}
                <Plus />
              </summary>
              <p>{b}</p>
              {url && (
                <a className="verify" href={url}>
                  Verify credential ↗
                </a>
              )}
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
