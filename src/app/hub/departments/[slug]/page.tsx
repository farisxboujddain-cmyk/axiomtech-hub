import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getDepartment, listProjects } from "@/lib/queries";
import { PageHeader, BackLink, Card, EmptyState } from "@/components/ui/ui";
import { ProjectCard } from "@/components/ProjectCard";
import { Icon } from "@/components/ui/icons";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = getDepartment((await params).slug);
  return { title: d ? d.name : "Department" };
}

export default async function DepartmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dept = getDepartment(slug);
  if (!dept) notFound();
  const projects = listProjects({ department: slug, includeArchived: true });
  const avg = projects.length ? Math.round(projects.reduce((a, p) => a + p.progress, 0) / projects.length) : 0;
  return (
    <>
      <BackLink href="/hub/departments" label="All departments" />
      <PageHeader eyebrow="AXIOMTECH department" title={dept.name} desc={dept.description}
        action={<span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-900 text-white"><Icon name={dept.icon} size={26} /></span>} />
      <section className="mb-8 grid gap-4 sm:grid-cols-4">
        {[
          ["Projects", String(projects.length)], ["Active / in development", String(dept.active_count ?? 0)],
          ["Average progress", `${avg}%`], ["Department lead", dept.lead || "Not assigned"],
        ].map(([l, v]) => (
          <Card key={l} className="p-5"><p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{l}</p><p className="mt-1.5 truncate text-xl font-extrabold text-navy-900 dark:text-white">{v}</p></Card>
        ))}
      </section>
      <h2 className="mb-4 text-xl font-extrabold text-navy-900 dark:text-white">Department projects</h2>
      {projects.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{projects.map((p) => <ProjectCard key={p.id} project={p} />)}</div>
      ) : <EmptyState title="No projects in this department yet" desc="Assign projects to this department when editing them (editor access)." action={<Link href="/hub/projects" className="btn btn-ghost">Browse all projects</Link>} />}
    </>
  );
}
