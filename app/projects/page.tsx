import { projects } from "../content";
import { Card } from "../cards";
import { Filters } from "../interactive";
export const metadata = {
  title: "Projects",
  openGraph: { url: "/projects/", title: "Sondos Ahmed · Projects" }, alternates: { canonical: "/projects/" },
  description:
    "Browse engineering projects in electronics, digital design, signal processing and computing.",
};
export default function Projects() {
  return (
    <section className="inside">
      <h1>Projects</h1>
      <p className="caption">
        Filter by field or jump directly to a project note. Project figures distinguish original results from conceptual models.
      </p>
      <Filters
        items={projects.map((p) => ({
          category: p.category,
          card: <Card index p={p} key={p.slug} />,
        }))}
      />
    </section>
  );
}
