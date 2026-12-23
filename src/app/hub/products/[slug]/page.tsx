import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/queries";
import { getCurrentUser } from "@/lib/auth";
import { ProjectDetail } from "@/components/ProjectDetail";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return { title: p ? `${p.name} — Product` : "Product" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const user = await getCurrentUser();
  return <ProjectDetail project={project} role={user?.role ?? "viewer"} backHref="/products" backLabel="AXIOMTECH Products" />;
}
