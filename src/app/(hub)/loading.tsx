export default function Loading() {
  return (
    <div className="animate-pulse" role="status" aria-label="Loading">
      <div className="mb-6 h-10 w-64 rounded-xl bg-slate-200 dark:bg-navy-800" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => <div key={i} className="h-32 rounded-2xl bg-slate-200 dark:bg-navy-800" />)}
      </div>
      <div className="mt-5 h-64 rounded-2xl bg-slate-200 dark:bg-navy-800" />
      <span className="sr-only">Loading AXIOMTECH Company Hub…</span>
    </div>
  );
}
