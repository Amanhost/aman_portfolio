import { getProject, projects } from "@/data/projects";
import { renderSocialImage } from "@/lib/og-image";

export const alt = "Project case study by Aman Prakash";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return renderSocialImage("Projects");
  return renderSocialImage(
    `Case study · ${project.category}`,
    project.shortTitle,
    project.technologies.slice(0, 3).join(" · "),
  );
}
