import "server-only";
import { cookies } from "next/headers";
import crypto from "node:crypto";
import { getDb, logActivity } from "./db";
import { signValue, verifySigned } from "./secret";
import type { Role, User } from "./types";

const COOKIE = "axiom_session";
const TTL_MS = 30 * 24 * 60 * 60 * 1000;

export async function createSession(userId: number): Promise<void> {
  const id = crypto.randomBytes(24).toString("hex");
  const expires = Date.now() + TTL_MS;
  getDb().prepare("INSERT INTO sessions (id, user_id, expires_at) VALUES (?,?,?)").run(id, userId, expires);
  const secure = (process.env.NEXT_PUBLIC_SITE_URL || "").startsWith("https://");
  const c = await cookies();
  c.set(COOKIE, `${id}.${signValue(id)}`, {
    httpOnly: true, sameSite: "lax", secure, path: "/", maxAge: Math.floor(TTL_MS / 1000),
  });
}

export async function destroySession(): Promise<void> {
  const c = await cookies();
  const raw = c.get(COOKIE)?.value;
  if (raw) {
    const [id, sig] = raw.split(".");
    if (id && sig && verifySigned(id, sig)) {
      try { getDb().prepare("DELETE FROM sessions WHERE id = ?").run(id); } catch { /* ok */ }
    }
  }
  c.delete(COOKIE);
}

export async function getCurrentUser(): Promise<User | null> {
  const c = await cookies();
  const raw = c.get(COOKIE)?.value;
  if (!raw) return null;
  const [id, sig] = raw.split(".");
  if (!id || !sig || !verifySigned(id, sig)) return null;
  const db = getDb();
  const row = db.prepare("SELECT user_id, expires_at FROM sessions WHERE id = ?").get(id) as { user_id: number; expires_at: number } | undefined;
  if (!row) return null;
  if (row.expires_at < Date.now()) {
    db.prepare("DELETE FROM sessions WHERE id = ?").run(id);
    return null;
  }
  const user = db.prepare("SELECT id, name, email, role, created_at FROM users WHERE id = ?").get(row.user_id) as User | undefined;
  return user ?? null;
}

const rank: Record<Role, number> = { viewer: 1, editor: 2, admin: 3 };
export async function requireUser(): Promise<User> {
  const u = await getCurrentUser();
  if (!u) throw new Error("UNAUTHENTICATED");
  return u;
}
export async function requireRole(min: Role): Promise<User> {
  const u = await requireUser();
  if (rank[u.role] < rank[min]) throw new Error("FORBIDDEN");
  return u;
}
export function safeNext(next: string | null): string {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
}
export { logActivity };
