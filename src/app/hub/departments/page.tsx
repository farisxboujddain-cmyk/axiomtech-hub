import type { Metadata } from "next";
import Link from "next/link";
import { listDepartments, listProjects } from "@/lib/queries";
import { PageHeader, Card } from "@/components/ui/ui";
import { Icon } from "@/components/ui/icons";
import { StatusBadge, ProgressBar } from "@/components/ui/ui";
import { fmtDate } from "@/lib/format";

export const metadata: Metadata = { title: "Departments" };
export const dynamic = "force-dynamic";

export default function DepartmentsPage() {
  const departments = listDepartments();
  return (
    <>
      <PageHeader eyebrow="Organization" title="Departments" desc="The six AXIOMTECH departments behind the ecosystem. Open a department to see its projects, progress and responsibilities." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {departments.map((d) => {
          const projs = listProjects({ department: d.slug });
          const avg = projs.length ? Math.round(projs.reduce((a, p) => a + p.progress, 0) / projs.length) : 0;
          return (
            <Link key={d.id} href={`/departments/${d.slug}`} className="card group block p-6 transition hover:-translate-y-0.5 hover:shadow-lift">
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy-900 text-white"><Icon name={d.icon} size={22} /></span>
                <span className="rounded-full bg-navy-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-navy-700 dark:bg-navy-950 dark:text-navy-100">{d.project_count ?? 0} projects</span>
              </div>
              <h2 className="mt-4 text-lg font-extrabold text-navy-900 group-hover:text-accent dark:text-white">{d.name}</h2>
              <p className="mt-1.5 line-clamp-2 min-h-[44px] text-sm leading-relaxed text-slate-600 dark:text-slate-300">{d.description}</p>
              <div className="mt-4">
                <div className="mb-1.5 flex justify-between text-[12px] font-semibold text-slate-500"><span>Average progress</span><span className="text-navy-900 dark:text-white">{avg}%</span></div>
                <ProgressBar value={avg} />
              </div>
              <p className="mt-4 border-t border-slate-100 pt-3 text-[13px] text-slate-500 dark:border-navy-800">Lead: {d.lead || "Not assigned"} · {d.active_count ?? 0} active/in-development</p>
            </Link>
          );
        })}
      </div>

      <h2 className="mb-4 mt-10 text-xl font-extrabold text-navy-900 dark:text-white">Projects by department</h2>
      <Card className="overflow-x-auto p-0">
        <table className="table-x min-w-[640px]">
          <thead><tr><th>Project</th><th>Category</th><th>Department</th><th>Status</th><th>Progress</th><th>Updated</th></tr></thead>
          <tbody>
            {listProjects({ includeArchived: true }).map((p) => (
              <tr key={p.id}>
                <td><Link href={`/projects/${p.slug}`} className="font-bold text-navy-900 hover:text-accent dark:text-white">{p.name}</Link></td>
                <td>{p.category}</td><td>{p.department_name ?? "—"}</td>
                <td><StatusBadge status={p.status} /></td>
                <td className="w-40"><div className="flex items-center gap-2"><span className="flex-1"><ProgressBar value={p.progress} /></span><b className="text-[13px]">{p.progress}%</b></div></td>
                <td className="whitespace-nowrap text-slate-500">{fmtDate(p.updated_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
