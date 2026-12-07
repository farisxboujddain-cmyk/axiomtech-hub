# AXIOMTECH Company Hub — Architecture & Implementation Plan

_Written before code changes, per brief. Existing repositories in `/home/fares`
(`aurenix-hub`, `axiomtech-core`, `kraken`, …) were inspected and are preserved
untouched; each remains a separate codebase. This is a new standalone app._

## Stack
| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router, React 19, Server Actions), TypeScript strict |
| Styling | Tailwind CSS 3.4, navy/white tokens, class-based dark mode (`tailwind.config.ts`, `globals.css`) |
| Database | SQLite via `better-sqlite3` (WAL, FK on), schema single source of truth: `db/schema.sql` |
| Auth | scrypt hashing, HMAC-signed httpOnly cookies, DB-backed revocable sessions (`src/lib/auth.ts`) |
| RBAC | `admin > editor > viewer`; server-side guards on every action; viewers read-only |
| Validation | Zod 4 on every Server Action input (`src/lib/validation.ts`) |
| Tests | Vitest (unit) + GET smoke script (`scripts/smoke.mjs`) |
| Icons/charts | Hand-rolled inline SVG icons; hand-rolled SVG bar/donut charts (no chart dependency) |

## Data model
`users` (role) · `sessions` · `projects` (status, progress, tech JSON, links, media URL,
department FK, product flag, archived) · `tasks` (project FK nullable, milestone label,
status todo/in-progress/done, assignee, due date) · `documents` · `departments` ·
`announcements` · `activity_log` (written on every mutation).

Seeded as **separate records** (identities/codebases not merged): AXIOMTECH AI Hub,
Prompt Studio, OrgaAI, Kraken, Android AI, White-label AI Library, Web Services,
Future Projects, plus internal Company Hub. Placeholder descriptions/links are
labelled editable; no live integration is claimed.

## Routes
Public: `/login`, `/register`. Protected (hub layout + sidebar): `/` Overview,
`/projects` (+`new`, `[slug]`, `[slug]/edit`), `/products` (+`[slug]`),
`/departments` (+`[slug]`), `/development`, `/tasks`, `/documents`, `/activity`,
`/settings`, `/profile` (Company Profile).

## Conventions
Parameterized SQL only · Zod + `FormState` on all actions · `requireRole` guards ·
activity logging · search via `LIKE … ESCAPE` · money n/a · secrets in `data/.secret`
(0600) or env, gitignored · demo/local only for v1, no deploy without approval.

## Verification
`npm run typecheck` → `npm test` → `npm run build` → `npm start` + `npm run smoke`.
