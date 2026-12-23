"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { LogoMark } from "@/components/ui/icons";

const LINKS = [
  { href: "/company", label: "Home" },
  { href: "/company/about", label: "About" },
  { href: "/company/services", label: "Services" },
  { href: "/company/projects", label: "Projects & Products" },
  { href: "/company/technology", label: "Technology" },
  { href: "/company/contact", label: "Contact" },
];

export function Navbar() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prevScrollY = useRef(0);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      prevScrollY.current = y;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-200 bg-white/90 backdrop-blur-md shadow-sm dark:border-navy-800 dark:bg-navy-950/90 dark:shadow-lg"
            : "border-b border-slate-200/50 bg-white/60 backdrop-blur-sm dark:border-navy-800/40 dark:bg-navy-950/60"
        }`}
      >
        <div className="axiom-container flex items-center justify-between px-4 py-3 lg:px-8">
          <Link href="/company" className="flex items-center gap-2">
            <LogoMark size={32} />
            <span className="font-extrabold text-navy-900 tracking-tight">AXIOMTECH</span>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {LINKS.map((l) => {
              const isActive = path === l.href || (l.href !== "/company" && path.startsWith(l.href + "/"));
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`axiom-nav-link-premium ${
                    isActive
                      ? "text-[#1A2A44] bg-[#F4F6F9] dark:text-white dark:bg-navy-800"
                      : "text-slate-600 hover:text-[#0066FF] hover:bg-[#F4F6F9] dark:text-slate-400 dark:hover:text-white dark:hover:bg-navy-900"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {l.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3 lg:gap-4">
            <Link href="/company/contact" className="axiom-btn-premium axiom-btn-premium-primary hidden sm:inline-flex hover-lift">
              Get in touch
            </Link>
            <button
              type="button"
              className="axiom-btn-premium axiom-btn-premium-ghost lg:hidden hover-lift"
              aria-expanded={open}
              aria-label="Toggle navigation"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {mounted && open ? (
          <div className="lg:hidden border-t border-slate-100 dark:border-navy-800 bg-white dark:bg-navy-950">
            <div className="axiom-container pt-4 pb-6 px-4 lg:px-8 space-y-2">
              {LINKS.map((l) => {
                const isActive = path === l.href || (l.href !== "/company" && path.startsWith(l.href + "/"));
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-3 text-base font-medium rounded-2xl transition ${isActive ? "text-[#1A2A44] bg-[#F4F6F9] dark:text-white dark:bg-navy-800" : "text-slate-600 hover:bg-[#F4F6F9] hover:text-[#0066FF] dark:text-slate-400 dark:hover:bg-navy-900 dark:hover:text-white"}`}
                  >
                    {l.label}
                  </Link>
                );
              })}
              <div className="pt-2">
                <Link href="/company/contact" className="block w-full axiom-btn-premium axiom-btn-premium-accent text-center py-3 rounded-2xl font-semibold hover-lift">
                  Get in touch
                </Link>
              </div>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
