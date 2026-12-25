import { projects } from "../content";
import { Card } from "../cards";
import { Filters } from "../interactive";
export const metadata = {
  title: "Projects",
  alternates: { canonical: "/projects" },
  description:
    "Browse eight engineering projects in electronics, digital design, signal processing and computing.",
};
export default function Projects() {
  return (
    <section className="inside">
      <h1>Projects</h1>
      <p className="caption">
        Eight projects with conceptual illustrations. Select a category to
        narrow the list.
      </p>
      <Filters
        items={projects.map((p) => ({
          category: p.category,
          card: <Card p={p} key={p.slug} />,
        }))}
      />
    </section>
  );
}
