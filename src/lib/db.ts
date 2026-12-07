import "server-only";
import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

export function dataDir(): string {
  const d = process.env.AXIOMTECH_DATA_DIR || path.join(process.cwd(), "data");
  fs.mkdirSync(d, { recursive: true });
  return d;
}

declare global { var __axiomDb: InstanceType<typeof Database> | undefined; }

export function getDb(): InstanceType<typeof Database> {
  if (!global.__axiomDb) {
    const db = new Database(path.join(dataDir(), "axiomtech.db"));
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    const schemaPath = path.join(process.cwd(), "db", "schema.sql");
    db.exec(fs.readFileSync(schemaPath, "utf8"));
    global.__axiomDb = db;
  }
  return global.__axiomDb;
}
export function slugify(s: string): string {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item";
}
export function parseTech(json: string): string[] {
  try { const v = JSON.parse(json); return Array.isArray(v) ? v.map(String).filter(Boolean) : []; } catch { return []; }
}
export function logActivity(user: { id: number; name: string } | null, action: string, target = "", detail = ""): void {
  try {
    getDb().prepare("INSERT INTO activity_log (user_id, actor, action, target, detail) VALUES (?,?,?,?,?)")
      .run(user?.id ?? null, user?.name ?? "System", action, target, detail);
  } catch { /* activity logging must never break the primary mutation */ }
}
