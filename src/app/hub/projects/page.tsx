import type { Metadata } from "next";
import Link from "next/link";
import { listProjects } from "@/lib/queries";
import { getCurrentUser } from "@/lib/auth";
import { PageHeader, EmptyState, StatusBadge } from "@/components/ui/ui";
import { ProjectCard } from "@/components/ProjectCard";
import { Icon } from "@/components/ui/icons";
import { PROJECT_CATEGORIES, PROJECT_STATUSES, statusLabel } from "@/lib/site";
import type { Project } from "@/lib/types";

export const metadata: Metadata = { title: "All Projects" };
export const dynamic = "force-dynamic";

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string; category?: string; archived?: string }> }) {
  const sp = await searchParams;
  const user = await getCurrentUser();
  const canEdit = user?.role === "admin" || user?.role === "editor";
  const showArchived = sp.archived === "1";
  const projects = listProjects({ q: sp.q ?? "", status: sp.status ?? "", category: sp.category ?? "", includeArchived: showArchived });
  const visible = showArchived ? projects : projects;
  const archCount = listProjects({ includeArchived: true }).filter((p) => p.status === "archived").length;

  return (
    <>
      <PageHeader eyebrow="Portfolio management" title="All Projects" desc="Every AXIOMTECH project in one place — search, filter, and open a project to manage its tasks, milestones, links and media."
        action={canEdit ? <Link href="/hub/projects/new" className="btn btn-primary"><Icon name="plus" size={17} /> Add project</Link> : undefined} />

      <form className="card mb-6 flex flex-col gap-3 p-4 md:flex-row md:items-end" role="search" aria-label="Filter projects">
        <label className="flex-1"><span className="label">Search</span>
          <span className="relative block"><span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"><Icon name="search" size={17} /></span>
          <input name="q" defaultValue={sp.q ?? ""} className="input pl-10" placeholder="Search name, description or technology…" /></span>
        </label>
        <label><span className="label">Status</span>
          <select name="status" defaultValue={sp.status ?? ""} className="input md:w-48">
            <option value="">All statuses</option>
            {PROJECT_STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
          </select>
        </label>
        <label><span className="label">Category</span>
          <select name="category" defaultValue={sp.category ?? ""} className="input md:w-52">
            <option value="">All categories</option>
            {PROJECT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-2 pb-2.5 text-sm font-medium"><input type="checkbox" name="archived" value="1" defaultChecked={showArchived} className="h-4 w-4 accent-blue-600" /> Include archived</label>
        <button type="submit" className="btn btn-primary">Apply filters</button>
        {(sp.q || sp.status || sp.category || showArchived) ? <Link href="/hub/projects" className="btn btn-ghost">Clear</Link> : null}
      </form>

      <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">{visible.length} project{visible.length === 1 ? "" : "s"} shown{archCount ? ` · ${archCount} archived in total` : ""}</p>

      {visible.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((p: Project) => <ProjectCard key={p.id} project={p} />)}
        </div>
      ) : (
        <EmptyState title="No projects match" desc="Try a different search or filter — or add a new project if you are an editor."
          action={canEdit ? <Link href="/hub/projects/new" className="btn btn-primary">Add project</Link> : undefined} />
      )}
      {/* status legend */}
      <div className="mt-8 flex flex-wrap gap-2" aria-label="Status legend">
        {PROJECT_STATUSES.map((s) => <StatusBadge key={s} status={s} />)}
      </div>
    </>
  );
}
