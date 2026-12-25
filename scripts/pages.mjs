// GitHub Pages determines image MIME types from extensions.
import { readdir, rename, writeFile, readFile } from "node:fs/promises";
const dir = new URL("../out/", import.meta.url);
const previews = [
  "opengraph-image",
  ...(await readdir(new URL("social/", dir))).map((name) => "social/" + name),
];
for (const path of previews) {
  const src = new URL(path, dir);
  await rename(src, new URL(path + ".png", dir));
}
for (const file of await readdir(dir, { recursive: true })) {
  if (!/\.(html|txt)$/.test(file)) continue;
  const src = new URL(file, dir);
  let text = await readFile(src, "utf8");
  const original = text;
  for (const path of previews)
    text = text.replaceAll("/" + path, "/" + path + ".png");
  if (text !== original) await writeFile(src, text);
}
await writeFile(new URL(".nojekyll", dir), "\n");
