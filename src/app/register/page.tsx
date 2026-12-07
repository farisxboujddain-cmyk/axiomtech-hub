import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/ui/forms";
import { LogoMark } from "@/components/ui/icons";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-navy-950 p-5">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-lift dark:bg-navy-900">
        <div className="mb-6 flex items-center gap-3"><LogoMark size={40} /><div><p className="font-extrabold text-navy-900 dark:text-white">AXIOMTECH</p><p className="text-[11px] font-semibold uppercase tracking-[.18em] text-slate-400">Company Hub</p></div></div>
        <p className="eyebrow">New account</p>
        <h1 className="display text-2xl font-extrabold text-navy-900 dark:text-white">Create your account</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">New accounts start with viewer (read-only) access. An administrator can promote you to editor in Settings.</p>
        <RegisterForm />
        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">Already have an account? <Link href="/login" className="font-bold text-accent hover:underline">Sign in</Link></p>
      </div>
    </main>
  );
}
