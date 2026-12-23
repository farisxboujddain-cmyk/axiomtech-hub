"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb, slugify, logActivity } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { projectSchema, taskSchema, zodFieldErrors, techList } from "@/lib/validation";
import { fail, ok, type FormState } from "@/lib/form-state";
import type { Project } from "@/lib/types";

function uniqueSlug(db: ReturnType<typeof getDb>, base: string, exceptId?: number): string {
  let slug = slugify(base); let n = 2;
  for (;;) {
    const row = db.prepare("SELECT id FROM projects WHERE slug = ?").get(slug) as { id: number } | undefined;
    if (!row || row.id === exceptId) return slug;
    slug = `${slugify(base)}-${n++}`;
  }
}
function readProject(fd: FormData) {
  return projectSchema.safeParse({
    id: fd.get("id") || undefined, name: fd.get("name"), description: fd.get("description"),
    category: fd.get("category"), status: fd.get("status"), progress: fd.get("progress"),
    technologies: fd.get("technologies"), github_url: fd.get("github_url"), live_url: fd.get("live_url"),
    docs_url: fd.get("docs_url"), media_url: fd.get("media_url"),
    department_id: fd.get("department_id") || null,
    is_product: fd.get("is_product") ? 1 : 0, featured: fd.get("featured") ? 1 : 0,
  });
}

export async function saveProjectAction(_prev: FormState, fd: FormData): Promise<FormState> {
  let user;
  try { user = await requireRole("editor"); } catch { return fail("You do not have permission to manage projects."); }
  const parsed = readProject(fd);
  if (!parsed.success) return { error: "Please fix the highlighted fields.", success: "", fieldErrors: zodFieldErrors(parsed.error) };
  const d = parsed.data; const db = getDb();
  const tech = JSON.stringify(techList(d.technologies));
  if (d.id) {
    const existing = db.prepare("SELECT * FROM projects WHERE id = ?").get(d.id) as Project | undefined;
    if (!existing) return fail("Project not found.");
    db.prepare(`UPDATE projects SET name=?, description=?, category=?, status=?, progress=?, technologies=?,
      github_url=?, live_url=?, docs_url=?, media_url=?, department_id=?, is_product=?, featured=?, updated_at=datetime('now') WHERE id=?`)
      .run(d.name, d.description, d.category, d.status, d.progress, tech, d.github_url, d.live_url, d.docs_url, d.media_url, d.department_id ?? null, d.is_product, d.featured, d.id);
    logActivity(user, "Updated project", existing.slug, d.name);
    revalidatePath(`/projects/${existing.slug}`); revalidatePath("/projects"); revalidatePath("/"); revalidatePath("/products");
    redirect(`/hub/projects/${existing.slug}`);
  }
  const slug = uniqueSlug(db, d.name);
  db.prepare(`INSERT INTO projects (slug,name,description,category,status,progress,technologies,github_url,live_url,docs_url,media_url,department_id,is_product,featured,created_by)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
    .run(slug, d.name, d.description, d.category, d.status, d.progress, tech, d.github_url, d.live_url, d.docs_url, d.media_url, d.department_id ?? null, d.is_product, d.featured, user.id);
  logActivity(user, "Created project", slug, d.name);
  revalidatePath("/projects"); revalidatePath("/"); revalidatePath("/products");
  redirect(`/hub/projects/${slug}`);
}

export async function archiveProjectAction(fd: FormData): Promise<void> {
  const user = await requireRole("admin");
  const id = Number(fd.get("id")); const db = getDb();
  const p = db.prepare("SELECT * FROM projects WHERE id = ?").get(id) as Project | undefined;
  if (!p) return;
  db.prepare("UPDATE projects SET status='archived', updated_at=datetime('now') WHERE id=?").run(id);
  logActivity(user, "Archived project", p.slug, p.name);
  revalidatePath("/projects"); revalidatePath("/"); revalidatePath(`/projects/${p.slug}`);
}
export async function restoreProjectAction(fd: FormData): Promise<void> {
  const user = await requireRole("editor");
  const id = Number(fd.get("id")); const db = getDb();
  const p = db.prepare("SELECT * FROM projects WHERE id = ?").get(id) as Project | undefined;
  if (!p) return;
  db.prepare("UPDATE projects SET status='planning', updated_at=datetime('now') WHERE id=?").run(id);
  logActivity(user, "Restored project", p.slug, p.name);
  revalidatePath("/projects"); revalidatePath(`/projects/${p.slug}`);
}
export async function deleteProjectAction(fd: FormData): Promise<void> {
  const user = await requireRole("admin");
  const id = Number(fd.get("id")); const db = getDb();
  const p = db.prepare("SELECT * FROM projects WHERE id = ?").get(id) as Project | undefined;
  if (!p) return;
  db.prepare("DELETE FROM projects WHERE id = ?").run(id);
  logActivity(user, "Deleted project", p.slug, p.name);
  revalidatePath("/projects"); revalidatePath("/"); revalidatePath("/products");
  redirect("/hub/projects");
}

export async function saveTaskAction(_prev: FormState, fd: FormData): Promise<FormState> {
  let user;
  try { user = await requireRole("editor"); } catch { return fail("You do not have permission to manage tasks."); }
  const parsed = taskSchema.safeParse({
    id: fd.get("id") || undefined, project_id: fd.get("project_id") || null, title: fd.get("title"),
    milestone: fd.get("milestone"), status: fd.get("status"), assignee: fd.get("assignee"), due_date: fd.get("due_date"),
  });
  if (!parsed.success) return { error: "Please fix the highlighted fields.", success: "", fieldErrors: zodFieldErrors(parsed.error) };
  const d = parsed.data; const db = getDb();
  if (d.id) {
    db.prepare("UPDATE tasks SET project_id=?, title=?, milestone=?, status=?, assignee=?, due_date=?, updated_at=datetime('now') WHERE id=?")
      .run(d.project_id ?? null, d.title, d.milestone, d.status, d.assignee, d.due_date, d.id);
    logActivity(user, "Updated task", `#${d.id}`, d.title);
  } else {
    const info = db.prepare("INSERT INTO tasks (project_id,title,milestone,status,assignee,due_date,created_by) VALUES (?,?,?,?,?,?,?)")
      .run(d.project_id ?? null, d.title, d.milestone, d.status, d.assignee, d.due_date || null, user.id);
    logActivity(user, "Created task", `#${info.lastInsertRowid}`, d.title);
  }
  revalidatePath("/tasks"); revalidatePath("/development"); revalidatePath("/");
  if (d.project_id) {
    const p = db.prepare("SELECT slug FROM projects WHERE id = ?").get(d.project_id) as { slug: string } | undefined;
    if (p) revalidatePath(`/projects/${p.slug}`);
  }
  return ok("Task saved.");
}
export async function toggleTaskAction(fd: FormData): Promise<void> {
  const user = await requireRole("editor");
  const id = Number(fd.get("id")); const db = getDb();
  const t = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id) as { title: string; status: string; project_id: number | null } | undefined;
  if (!t) return;
  const next = fd.get("status") === "done" ? "done" : fd.get("status") === "in-progress" ? "in-progress" : "todo";
  db.prepare("UPDATE tasks SET status=?, updated_at=datetime('now') WHERE id=?").run(next, id);
  logActivity(user, "Task status", `#${id}`, `${t.title} → ${next}`);
  revalidatePath("/tasks"); revalidatePath("/development"); revalidatePath("/");
  if (t.project_id) {
    const p = db.prepare("SELECT slug FROM projects WHERE id = ?").get(t.project_id) as { slug: string } | undefined;
    if (p) revalidatePath(`/projects/${p.slug}`);
  }
}
export async function deleteTaskAction(fd: FormData): Promise<void> {
  const user = await requireRole("editor");
  const id = Number(fd.get("id")); const db = getDb();
  const t = db.prepare("SELECT title FROM tasks WHERE id = ?").get(id) as { title: string } | undefined;
  db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
  if (t) logActivity(user, "Deleted task", `#${id}`, t.title);
  revalidatePath("/tasks"); revalidatePath("/development"); revalidatePath("/");
}
