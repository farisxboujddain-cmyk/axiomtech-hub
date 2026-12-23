import Link from "next/link";
import { LogoMark } from "@/components/ui/icons";

const FOOTER_LINKS = [
  { href: "/company/about", label: "About AXIOMTECH" },
  { href: "/company/services", label: "Services" },
  { href: "/company/projects", label: "Projects & Products" },
  { href: "/company/technology", label: "Technology" },
  { href: "/company/contact", label: "Contact" },
];

const SOCIALS = [
  { label: "Email", href: "mailto:techaxiom0@gmail.com" },
  { label: "X", href: "https://x.com/FBoujeddaien" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/fares-boujeddien-b28115384/" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-navy-900 text-slate-300 mt-auto">
      <div className="axiom-container px-4 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4 lg:col-gap-12">
          <div className="col-span-full lg:col-span-4 lg:flex lg:items-center lg:justify-between border-b border-navy-800 pb-8 lg:pb-0">
            <div className="flex items-center gap-2">
              <LogoMark size={30} />
              <span className="font-extrabold text-white tracking-tight">AXIOMTECH</span>
            </div>
            <p className="mt-4 text-sm text-slate-400 max-w-xs lg:mt-0 lg:max-w-[260px] leading-relaxed">
              Digital Innovation &amp; Engineering. Engineering excellence, innovation, and long-term technological ambition.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-6">Company</h2>
            <ul className="space-y-3 text-sm text-slate-400">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white transition">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-6">Connect</h2>
            <ul className="space-y-3 text-sm text-slate-400">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} rel="noopener noreferrer" target="_blank" className="hover:text-white transition flex items-center gap-2">
                    <span className="text-slate-500">{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-navy-800 pt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 text-xs text-slate-500">
          <p>AXIOMTECH · Public corporate website</p>
          <p>Email: techaxiom0@gmail.com</p>
        </div>
      </div>
    </footer>
  );
}
