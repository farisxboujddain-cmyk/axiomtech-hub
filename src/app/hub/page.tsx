import type { Metadata } from "next";
import Link from "next/link";
import { getStats, statusCounts, categoryCounts, listAnnouncements, listActivity, recentProjects, listProjects } from "@/lib/queries";
import { getCurrentUser } from "@/lib/auth";
import { PageHeader, Card, StatCard, StatusChart, CategoryDonut, EmptyState } from "@/components/ui/ui";
import { ProjectCard } from "@/components/ProjectCard";
import { Icon } from "@/components/ui/icons";
import { fmtDateTime } from "@/lib/format";

export const metadata: Metadata = { title: "Overview" };
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const stats = getStats();
  const announcements = listAnnouncements().slice(0, 4);
  const activity = listActivity(8);
  const recent = recentProjects(6);
  const products = listProjects({ onlyProducts: true }).slice(0, 8);
  const canEdit = user?.role === "admin" || user?.role === "editor";

  return (
    <>
      <PageHeader
        eyebrow="AXIOMTECH · Company overview"
        title={`Good to see you, ${user?.name?.split(" ")[0] ?? "there"}`}
        desc="The central control center for every AXIOMTECH project, product, department and delivery activity."
        action={canEdit ? <Link href="/hub/projects/new" className="btn btn-primary"><Icon name="plus" size={17} /> New project</Link> : undefined}
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5" aria-label="Company statistics">
        <StatCard label="Total projects" value={stats.total} sub={`${stats.archived} archived`} icon="folder" />
        <StatCard label="Active projects" value={stats.active} sub="In live operation" icon="activity" />
        <StatCard label="Under development" value={stats.development} sub="Build in progress" icon="code" />
        <StatCard label="Completed" value={stats.completed} sub="Delivered" icon="check" />
        <StatCard label="Avg. progress" value={`${stats.avgProgress}%`} sub={`${stats.products} ecosystem products`} icon="chart" />
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-3">
        <Card className="p-6 xl:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div><h2 className="font-extrabold text-navy-900 dark:text-white">Projects by status</h2><p className="text-[13px] text-slate-500">Live distribution across the portfolio</p></div>
            <Link href="/hub/projects" className="btn btn-ghost btn-sm">All projects →</Link>
          </div>
          <StatusChart data={statusCounts()} />
        </Card>
        <Card className="p-6">
          <h2 className="font-extrabold text-navy-900 dark:text-white">Portfolio by category</h2>
          <p className="mb-5 text-[13px] text-slate-500">Share of non-archived projects</p>
          <CategoryDonut data={categoryCounts()} />
        </Card>
      </section>

      <section className="mt-5 grid gap-5 xl:grid-cols-3">
        <div className="space-y-5 xl:col-span-2">
          <div className="flex items-end justify-between">
            <h2 className="text-xl font-extrabold text-navy-900 dark:text-white">AXIOMTECH products</h2>
            <Link href="/hub/products" className="text-sm font-bold text-accent hover:underline">View ecosystem →</Link>
          </div>
          {products.length ? (
            <div className="grid gap-4 md:grid-cols-2">
              {products.map((p) => <ProjectCard key={p.id} project={p} base="/products" />)}
            </div>
          ) : <EmptyState title="No products yet" desc="Mark projects as ecosystem products to feature them here." />}

          <h2 className="pt-2 text-xl font-extrabold text-navy-900 dark:text-white">Recently updated projects</h2>
          {recent.length ? (
            <div className="grid gap-4 md:grid-cols-2">
              {recent.map((p) => <ProjectCard key={p.id} project={p} />)}
            </div>
          ) : <EmptyState title="No projects yet" desc="Create the first project to populate the hub." action={canEdit ? <Link href="/hub/projects/new" className="btn btn-primary">Add project</Link> : undefined} />}
        </div>

        <div className="space-y-5">
          <Card className="p-6">
            <h2 className="flex items-center gap-2 font-extrabold text-navy-900 dark:text-white"><Icon name="megaphone" size={19} className="text-accent" /> Announcements</h2>
            <div className="mt-4 space-y-4">
              {announcements.length ? announcements.map((a) => (
                <article key={a.id} className="border-l-[3px] border-accent pl-3.5">
                  <p className="text-sm font-bold text-navy-900 dark:text-white">{a.pinned ? "📌 " : ""}{a.title}</p>
                  <p className="mt-1 line-clamp-3 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">{a.body}</p>
                  <p className="mt-1 text-[11px] text-slate-400">{fmtDateTime(a.created_at)}</p>
                </article>
              )) : <p className="text-sm text-slate-500">No announcements published yet.</p>}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-extrabold text-navy-900 dark:text-white"><Icon name="activity" size={19} className="text-accent" /> Recent activity</h2>
              <Link href="/hub/activity" className="text-[13px] font-bold text-accent hover:underline">View all</Link>
            </div>
            <ul className="mt-4 space-y-3.5">
              {activity.length ? activity.map((a) => (
                <li key={a.id} className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                  <div className="min-w-0">
                    <p className="text-[13px] leading-snug text-slate-700 dark:text-slate-200"><b>{a.actor}</b> {a.action.toLowerCase()}{a.detail ? ` — ${a.detail}` : ""}</p>
                    <p className="text-[11px] text-slate-400">{fmtDateTime(a.created_at)}{a.target ? ` · ${a.target}` : ""}</p>
                  </div>
                </li>
              )) : <li className="text-sm text-slate-500">No activity recorded yet.</li>}
            </ul>
          </Card>

          <Card className="p-6">
            <h2 className="font-extrabold text-navy-900 dark:text-white">At a glance</h2>
            <dl className="mt-4 grid grid-cols-2 gap-4 text-center">
              {[
                [String(stats.tasksOpen), "Open tasks"], [String(stats.tasksDone), "Done tasks"],
                [String(stats.docs), "Documents"], [String(stats.members), "Team accounts"],
              ].map(([v, l]) => (
                <div key={l} className="rounded-xl bg-navy-50 py-3.5 dark:bg-navy-950"><dt className="order-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{l}</dt><dd className="text-xl font-extrabold text-navy-900 dark:text-white">{v}</dd></div>
              ))}
            </dl>
            <Link href="/hub/development" className="btn btn-ghost mt-4 w-full">Open development board →</Link>
          </Card>
        </div>
      </section>
    </>
  );
}
