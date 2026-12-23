import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { Sidebar } from "@/components/layout/Sidebar";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { LogoMark } from "@/components/ui/icons";

export default async function HubLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return (
    <div className="flex min-h-screen">
      <Sidebar user={user} />
      <div className="min-w-0 flex-1">
        <header className="sticky top-[57px] z-30 flex items-center justify-between gap-3 border-b border-slate-200 bg-white/85 px-4 py-3 backdrop-blur dark:border-navy-800 dark:bg-navy-950/85 sm:px-6 lg:top-0 lg:px-8">
          <div className="flex items-center gap-3 lg:hidden">
            <LogoMark size={30} />
            <span className="text-sm font-bold text-navy-900 dark:text-white">AXIOMTECH <span className="font-medium text-slate-500">Company Hub</span></span>
          </div>
          <p className="hidden text-sm text-slate-500 dark:text-slate-400 lg:block">
            Signed in as <b className="text-navy-900 dark:text-white">{user.name}</b> · <span className="capitalize">{user.role}</span>
          </p>
          <ThemeToggle />
        </header>
        <main className="container-x py-8">{children}</main>
        <footer className="container-x pb-10 pt-2 text-center text-[12px] text-slate-400">
          AXIOMTECH Company Hub · Internal platform · Local demo deployment — no production data
        </footer>
      </div>
    </div>
  );
}
