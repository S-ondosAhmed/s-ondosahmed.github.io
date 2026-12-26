import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import type { Project } from "./content";
import { Art } from "./art";
import { notes } from "./notes";

export function Card({ p }: { p: Project }) {
  const url = "/projects/" + p.slug;
  const note = notes[p.slug];
  return (
    <article className="work-item">
      <Link prefetch={false} href={url} className="project block">
        <Art p={p} />
        <small>{p.category}</small>
        <h3>{p.title} <ArrowUpRight /></h3>
        <p>{p.summary}</p>
        <div className="tools">{p.tools}</div>
        <strong>View project →</strong>
      </Link>
      {note && (
        <Link className="note-link" prefetch={false} href={url + "#note"}>
          <BookOpen aria-hidden="true" size={18} />
          <span><span className="note-label">Project note</span>{note[0]}</span>
        </Link>
      )}
    </article>
  );
}
