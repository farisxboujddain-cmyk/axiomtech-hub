import Link from "next/link";
import { Metadata } from "next";
import { listProjects } from "@/lib/queries";
import { PUBLIC_PROJECT_ALLOWLIST, isPublicProject } from "@/lib/site";
import { PublicProjectCard } from "@/components/public/ProjectCard";
import { ScrollReveal } from "@/components/public/ScrollReveal";

export const metadata: Metadata = {
  title: "Projects & Products",
  description: "AXIOMTECH projects and products — completed, under development, and experimental work.",
};

type StatusGroup = { label: string; statuses: string[] };

const STATUS_GROUPS: StatusGroup[] = [
  { label: "Completed", statuses: ["completed"] },
  { label: "Under Development", statuses: ["active", "in-development"] },
  { label: "Experimental", statuses: ["planning", "on-hold"] },
];

export default async function ProjectsPage() {
  const all = listProjects();
  // Hard-coded public allowlist — internal projects never appear here.
  const publicProjects = all.filter((p) => isPublicProject(p.slug));

  const groups = STATUS_GROUPS.map((g) => ({
    ...g,
    projects: publicProjects.filter((p) => g.statuses.includes(p.status)),
  }));

  return (
    <section className="axiom-section" id="main-content">
      <div className="axiom-section-inner">
        <ScrollReveal className="text-center mb-16" delay={0.05}>
          <p className="axiom-eyebrow-premium">Projects &amp; Products</p>
          <h2 className="axiom-heading text-3xl lg:text-5xl mb-6">Our work</h2>
          <p className="axiom-lead-premium mx-auto max-w-2xl">
            Selected AXIOMTECH projects and products. Each is marked as completed, under
            development, or experimental. Internal-only projects are not listed here.
          </p>
        </ScrollReveal>

        {groups.map((g, gi) => (
          <ScrollReveal key={g.label} className="mb-20 last:mb-0" delay={0.1 + gi * 0.08}>
            <div className="flex items-center justify-between mb-10">
              <h2 className="axiom-heading text-2xl lg:text-3xl">{g.label}</h2>
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                {g.projects.length}
              </span>
            </div>
            {g.projects.length ? (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {g.projects.map((p, pi) => (
                  <ScrollReveal key={p.id} delay={0.2 + pi * 0.07}>
                    <PublicProjectCard project={p} base="/company/projects" />
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              <p className="text-slate-500 dark:text-slate-400">No projects in this category.</p>
            )}
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
