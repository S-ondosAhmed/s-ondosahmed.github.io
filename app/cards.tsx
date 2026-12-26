import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import type { Project } from "./content";
import { evidence } from "./catalog";
import { Art } from "./art";
import { notes } from "./notes";

export function Card({ p, index }: { p: Project; index?: boolean }) {
  const Heading = index ? "h2" : "h3";
  const url = "/projects/" + p.slug;
  const note = notes[p.slug];
  return (
    <article className="work-item">
      <Link prefetch={false} href={url} className="project block">
        <Art p={p} />
        <small>{p.category}</small>
        <Heading>{p.title} <ArrowUpRight /></Heading>
        <p>{p.summary}</p>
        <div className="tools">{p.tools}</div>

      </Link>
      {evidence[p.slug] && <Link className="evidence-link" href={url+"#evidence"}>View {evidence[p.slug].label} ↗</Link>}
      {note && (
        <Link className="note-link" prefetch={false} href={url + "#note"}>
          <BookOpen aria-hidden="true" size={18} />
          <span><span className="note-label">Project note ↗</span>{note[0]}</span>
        </Link>
      )}
    </article>
  );
}
