import "server-only";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { dataDir } from "./db";

let cached: string | null = null;
export function getSecret(): string {
  if (cached) return cached;
  if (process.env.AXIOMTECH_SECRET) { cached = process.env.AXIOMTECH_SECRET; return cached; }
  const p = path.join(dataDir(), ".secret");
  try {
    if (fs.existsSync(p)) { cached = fs.readFileSync(p, "utf8").trim(); if (cached) return cached; }
  } catch { /* fall through to generate */ }
  cached = crypto.randomBytes(32).toString("hex");
  fs.writeFileSync(p, cached, { mode: 0o600 });
  return cached;
}
export function signValue(v: string): string {
  return crypto.createHmac("sha256", getSecret()).update(v).digest("hex");
}
export function verifySigned(v: string, sig: string): boolean {
  const expected = signValue(v);
  const a = Buffer.from(sig), b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
