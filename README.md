# AXIOMTECH Company Hub

The official internal digital platform for **AXIOMTECH** — one central control
center for all company projects, products, departments, development activity,
tasks and documents. Each AXIOMTECH product (AI Hub, Prompt Studio, OrgaAI,
Kraken, Android AI, White-label AI Library, Web Services, Future Projects)
remains a **separate project with its own identity and codebase**; this hub
tracks profiles, status, progress, links, tasks and milestones only.

See [`ARCHITECTURE.md`](./ARCHITECTURE.md) for the design and data model.

## Stack

Next.js 15 (App Router, React 19, Server Actions) · TypeScript (strict) ·
Tailwind CSS 3.4 (navy/white identity, class-based dark mode) · SQLite via
`better-sqlite3` (WAL) · Zod 4 validation · scrypt + HMAC session auth with
roles `admin > editor > viewer` · Vitest unit tests · hand-rolled SVG icons
and charts (no external runtime APIs).

## Quick start (local only — do not deploy without approval)

```bash
npm install
npm run images     # regenerate placeholder project artwork (public/projects/*.svg)
npm run db:seed    # idempotent: demo users, 6 departments, 9 projects, tasks, documents
npm run build
npm start          # http://localhost:3000  -> public site at /, hub at /hub
```

Development: `npm run dev` (run `db:seed` first). Data + cookie secret live in
`data/` (`axiomtech.db`, `.secret` 0600) and are gitignored. Override with
`AXIOMTECH_DATA_DIR` / `AXIOMTECH_SECRET` (see `.env.example`). Never commit secrets.

### Demo accounts (local seed only — change before any real use)

| Role   | Email                        | Password           |
|--------|------------------------------|--------------------|
| Admin  | admin@axiomtech.example      | AxiomAdmin#2026    |
| Editor | editor@axiomtech.example     | AxiomEditor#2026   |
| Viewer | viewer@axiomtech.example     | AxiomViewer#2026   |

New self-registrations start as **viewer**; an admin promotes members in Settings.

## What's inside

- **Overview** — live portfolio statistics (total/active/completed/in-development),
  status bar chart, category donut, announcements, recent activity, product shortcuts.
- **All Projects** — search + status/category filters; full CRUD (add/edit, archive,
  restore, admin-only delete). Each project: logo mark, description, category, status,
  progress, technologies, GitHub/live/docs links, media, dates, tasks & milestones.
- **Products** — the AXIOMTECH ecosystem (8 named products + internal hub) as
  separate records with dedicated profile pages.
- **Departments** — Software Development, AI, Web, Mobile, Digital Products,
  Research & Innovation, each with its projects and progress.
- **Development** — pipeline board by status + work-in-progress tasks.
- **Tasks** — company-wide task & milestone tracking with status flow.
- **Documents** — hub-maintained documents linked to projects.
- **Activity Center** — automatic audit log of mutations and sign-ins.
- **Settings** — profile, theme (dark/light), announcements (admin), team roles (admin).
- **Company Profile** — AXIOMTECH identity, ecosystem and departments.

Permissions: viewers are read-only; editors manage content; admins additionally
delete/archive projects, publish announcements and assign roles. All enforced
server-side; inputs validated with Zod; SQL is parameterized.

## Verify

```bash
npm run typecheck   # tsc --noEmit (strict)
npm test            # Vitest unit tests
npm run build       # production build (stop any running `next start` first)
npm start           # in another terminal:
npm run smoke       # GET-only HTTP checks against BASE_URL (default localhost:3000)
```

## Notes & limitations

- Placeholder descriptions/links are intentional and labelled editable; no live
  GitHub/integration is claimed until a URL is recorded on a project.
- SQLite = single-instance deployment (as designed for v1). Login rate-limiting
  is in-memory per instance.
- No email sending, password reset, or file uploads in v1 — media/documents use
  recorded URLs. No existing repository was modified; other AXIOMTECH projects
  keep their own codebases and repositories.
