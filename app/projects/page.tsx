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
    <section className="inside project-atlas">
      <div className="atlas-title">
        <div>
          <span className="kicker">Engineering portfolio · {projects.length} studies</span>
          <h1>Projects</h1>
          <p>Explore circuits, signals and embedded systems through design notes, interactive models and results from my coursework.</p>
        </div>
        <svg viewBox="0 0 432 184" aria-hidden="true" fill="none" strokeWidth="1.4">
          {Array.from({length:19},(_,j)=><path key={j} stroke={j===0?"#914816":"#694482"} opacity={1-j*.036}
           d={Array.from({length:71},(_,i)=>{
             const x=(i-35)/5;
             const y=46+5*j-39*Math.cos(4*x+j*.27)*Math.exp(-x*x*.12);
             return (i?"L":"M")+(12+4.8*i+3.8*j).toFixed(1)+" "+y.toFixed(1);
           }).join("")}/>)}
        </svg>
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
