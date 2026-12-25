import { projects } from "../../content";
import { preview } from "../../preview";
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function GET(
  _: Request,
  context: { params: Promise<{ slug: string }> },
) {
  const { slug } = await context.params;
  const project = projects.find((p) => p.slug === slug);
  return project ? preview(project) : new Response(null, { status: 404 });
}
