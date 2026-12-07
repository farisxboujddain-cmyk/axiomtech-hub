import { z } from "zod";

const optUrl = z.string().trim().max(500).refine(
  (v) => v === "" || v.startsWith("/") || v.startsWith("https://") || v.startsWith("http://"),
  "Enter a valid URL or leave blank",
);
export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});
export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters").max(128),
});

const statuses = ["planning", "in-development", "active", "completed", "on-hold", "archived"] as const;
export const projectSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  name: z.string().trim().min(2, "Project name is required").max(120),
  description: z.string().trim().max(4000).default(""),
  category: z.string().trim().min(1).max(80).default("General"),
  status: z.enum(statuses).default("planning"),
  progress: z.coerce.number().int().min(0).max(100).default(0),
  technologies: z.string().trim().max(500).default(""),
  github_url: optUrl.default(""),
  live_url: optUrl.default(""),
  docs_url: optUrl.default(""),
  media_url: optUrl.default(""),
  department_id: z.coerce.number().int().positive().nullable().optional().transform((v) => (v ? v : null)),
  is_product: z.coerce.number().int().min(0).max(1).default(0),
  featured: z.coerce.number().int().min(0).max(1).default(0),
});

export const taskSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  project_id: z.coerce.number().int().positive().nullable().optional().transform((v) => (v ? v : null)),
  title: z.string().trim().min(2, "Task title is required").max(200),
  milestone: z.string().trim().max(200).default(""),
  status: z.enum(["todo", "in-progress", "done"]).default("todo"),
  assignee: z.string().trim().max(120).default(""),
  due_date: z.string().trim().max(20).default(""),
});

export const documentSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  title: z.string().trim().min(2, "Title is required").max(200),
  category: z.string().trim().max(80).default("General"),
  description: z.string().trim().max(2000).default(""),
  url: optUrl.default(""),
  project_id: z.coerce.number().int().positive().nullable().optional().transform((v) => (v ? v : null)),
});

export const announcementSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(200),
  body: z.string().trim().max(4000).default(""),
  pinned: z.coerce.number().int().min(0).max(1).default(0),
});

export function zodFieldErrors(err: z.ZodError): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const issue of err.issues) {
    const key = String(issue.path[0] ?? "form");
    (out[key] ||= []).push(issue.message);
  }
  return out;
}
export function techList(input: string): string[] {
  return input.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 30);
}
