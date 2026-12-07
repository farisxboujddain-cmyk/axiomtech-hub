import type { Metadata } from "next";
import { listActivity } from "@/lib/queries";
import { PageHeader, Card, EmptyState } from "@/components/ui/ui";
import { Icon } from "@/components/ui/icons";
import { fmtDateTime } from "@/lib/format";

export const metadata: Metadata = { title: "Activity Center" };
export const dynamic = "force-dynamic";

const iconFor = (a: string) =>
  a.includes("Created") ? "plus" : a.includes("Deleted") ? "trash" : a.includes("Archived") || a.includes("Restored") ? "archive" : a.includes("announcement") ? "megaphone" : a.includes("role") ? "users" : a.includes("task") ? "tasks" : a.includes("document") ? "doc" : "activity";

export default function ActivityPage() {
  const items = listActivity(120);
  return (
    <>
      <PageHeader eyebrow="Audit trail" title="Activity Center" desc="Every significant action in the hub — project and task changes, document updates, announcements and sign-ins — recorded automatically." />
      {items.length ? (
        <Card className="p-0">
          <ol className="divide-y divide-slate-100 dark:divide-navy-800">
            {items.map((a) => (
              <li key={a.id} className="flex gap-4 px-6 py-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy-700 dark:bg-navy-950 dark:text-navy-100"><Icon name={iconFor(a.action)} size={18} /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-slate-700 dark:text-slate-200"><b className="text-navy-900 dark:text-white">{a.actor}</b> · {a.action}{a.detail ? <span className="text-slate-500"> — {a.detail}</span> : null}</p>
                  <p className="mt-0.5 text-[12px] text-slate-400">{fmtDateTime(a.created_at)}{a.target ? ` · ${a.target}` : ""}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>
      ) : <EmptyState title="No activity yet" desc="Actions taken in the hub will appear here automatically." />}
    </>
  );
}
