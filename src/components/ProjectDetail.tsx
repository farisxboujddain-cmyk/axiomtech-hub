import Link from "next/link";
import type { Project } from "@/lib/types";
import { fmtDate } from "@/lib/format";
import { parseTechServer } from "./ui/tech-helper";
import { Card, StatusBadge, ProgressBar, ProjectAvatar, TechTags, BackLink, EmptyState } from "./ui/ui";
import { Icon } from "./ui/icons";
import { ConfirmButton, TaskForm } from "./ui/forms";
import { archiveProjectAction, restoreProjectAction, deleteProjectAction, toggleTaskAction, deleteTaskAction } from "@/actions/projects";
import { listTasks, listMilestones } from "@/lib/queries";
import { getDb } from "@/lib/db";

function LinkRow({ label, url, icon }: { label: string; url: string; icon: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-4 py-3 dark:border-navy-800">
      <span className="flex items-center gap-2.5 text-sm font-semibold text-navy-900 dark:text-slate-100"><Icon name={icon} size={17} className="text-accent" />{label}</span>
      {url ? (
        <a href={url} target={url.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-bold text-accent hover:underline">Open <Icon name="external" size={14} /></a>
      ) : <span className="text-[13px] text-slate-400">Not set yet</span>}
    </div>
  );
}

export function ProjectDetail({ project, role, backHref, backLabel }: { project: Project; role: string; backHref: string; backLabel: string }) {
  const canEdit = role === "admin" || role === "editor";
  const isAdmin = role === "admin";
  const tasks = listTasks(project.id);
  const milestones = listMilestones(project.id);
  const docs = getDb().prepare("SELECT * FROM documents WHERE project_id = ? ORDER BY updated_at DESC").all(project.id) as { id: number; title: string; category: string; url: string; updated_at: string }[];
  const tech = parseTechServer(project.technologies);
  const done = tasks.filter((t) => t.status === "done").length;

  return (
    <>
      <BackLink href={backHref} label={backLabel} />
      {/* Header */}
      <div className="card overflow-hidden">
        <div className="bg-navy-900 px-6 py-7 sm:px-8">
          <div className="flex flex-wrap items-start gap-5">
            <span className="grid h-[72px] w-[72px] shrink-0 place-items-center rounded-2xl bg-white text-xl font-extrabold text-navy-900">{project.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("")}</span>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold uppercase tracking-[.18em] text-navy-300">{project.is_product ? "AXIOMTECH Product" : "AXIOMTECH Project"} · {project.category}</p>
              <h1 className="display mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{project.name}</h1>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-navy-100/85">{project.description || "No description has been added for this project yet."}</p>
            </div>
            <StatusBadge status={project.status} />
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {canEdit ? <Link href={`/hub/projects/${project.slug}/edit`} className="btn bg-white text-navy-900 hover:bg-navy-50"><Icon name="edit" size={16} /> Edit project</Link> : null}
            {isAdmin && project.status !== "archived" ? (
              <form action={archiveProjectAction}><input type="hidden" name="id" value={project.id} /><ConfirmButton label="Archive" confirmText={`Archive ${project.name}? It will be hidden from active lists.`} className="btn bg-white/15 text-white hover:bg-white/25" /></form>
            ) : null}
            {canEdit && project.status === "archived" ? (
              <form action={restoreProjectAction}><input type="hidden" name="id" value={project.id} /><button type="submit" className="btn bg-white text-navy-900 hover:bg-navy-50">Restore project</button></form>
            ) : null}
            {isAdmin ? (
              <form action={deleteProjectAction}><input type="hidden" name="id" value={project.id} /><ConfirmButton label="Delete" confirmText={`Permanently delete ${project.name} and its tasks? This cannot be undone.`} className="btn btn-danger" /></form>
            ) : null}
          </div>
        </div>
        <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_340px]">
          <div>
            <div className="flex items-end justify-between">
              <h2 className="font-extrabold text-navy-900 dark:text-white">Development progress</h2>
              <span className="text-2xl font-extrabold text-navy-900 dark:text-white">{project.progress}%</span>
            </div>
            <ProgressBar value={project.progress} className="mt-3" />
            <p className="mt-2 text-[13px] text-slate-500">{done} of {tasks.length} tracked tasks complete</p>

            <h3 className="mt-8 font-bold text-navy-900 dark:text-white">Technologies used</h3>
            <div className="mt-2.5"><TechTags raw={project.technologies} /></div>
            {tech.length === 0 ? <p className="text-[13px] text-slate-400">Add technologies when editing this project.</p> : null}

            <h3 className="mt-8 font-bold text-navy-900 dark:text-white">Links</h3>
            <div className="mt-3 space-y-2.5">
              <LinkRow label="GitHub repository" url={project.github_url} icon="code" />
              <LinkRow label="Live application" url={project.live_url} icon="globe" />
              <LinkRow label="Documentation" url={project.docs_url} icon="doc" />
            </div>
            <p className="mt-3 text-[12px] text-slate-400">Links are maintained by project owners in this hub. Empty means not recorded yet — nothing is claimed until set.</p>
          </div>

          <aside className="space-y-2.5" aria-label="Project facts">
            {[
              ["Category", project.category],
              ["Department", project.department_name ?? "—"],
              ["Status", project.status.replace(/-/g, " ")],
              ["Created", fmtDate(project.created_at)],
              ["Last updated", fmtDate(project.updated_at)],
              ["Ecosystem product", project.is_product ? "Yes" : "No"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between rounded-xl bg-navy-50 px-4 py-3 dark:bg-navy-950">
                <span className="text-[12px] font-semibold uppercase tracking-wide text-slate-500">{k}</span>
                <b className="text-sm capitalize text-navy-900 dark:text-white">{v}</b>
              </div>
            ))}
          </aside>
        </div>
      </div>

      {/* Media */}
      <h2 className="mb-4 mt-10 text-xl font-extrabold text-navy-900 dark:text-white">Screenshots &amp; media</h2>
      {project.media_url ? (
        <div className="card overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.media_url} alt={`${project.name} preview`} className="max-h-[420px] w-full object-cover" />
          <p className="px-5 py-3 text-[12px] text-slate-400">Recorded media for {project.name}. Replace the URL when editing the project.</p>
        </div>
      ) : (
        <EmptyState title="No media recorded" desc="Add a screenshot or media URL when editing this project." />
      )}

      <div className="mt-10 grid gap-6 xl:grid-cols-[1fr_360px]">
        {/* Tasks */}
        <section aria-label="Project tasks">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-navy-900 dark:text-white">Tasks &amp; milestones</h2>
            <span className="text-sm text-slate-500">{done}/{tasks.length} done</span>
          </div>
          {milestones.length ? (
            <div className="mb-4 flex flex-wrap gap-2">
              {milestones.map((m) => (
                <span key={m.milestone} className="rounded-full bg-navy-900 px-3 py-1.5 text-[12px] font-bold text-white dark:bg-navy-700">{m.milestone}: {m.done}/{m.n}</span>
              ))}
            </div>
          ) : null}
          <Card className="divide-y divide-slate-100 dark:divide-navy-800">
            {tasks.length ? tasks.map((t) => (
              <div key={t.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold ${t.status === "done" ? "bg-emerald-500 text-white" : t.status === "in-progress" ? "bg-accent text-white" : "bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-300"}`}>{t.status === "done" ? "✓" : ""}</span>
                <div className="min-w-0 flex-1">
                  <p className={`text-sm font-semibold ${t.status === "done" ? "text-slate-400 line-through" : "text-navy-900 dark:text-white"}`}>{t.title}</p>
                  <p className="text-[12px] text-slate-500">{t.milestone || "No milestone"}{t.assignee ? ` · ${t.assignee}` : ""}{t.due_date ? ` · Due ${t.due_date}` : ""}</p>
                </div>
                <StatusBadge status={t.status} />
                {canEdit ? (
                  <div className="flex items-center gap-2">
                    <form action={toggleTaskAction} className="flex gap-1">
                      <input type="hidden" name="id" value={t.id} />
                      {t.status !== "in-progress" ? <button type="submit" name="status" value="in-progress" className="btn btn-ghost btn-sm">Start</button> : null}
                      {t.status !== "done" ? <button type="submit" name="status" value="done" className="btn btn-accent btn-sm">Done</button> : <button type="submit" name="status" value="todo" className="btn btn-ghost btn-sm">Reopen</button>}
                    </form>
                    <form action={deleteTaskAction}><input type="hidden" name="id" value={t.id} /><ConfirmButton label="Delete" confirmText={`Delete task "${t.title}"?`} className="btn btn-ghost btn-sm text-rose-600" /></form>
                  </div>
                ) : null}
              </div>
            )) : <p className="px-5 py-8 text-center text-sm text-slate-500">No tasks yet for this project.</p>}
          </Card>

          {canEdit ? (
            <Card className="mt-4 p-5">
              <h3 className="mb-4 font-bold text-navy-900 dark:text-white">Add a task</h3>
              <TaskForm mode="project" fixedProjectId={project.id} />
            </Card>
          ) : null}
        </section>

        {/* Linked documents */}
        <section aria-label="Project documents">
          <h2 className="mb-4 text-xl font-extrabold text-navy-900 dark:text-white">Linked documents</h2>
          {docs.length ? (
            <div className="space-y-3">
              {docs.map((d) => (
                <div key={d.id} className="card flex items-center gap-3 p-4">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy-50 text-navy-700 dark:bg-navy-950 dark:text-navy-100"><Icon name="doc" size={19} /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-navy-900 dark:text-white">{d.title}</p>
                    <p className="text-[12px] text-slate-500">{d.category} · Updated {fmtDate(d.updated_at)}</p>
                  </div>
                  {d.url ? <a href={d.url} target={d.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="text-sm font-bold text-accent hover:underline">Open</a> : <span className="text-[12px] text-slate-400">No link</span>}
                </div>
              ))}
              <Link href="/hub/documents" className="btn btn-ghost w-full">Open Documents center →</Link>
            </div>
          ) : (
            <EmptyState title="No documents linked" desc="Link documents to this project from the Documents center." />
          )}
          <Card className="mt-4 p-5">
            <h3 className="font-bold text-navy-900 dark:text-white">Project identity</h3>
            <div className="mt-3 flex items-center gap-3"><ProjectAvatar name={project.name} /><div><p className="text-sm font-bold text-navy-900 dark:text-white">{project.name}</p><p className="text-[12px] text-slate-500">Standalone AXIOMTECH project record · /{project.slug}</p></div></div>
            <p className="mt-3 text-[13px] leading-relaxed text-slate-500 dark:text-slate-400">This product keeps its own identity and codebase within the AXIOMTECH ecosystem. The hub tracks profile, status and milestones only.</p>
          </Card>
        </section>
      </div>
    </>
  );
}
