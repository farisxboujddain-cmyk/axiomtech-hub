import type { Metadata } from "next";
import Link from "next/link";
import { listDocuments, allProjectsSimple } from "@/lib/queries";
import { getCurrentUser } from "@/lib/auth";
import { PageHeader, Card, EmptyState } from "@/components/ui/ui";
import { Icon } from "@/components/ui/icons";
import { ConfirmButton, DocumentForm } from "@/components/ui/forms";
import { deleteDocumentAction } from "@/actions/misc";
import { fmtDate } from "@/lib/format";

export const metadata: Metadata = { title: "Documents" };
export const dynamic = "force-dynamic";

export default async function DocumentsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const user = await getCurrentUser();
  const canEdit = user?.role === "admin" || user?.role === "editor";
  const docs = listDocuments(q ?? "");
  return (
    <>
      <PageHeader eyebrow="Knowledge center" title="Documents" desc="Company documents linked to projects — briefs, guidelines and process notes maintained inside the hub." />

      <form className="card mb-6 flex flex-col gap-3 p-4 sm:flex-row sm:items-end" role="search" aria-label="Search documents">
        <label className="flex-1"><span className="label">Search documents</span><input name="q" defaultValue={q ?? ""} className="input" placeholder="Search title or description…" /></label>
        <button type="submit" className="btn btn-primary">Search</button>
        {q ? <Link href="/hub/documents" className="btn btn-ghost">Clear</Link> : null}
      </form>

      {canEdit ? (
        <Card className="mb-6 p-5">
          <h2 className="mb-4 font-extrabold text-navy-900 dark:text-white">Add document</h2>
          <DocumentForm projects={allProjectsSimple()} />
        </Card>
      ) : null}

      {docs.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {docs.map((d) => (
            <Card key={d.id} className="flex flex-col p-5">
              <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy-700 dark:bg-navy-950 dark:text-navy-100"><Icon name="doc" size={20} /></span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-navy-900 dark:text-white">{d.title}</h3>
                  <p className="text-[12px] font-semibold uppercase tracking-wide text-slate-400">{d.category}</p>
                </div>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{d.description || "No description."}</p>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[12px] text-slate-500 dark:border-navy-800">
                <span>{d.project_name && d.project_slug ? <Link href={`/projects/${d.project_slug}`} className="font-semibold text-accent hover:underline">{d.project_name}</Link> : d.project_name ?? "Company-wide"} · {fmtDate(d.updated_at)}</span>
                {d.url ? <a href={d.url} target={d.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="inline-flex items-center gap-1 font-bold text-accent hover:underline">Open <Icon name="external" size={13} /></a> : <span className="text-slate-400">Stored in hub</span>}
              </div>
              {canEdit ? (
                <form action={deleteDocumentAction} className="mt-3"><input type="hidden" name="id" value={d.id} /><ConfirmButton label="Delete document" confirmText={`Delete "${d.title}"?`} className="btn btn-ghost btn-sm text-rose-600" /></form>
              ) : null}
            </Card>
          ))}
        </div>
      ) : <EmptyState title="No documents found" desc={q ? "Try a different search." : "Editors can add the first document above."} />}
    </>
  );
}
