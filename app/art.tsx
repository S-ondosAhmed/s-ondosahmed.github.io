import { FigureFlow } from "./figure-flow";
import type { Project } from "./content";
import Image from "next/image";
export function Art({ p }: { p: Project }) {
  return (
    <div className="art signal-art" data-figure={p.slug}>
      <Image
        src={"/figures/" + p.slug + ".svg"}
        alt={"Conceptual illustration of " + p.figure}
        width={560}
        height={200}
      />
      <FigureFlow slug={p.slug} />
    </div>
  );
}
// Conceptual five-transistor OTA, independent of the student's specific topology.
export function Ota() {
  return (
    <div className="art">
      <svg
        viewBox="0 0 520 344"
        role="img"
        aria-label="A CMOS differential input pair with a PMOS current mirror and NMOS bias transistor"
        stroke="currentColor"
        strokeWidth="2.2"
        fill="none"
        strokeLinejoin="round"
      >
        <g fill="#dbc4ef" stroke="#70418a" strokeDasharray="5 4" aria-hidden="true">
          <rect className="pair" x="105" y="126" width="310" height="70" rx="14" />
          <rect className="mirror" x="105" y="48" width="310" height="57" rx="14" />
          <rect className="tail" x="210" y="236" width="102" height="65" rx="14" />
        </g>
        <path d="M260 30V40M165 40H355M260 214V252M260 288V316m-16 0h32m-26 6h20m-15 6h10" />
        {[1, -1].map((d) => (
          <g transform={"translate(260 0) scale(" + d + " 1)"} key={d}>
            <path d="M-95 40v18h16v36h-16v48h-16v36h16v36H0M-72 58v36M-118 142v36" />
            <circle cx="-66" cy="76" r="5" />
            <path d="M-61 76H0M-118 160h-62" stroke="#8551a5" />
            <circle cx="-184" cy="160" r="4" />
            <circle cx="-95" cy="115" r="3" fill="currentColor" />
          </g>
        ))}
        <path stroke="#8551a5" d="M165 115h95V76M355 115h83M237 270h-96" />
        <path d="M260 252h-16v36h16M237 252v36" />
        <circle cx="442" cy="115" r="4" />
        <circle cx="137" cy="270" r="4" />
        {[40, 76, 214].map((y) => (
          <circle key={y} cx="260" cy={y} r="3" fill="currentColor" />
        ))}
        <g className="stage-flow" aria-hidden="true" stroke="#914814" strokeWidth="4" strokeDasharray="8 7">
          <path d="M165 115v27h-16v36h16v36h95M355 115v27h16v36h-16v36h-95"/>
          <path d="M165 40v18h16v36h-16v21H260V76H321M355 40v18h-16v36h16v21h83"/>
          <path d="M260 214V252h-16v36h16v28"/>
        </g>
        <text x="260" y="23">
          VDD
        </text>
        <text x="48" y="166">
          Vin+
        </text>
        <text x="474" y="166">
          Vin−
        </text>
        <text x="477" y="120">
          Vout
        </text>
        <text x="96" y="276">
          Vbias
        </text>
        {[144, 376].map((x, i) => (
          <g key={x}>
            <text x={x} y="80">
              M{i + 3}
            </text>
            <text x={x + (i ? 60 : -60)} y="141">
              M{i + 1}
            </text>
          </g>
        ))}
        <text x="282" y="276">
          M5
        </text>
      </svg>
    </div>
  );
}
