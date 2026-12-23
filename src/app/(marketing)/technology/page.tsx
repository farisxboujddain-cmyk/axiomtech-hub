import { Metadata } from "next";
import { listProjects } from "@/lib/queries";
import { PUBLIC_PROJECT_ALLOWLIST, isPublicProject } from "@/lib/site";
import { techList } from "@/lib/validation";
import { ScrollReveal } from "@/components/public/ScrollReveal";

export const metadata: Metadata = {
  title: "Technology",
  description: "Technologies and engineering capabilities used across AXIOMTECH projects.",
};

type TechEntry = { name: string; usedIn: string[] };

export default function TechnologyPage() {
  const all = listProjects();
  const publicProjects = all.filter((p) => isPublicProject(p.slug));

  const techMap = new Map<string, string[]>();
  publicProjects.forEach((p) => {
    techList(p.technologies).forEach((t) => {
      const arr = techMap.get(t) ?? [];
      arr.push(p.name);
      techMap.set(t, arr);
    });
  });

  const entries: TechEntry[] = Array.from(techMap.entries()).map(([name, usedIn]) => ({
    name,
    usedIn,
  }));
  entries.sort((a, b) => b.usedIn.length - a.usedIn.length || a.name.localeCompare(b.name));

  return (
    <section className="axiom-section" id="main-content">
      <div className="axiom-section-inner">
        <ScrollReveal className="text-center mb-16" delay={0.05}>
          <p className="axiom-eyebrow-premium">Technology</p>
          <h2 className="axiom-heading text-3xl lg:text-5xl mb-6">Engineering stack</h2>
          <p className="axiom-lead-premium mx-auto max-w-2xl">
            Technologies and engineering capabilities actually used across AXIOMTECH projects.
            Nothing here is aspirational — each item appears in a real project record.
          </p>
        </ScrollReveal>

        <div className="grid gap-5 md:grid-cols-3 lg:grid-cols-4">
          {entries.length ? (
            entries.map((e, i) => (
              <ScrollReveal key={e.name} delay={0.1 + i * 0.05}>
                <div className="axiom-depth-card card p-6 group hover-lift">
                  <h3 className="text-lg font-bold text-navy-900 dark:text-white">{e.name}</h3>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Used in: {e.usedIn.join(", ")}
                  </p>
                </div>
              </ScrollReveal>
            ))
          ) : (
            <ScrollReveal className="col-span-full text-slate-500 dark:text-slate-400" delay={0.2}>
              No technologies recorded yet.
            </ScrollReveal>
          )}
        </div>
      </div>
    </section>
  );
}
