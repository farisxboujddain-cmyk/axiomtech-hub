import Link from "next/link";
import { Metadata } from "next";
import { listProjects } from "@/lib/queries";
import { PUBLIC_PROJECT_ALLOWLIST, isPublicProject } from "@/lib/site";
import { PublicProjectCard } from "@/components/public/ProjectCard";
import { ScrollReveal } from "@/components/public/ScrollReveal";
import { HeroGlow } from "@/components/public/HeroGlow";
import { Icon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Digital Innovation & Engineering",
  description: "AXIOMTECH is a digital innovation and engineering company building custom software, AI solutions, web applications, automation systems, and digital products.",
};

const CAPABILITIES = [
  { label: "Custom software", status: "Engineered" },
  { label: "AI solutions", status: "Built" },
  { label: "Web applications", status: "Shipped" },
  { label: "Automation systems", status: "Delivered" },
];

export default async function HomePage() {
  const allProjects = listProjects();
  const featured = allProjects.filter((p) => isPublicProject(p.slug)).slice(0, 6);

  return (
    <section className="relative overflow-hidden" id="main-content">
      <HeroGlow />

      {/* Hero */}
      <div className="relative px-4 pt-16 pb-12 lg:pt-32 lg:pb-28 z-10">
        <div className="axiom-section-inner">
          <ScrollReveal className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center" delay={0.05}>
            <div className="space-y-6">
              <ScrollReveal className="axiom-eyebrow-premium inline-block" delay={0.1}>
                Digital Innovation &amp; Engineering
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <h1 className="axiom-heading text-4xl lg:text-7xl leading-tight">
                  Engineering the future,<br />
                  <span className="text-[#0066FF]">one system at a time.</span>
                </h1>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <p className="axiom-lead-premium text-lg lg:text-xl max-w-lg leading-relaxed">
                  AXIOMTECH is a digital innovation and engineering company. We build custom software,
                  AI solutions, web applications, automation systems, and digital products for
                  organizations that treat technology as a strategic advantage.
                </p>
              </ScrollReveal>
              <ScrollReveal className="flex flex-wrap gap-4 pt-6" delay={0.45}>
                <Link
                  href="/company/services"
                  className="axiom-btn-premium axiom-btn-premium-primary hover-lift"
                >
                  Explore services <Icon name="arrowRight" size={16} className="ml-1" />
                </Link>
                <Link
                  href="/company/projects"
                  className="axiom-btn-premium axiom-btn-premium-ghost hover-lift"
                >
                  View projects
                </Link>
              </ScrollReveal>
            </div>

            <div className="hidden lg:block relative">
              {/* Stats panel replaced with non-numeric capability labels */}
              <div className="relative rounded-[2.5rem] border border-slate-200 bg-white p-8 dark:border-navy-800 dark:bg-navy-900 shadow-card">
                <div className="grid gap-5 md:grid-cols-2">
                  {CAPABILITIES.map((cap) => (
                    <div
                      key={cap.label}
                      className="px-5 py-4 rounded-xl bg-[#F4F6F9] dark:bg-navy-950 group hover:bg-[#0066FF]/5 dark:hover:bg-[#0066FF]/10 transition-colors duration-300"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-[.2em] text-slate-500 dark:text-slate-400 group-hover:text-[#0066FF] dark:group-hover:text-[#5b9cf5] transition-colors">
                        {cap.label}
                      </p>
                      <p className="mt-1 text-lg font-extrabold text-navy-900 dark:text-white">
                        {cap.status}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Featured projects */}
      {featured.length > 0 && (
        <section className="axiom-section z-10">
          <div className="axiom-section-inner">
            <div className="flex items-center justify-between mb-12">
              <div className="space-y-2">
                <ScrollReveal className="axiom-eyebrow-premium" delay={0.05}>
                  Featured work
                </ScrollReveal>
                <ScrollReveal delay={0.1}>
                  <h2 className="axiom-heading text-3xl lg:text-4xl">Selected projects &amp; products</h2>
                </ScrollReveal>
              </div>
              <ScrollReveal delay={0.15}>
                <Link href="/company/projects" className="text-sm font-bold text-[#0066FF] hover:underline transition">
                  All projects →
                </Link>
              </ScrollReveal>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              {featured.map((p) => (
                <ScrollReveal key={p.id} className="" delay={0.1 + featured.indexOf(p) * 0.08}>
                  <PublicProjectCard project={p} base="/company/projects" />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services preview */}
      <section className="axiom-section bg-[#F4F6F9] dark:bg-[#0E1726] z-10">
        <div className="axiom-section-inner">
          <div className="flex items-center justify-between mb-12">
            <div className="space-y-2">
              <ScrollReveal className="axiom-eyebrow-premium" delay={0.05}>
                What we build
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <h2 className="axiom-heading text-3xl lg:text-4xl">Real engineering capabilities</h2>
              </ScrollReveal>
            </div>
            <ScrollReveal delay={0.15}>
              <Link href="/company/services" className="text-sm font-bold text-[#0066FF] hover:underline transition">
                View all services →
              </Link>
            </ScrollReveal>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Custom Software Development", desc: "Tailored platforms and internal tools built for your workflow." },
              { title: "Artificial Intelligence Solutions", desc: "AI platform integration, model orchestration, and intelligent automation." },
              { title: "Web Application Engineering", desc: "Modern web applications and client web services." },
            ].map((s, i) => (
              <ScrollReveal key={s.title} delay={0.1 + i * 0.08}>
                <div className="axiom-card-premium p-8">
                  <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-3">{s.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pt-24 pb-32 lg:pt-36 lg:pb-44 z-10">
        <div className="axiom-section-inner">
          <ScrollReveal delay={0.1}>
            <div className="axiom-card-premium p-12 lg:p-24 text-center relative overflow-hidden">
              <div className="axiom-glow-orb axiom-glow-orb-blue w-[400px] h-[400px] -top-[150px] -right-[150px] pointer-events-none" />
              <h2 className="axiom-heading text-3xl lg:text-4xl mb-4">Ready to engineer your next system?</h2>
              <p className="axiom-lead-premium mx-auto mb-10 max-w-2xl">
                Tell us about your project. We respond to every inquiry from our team.
              </p>
              <Link href="/company/contact" className="axiom-btn-premium axiom-btn-premium-accent hover-lift">
                Get in touch <Icon name="arrowRight" size={16} className="ml-1" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </section>
  );
}
