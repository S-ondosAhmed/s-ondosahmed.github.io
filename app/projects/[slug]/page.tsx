import type {CSSProperties} from "react";
import {plates} from "../plates";
import {Stages} from "../stages";
import "./study.css";
import {Scenarios} from "../../scenarios";
import {Diagram} from "../../diagram";
import { Lab } from "../../labs";
import {Share} from "../../share";
import {evidence,trials} from "../../catalog";
import {base} from "../../url";
import Image from "next/image";
import { MockScreen } from "../../examples";
import { projects } from "../../content";
import { notes, formulas } from "../../notes";
import { ExploreOta, Bias, Pulse } from "../../experiments";
import { Art } from "../../art";
import { notFound } from "next/navigation";
import Link from "next/link";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function get({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await get(props);
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: "/projects/" + p.slug + "/" },
    openGraph: {
      title: p.title + " | Sondos Ahmed",
      description: p.summary,
      url: "/projects/" + p.slug + "/",
      images: [
        { url: "/social/" + p.slug, width: 1200, height: 630, alt: p.title },
      ],
    },
    twitter: { card: "summary_large_image", images: ["/social/" + p.slug] },
  };
}
export default async function Detail(props: Props) {
  const p = await get(props),
    i = projects.indexOf(p);
  const note = notes[p.slug];
  const [ink,paper,caption,steps]=plates[p.slug];
  const prev = projects[(i + projects.length - 1) % projects.length],
    next = projects[(i + 1) % projects.length];
  const related = p.related
    .map((slug) => projects.find((item) => item.slug === slug))
    .filter((item) => item !== undefined);
  return (
    <article className="inside study case-study" data-project={p.slug} style={{"--tone":ink,"--tint":paper} as CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify([
        {"@context":"https://schema.org","@type":"CreativeWork",name:p.title,description:p.summary,author:{"@type":"Person",name:"Sondos Ahmed Abdullah Ali"},url:base+"/projects/"+p.slug+"/"},
        {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:["Home","Projects",p.title].map((name,i)=>({"@type":"ListItem",position:i+1,name,item:base+["/","/projects/","/projects/"+p.slug+"/"][i]}))}
      ])}}/>
      <Link href="/projects">← All projects</Link>
      <div className="case-intro"><div>
      <small>Study {String(i+1).padStart(2,"0")} / {p.category}</small>
      <h1>{p.title}</h1>
      <p className="lead">{p.summary}</p>
      <div className="tools">{p.tools}</div>
      </div>
      <Stages key={p.slug} steps={steps.map(([title,description])=>[title,description])} caption={caption}>
        <svg className="blueprint" viewBox="0 0 440 256" role="img" aria-label={caption+". "+steps.map(x=>x[1]).join(" ")}>{steps.map(([title,,art])=><g key={title}>{art}</g>)}</svg>
      </Stages></div>
      <nav className="study-nav" aria-label="Case study">
        <a href="#contribution">My contribution</a>
        <a href="#checks">Results</a>
        {evidence[p.slug]&&<a href="#evidence">{evidence[p.slug].label}</a>}
        <a href="#verify">Verification</a>
        {note && <a href="#note">Project note ↓</a>}
      </nav>
      <div className="study-body">
      {p.slug === "protecto" && <div className="tools">NAID · Biomedical internship · 14 July – 8 September 2025</div>}
      {p.slug === "soda-controller" ? (
        <MockScreen p={p} />
      ) : (
        <figure>
          {p.slug === "analog-ic" ? <ExploreOta /> : <Diagram title={p.title}><Art p={p} /></Diagram>}
          <figcaption>
            Fig. 01 · Conceptual illustration ·{" "}
            {p.slug === "analog-ic"
              ? "Five-transistor OTA. Select a stage to trace its function."
              : p.figure}
          </figcaption>
        </figure>
      )}
      {p.slug === "analog-ic" && (
        <section className="row">
          <h2>How an OTA works</h2>
          <div>
            <p className="equation">Iout ≈ gm × (Vin+ − Vin−)</p>
            <p>
              For small signals around the bias point, the OTA converts a
              voltage difference into a current. Its transconductance, gm, is
              measured in siemens (A/V). The{" "}
              <Link className="underline" href="/#amplifier">
                voltage amplifier model
              </Link>{" "}
              instead scales voltage by a dimensionless ratio.
            </p>
          </div>
        </section>
      )}
      {[
        ["Objective", p.objective],
        ["My contribution", p.role],
        [
          p.slug === "radar" ? "Signal analysis" : "Approach",
          p.approach + " " + p.analysis,
        ],
      ].map(([label, copy]) => (
        <section id={label === "My contribution" ? "contribution" : undefined} className="row" key={label}>
          <h2>{label}</h2>
          <p>{copy}</p>
        </section>
      ))}
      <section className="row" id="checks">
        <h2>
          {p.slug === "radar" || p.slug === "aleef" || p.slug === "protecto"
            ? "Outcome"
            : "Results & checks"}
        </h2>
        <p>{p.result}</p>
      </section>
      {p.slug !== "soda-controller" && <MockScreen p={p} />}
      {p.slug === "smart-home" && (
        <figure id="evidence" className="measured">
          <a href="/figures/home-schematic.jpg" aria-label="Open the original team schematic">
            <Image src="/figures/home-schematic.jpg" alt="ESP32 and Arduino wiring with gas, temperature and motion sensors, fingerprint reader, keypad, servo motors and fan driver." width={1017} height={806} />
          </a>
          <figcaption>Fig. 02 · CSE 231 team schematic from the project report. The lower section shows the Arduino sensor inputs. Select to enlarge.</figcaption>
        </figure>
      )}
      {p.slug === "acoustic-modem" && (
        <figure id="evidence" className="measured">
          <a href="/figures/ber.png" aria-label="Open original Manchester BER plot">
            <Image src="/figures/ber.png" alt="Measured Manchester BER decreases across four recordings from L4 to L1 as estimated Eb/N₀ increases, close to the theoretical curve." width={1344} height={811} />
          </a>
          <figcaption>Fig. 02 · Original MATLAB output, ECE 421 Team A. Select to enlarge. The script displays zero errors at 2.5 × 10⁻⁴ on the logarithmic axis.</figcaption>
        </figure>
      )}
      {p.slug === "udp-reliability" && (
        <figure id="evidence" className="delivery">
          <table>
            <caption>Original messages delivered out of 600</caption>
            <thead><tr><th scope="col">Loss</th><th scope="col">UDP</th><th scope="col">With retries</th><th scope="col">Extra sends</th></tr></thead>
            <tbody>{trials.map(({loss,received,extra})=>(
              <tr key={loss}><th scope="row">{loss}%</th><td>{received}</td><td>600</td><td>{extra}</td></tr>
            ))}</tbody>
          </table>
          <figcaption>Table 01 · CSE 332, investigation 4. Three loopback trials per condition. Extra sends count data retransmissions only.</figcaption>
        </figure>
      )}
      <Scenarios key={p.slug} slug={p.slug}/>
      {note && (
        <section className="project-note" id="note" aria-labelledby="note-title">
          <span className="note-label">Project note · {p.category}</span>
          <h2 id="note-title">{note[0]}</h2>
          <p>{note[1]}</p>
          {formulas[p.slug]&&<div className="note-formula"><strong>{formulas[p.slug][0]}</strong><span>{formulas[p.slug][1]}</span></div>}
          <p>{note[2]}</p>
          {p.slug === "analog-ic" && <Bias />}
          {p.slug === "radar" && <Pulse />}
          {p.slug === "audio-amplifier" && <Link href="/#amplifier">Try the voltage gain and clipping model →</Link>}
          {p.slug === "soda-controller" && <a href="#transaction">Step through a transaction ↑</a>}
          <Lab slug={p.slug}/>
          <h3>Try this check</h3>
          <p>{note[3]}</p>
          <Share target="#note" label="Copy note link"/>
          <aside><b>What I learned</b><p>{p.lesson}</p></aside>
        </section>
      )}
      {["analog-ic","udp-reliability","radar"].includes(p.slug)&&<a className="evidence-link" href={"/?certificate="+(p.slug==="analog-ic"?"mosfets":p.slug==="radar"?"nilesat":"cisco")+"#credentials"}>View related training certificate ↗</a>}
      <section className="row">
        <h2>Related projects</h2>
        <div>
          {related.map((r) => (
            <Link
              className="block py-2"
              href={"/projects/" + r.slug}
              key={r.slug}
            >
              {r.title} ↗<span className="related-tools">{r.tools}</span>
            </Link>
          ))}
        </div>
      </section>
      <div className="paging">
        <Link href={"/projects/" + prev.slug}>
          ← Previous
          <br />
          {prev.title}
        </Link>
        <Link href={"/projects/" + next.slug}>
          Next →<br />
          {next.title}
        </Link>
      </div>
      </div>
    </article>
  );
}
