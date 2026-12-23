import type { Metadata } from "next";
import Link from "next/link";
import { listProjects, getStats } from "@/lib/queries";
import { PageHeader, Card, EmptyState } from "@/components/ui/ui";
import { ProjectCard } from "@/components/ProjectCard";
import { Icon } from "@/components/ui/icons";
import { PRODUCT_NAMES } from "@/lib/site";

export const metadata: Metadata = { title: "Products & Ecosystem" };
export const dynamic = "force-dynamic";

export default function ProductsPage() {
  const products = listProjects({ onlyProducts: true, includeArchived: true });
  const stats = getStats();
  const byName = new Map(products.map((p) => [p.name, p]));
  const ordered = PRODUCT_NAMES.map((n) => byName.get(n)).filter(Boolean);
  const extras = products.filter((p) => !PRODUCT_NAMES.includes(p.name as typeof PRODUCT_NAMES[number]));

  return (
    <>
      <PageHeader eyebrow="AXIOMTECH ecosystem" title="Products" desc="Each AXIOMTECH product is a separate project with its own identity and codebase. This section is the ecosystem map — open any product for its own profile, progress, links and milestones." />

      <section className="mb-8 grid gap-4 sm:grid-cols-3" aria-label="Ecosystem summary">
        <Card className="p-5"><p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Ecosystem products</p><p className="mt-1 text-3xl font-extrabold text-navy-900 dark:text-white">{stats.products}</p></Card>
        <Card className="p-5"><p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Active / in development</p><p className="mt-1 text-3xl font-extrabold text-navy-900 dark:text-white">{stats.active + stats.development}</p></Card>
        <Card className="p-5"><p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Portfolio average progress</p><p className="mt-1 text-3xl font-extrabold text-navy-900 dark:text-white">{stats.avgProgress}%</p></Card>
      </section>

      {ordered.length || extras.length ? (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {ordered.map((p) => p ? <ProjectCard key={p.id} project={p} base="/products" /> : null)}
            {extras.map((p) => <ProjectCard key={p.id} project={p} base="/products" />)}
          </div>
          <Card className="mt-8 p-6">
            <h2 className="flex items-center gap-2 font-extrabold text-navy-900 dark:text-white"><Icon name="layers" size={19} className="text-accent" /> How the ecosystem fits together</h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              AXIOMTECH AI Hub and Prompt Studio serve the AI platform layer; OrgaAI covers organization and productivity;
              Kraken is a dedicated standalone software project; Android AI is the mobile experience; the White-label AI
              Library packages AI solutions for agencies; AXIOMTECH Web Services delivers client websites; and Future
              Projects reserves space for what comes next. Profiles are linked here for management — codebases are not merged.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/hub/projects?status=active" className="btn btn-ghost btn-sm">Active projects</Link>
              <Link href="/hub/departments" className="btn btn-ghost btn-sm">Owning departments</Link>
              <Link href="/hub/development" className="btn btn-primary btn-sm">Development board →</Link>
            </div>
          </Card>
        </>
      ) : <EmptyState title="No products recorded yet" desc="Mark projects as ecosystem products (editor access) to populate this page." />}
    </>
  );
}
