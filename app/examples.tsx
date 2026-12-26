import type { Project } from "./content";
import Image from "next/image";
import {
  Activity,
  HeartPulse,
  PawPrint,
  Scissors,
  ShoppingBag,
} from "lucide-react";
import { Transaction } from "./transaction";
import Link from "next/link";

// Add approved, publicly shareable artifacts here. The mock is removed when a file is supplied.
const artifacts: Record<
  string,
  { src: string; width: number; height: number; alt: string; caption: string }
> = {};
const examples: Record<string, [string, string]> = {
  "analog-ic": [
    "OTA analysis worksheet",
    "The worksheet maps theoretical quantities to simulation checks. It contains no project measurements.",
  ],
  "audio-amplifier": [
    "Audio signal path",
    "Stage functions in a CE–CC amplifier. The regulated 12 V supply powers the amplifier stages.",
  ],
  "soda-controller": [
    "Controller testbench",
    "Illustrative state transitions. Reset clears the balance from any state. Credit values are examples, independent of the original Verilog.",
  ],
  radar: [
    "Pulse compression",
    "For a single ideal echo, a matched filter compresses a long chirp into a narrow peak. The curves are illustrative.",
  ],
  solar: [
    "PV analysis workspace",
    "Workflow overview only. No measured panel data is displayed.",
  ],
  quantum: [
    "Qubit visualization",
    "A conceptual view of the academic project’s state representation.",
  ],
  "exam-scheduling": [
    "Enrollment report",
    "Fictional records illustrate how course status affects an exam schedule.",
  ],
  aleef: [
    "Aleef · Service directory",
    "A proposed interface for browsing pet services in Egypt.",
  ],
};
function Grid({ rows }: { rows: string[][] }) {
  return (
    <table>
      <thead>
        <tr>
          {rows[0].map((c) => (
            <th scope="col" key={c}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.slice(1).map(([label, ...cells]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            {cells.map((c) => (
              <td key={c}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
function Trace({ pulse = false }: { pulse?: boolean }) {
  return (
    <svg
      viewBox="0 0 300 94"
      role="img"
      aria-label={
        pulse
          ? "Narrow correlation peak with sidelobes"
          : "Chirp increasing in frequency"
      }
    >
      <path d="M0 47H300" stroke="#c6b8d3" />
      <polyline
        fill="none"
        stroke="#74488e"
        strokeWidth="1.8"
        points={Array.from({ length: 601 }, (_, i) => {
          const x = (i - 300) / 9;
          const y = pulse
            ? x === 0
              ? 1
              : Math.sin(x) / x
            : 0.69 * Math.sin(i * 0.028 + i * i * 0.0002);
          return i / 2 + "," + (47 - y * 40).toFixed(2);
        }).join(" ")}
      />
    </svg>
  );
}
function Screen({ id }: { id: string }) {
  switch (id) {
    case "analog-ic":
      return (
        <Grid
          rows={[
            ["Quantity", "Circuit theory", "Virtuoso check"],
            [
              "Bias",
              "Device overdrive and headroom",
              "DC operating regions and saturation",
            ],
            [
              "Input range",
              "Common-mode limits",
              "Range that preserves saturation",
            ],
            [
              "Gain",
              "Transconductance × output resistance",
              "Low-frequency AC gain",
            ],
            ["Bandwidth", "Dominant-pole estimate", "Gain-bandwidth product"],
            ["Stability", "Loop phase at unity gain", "Phase margin"],
            ["Power", "Supply voltage × current", "DC supply power"],
          ]}
        />
      );
    case "audio-amplifier":
      return (
        <>
          <div className="stages">
            {[
              ["Voice input", "Low-level signal"],
              ["Common emitter", "Voltage gain"],
              ["Common collector", "Current buffer"],
              ["Speaker", "Output load"],
            ].map(([stage, desc]) => (
              <div key={stage}>
                <b>{stage}</b>
                <span>{desc}</span>
              </div>
            ))}
          </div>
          <div className="supply">
            Regulated 12 V DC supply · Amplifier stages
          </div>
          <Link href="/#amplifier">Explore voltage gain and clipping →</Link>
        </>
      );
    case "soda-controller":
      return <Transaction />;
    case "radar":
      return (
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            Received chirp
            <Trace />
          </div>
          <div>
            Matched filter output
            <Trace pulse />
          </div>
        </div>
      );
    case "solar":
      return (
        <Grid
          rows={[
            ["Step", "Data", "Purpose"],
            ["01 · Prepare", "Panel records", "Clean the dataset"],
            ["02 · Analyze", "Efficiency and output", "Examine correlations"],
            ["03 · Visualize", "MATLAB plots", "Compare panel performance"],
            ["04 · Select", "Panel comparisons", "Identify efficient options"],
          ]}
        />
      );
    case "exam-scheduling":
      return (
        <Grid
          rows={[
            ["Course", "Enrollment", "Exam hall"],
            ["ECE 101", "Enrolled", "Hall A"],
            ["ECE 102", "Dropped", "No assignment"],
            ["ECE 103", "Enrolled", "Hall B"],
          ]}
        />
      );
    case "quantum":
      return (
        <div className="stages">
          <div>
            <svg viewBox="0 0 100 100" role="img" aria-label="Conceptual state vector on a Bloch sphere" width="90"><circle cx="50" cy="50" r="38" fill="#eee8f5" stroke="#694883"/><ellipse cx="50" cy="50" rx="38" ry="12" fill="none" stroke="#694883" strokeDasharray="3 2"/><path d="M50 3V97M4 50H96M50 50L71 24l-7 2m7-2v8" fill="none" stroke="#382b45" strokeWidth="2"/></svg>
            Qubit<span>State vector</span>
          </div>
          <div>
            Gate<span>Matrix</span>
          </div>
          <div>
            Transformation<span>New state vector</span>
          </div>
          <div>
            Visualization<span>Bloch sphere</span>
          </div>
        </div>
      );
    case "aleef":
      return (
        <div className="services">
          <ol className="flow"><li>Choose a service</li><li>Compare local providers</li><li>Review contact details</li><li>Arrange care</li></ol>
          <PawPrint /> <b>Find care for your pet</b>
          <div>
            <span>
              <HeartPulse />
              Veterinarians
            </span>
            <span>
              <Scissors />
              Grooming
            </span>
            <span>
              <ShoppingBag />
              Supplies
            </span>
          </div>
        </div>
      );
  }
}
export function MockScreen({ p }: { p: Project }) {
  const file = artifacts[p.slug];
  if (file && p.slug==="soda-controller") return <><Transaction/><figure><Image src={file.src} width={file.width} height={file.height} alt={file.alt}/><figcaption>{file.caption}</figcaption></figure></>;
  if (file)
    return (
      <figure>
        <Image
          {...{ src: file.src, width: file.width, height: file.height }}
          alt={file.alt}
        />
        <figcaption>{file.caption}</figcaption>
      </figure>
    );
  const entry = examples[p.slug];
  if (!entry) return null;
  return (
    <figure className="example">
      <div className="mock">
        <div className="bar">
          <b>
            <Activity /> {entry[0]}
          </b>
          <small>Illustrative mockup</small>
        </div>
        <div className="demo">
          <Screen id={p.slug} />
        </div>
      </div>
      <figcaption>{entry[1]}</figcaption>
    </figure>
  );
}
