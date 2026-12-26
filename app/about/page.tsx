import Link from "next/link";
import Image from "next/image";
import { education } from "../content";
export const metadata = {
  title: "About",
  description:
    "Sondos Ahmed Abdullah Ali studies electronics and communication engineering in Cairo, with a focus on analog IC design and signal processing.",
  openGraph: { url: "/about/", title: "Sondos Ahmed · About" }, alternates: { canonical: "/about/" },
};
type Photo = { src: string; width: number; height: number };
function AboutFigure({ portrait }: { portrait?: Photo }) {
  return portrait ? (
    <Image className="portrait" {...portrait} alt="Sondos Ahmed Abdullah Ali" />
  ) : (
    <figure>
      <div className="art">
        <Image
          width={720}
          height={300}
          src="/mosfet.svg"
          alt="An n-channel MOSFET with two n-type regions in a p-type substrate and an insulated gate."
        />
      </div>
      <figcaption>
        Conceptual cross-section · The gate voltage controls the conducting
        channel between source and drain.
      </figcaption>
    </figure>
  );
}
export default function About() {
  return (
    <article className="inside study">
      <small>About me · Cairo, Egypt</small>
      <h1>Sondos Ahmed Abdullah Ali</h1>
      <p className="lead">
        When I look at an amplifier, I start with the transistors. Where is each
        device biased, and what happens to the signal when that operating point
        changes?
      </p>
      <p>
        I study electronics and communication engineering at {education.school}.
        Semiconductor physics helps me connect the movement of charge in a
        device to the behavior of an entire circuit.
      </p>
      <AboutFigure />
      <p>
        For my <Link href="/projects/analog-ic">CMOS amplifier</Link>, I
        compared hand calculations with Cadence Virtuoso simulations. Checking
        transistor saturation helped me see where the assumptions behind the
        small-signal model held.
      </p>
      <p>
        I’m also interested in how we recover information from a signal. My{" "}
        <Link href="/projects/radar">MATLAB radar simulation</Link> explored how
        matched filtering separates echoes. At Nilesat, I spent 120 hours
        studying satellite links, broadcasting and ground stations.
      </p>
      <p>At NAID, I led the <Link href="/projects/protecto">Protecto</Link> team. We studied how a wearable could distinguish a fall from daily movement and alert a caregiver. That project made me think about who has to act on a sensor reading.</p>
      <section className="row">
        <h2>Education</h2>
        <p>
          {education.school}
          <br />
          {education.period} · CGPA {education.cgpa}
        </p>
      </section>
      <section className="row">
        <h2>Languages</h2>
        <p>
          English — B1+
          <br />
          French — A2
        </p>
      </section>
      <Link href="/projects">Explore my projects →</Link>
    </article>
  );
}
