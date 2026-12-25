import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "./content";
import { Art } from "./art";
export function Card({ p }: { p: Project }) {
  return (
    <Link prefetch={false} href={"/projects/" + p.slug} className="project">
      <Art p={p} />
      <small>{p.category}</small>
      <h3>
        {p.title} <ArrowUpRight />
      </h3>
      <p>{p.summary}</p>
      <div className="tools">{p.tools}</div>
      <strong>View project →</strong>
    </Link>
  );
}
