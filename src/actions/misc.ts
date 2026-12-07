"use server";
import { revalidatePath } from "next/cache";
import { getDb, logActivity } from "@/lib/db";
import { requireRole, requireUser } from "@/lib/auth";
import { announcementSchema, documentSchema, zodFieldErrors } from "@/lib/validation";
import { fail, ok, type FormState } from "@/lib/form-state";

export async function saveDocumentAction(_prev: FormState, fd: FormData): Promise<FormState> {
  let user;
  try { user = await requireRole("editor"); } catch { return fail("You do not have permission to manage documents."); }
  const parsed = documentSchema.safeParse({
    id: fd.get("id") || undefined, title: fd.get("title"), category: fd.get("category"),
    description: fd.get("description"), url: fd.get("url"), project_id: fd.get("project_id") || null,
  });
  if (!parsed.success) return { error: "Please fix the highlighted fields.", success: "", fieldErrors: zodFieldErrors(parsed.error) };
  const d = parsed.data; const db = getDb();
  if (d.id) {
    db.prepare("UPDATE documents SET title=?, category=?, description=?, url=?, project_id=?, updated_at=datetime('now') WHERE id=?")
      .run(d.title, d.category, d.description, d.url, d.project_id ?? null, d.id);
    logActivity(user, "Updated document", `#${d.id}`, d.title);
  } else {
    const info = db.prepare("INSERT INTO documents (title,category,description,url,project_id,created_by) VALUES (?,?,?,?,?,?)")
      .run(d.title, d.category, d.description, d.url, d.project_id ?? null, user.id);
    logActivity(user, "Created document", `#${info.lastInsertRowid}`, d.title);
  }
  revalidatePath("/documents"); revalidatePath("/");
  return ok("Document saved.");
}
export async function deleteDocumentAction(fd: FormData): Promise<void> {
  const user = await requireRole("editor");
  const id = Number(fd.get("id"));
  const row = getDb().prepare("SELECT title FROM documents WHERE id = ?").get(id) as { title: string } | undefined;
  getDb().prepare("DELETE FROM documents WHERE id = ?").run(id);
  if (row) logActivity(user, "Deleted document", `#${id}`, row.title);
  revalidatePath("/documents");
}
export async function createAnnouncementAction(_prev: FormState, fd: FormData): Promise<FormState> {
  let user;
  try { user = await requireRole("admin"); } catch { return fail("Only administrators can publish announcements."); }
  const parsed = announcementSchema.safeParse({ title: fd.get("title"), body: fd.get("body"), pinned: fd.get("pinned") ? 1 : 0 });
  if (!parsed.success) return { error: "Please fix the highlighted fields.", success: "", fieldErrors: zodFieldErrors(parsed.error) };
  const d = parsed.data;
  const info = getDb().prepare("INSERT INTO announcements (title,body,pinned,created_by) VALUES (?,?,?,?)").run(d.title, d.body, d.pinned, user.id);
  logActivity(user, "Published announcement", `#${info.lastInsertRowid}`, d.title);
  revalidatePath("/"); revalidatePath("/settings"); revalidatePath("/activity");
  return ok("Announcement published.");
}
export async function deleteAnnouncementAction(fd: FormData): Promise<void> {
  const user = await requireRole("admin");
  const id = Number(fd.get("id"));
  getDb().prepare("DELETE FROM announcements WHERE id = ?").run(id);
  logActivity(user, "Deleted announcement", `#${id}`);
  revalidatePath("/"); revalidatePath("/settings");
}
export async function updateProfileAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser();
  const name = String(fd.get("name") ?? "").trim();
  if (name.length < 2) return fail("Name must be at least 2 characters.");
  getDb().prepare("UPDATE users SET name = ? WHERE id = ?").run(name, user.id);
  logActivity({ ...user, name }, "Updated profile", user.email, name);
  revalidatePath("/settings"); revalidatePath("/profile");
  return ok("Profile updated.");
}
export async function setUserRoleAction(fd: FormData): Promise<void> {
  const user = await requireRole("admin");
  const id = Number(fd.get("id")); const role = String(fd.get("role"));
  if (!["admin", "editor", "viewer"].includes(role) || id === user.id) return;
  getDb().prepare("UPDATE users SET role = ? WHERE id = ?").run(role, id);
  const target = getDb().prepare("SELECT email FROM users WHERE id = ?").get(id) as { email: string } | undefined;
  logActivity(user, "Changed role", target?.email ?? `#${id}`, role);
  revalidatePath("/settings");
}
