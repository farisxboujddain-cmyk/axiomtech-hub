"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon, LogoMark } from "@/components/ui/icons";
import { logoutAction } from "@/actions/auth";
import { initials } from "@/lib/format";
import type { User } from "@/lib/types";

const NAV = [
  { href: "/hub", label: "Overview", icon: "grid", match: (p: string) => p === "/hub" },
  { href: "/hub/projects", label: "All Projects", icon: "folder", match: (p: string) => p.startsWith("/hub/projects") },
  { href: "/hub/products", label: "Products", icon: "box", match: (p: string) => p.startsWith("/hub/products") },
  { href: "/hub/departments", label: "Departments", icon: "users", match: (p: string) => p.startsWith("/hub/departments") },
  { href: "/hub/development", label: "Development", icon: "code", match: (p: string) => p.startsWith("/hub/development") },
  { href: "/hub/tasks", label: "Tasks", icon: "tasks", match: (p: string) => p.startsWith("/hub/tasks") },
  { href: "/hub/documents", label: "Documents", icon: "doc", match: (p: string) => p.startsWith("/hub/documents") },
  { href: "/hub/activity", label: "Activity Center", icon: "activity", match: (p: string) => p.startsWith("/hub/activity") },
  { href: "/hub/settings", label: "Settings", icon: "settings", match: (p: string) => p.startsWith("/hub/settings") },
  { href: "/hub/profile", label: "Company Profile", icon: "building", match: (p: string) => p.startsWith("/hub/profile") },
];

export function Sidebar({ user }: { user: User }) {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const links = (
    <nav aria-label="AXIOMTECH Hub" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
      {NAV.map((n) => (
        <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={n.match(path) ? "page" : undefined}
          className={`nav-link ${n.match(path) ? "nav-link-active" : ""}`}>
          <Icon name={n.icon} size={19} /> {n.label}
        </Link>
      ))}
      <div className="mt-6 rounded-xl bg-white/5 p-4 text-[12px] leading-relaxed text-navy-100/70 ring-1 ring-white/10">
        <p className="font-bold text-white">AXIOMTECH Ecosystem</p>
        <p className="mt-1">AI Hub · Prompt Studio · OrgaAI · Kraken · Android AI · White-label AI · Web Services</p>
      </div>
    </nav>
  );
  const footer = (
    <div className="border-t border-white/10 p-4">
      <div className="mb-3 flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-sm font-extrabold text-navy-900">{initials(user.name)}</span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-white">{user.name}</p>
          <p className="truncate text-[12px] capitalize text-navy-200">{user.role} · {user.email}</p>
        </div>
      </div>
      <form action={logoutAction}>
        <button type="submit" className="btn w-full bg-white/10 text-sm font-semibold text-white hover:bg-white/20"><Icon name="logout" size={17} /> Sign out</button>
      </form>
    </div>
  );
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[272px] shrink-0 flex-col bg-navy-900 lg:flex" aria-label="Company navigation">
        <div className="flex items-center gap-3 px-5 pb-2 pt-6">
          <LogoMark size={42} />
          <div>
            <p className="text-[17px] font-extrabold tracking-wide text-white">AXIOMTECH</p>
            <p className="text-[11px] font-semibold uppercase tracking-[.2em] text-navy-300">Company Hub</p>
          </div>
        </div>
        {links}
        {footer}
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-40 flex items-center justify-between bg-navy-900 px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2.5">
          <LogoMark size={34} />
          <div>
            <p className="text-sm font-extrabold leading-tight text-white">AXIOMTECH</p>
            <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-navy-300">Company Hub</p>
          </div>
        </div>
        <button type="button" className="btn btn-sm bg-white/10 text-white" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          <Icon name={open ? "check" : "grid"} size={18} /> Menu
        </button>
      </div>
      {open ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-navy-900 lg:hidden">
          <div className="flex items-center justify-between px-5 pt-5">
            <div className="flex items-center gap-3"><LogoMark size={38} /><p className="font-extrabold text-white">AXIOMTECH</p></div>
            <button type="button" className="btn btn-sm bg-white/10 text-white" onClick={() => setOpen(false)} aria-label="Close navigation">Close</button>
          </div>
          {links}{footer}
        </div>
      ) : null}
    </>
  );
}
