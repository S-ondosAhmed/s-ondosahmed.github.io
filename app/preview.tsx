import {readFile} from "node:fs/promises";
import sharp from "sharp";
import { ImageResponse } from "next/og";
import type { Project } from "./content";
export async function preview(p: Project) {
  const src=await readFile(process.cwd()+"/public/figures/"+p.slug+".svg");
  const png=await sharp(src).resize(560,200).png().toBuffer();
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
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered in a static Open Graph image */}
        <img alt="" width="350" height="125" src={"data:image/png;base64,"+png.toString("base64")}/>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 66,
          letterSpacing: -3,
          lineHeight: 1.09,
        }}
      >
        {p.title}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 26,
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
