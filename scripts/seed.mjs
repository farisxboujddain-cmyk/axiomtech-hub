// Idempotent local seed: demo users, 6 departments, products/projects, tasks, documents, announcements.
import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const dir = process.env.AXIOMTECH_DATA_DIR || path.join(process.cwd(), "data");
fs.mkdirSync(dir, { recursive: true });
const db = new Database(path.join(dir, "axiomtech.db"));
db.pragma("journal_mode = WAL"); db.pragma("foreign_keys = ON");
db.exec(fs.readFileSync(path.join(process.cwd(), "db", "schema.sql"), "utf8"));

const hash = (pw) => { const salt = crypto.randomBytes(16).toString("hex"); return `scrypt:${salt}:${crypto.scryptSync(pw, salt, 64).toString("hex")}`; };
const users = [
  ["AXIOMTECH Admin", "admin@axiomtech.example", "AxiomAdmin#2026", "admin"],
  ["AXIOMTECH Editor", "editor@axiomtech.example", "AxiomEditor#2026", "editor"],
  ["AXIOMTECH Viewer", "viewer@axiomtech.example", "AxiomViewer#2026", "viewer"],
];
for (const [name, email, pw, role] of users) {
  db.prepare("INSERT OR IGNORE INTO users (name,email,password_hash,role) VALUES (?,?,?,?)").run(name, email, hash(pw), role);
}
const adminId = db.prepare("SELECT id FROM users WHERE email=?").get(users[0][1]).id;

const departments = [
  ["software-development", "Software Development", "code", "Core platforms, internal tools and product engineering.", "Engineering Lead (placeholder)"],
  ["artificial-intelligence", "Artificial Intelligence", "sparkles", "AI platform, model integrations and intelligent automation.", "AI Lead (placeholder)"],
  ["web-development", "Web Development", "globe", "Company websites, web applications and client web services.", "Web Lead (placeholder)"],
  ["mobile-applications", "Mobile Applications", "phone", "Android and mobile-first AI products.", "Mobile Lead (placeholder)"],
  ["digital-products", "Digital Products", "layers", "Reusable digital products, libraries and prompt assets.", "Products Lead (placeholder)"],
  ["research-innovation", "Research & Innovation", "flask", "Exploration of future products and emerging technology.", "Research Lead (placeholder)"],
];
for (const [slug, name, icon, desc, lead] of departments) {
  db.prepare("INSERT OR IGNORE INTO departments (slug,name,icon,description,lead) VALUES (?,?,?,?,?)").run(slug, name, icon, desc, lead);
}
const deptId = (slug) => db.prepare("SELECT id FROM departments WHERE slug=?").get(slug)?.id ?? null;

// name, slug, category, status, progress, tech, dept, is_product, featured, description
const projects = [
  ["AXIOMTECH AI Hub", "axiomtech-ai-hub", "Artificial Intelligence", "active", 72, ["TypeScript", "Next.js", "AI APIs"], "artificial-intelligence", 1, 1, "Central AI tools and AI platform for AXIOMTECH. Placeholder profile — links, screenshots and roadmap are maintained in this hub."],
  ["AXIOMTECH Prompt Studio", "axiomtech-prompt-studio", "Artificial Intelligence", "active", 65, ["TypeScript", "Prompt Library", "Search"], "digital-products", 1, 1, "AI prompt library and studio for creating, organising and reusing prompts across AXIOMTECH products."],
  ["OrgaAI", "orgaai", "Productivity", "in-development", 58, ["Web App", "AI Assistance", "SQLite"], "software-development", 1, 1, "Organization and productivity application by AXIOMTECH."],
  ["Kraken", "kraken", "Security Software", "in-development", 64, ["Python", "Static Analysis", "Security Tooling"], "software-development", 1, 1, "Dedicated AXIOMTECH software project (Kraken). Maintained as its own separate codebase — this hub only tracks its profile, status and milestones."],
  ["Android AI", "android-ai", "Mobile", "in-development", 45, ["Android", "Kotlin", "On-device AI"], "mobile-applications", 1, 0, "Mobile AI application for Android by AXIOMTECH."],
  ["White-label AI Library", "white-label-ai-library", "AI Solutions", "planning", 30, ["AI Library", "White-label", "APIs"], "digital-products", 1, 0, "AI solutions library packaged for agencies and partners to rebrand."],
  ["AXIOMTECH Web Services", "axiomtech-web-services", "Web Services", "active", 80, ["Next.js", "TypeScript", "Tailwind CSS"], "web-development", 1, 0, "Website development services delivered by AXIOMTECH for clients."],
  ["Future Projects", "future-projects", "Future Concepts", "planning", 10, ["Research", "Prototyping"], "research-innovation", 1, 0, "Reserved space for upcoming AXIOMTECH products and concepts under research."],
  ["AXIOMTECH Company Hub", "axiomtech-company-hub", "Internal Platform", "in-development", 85, ["Next.js", "TypeScript", "SQLite"], "software-development", 0, 1, "This internal company hub: the central control center for AXIOMTECH projects, products, tasks and documents."],
];
const insP = db.prepare(`INSERT OR IGNORE INTO projects (slug,name,description,category,status,progress,technologies,github_url,live_url,docs_url,media_url,department_id,is_product,featured,created_by)
  VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);
for (const [name, slug, cat, status, prog, tech, dept, isProd, feat, desc] of projects) {
  insP.run(slug, name, desc, cat, status, prog, JSON.stringify(tech), "", "", "", `/projects/${slug}.svg`, deptId(dept), isProd, feat, adminId);
}

const projId = (slug) => db.prepare("SELECT id FROM projects WHERE slug=?").get(slug)?.id;
const taskSeed = [
  ["axiomtech-ai-hub", "AI Hub — core workspace polish", "v1 launch", "done"],
  ["axiomtech-ai-hub", "AI Hub — usage analytics view", "v1 launch", "in-progress"],
  ["axiomtech-prompt-studio", "Prompt Studio — category taxonomy", "Library 2.0", "done"],
  ["axiomtech-prompt-studio", "Prompt Studio — search ranking", "Library 2.0", "in-progress"],
  ["orgaai", "OrgaAI — workspace model", "MVP", "done"],
  ["orgaai", "OrgaAI — reminders & calendar sync", "MVP", "in-progress"],
  ["kraken", "Kraken — findings report export", "Release 1.0", "in-progress"],
  ["kraken", "Kraken — documentation pass", "Release 1.0", "todo"],
  ["android-ai", "Android AI — onboarding flow", "Beta", "in-progress"],
  ["white-label-ai-library", "White-label — theming API draft", "Discovery", "todo"],
  ["axiomtech-web-services", "Web Services — client intake process", "Delivery", "done"],
  ["future-projects", "Future Projects — idea intake board", "Research", "todo"],
  ["axiomtech-company-hub", "Company Hub — dashboard & charts", "Launch", "done"],
  ["axiomtech-company-hub", "Company Hub — role permissions audit", "Launch", "in-progress"],
];
const insT = db.prepare("INSERT INTO tasks (project_id,title,milestone,status,assignee,due_date,created_by) VALUES (?,?,?,?,?,?,?)");
for (const [slug, title, ms, st] of taskSeed) {
  const exists = db.prepare("SELECT id FROM tasks WHERE title=?").get(title);
  if (!exists) insT.run(projId(slug), title, ms, st, st === "done" ? "AXIOMTECH Team" : "", "", adminId);
}
const docs = [
  ["AXIOMTECH Company Overview", "Company", "Placeholder overview of AXIOMTECH, its products and departments.", "axiomtech-company-hub"],
  ["AI Hub — Product Brief", "Product Brief", "Placeholder brief for AXIOMTECH AI Hub.", "axiomtech-ai-hub"],
  ["Prompt Studio — Content Guidelines", "Guidelines", "How prompts are organised and reviewed in Prompt Studio.", "axiomtech-prompt-studio"],
  ["Kraken — Project Profile Notes", "Project Notes", "Profile-level notes only; Kraken keeps its own repository and documentation.", "kraken"],
  ["Web Services — Delivery Checklist", "Process", "Checklist for website delivery engagements.", "axiomtech-web-services"],
];
for (const [title, cat, desc, slug] of docs) {
  if (!db.prepare("SELECT id FROM documents WHERE title=?").get(title)) {
    db.prepare("INSERT INTO documents (title,category,description,url,project_id,created_by) VALUES (?,?,?,?,?,?)").run(title, cat, desc, "", projId(slug) ?? null, adminId);
  }
}
if (db.prepare("SELECT COUNT(*) n FROM announcements").get().n === 0) {
  const insA = db.prepare("INSERT INTO announcements (title,body,pinned,created_by) VALUES (?,?,?,?)");
  insA.run("Welcome to the AXIOMTECH Company Hub", "This hub is the central control center for all AXIOMTECH projects, products, tasks and documents. Data shown is managed internally — add or edit projects from the Projects section.", 1, adminId);
  insA.run("Product profiles seeded", "The eight AXIOMTECH ecosystem products are tracked as separate projects. Update their links, progress and media from each project page.", 0, adminId);
  insA.run("Demo accounts are local only", "Seeded demo users are for local evaluation. Change passwords before any real deployment.", 0, adminId);
}
if (db.prepare("SELECT COUNT(*) n FROM activity_log").get().n === 0) {
  db.prepare("INSERT INTO activity_log (user_id,actor,action,target,detail) VALUES (?,?,?,?,?)")
    .run(adminId, "AXIOMTECH Admin", "Seeded workspace", "AXIOMTECH Company Hub", "Departments, products, tasks and documents initialised");
}
console.log("Seed complete:", db.prepare("SELECT COUNT(*) n FROM projects").get().n, "projects,",
  db.prepare("SELECT COUNT(*) n FROM departments").get().n, "departments,",
  db.prepare("SELECT COUNT(*) n FROM users").get().n, "users");
