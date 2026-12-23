import type { Metadata } from "next";
import Link from "next/link";
import { getStats, listDepartments, listProjects } from "@/lib/queries";
import { PageHeader, Card } from "@/components/ui/ui";
import { Icon, LogoMark } from "@/components/ui/icons";
import { OFFICIAL_EMAIL, OFFICIAL_NAME, PRODUCT_NAMES } from "@/lib/site";
import { ProjectAvatar } from "@/components/ui/ui";

export const metadata: Metadata = { title: "Company Profile" };
export const dynamic = "force-dynamic";

export default function CompanyProfilePage() {
  const stats = getStats();
  const departments = listDepartments();
  const products = listProjects({ onlyProducts: true });
  return (
    <>
      <PageHeader eyebrow="AXIOMTECH" title="Company profile" desc="AXIOMTECH is a technology company building AI products, software platforms and web services. This hub is its internal digital control center." />

      <Card className="overflow-hidden p-0">
        <div className="flex flex-col gap-6 bg-navy-900 px-7 py-9 sm:flex-row sm:items-center sm:px-10">
          <LogoMark size={84} />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.22em] text-navy-300">Technology company</p>
            <h2 className="display mt-1 text-4xl font-extrabold tracking-tight text-white">AXIOMTECH</h2>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-navy-100/85">
              Artificial intelligence platforms, productivity software, security tooling, mobile AI and website
              development services — built as separate products under one company.
            </p>
          </div>
        </div>
        <div className="grid gap-6 p-7 sm:grid-cols-3 sm:px-10">
          <div><h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Public contact</h3><p className="mt-1.5 text-sm"><a href={`mailto:${OFFICIAL_EMAIL}`} className="font-bold text-accent hover:underline">{OFFICIAL_EMAIL}</a></p><p className="mt-1 text-[12px] text-slate-400">Placeholder address until AXIOMTECH publishes its official contact channel.</p></div>
          <div><h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Known profile</h3><p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{stats.products} ecosystem products · {departments.length} departments · {stats.total} tracked projects</p></div>
          <div><h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">This platform</h3><p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">AXIOMTECH Company Hub — internal management for projects, products, development, tasks and documents.</p></div>
        </div>
      </Card>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="font-extrabold text-navy-900 dark:text-white">Product ecosystem</h2>
          <ul className="mt-4 space-y-3">
            {PRODUCT_NAMES.map((name) => {
              const p = products.find((x) => x.name === name);
              return (
                <li key={name} className="flex items-center gap-3">
                  <ProjectAvatar name={name} size="sm" />
                  <div className="min-w-0 flex-1">
                    {p ? <Link href={`/products/${p.slug}`} className="text-sm font-bold text-navy-900 hover:text-accent dark:text-white">{name}</Link> : <span className="text-sm font-bold text-navy-900 dark:text-white">{name}</span>}
                    <p className="truncate text-[12px] text-slate-500">{p ? `${p.category} · ${p.status.replace(/-/g, " ")} · ${p.progress}%` : "Profile to be added"}</p>
                  </div>
                  <Icon name="arrowRight" size={16} className="text-slate-300" />
                </li>
              );
            })}
          </ul>
        </Card>

        <div className="space-y-5">
          <Card className="p-6">
            <h2 className="font-extrabold text-navy-900 dark:text-white">Departments</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {departments.map((d) => (
                <Link key={d.id} href={`/departments/${d.slug}`} className="flex items-center gap-3 rounded-xl bg-navy-50 px-4 py-3 transition hover:bg-navy-100/70 dark:bg-navy-950 dark:hover:bg-navy-800">
                  <Icon name={d.icon} size={19} className="text-navy-700 dark:text-navy-200" />
                  <span><span className="block text-sm font-bold text-navy-900 dark:text-white">{d.name}</span><span className="block text-[12px] text-slate-500">{d.project_count ?? 0} projects</span></span>
                </Link>
              ))}
            </div>
          </Card>
          <Card className="p-6">
            <h2 className="font-extrabold text-navy-900 dark:text-white">What this hub is — and is not</h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <li className="flex gap-2"><span className="text-emerald-600">✓</span> The management record for every AXIOMTECH project, product and department.</li>
              <li className="flex gap-2"><span className="text-emerald-600">✓</span> Status, progress, tasks, milestones, documents and recorded links.</li>
              <li className="flex gap-2"><span className="text-slate-400">—</span> Not a merger of product codebases, and no external integration is claimed unless a link is recorded on a project.</li>
              <li className="flex gap-2"><span className="text-slate-400">—</span> Placeholder copy and demo data are labelled and fully editable by editors.</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/hub" className="btn btn-primary btn-sm">Back to Overview</Link>
              <Link href="/hub/products" className="btn btn-ghost btn-sm">Explore products</Link>
            </div>
          </Card>
        </div>
      </div>
      <p className="mt-6 text-center text-[12px] text-slate-400">{OFFICIAL_NAME} Company Hub · Internal profile — figures above are live from this hub&apos;s database.</p>
    </>
  );
}
