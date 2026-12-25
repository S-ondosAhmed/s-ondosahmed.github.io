import { ImageResponse } from "next/og";
import { degree } from "./content";
export const dynamic = "force-static";
export const alt = "Sondos Ahmed — Engineering portfolio";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#faf9f6",
        color: "#382b45",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        fontSize: 96,
      }}
    >
      Sondos Ahmed<span style={{ fontSize: 40 }}>{degree}</span>
      <svg width="960" height="160" viewBox="0 0 960 160">
        <path
          fill="none"
          stroke="#9273b3"
          strokeWidth="6"
          d="M0 80q40-60 80 0t80 0t80 0t80 0H400V10L540 80L400 150V80M540 80H600q45-140 90 0t90 0t90 0t90 0"
        />
      </svg>
    </div>,
  );
}
