import { Metadata } from "next";
import { listProjects } from "@/lib/queries";
import { PUBLIC_PROJECT_ALLOWLIST, isPublicProject } from "@/lib/site";
import { techList } from "@/lib/validation";

export const metadata: Metadata = {
  title: "Technology",
  description: "Technologies and engineering capabilities used across AXIOMTECH projects.",
};

type TechEntry = { name: string; usedIn: string[] };

export default function TechnologyPage() {
  const all = listProjects();
  const publicProjects = all.filter((p) => isPublicProject(p.slug));

  // Aggregate real technologies from verified public projects only.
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
        <div className="text-center mb-14">
          <p className="axiom-eyebrow-premium">Technology</p>
          <h2 className="axiom-heading text-3xl lg:text-5xl mb-6">Engineering stack</h2>
          <p className="axiom-lead-premium mx-auto max-w-2xl">
            Technologies and engineering capabilities actually used across AXIOMTECH projects.
            Nothing here is aspirational — each item appears in a real project record.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
          {entries.length ? (
            entries.map((e) => (
              <div key={e.name} className="axiom-card-premium p-6">
                <h3 className="text-lg font-bold text-navy-900 dark:text-white">{e.name}</h3>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Used in: {e.usedIn.join(", ")}
                </p>
              </div>
            ))
          ) : (
            <p className="col-span-full text-slate-500 dark:text-slate-400">No technologies recorded yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
