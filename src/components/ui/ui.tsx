import Link from "next/link";
import type { ReactNode } from "react";
import { statusLabel } from "@/lib/site";
import { initials } from "@/lib/format";
import { Icon } from "./icons";

export function PageHeader({ eyebrow, title, desc, action }: { eyebrow?: string; title: string; desc?: string; action?: ReactNode }) {
  return (
    <div className="mb-7 flex flex-wrap items-start justify-between gap-4">
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1 className="display text-3xl text-navy-900 dark:text-white sm:text-4xl" style={{ fontWeight: 800, letterSpacing: "-.02em" }}>{title}</h1>
        {desc ? <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">{desc}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`card ${className}`}>{children}</div>;
}

export function StatCard({ label, value, sub, icon }: { label: string; value: string | number; sub?: string; icon: string }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[.14em] text-slate-500 dark:text-slate-400">{label}</p>
          <p className="display mt-2 text-[34px] leading-none text-navy-900 dark:text-white" style={{ fontWeight: 800 }}>{value}</p>
          {sub ? <p className="mt-2 text-[13px] text-slate-500 dark:text-slate-400">{sub}</p> : null}
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy-700 dark:bg-navy-900 dark:text-navy-100"><Icon name={icon} size={21} /></span>
      </div>
    </Card>
  );
}

const statusStyles: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-900",
  "in-development": "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:ring-blue-900",
  completed: "bg-navy-50 text-navy-700 ring-navy-200 dark:bg-navy-900 dark:text-navy-100 dark:ring-navy-700",
  planning: "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:ring-amber-900",
  "on-hold": "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-950 dark:text-rose-300 dark:ring-rose-900",
  archived: "bg-slate-100 text-slate-500 ring-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:ring-slate-700",
  todo: "bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700",
  "in-progress": "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:ring-blue-900",
  done: "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-900",
};
export function StatusBadge({ status }: { status: string }) {
  const cls = statusStyles[status] ?? statusStyles.todo;
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ring-1 ring-inset ${cls}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{statusLabel(status)}</span>;
}

export function ProgressBar({ value, className = "" }: { value: number; className?: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={className}>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700" role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}

export function ProjectAvatar({ name, size = "md" }: { name: string; size?: "sm" | "md" | "lg" }) {
  const cls = size === "lg" ? "h-16 w-16 text-xl rounded-2xl" : size === "sm" ? "h-9 w-9 text-xs rounded-lg" : "h-12 w-12 text-sm rounded-xl";
  return <span className={`grid shrink-0 place-items-center bg-navy-900 font-extrabold text-white ${cls}`} aria-hidden="true">{initials(name)}</span>;
}

export function EmptyState({ title, desc, action }: { title: string; desc?: string; action?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-12 text-center dark:border-slate-700 dark:bg-navy-950/40">
      <p className="font-bold text-navy-900 dark:text-white">{title}</p>
      {desc ? <p className="mx-auto mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">{desc}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function TechTags({ raw }: { raw: string }) {
  let arr: string[] = [];
  try { const v = JSON.parse(raw); if (Array.isArray(v)) arr = v.map(String); } catch { arr = raw.split(",").filter(Boolean); }
  if (!arr.length) return <span className="text-sm text-slate-400">Not specified yet</span>;
  return <div className="flex flex-wrap gap-1.5">{arr.map((t) => <span key={t} className="rounded-md bg-navy-50 px-2 py-1 text-[11px] font-semibold text-navy-700 dark:bg-navy-900 dark:text-navy-100">{t}</span>)}</div>;
}

/** Hand-rolled status bar chart (real DB counts). */
export function StatusChart({ data }: { data: { status: string; n: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.n));
  const total = data.reduce((a, b) => a + b.n, 0) || 1;
  return (
    <div>
      <div className="flex h-44 items-end gap-3">
        {data.map((d) => (
          <div key={d.status} className="flex flex-1 flex-col items-center gap-2">
            <span className="text-sm font-extrabold text-navy-900 dark:text-white">{d.n}</span>
            <div className="flex w-full items-end" style={{ height: 120 }}>
              <div className="w-full rounded-t-lg bg-accent/90 transition-all" style={{ height: `${Math.max(4, (d.n / max) * 100)}%` }} title={`${statusLabel(d.status)}: ${d.n}`} />
            </div>
            <span className="text-center text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{statusLabel(d.status)}</span>
            <span className="text-[10px] text-slate-400">{Math.round((d.n / total) * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Hand-rolled donut for category distribution. */
export function CategoryDonut({ data }: { data: { category: string; n: number }[] }) {
  const total = data.reduce((a, b) => a + b.n, 0) || 1;
  const colors = ["#2563eb", "#0b1f3a", "#5b9cf5", "#174271", "#93c5fd", "#64748b", "#1f5490", "#bfdbfe"];
  let acc = 0;
  const R = 52, C = 2 * Math.PI * R;
  return (
    <div className="flex flex-wrap items-center gap-6">
      <svg width="150" height="150" viewBox="0 0 140 140" role="img" aria-label="Projects by category">
        <circle cx="70" cy="70" r={R} fill="none" stroke="#e2e8f0" strokeWidth="20" />
        {data.map((d, i) => {
          const frac = d.n / total; const dash = frac * C; const offset = -acc * C; acc += frac;
          return <circle key={d.category} cx="70" cy="70" r={R} fill="none" stroke={colors[i % colors.length]} strokeWidth="20" strokeDasharray={`${Math.max(0, dash - 2)} ${C}`} strokeDashoffset={offset} transform="rotate(-90 70 70)" />;
        })}
        <text x="70" y="66" textAnchor="middle" fontSize="24" fontWeight="800" fill="currentColor">{total}</text>
        <text x="70" y="86" textAnchor="middle" fontSize="10" fill="#94a3b8">projects</text>
      </svg>
      <ul className="min-w-[180px] flex-1 space-y-2">
        {data.map((d, i) => (
          <li key={d.category} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: colors[i % colors.length] }} />{d.category}</span>
            <b className="text-navy-900 dark:text-white">{d.n}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BackLink({ href, label }: { href: string; label: string }) {
  return <Link href={href} className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:underline dark:text-navy-200">← {label}</Link>;
}
