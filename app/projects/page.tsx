import type { Metadata } from "next";
import FadeIn from "@/components/ui/animations/FadeIn";
import { getProjects, type Project } from "@/lib/projects";
import ProjectCard from "@/components/projects/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software engineering applications, AI systems, and hardware system-design builds by Joshua Rio.",
};

const FEATURED_ORDER = ["roadrescue", "mayo-holdings", "maillaunch"];
const SOFTWARE_ORDER = ["marci-metzger-revamp", "python-rag", "dentaVault"];

function sortBySlugOrder(items: Project[], order: string[]): Project[] {
  const rank = new Map(order.map((slug, idx) => [slug, idx]));
  return [...items].sort((a, b) => {
    const ra = rank.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
    const rb = rank.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
    return ra - rb;
  });
}

export default function ProjectsPage() {
  const listedProjects = getProjects().filter((p) => !p.hideFromListing);

  const featuredProjects = sortBySlugOrder(
    listedProjects.filter((p) => p.featured),
    FEATURED_ORDER
  );
  const featuredSlugs = new Set(featuredProjects.map((p) => p.slug));

  const softwareProjects = sortBySlugOrder(
    listedProjects.filter(
      (p) => p.discipline !== "hardware" && !featuredSlugs.has(p.slug)
    ),
    SOFTWARE_ORDER
  );

  const hardwareProjects = listedProjects.filter(
    (p) => p.discipline === "hardware" && !featuredSlugs.has(p.slug)
  );

  return (
    <div className="min-h-screen w-full mt-20 relative overflow-x-hidden py-10 px-4 sm:px-10 md:px-15 lg:px-50">
      <h1 className="font-display text-4xl font-bold tracking-tight mb-6 md:text-6xl">
        Projects<span className="text-accent-500">.</span>
      </h1>
      <p className="text-neutral-400 text-lg leading-relaxed mb-10 max-w-4xl">
        A collection of production-ready software applications, AI systems, and hands-on hardware builds. Each project highlights what I designed and built—spanning full-stack code, deployment architecture, custom PC system design, and thermal hardware restoration.
      </p>

      {/* FEATURED HIGHLIGHTS */}
      {featuredProjects.length > 0 && (
        <FadeIn as="section" className="w-full mt-6 md:mt-10 relative" direction="up">
          <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-100 mb-6 md:text-4xl">
            Featured Highlights<span className="text-accent-500">.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </FadeIn>
      )}

      {/* SOFTWARE ENGINEERING */}
      {softwareProjects.length > 0 && (
        <FadeIn as="section" className="w-full mt-16 relative" direction="up" delay={100}>
          <div className="mb-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-100 md:text-4xl">
              Software Engineering<span className="text-accent-500">.</span>
            </h2>
            <p className="text-neutral-400 text-base leading-relaxed mt-2 max-w-3xl">
              Full-stack web apps, desktop applications, and local AI pipelines built for real-world deployment.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {softwareProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </FadeIn>
      )}

      {/* HARDWARE & SYSTEM DESIGN */}
      {hardwareProjects.length > 0 && (
        <FadeIn as="section" className="w-full mt-16 relative" direction="up" delay={150}>
          <div className="mb-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-100 md:text-4xl">
              Hardware &amp; System Design<span className="text-accent-500">.</span>
            </h2>
            <p className="text-neutral-400 text-base leading-relaxed mt-2 max-w-3xl">
              End-to-end PC system architecture, component compatibility and power-budget planning, airflow optimization, and component-level laptop diagnostics and thermal restoration.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hardwareProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </FadeIn>
      )}
    </div>
  );
}
