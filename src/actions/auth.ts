"use server";
import { redirect } from "next/navigation";
import { getDb, logActivity } from "@/lib/db";
import { createSession, destroySession, safeNext } from "@/lib/auth";
import { hashPassword, verifyPassword, DUMMY_HASH } from "@/lib/password";
import { loginSchema, registerSchema, zodFieldErrors } from "@/lib/validation";
import { isRateLimited } from "@/lib/rate-limit";
import { fail, ok, type FormState } from "@/lib/form-state";
import type { User } from "@/lib/types";

export async function loginAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const parsed = loginSchema.safeParse({ email: fd.get("email"), password: fd.get("password") });
  if (!parsed.success) return { error: "Please fix the highlighted fields.", success: "", fieldErrors: zodFieldErrors(parsed.error) };
  const { email, password } = parsed.data;
  if (isRateLimited(email.toLowerCase())) return fail("Too many attempts. Please wait and try again.");
  const user = getDb().prepare("SELECT * FROM users WHERE email = ? COLLATE NOCASE").get(email) as (User & { password_hash: string }) | undefined;
  const valid = verifyPassword(password, user?.password_hash ?? DUMMY_HASH);
  if (!user || !valid) return { error: "Invalid email or password.", success: "", fieldErrors: { password: ["Invalid credentials"] } };
  await createSession(user.id);
  logActivity(user, "Signed in", email);
  redirect(safeNext(String(fd.get("next") ?? "")));
}
export async function registerAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const parsed = registerSchema.safeParse({ name: fd.get("name"), email: fd.get("email"), password: fd.get("password") });
  if (!parsed.success) return { error: "Please fix the highlighted fields.", success: "", fieldErrors: zodFieldErrors(parsed.error) };
  const db = getDb();
  const exists = db.prepare("SELECT id FROM users WHERE email = ? COLLATE NOCASE").get(parsed.data.email);
  if (exists) return { error: "An account with this email already exists.", success: "", fieldErrors: { email: ["Email already registered"] } };
  const info = db.prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?,?,?,'viewer')")
    .run(parsed.data.name, parsed.data.email.toLowerCase(), hashPassword(parsed.data.password));
  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(info.lastInsertRowid) as User;
  await createSession(user.id);
  logActivity(user, "Registered", user.email);
  redirect("/hub");
  return ok("Account created.");
}
export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/login");
}
