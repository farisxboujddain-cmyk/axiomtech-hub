import "server-only";
import { getDb } from "./db";
import { escapeLike } from "./format";
import type { Activity, Announcement, Department, DocumentItem, Project, TaskItem } from "./types";

export function getStats() {
  const db = getDb();
  const one = (sql: string) => (db.prepare(sql).get() as { n: number }).n;
  const total = one("SELECT COUNT(*) n FROM projects WHERE status != 'archived'");
  const archived = one("SELECT COUNT(*) n FROM projects WHERE status = 'archived'");
  const active = one("SELECT COUNT(*) n FROM projects WHERE status = 'active'");
  const completed = one("SELECT COUNT(*) n FROM projects WHERE status = 'completed'");
  const development = one("SELECT COUNT(*) n FROM projects WHERE status = 'in-development'");
  const planning = one("SELECT COUNT(*) n FROM projects WHERE status = 'planning'");
  const products = one("SELECT COUNT(*) n FROM projects WHERE is_product = 1 AND status != 'archived'");
  const tasksOpen = one("SELECT COUNT(*) n FROM tasks WHERE status != 'done'");
  const tasksDone = one("SELECT COUNT(*) n FROM tasks WHERE status = 'done'");
  const docs = one("SELECT COUNT(*) n FROM documents");
  const members = one("SELECT COUNT(*) n FROM users");
  const avg = (db.prepare("SELECT AVG(progress) a FROM projects WHERE status != 'archived'").get() as { a: number | null }).a;
  return { total, archived, active, completed, development, planning, products, tasksOpen, tasksDone, docs, members, avgProgress: Math.round(avg ?? 0) };
}
export function statusCounts(): { status: string; n: number }[] {
  return getDb().prepare("SELECT status, COUNT(*) n FROM projects GROUP BY status ORDER BY n DESC").all() as { status: string; n: number }[];
}
export function categoryCounts(): { category: string; n: number }[] {
  return getDb().prepare("SELECT category, COUNT(*) n FROM projects WHERE status != 'archived' GROUP BY category ORDER BY n DESC").all() as { category: string; n: number }[];
}
export function listProjects(opts: { q?: string; status?: string; category?: string; department?: string; onlyProducts?: boolean; includeArchived?: boolean } = {}): Project[] {
  const where: string[] = [];
  const params: unknown[] = [];
  if (!opts.includeArchived) where.push("p.status != 'archived'");
  if (opts.onlyProducts) where.push("p.is_product = 1");
  if (opts.status) { where.push("p.status = ?"); params.push(opts.status); }
  if (opts.category) { where.push("p.category = ?"); params.push(opts.category); }
  if (opts.department) { where.push("d.slug = ?"); params.push(opts.department); }
  if (opts.q) { where.push("(p.name LIKE ? ESCAPE '\\' OR p.description LIKE ? ESCAPE '\\' OR p.technologies LIKE ? ESCAPE '\\')"); const like = `%${escapeLike(opts.q)}%`; params.push(like, like, like); }
  const sql = `SELECT p.*, d.name AS department_name,
      (SELECT COUNT(*) FROM tasks t WHERE t.project_id = p.id) AS task_total,
      (SELECT COUNT(*) FROM tasks t WHERE t.project_id = p.id AND t.status = 'done') AS task_done
    FROM projects p LEFT JOIN departments d ON d.id = p.department_id
    ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY p.featured DESC, p.updated_at DESC`;
  return getDb().prepare(sql).all(...params) as Project[];
}
export function getProject(slug: string): Project | null {
  const row = getDb().prepare(`SELECT p.*, d.name AS department_name FROM projects p LEFT JOIN departments d ON d.id = p.department_id WHERE p.slug = ?`).get(slug) as Project | undefined;
  return row ?? null;
}
export function listDepartments(): Department[] {
  return getDb().prepare(`SELECT d.*, COUNT(p.id) AS project_count,
    SUM(CASE WHEN p.status IN ('active','in-development') THEN 1 ELSE 0 END) AS active_count
    FROM departments d LEFT JOIN projects p ON p.department_id = d.id GROUP BY d.id ORDER BY d.name`).all() as Department[];
}
export function getDepartment(slug: string): Department | null {
  const row = getDb().prepare(`SELECT d.*, COUNT(p.id) AS project_count,
    SUM(CASE WHEN p.status IN ('active','in-development') THEN 1 ELSE 0 END) AS active_count
    FROM departments d LEFT JOIN projects p ON p.department_id = d.id WHERE d.slug = ? GROUP BY d.id`).get(slug) as Department | undefined;
  return row ?? null;
}
export function listTasks(projectId?: number | null, status?: string): TaskItem[] {
  const where: string[] = []; const params: unknown[] = [];
  if (projectId) { where.push("t.project_id = ?"); params.push(projectId); }
  if (status) { where.push("t.status = ?"); params.push(status); }
  return getDb().prepare(`SELECT t.*, p.name AS project_name, p.slug AS project_slug FROM tasks t LEFT JOIN projects p ON p.id = t.project_id
    ${where.length ? "WHERE " + where.join(" AND ") : ""} ORDER BY CASE t.status WHEN 'in-progress' THEN 0 WHEN 'todo' THEN 1 ELSE 2 END, t.due_date ASC, t.updated_at DESC`).all(...params) as TaskItem[];
}
export function listMilestones(projectId: number) {
  return getDb().prepare("SELECT milestone, COUNT(*) n, SUM(CASE WHEN status='done' THEN 1 ELSE 0 END) done FROM tasks WHERE project_id = ? AND milestone != '' GROUP BY milestone ORDER BY milestone").all(projectId) as { milestone: string; n: number; done: number }[];
}
export function listDocuments(q = ""): DocumentItem[] {
  const like = `%${escapeLike(q)}%`;
  const sql = q
    ? "SELECT d.*, p.name AS project_name, p.slug AS project_slug FROM documents d LEFT JOIN projects p ON p.id = d.project_id WHERE d.title LIKE ? ESCAPE '\\' OR d.description LIKE ? ESCAPE '\\' ORDER BY d.updated_at DESC"
    : "SELECT d.*, p.name AS project_name, p.slug AS project_slug FROM documents d LEFT JOIN projects p ON p.id = d.project_id ORDER BY d.updated_at DESC";
  return (q ? getDb().prepare(sql).all(like, like) : getDb().prepare(sql).all()) as DocumentItem[];
}
export function listAnnouncements(): Announcement[] {
  return getDb().prepare("SELECT * FROM announcements ORDER BY pinned DESC, created_at DESC").all() as Announcement[];
}
export function listActivity(limit = 50): Activity[] {
  return getDb().prepare("SELECT * FROM activity_log ORDER BY id DESC LIMIT ?").all(limit) as Activity[];
}
export function recentProjects(n = 6): Project[] { return listProjects({ includeArchived: false }).slice(0, n); }
export function allDepartmentsSimple(): { id: number; name: string; slug: string }[] {
  return getDb().prepare("SELECT id, name, slug FROM departments ORDER BY name").all() as { id: number; name: string; slug: string }[];
}
export function allProjectsSimple(): { id: number; name: string; slug: string }[] {
  return getDb().prepare("SELECT id, name, slug FROM projects ORDER BY name").all() as { id: number; name: string; slug: string }[];
}
