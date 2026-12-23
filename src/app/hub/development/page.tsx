import type { Metadata } from "next";
import Link from "next/link";
import { listProjects, listTasks } from "@/lib/queries";
import { PageHeader, Card, StatusBadge, EmptyState } from "@/components/ui/ui";
import { ProjectCard } from "@/components/ProjectCard";
import { Icon } from "@/components/ui/icons";
import { fmtDate } from "@/lib/format";

export const metadata: Metadata = { title: "Development" };
export const dynamic = "force-dynamic";

const COLUMNS: { status: string; label: string; hint: string }[] = [
  { status: "planning", label: "Planning", hint: "Scoped, not yet building" },
  { status: "in-development", label: "In Development", hint: "Active build work" },
  { status: "active", label: "Active", hint: "Live / operating" },
  { status: "completed", label: "Completed", hint: "Delivered" },
];

export default function DevelopmentPage() {
  const projects = listProjects({ includeArchived: false });
  const inProgress = listTasks(null, "in-progress");
  const recent = [...projects].sort((a, b) => b.updated_at.localeCompare(a.updated_at)).slice(0, 6);
  return (
    <>
      <PageHeader eyebrow="Engineering pipeline" title="Development" desc="Live view of delivery across AXIOMTECH — pipeline by project status, work in progress, and the most recently updated builds. Derived from hub data; no external code-host integration is claimed." />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" aria-label="Development pipeline">
        {COLUMNS.map((col) => {
          const items = projects.filter((p) => p.status === col.status);
          return (
            <div key={col.status} className="rounded-2xl bg-slate-100/80 p-4 dark:bg-navy-900/60">
              <div className="mb-3 flex items-center justify-between px-1">
                <div><h2 className="font-extrabold text-navy-900 dark:text-white">{col.label}</h2><p className="text-[12px] text-slate-500">{col.hint}</p></div>
                <span className="rounded-full bg-white px-2.5 py-1 text-[12px] font-extrabold text-navy-900 shadow-sm dark:bg-navy-800 dark:text-white">{items.length}</span>
              </div>
              <div className="space-y-3">
                {items.length ? items.map((p) => <ProjectCard key={p.id} project={p} />) : <p className="px-2 py-6 text-center text-[13px] text-slate-400">No projects</p>}
              </div>
            </div>
          );
        })}
      </section>

      <div className="mt-8 grid gap-5 xl:grid-cols-2">
        <Card className="p-6">
          <h2 className="flex items-center gap-2 font-extrabold text-navy-900 dark:text-white"><Icon name="activity" size={19} className="text-accent" /> Work in progress</h2>
          <div className="mt-4 space-y-3">
            {inProgress.length ? inProgress.map((t) => (
              <div key={t.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 dark:border-navy-800">
                <StatusBadge status={t.status} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-navy-900 dark:text-white">{t.title}</p>
                  <p className="text-[12px] text-slate-500">{t.milestone || "No milestone"}{t.project_name ? <> · <Link href={`/projects/${t.project_slug}`} className="font-semibold text-accent hover:underline">{t.project_name}</Link></> : ""}</p>
                </div>
                {t.due_date ? <span className="text-[12px] text-slate-400">Due {t.due_date}</span> : null}
              </div>
            )) : <p className="text-sm text-slate-500">Nothing is marked in-progress right now.</p>}
          </div>
          <Link href="/hub/tasks" className="btn btn-ghost mt-4 w-full">Open Tasks center →</Link>
        </Card>

        <Card className="p-6">
          <h2 className="flex items-center gap-2 font-extrabold text-navy-900 dark:text-white"><Icon name="layers" size={19} className="text-accent" /> Recently updated builds</h2>
          <ul className="mt-4 divide-y divide-slate-100 dark:divide-navy-800">
            {recent.map((p) => (
              <li key={p.id} className="flex items-center gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <Link href={`/projects/${p.slug}`} className="truncate text-sm font-bold text-navy-900 hover:text-accent dark:text-white">{p.name}</Link>
                  <p className="text-[12px] text-slate-500">{p.category} · Updated {fmtDate(p.updated_at)}</p>
                </div>
                <div className="w-28"><div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"><div className="h-full bg-accent" style={{ width: `${p.progress}%` }} /></div></div>
                <b className="w-10 text-right text-sm text-navy-900 dark:text-white">{p.progress}%</b>
              </li>
            ))}
          </ul>
          {!recent.length ? <p className="text-sm text-slate-500">No projects tracked yet.</p> : null}
          {projects.some((p) => p.status === "on-hold") ? (
            <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-[13px] font-medium text-rose-700 dark:bg-rose-950 dark:text-rose-300">On hold: {projects.filter((p) => p.status === "on-hold").map((p) => p.name).join(", ")}</p>
          ) : null}
        </Card>
      </div>
      {!projects.length ? <div className="mt-8"><EmptyState title="No projects in the pipeline" desc="Add projects to populate the development board." /></div> : null}
    </>
  );
}
