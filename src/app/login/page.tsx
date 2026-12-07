import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/ui/forms";
import { LogoMark } from "@/components/ui/icons";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <main className="grid min-h-screen bg-navy-950 lg:grid-cols-[1.05fr_1fr]">
      <section className="relative hidden flex-col justify-between overflow-hidden p-12 lg:flex" aria-hidden="true">
        <div className="flex items-center gap-3"><LogoMark size={44} /><div><p className="font-extrabold tracking-wide text-white">AXIOMTECH</p><p className="text-[11px] font-semibold uppercase tracking-[.2em] text-navy-300">Company Hub</p></div></div>
        <div>
          <p className="eyebrow">Internal digital platform</p>
          <h1 className="display max-w-lg text-5xl font-extrabold leading-[1.05] tracking-tight text-white">One control center for the entire AXIOMTECH ecosystem.</h1>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-navy-100/80">
            Projects, products, departments, development activity and documents — managed in one professional workspace.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-navy-100/90">
            {["AXIOMTECH AI Hub & Prompt Studio", "OrgaAI · Kraken · Android AI", "White-label AI Library & Web Services"].map((s) => (
              <li key={s} className="flex items-center gap-3"><span className="grid h-6 w-6 place-items-center rounded-md bg-white/10 text-[11px] font-bold text-white">✓</span>{s}</li>
            ))}
          </ul>
        </div>
        <p className="text-[12px] text-navy-300">AXIOMTECH — internal use. Demo accounts are seeded locally; see README.</p>
      </section>

      <section className="flex items-center justify-center bg-white p-5 dark:bg-navy-900 sm:p-10">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <div className="flex items-center gap-2.5"><LogoMark size={36} /><b className="text-navy-900 dark:text-white">AXIOMTECH</b></div>
            <ThemeToggle />
          </div>
          <p className="eyebrow">Welcome back</p>
          <h2 className="display text-3xl font-extrabold tracking-tight text-navy-900 dark:text-white">Sign in to Company Hub</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Use your AXIOMTECH account. Administrators can grant editor access from Settings.</p>

          <LoginForm next={next} />

          <div className="mt-6 rounded-xl bg-navy-50 p-4 text-[13px] leading-relaxed text-navy-800 dark:bg-navy-950 dark:text-navy-100">
            <p className="font-bold">Local demo accounts</p>
            <p className="mt-1">Admin: <code>admin@axiomtech.example</code> · Editor: <code>editor@axiomtech.example</code> · Viewer: <code>viewer@axiomtech.example</code><br />Passwords are listed in the project README (local demo only).</p>
          </div>
          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            No account yet? <Link href={`/register${next ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-bold text-accent hover:underline">Request viewer access</Link>
          </p>
          <div className="mt-3 hidden justify-center lg:flex"><ThemeToggle /></div>
        </div>
      </section>
    </main>
  );
}
