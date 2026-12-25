export const dynamic = "force-static";
import { projects } from "./content";
import { base } from "./url";
export default function sitemap() {
  return [
    "",
    "/projects",
    "/about",
    ...projects.map((p) => "/projects/" + p.slug),
  ].map((path) => ({ url: base + path }));
}
