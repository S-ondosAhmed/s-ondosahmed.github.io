import { ImageResponse } from "next/og";
import type { Project } from "./content";
export function preview(p: Project) {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#faf9f6",
        color: "#382b45",
        padding: 68,
        width: "100%",
        height: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 32,
          color: "#71468d",
        }}
      >
        {p.category}
        <svg width="350" height="100" viewBox="0 0 350 100">
          <path
            strokeWidth="4"
            stroke="#795099"
            fill="none"
            d="M0 50q14-28 28 0t28 0t28 0t28 0H140V8L210 50L140 92V50M210 50H230q15-72 30 0t30 0t30 0t30 0"
          />
        </svg>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 74,
          letterSpacing: -3,
          lineHeight: 1.09,
        }}
      >
        {p.title}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 30,
          paddingTop: 26,
          borderTop: "2px solid #c3add6",
          justifyContent: "space-between",
        }}
      >
        <span>Sondos Ahmed</span>
        <span>{p.tools}</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
