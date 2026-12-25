import { MockScreen } from "../../examples";
import { projects } from "../../content";
import { Art, Ota } from "../../art";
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
    alternates: { canonical: "/projects/" + p.slug },
    openGraph: {
      title: p.title + " | Sondos Ahmed",
      description: p.summary,
      url: "/projects/" + p.slug,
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
  const prev = projects[(i + projects.length - 1) % projects.length],
    next = projects[(i + 1) % projects.length];
  const related = p.related
    .map((slug) => projects.find((item) => item.slug === slug))
    .filter((item) => item !== undefined);
  return (
    <article className="inside study">
      <Link href="/projects">← All projects</Link>
      <small>{p.category}</small>
      <h1>{p.title}</h1>
      <p className="lead">{p.summary}</p>
      <div className="tools">{p.tools}</div>
      {p.slug === "soda-controller" ? (
        <MockScreen p={p} />
      ) : (
        <figure>
          {p.slug === "analog-ic" ? <Ota /> : <Art p={p} />}
          <figcaption>
            Conceptual illustration ·{" "}
            {p.slug === "analog-ic"
              ? "Example five-transistor OTA with a differential input pair and current mirror. The original simulation schematic is not shown."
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
        <section className="row" key={label}>
          <h2>{label}</h2>
          <p>{copy}</p>
        </section>
      ))}
      <section className="row">
        <h2>
          {p.slug === "radar" || p.slug === "aleef"
            ? "Outcome"
            : "Results & checks"}
        </h2>
        <p>{p.result}</p>
      </section>
      {p.slug !== "soda-controller" && <MockScreen p={p} />}
      <section className="row">
        <h2>Engineering lesson</h2>
        <p>{p.lesson}</p>
      </section>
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
    </article>
  );
}
