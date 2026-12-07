import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getProject, allDepartmentsSimple } from "@/lib/queries";
import { ProjectForm } from "@/components/ui/forms";
import { PageHeader, Card, BackLink } from "@/components/ui/ui";

export const metadata: Metadata = { title: "Edit Project" };

export default async function EditProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role === "viewer") redirect(`/projects/${slug}`);
  const project = getProject(slug);
  if (!project) notFound();
  return (
    <>
      <BackLink href={`/projects/${slug}`} label={project.name} />
      <PageHeader eyebrow="Portfolio management" title={`Edit — ${project.name}`} desc="Update status, progress, technologies, links and media. Changes are recorded in the Activity Center." />
      <Card className="p-6 sm:p-8">
        <ProjectForm project={project} departments={allDepartmentsSimple()} />
      </Card>
    </>
  );
}
