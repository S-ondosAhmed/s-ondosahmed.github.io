import { projects } from "../content";
import { Card } from "../cards";
import { Filters } from "../interactive";
import { SignalFigure } from "./signal-figure";
import "./index.css";
export const metadata = {
  title: "Projects",
  openGraph: { url: "/projects/", title: "Sondos Ahmed · Projects" }, alternates: { canonical: "/projects/" },
  description:
    "Browse engineering projects in electronics, digital design, signal processing and computing.",
};
export default function Projects() {
  return (
    <section className="inside project-atlas">
      <div className="atlas-title">
        <div>
          <span className="kicker">Engineering portfolio · {projects.length} studies</span>
          <h1>Projects</h1>
          <p>Explore my circuits, signal processing models and embedded systems through design notes and interactive experiments.</p>
        </div>
        <SignalFigure />
      </div>
      <Filters
        items={projects.map((p) => ({
          category: p.category,
          card: <Card index p={p} key={p.slug} />,
        }))}
      />
    </section>
  );
}
