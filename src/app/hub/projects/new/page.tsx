import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { allDepartmentsSimple } from "@/lib/queries";
import { ProjectForm } from "@/components/ui/forms";
import { PageHeader, Card, BackLink } from "@/components/ui/ui";

export const metadata: Metadata = { title: "New Project" };

export default async function NewProjectPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role === "viewer") redirect("/projects");
  return (
    <>
      <BackLink href="/hub/projects" label="All projects" />
      <PageHeader eyebrow="Portfolio management" title="Add a project" desc="Create a separate project record. Products in the AXIOMTECH ecosystem keep their own identity and codebase — this hub only tracks the profile." />
      <Card className="p-6 sm:p-8">
        <ProjectForm departments={allDepartmentsSimple()} />
      </Card>
    </>
  );
}
