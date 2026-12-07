"use client";
export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center bg-[#eef2f7] p-6 dark:bg-navy-950">
      <div className="card max-w-md p-8 text-center">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="display text-2xl font-extrabold text-navy-900 dark:text-white">The hub hit an error</h1>
        <p className="mt-2 break-words text-sm text-slate-500">{error.message || "An unexpected error occurred."}</p>
        <div className="mt-6 flex justify-center gap-3">
          <button type="button" onClick={reset} className="btn btn-primary">Try again</button>
          <a href="/" className="btn btn-ghost">Go to Overview</a>
        </div>
      </div>
    </main>
  );
}
