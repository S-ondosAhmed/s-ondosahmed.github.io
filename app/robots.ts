export const dynamic = "force-static";
import { base } from "./url";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: base + "/sitemap.xml",
  };
}
