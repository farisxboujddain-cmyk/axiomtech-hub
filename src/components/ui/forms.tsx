"use client";
import { useActionState } from "react";
import { initialFormState, type FormState } from "@/lib/form-state";
import type { Project } from "@/lib/types";
import { parseTechServer } from "./tech-helper";
import { loginAction, registerAction } from "@/actions/auth";
import { saveProjectAction, saveTaskAction } from "@/actions/projects";
import { saveDocumentAction, createAnnouncementAction, updateProfileAction } from "@/actions/misc";

type Action = (prev: FormState, fd: FormData) => Promise<FormState>;

function FieldError({ state, name }: { state: FormState; name: string }) {
  const msgs = state.fieldErrors?.[name];
  if (!msgs?.length) return null;
  return <p className="field-err" role="alert">{msgs.join(", ")}</p>;
}
function FormAlerts({ state }: { state: FormState }) {
  return (
    <>
      {state.error ? <div className="mb-4 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 ring-1 ring-rose-200 dark:bg-rose-950 dark:text-rose-300" role="alert">{state.error}</div> : null}
      {state.success ? <div className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-300" role="status">{state.success}</div> : null}
    </>
  );
}
function useForm(action: Action) { return useActionState(action, initialFormState); }

export function ConfirmButton({ label, confirmText, className = "btn btn-danger btn-sm" }: { label: string; confirmText: string; className?: string }) {
  return (
    <button type="submit" className={className}
      onClick={(e) => { if (!window.confirm(confirmText)) e.preventDefault(); }}>
      {label}
    </button>
  );
}

export function LoginForm({ next }: { next?: string }) {
  const [state, dispatch] = useForm(loginAction);
  return (
    <form action={dispatch} className="mt-7 space-y-4" noValidate>
      <FormAlerts state={state} />
      <input type="hidden" name="next" value={next ?? ""} />
      <div>
        <label className="label" htmlFor="email">Work email</label>
        <input id="email" name="email" type="email" autoComplete="email" required className="input" placeholder="you@axiomtech.example" />
        <FieldError state={state} name="email" />
      </div>
      <div>
        <label className="label" htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="input" placeholder="••••••••" />
        <FieldError state={state} name="password" />
      </div>
      <button type="submit" className="btn btn-primary w-full py-3">Sign in</button>
    </form>
  );
}

export function RegisterForm() {
  const [state, dispatch] = useForm(registerAction);
  return (
    <form action={dispatch} className="mt-6 space-y-4" noValidate>
      <FormAlerts state={state} />
      <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" required className="input" autoComplete="name" placeholder="Your name" /><FieldError state={state} name="name" /></div>
      <div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" required className="input" autoComplete="email" placeholder="you@axiomtech.example" /><FieldError state={state} name="email" /></div>
      <div><label className="label" htmlFor="password">Password (8+ characters)</label><input id="password" name="password" type="password" required minLength={8} className="input" autoComplete="new-password" placeholder="••••••••" /><FieldError state={state} name="password" /></div>
      <button type="submit" className="btn btn-primary w-full py-3">Create account</button>
    </form>
  );
}

export function ProjectForm({ project, departments }: { project?: Project | null; departments: { id: number; name: string }[] }) {
  const [state, dispatch] = useForm(saveProjectAction);
  const tech = project ? parseTechServer(project.technologies).join(", ") : "";
  return (
    <form action={dispatch} noValidate>
      <FormAlerts state={state} />
      <div className="grid gap-5 sm:grid-cols-2">
        <input type="hidden" name="id" value={project?.id ?? ""} />
        <div className="sm:col-span-2">
          <label className="label" htmlFor="p-name">Project name *</label>
          <input id="p-name" name="name" required className="input" defaultValue={project?.name ?? ""} placeholder="e.g. AXIOMTECH AI Hub" />
          <FieldError state={state} name="name" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="p-desc">Description</label>
          <textarea id="p-desc" name="description" rows={4} className="input" defaultValue={project?.description ?? ""} placeholder="What this project is and who it serves…" />
        </div>
        <div>
          <label className="label" htmlFor="p-cat">Category</label>
          <input id="p-cat" name="category" className="input" defaultValue={project?.category ?? "General"} list="cats" />
          <datalist id="cats">
            {["Artificial Intelligence", "Productivity", "Security Software", "Mobile", "AI Solutions", "Web Services", "Internal Platform", "Future Concepts"].map((c) => <option key={c} value={c} />)}
          </datalist>
        </div>
        <div>
          <label className="label" htmlFor="p-dept">Department</label>
          <select id="p-dept" name="department_id" className="input" defaultValue={project?.department_id ?? ""}>
            <option value="">— No department —</option>
            {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="p-status">Status</label>
          <select id="p-status" name="status" className="input" defaultValue={project?.status ?? "planning"}>
            {["planning", "in-development", "active", "completed", "on-hold", "archived"].map((s) => <option key={s} value={s}>{s.replace(/-/g, " ")}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="p-progress">Development progress (%)</label>
          <input id="p-progress" name="progress" type="number" min={0} max={100} className="input" defaultValue={project?.progress ?? 0} />
          <FieldError state={state} name="progress" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="p-tech">Technologies (comma-separated)</label>
          <input id="p-tech" name="technologies" className="input" defaultValue={tech} placeholder="Next.js, TypeScript, SQLite" />
        </div>
        <div>
          <label className="label" htmlFor="p-gh">GitHub repository URL</label>
          <input id="p-gh" name="github_url" className="input" defaultValue={project?.github_url ?? ""} placeholder="https://github.com/…" />
        </div>
        <div>
          <label className="label" htmlFor="p-live">Live application URL</label>
          <input id="p-live" name="live_url" className="input" defaultValue={project?.live_url ?? ""} placeholder="https://…" />
        </div>
        <div>
          <label className="label" htmlFor="p-docs">Documentation URL</label>
          <input id="p-docs" name="docs_url" className="input" defaultValue={project?.docs_url ?? ""} placeholder="https://… or /path" />
        </div>
        <div>
          <label className="label" htmlFor="p-media">Screenshot / media URL</label>
          <input id="p-media" name="media_url" className="input" defaultValue={project?.media_url ?? ""} placeholder="/projects/example.svg or https://…" />
        </div>
        <label className="flex items-center gap-2.5 text-sm font-medium text-navy-900 dark:text-slate-100">
          <input type="checkbox" name="is_product" defaultChecked={!!project?.is_product} className="h-4 w-4 accent-blue-600" /> AXIOMTECH product (ecosystem)
        </label>
        <label className="flex items-center gap-2.5 text-sm font-medium text-navy-900 dark:text-slate-100">
          <input type="checkbox" name="featured" defaultChecked={!!project?.featured} className="h-4 w-4 accent-blue-600" /> Featured on dashboard
        </label>
      </div>
      <div className="mt-7 flex flex-wrap gap-3">
        <button type="submit" className="btn btn-primary px-6">{project ? "Save changes" : "Create project"}</button>
        <a href={project ? `/projects/${project.slug}` : "/projects"} className="btn btn-ghost">Cancel</a>
      </div>
    </form>
  );
}

/** mode=project: fixed project (project detail page). mode=list: project select (Tasks center). */
export function TaskForm({ mode, fixedProjectId, projects }: { mode: "project" | "list"; fixedProjectId?: number; projects?: { id: number; name: string }[] }) {
  const [state, dispatch] = useForm(saveTaskAction);
  if (mode === "project") {
    return (
      <form action={dispatch} noValidate>
        <FormAlerts state={state} />
        <div className="grid gap-3 sm:grid-cols-2">
          <input type="hidden" name="project_id" value={fixedProjectId} />
          <div className="sm:col-span-2"><label className="label">Task title *</label><input name="title" required className="input" placeholder="e.g. Release notes for v1.1" /><FieldError state={state} name="title" /></div>
          <div><label className="label">Milestone</label><input name="milestone" className="input" placeholder="e.g. Launch" /></div>
          <div><label className="label">Assignee</label><input name="assignee" className="input" placeholder="Name or team" /></div>
          <div><label className="label">Status</label><select name="status" className="input" defaultValue="todo"><option value="todo">To do</option><option value="in-progress">In progress</option><option value="done">Done</option></select></div>
          <div><label className="label">Due date</label><input name="due_date" type="date" className="input" /></div>
          <div className="sm:col-span-2"><button type="submit" className="btn btn-primary">Add task</button></div>
        </div>
      </form>
    );
  }
  return (
    <form action={dispatch} noValidate>
      <FormAlerts state={state} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2"><label className="label">Title *</label><input name="title" required className="input" placeholder="Task title" /><FieldError state={state} name="title" /></div>
        <div><label className="label">Project</label>
          <select name="project_id" className="input" defaultValue=""><option value="">— Company-wide —</option>{(projects ?? []).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
        </div>
        <div><label className="label">Milestone</label><input name="milestone" className="input" placeholder="e.g. Launch" /></div>
        <div><label className="label">Assignee</label><input name="assignee" className="input" placeholder="Name or team" /></div>
        <div><label className="label">Due date</label><input name="due_date" type="date" className="input" /></div>
        <div className="flex items-end"><button type="submit" className="btn btn-primary w-full">Add task</button></div>
      </div>
    </form>
  );
}

export function DocumentForm({ projects }: { projects: { id: number; name: string }[] }) {
  const [state, dispatch] = useForm(saveDocumentAction);
  return (
    <form action={dispatch} noValidate>
      <FormAlerts state={state} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div><label className="label">Title *</label><input name="title" required className="input" placeholder="Document title" /><FieldError state={state} name="title" /></div>
        <div><label className="label">Category</label><input name="category" className="input" defaultValue="General" list="doccats" /><datalist id="doccats">{["Company", "Product Brief", "Guidelines", "Process", "Project Notes", "General"].map((c) => <option key={c} value={c} />)}</datalist></div>
        <div><label className="label">Link URL (optional)</label><input name="url" className="input" placeholder="https://… or /path" /></div>
        <div className="sm:col-span-2"><label className="label">Description</label><input name="description" className="input" placeholder="What this document covers" /></div>
        <div><label className="label">Linked project</label><select name="project_id" className="input" defaultValue=""><option value="">— None —</option>{projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
        <div className="flex items-end sm:col-span-3"><button type="submit" className="btn btn-primary">Add document</button></div>
      </div>
    </form>
  );
}

export function AnnouncementForm() {
  const [state, dispatch] = useForm(createAnnouncementAction);
  return (
    <form action={dispatch} className="mt-4" noValidate>
      <FormAlerts state={state} />
      <div className="grid gap-3 lg:grid-cols-[1fr_220px_auto] lg:items-end">
        <div><label className="label">Title *</label><input name="title" required className="input" placeholder="Announcement title" /><FieldError state={state} name="title" /></div>
        <div><label className="label">Body</label><input name="body" className="input" placeholder="What the team should know" /></div>
        <div className="flex items-center gap-3 pb-2.5">
          <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" name="pinned" className="h-4 w-4 accent-blue-600" /> Pin</label>
          <button type="submit" className="btn btn-primary">Publish</button>
        </div>
      </div>
    </form>
  );
}

export function ProfileForm({ name }: { name: string }) {
  const [state, dispatch] = useForm(updateProfileAction);
  return (
    <form action={dispatch} className="mt-5" noValidate>
      <FormAlerts state={state} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex-1"><span className="label">Display name</span><input name="name" className="input" defaultValue={name} required minLength={2} /></label>
        <button type="submit" className="btn btn-primary">Save profile</button>
      </div>
    </form>
  );
}
