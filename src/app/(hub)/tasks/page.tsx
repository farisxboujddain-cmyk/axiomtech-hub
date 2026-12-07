import type { Metadata } from "next";
import Link from "next/link";
import { listTasks, allProjectsSimple } from "@/lib/queries";
import { getCurrentUser } from "@/lib/auth";
import { PageHeader, Card, StatusBadge, EmptyState } from "@/components/ui/ui";
import { ConfirmButton, TaskForm } from "@/components/ui/forms";
import { toggleTaskAction, deleteTaskAction } from "@/actions/projects";

export const metadata: Metadata = { title: "Tasks" };
export const dynamic = "force-dynamic";

export default async function TasksPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const user = await getCurrentUser();
  const canEdit = user?.role === "admin" || user?.role === "editor";
  const tasks = listTasks(null, status || undefined);
  const all = listTasks();
  const counts = { todo: all.filter((t) => t.status === "todo").length, "in-progress": all.filter((t) => t.status === "in-progress").length, done: all.filter((t) => t.status === "done").length };

  return (
    <>
      <PageHeader eyebrow="Delivery tracking" title="Tasks" desc="All tasks and milestones across AXIOMTECH projects. Editors can create tasks, move them through statuses, and assign ownership." />

      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter by status">
        {[["", `All (${all.length})`], ["todo", `To do (${counts.todo})`], ["in-progress", `In progress (${counts["in-progress"]})`], ["done", `Done (${counts.done})`]].map(([v, l]) => (
          <Link key={v || "all"} href={v ? `/tasks?status=${v}` : "/tasks"} aria-current={(status ?? "") === v ? "page" : undefined}
            className={`btn btn-sm ${((status ?? "") === v) ? "btn-primary" : "btn-ghost"}`}>{l}</Link>
        ))}
      </div>

      {canEdit ? (
        <Card className="mb-6 p-5">
          <h2 className="mb-4 font-extrabold text-navy-900 dark:text-white">New task</h2>
          <TaskForm mode="list" projects={allProjectsSimple()} />
        </Card>
      ) : null}

      {tasks.length ? (
        <Card className="divide-y divide-slate-100 dark:divide-navy-800">
          {tasks.map((t) => (
            <div key={t.id} className="flex flex-wrap items-center gap-3 px-5 py-4">
              <div className="min-w-0 flex-1">
                <p className={`font-semibold ${t.status === "done" ? "text-slate-400 line-through" : "text-navy-900 dark:text-white"}`}>{t.title}</p>
                <p className="mt-0.5 text-[13px] text-slate-500">
                  {t.project_name ? <Link href={`/projects/${t.project_slug}`} className="font-semibold text-accent hover:underline">{t.project_name}</Link> : "Company-wide"}
                  {t.milestone ? ` · Milestone: ${t.milestone}` : ""}{t.assignee ? ` · ${t.assignee}` : ""}{t.due_date ? ` · Due ${t.due_date}` : ""}
                </p>
              </div>
              <StatusBadge status={t.status} />
              {canEdit ? (
                <div className="flex items-center gap-2">
                  <form action={toggleTaskAction} className="flex gap-1.5">
                    <input type="hidden" name="id" value={t.id} />
                    {t.status !== "in-progress" ? <button type="submit" name="status" value="in-progress" className="btn btn-ghost btn-sm">Start</button> : null}
                    {t.status !== "done" ? <button type="submit" name="status" value="done" className="btn btn-accent btn-sm">Mark done</button> : <button type="submit" name="status" value="todo" className="btn btn-ghost btn-sm">Reopen</button>}
                  </form>
                  <form action={deleteTaskAction}><input type="hidden" name="id" value={t.id} /><ConfirmButton label="Delete" confirmText={`Delete task "${t.title}"?`} className="btn btn-ghost btn-sm text-rose-600" /></form>
                </div>
              ) : null}
            </div>
          ))}
        </Card>
      ) : <EmptyState title="No tasks in this view" desc="Tasks appear here as editors create them on projects or company-wide." />}
    </>
  );
}
