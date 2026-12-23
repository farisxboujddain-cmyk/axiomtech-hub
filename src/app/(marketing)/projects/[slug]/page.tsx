import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/queries";
import { fmtDate } from "@/lib/format";
import { PUBLIC_PROJECT_ALLOWLIST } from "@/lib/site";
import { StatusBadge, TechTags } from "@/components/ui/ui";
import { ProjectAvatar } from "@/components/ui/ui";
import { ScrollReveal } from "@/components/public/ScrollReveal";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${slug} · AXIOMTECH` };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  if (!PUBLIC_PROJECT_ALLOWLIST.includes(slug as (typeof PUBLIC_PROJECT_ALLOWLIST)[number])) {
    notFound();
  }

  const project = getProject(slug);
  if (!project) notFound();

  return (
    <section className="axiom-section" id="main-content">
      <div className="axiom-section-inner">
        <ScrollReveal delay={0.05}>
          <Link href="/company/projects" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0066FF] mb-8 hover:underline transition">
            ← Back to projects
          </Link>
        </ScrollReveal>

        <div className="grid lg:grid-cols-3 gap-12">
          <ScrollReveal className="lg:col-span-1" delay={0.1}>
            <div className="flex items-start gap-4">
              <ProjectAvatar name={project.name} size="lg" />
              <div>
                <h1 className="axiom-heading text-3xl lg:text-4xl">{project.name}</h1>
                <StatusBadge status={project.status} />
              </div>
            </div>
            <ScrollReveal delay={0.2}>
              <p className="mt-6 text-slate-600 dark:text-slate-300 leading-relaxed">
                {project.description || "No description recorded."}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="mt-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">Technologies</h3>
                <TechTags raw={project.technologies} />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.4}>
              <div className="mt-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">Progress</h3>
                <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div className="h-full rounded-full bg-[#0066FF]" style={{ width: `${Math.max(0, Math.min(100, project.progress))}%` }} />
                </div>
                <p className="mt-1 text-[12px] text-slate-500 dark:text-slate-400">{project.progress}%</p>
              </div>
            </ScrollReveal>
          </ScrollReveal>

          <div className="lg:col-span-2">
            <ScrollReveal delay={0.1}>
              <div className="grid gap-5 md:grid-cols-2 text-center">
                <div className="axiom-card-premium p-6">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Category</p>
                  <p className="text-lg font-bold text-navy-900 dark:text-white">{project.category}</p>
                </div>
                <div className="axiom-card-premium p-6">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Status</p>
                  <p className="text-lg font-bold text-navy-900 dark:text-white">{project.status.replace(/-/g, " ")}</p>
                </div>
                <div className="axiom-card-premium p-6">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Updated</p>
                  <p className="text-lg font-bold text-navy-900 dark:text-white">{fmtDate(project.updated_at)}</p>
                </div>
                <div className="axiom-card-premium p-6">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Tasks</p>
                  <p className="text-lg font-bold text-navy-900 dark:text-white">
                    {project.task_done ?? 0} / {project.task_total ?? 0}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {project.live_url && (
              <ScrollReveal delay={0.3}>
                <div className="mt-10 flex gap-4">
                  <a href={project.live_url} rel="noopener noreferrer" target="_blank" className="axiom-btn-premium axiom-btn-premium-primary flex-1 justify-center hover-lift">
                    View live
                  </a>
                </div>
              </ScrollReveal>
            )}
            {project.github_url && (
              <ScrollReveal delay={0.4}>
                <div className="mt-4 flex gap-4">
                  <a href={project.github_url} rel="noopener noreferrer" target="_blank" className="axiom-btn-premium axiom-btn-premium-ghost flex-1 justify-center hover-lift">
                    Source
                  </a>
                </div>
              </ScrollReveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
