import Link from "next/link";
import { Metadata } from "next";
import { listProjects } from "@/lib/queries";
import { PUBLIC_PROJECT_ALLOWLIST, isPublicProject } from "@/lib/site";
import { ProjectCard } from "@/components/ProjectCard";
import { Icon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Digital Innovation & Engineering",
  description: "AXIOMTECH is a digital innovation and engineering company building custom software, AI solutions, web applications, automation systems, and digital products.",
};

export default async function HomePage() {
  const allProjects = listProjects();
  const featured = allProjects.filter((p) => isPublicProject(p.slug)).slice(0, 6);

  return (
    <section className="relative overflow-hidden" id="main-content">
      {/* Hero */}
      <div className="relative px-4 pt-16 pb-12 lg:pt-24 lg:pb-20">
        <div className="axiom-section-inner">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="space-y-6">
              <p className="axiom-eyebrow-premium">Digital Innovation &amp; Engineering</p>
              <h1 className="axiom-heading text-4xl lg:text-6xl">
                Engineering the future,<br />
                <span className="text-[#0066FF]">one system at a time.</span>
              </h1>
              <p className="axiom-lead-premium">
                AXIOMTECH is a digital innovation and engineering company. We build custom software,
                AI solutions, web applications, automation systems, and digital products for
                organizations that treat technology as a strategic advantage.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href="/company/services"
                  className="axiom-btn-premium axiom-btn-premium-primary"
                >
                  Explore services <Icon name="arrowRight" size={16} className="ml-1" />
                </Link>
                <Link
                  href="/company/projects"
                  className="axiom-btn-premium axiom-btn-premium-ghost"
                >
                  View projects
                </Link>
              </div>
            </div>

            <div className="hidden lg:block relative">
              <div className="absolute -inset-2 bg-[#0066FF]/10 rounded-[3rem] blur-3xl" />
              <div className="relative rounded-[3rem] border border-slate-200 bg-white p-8 dark:border-navy-800 dark:bg-navy-900 shadow-card">
                <div className="grid gap-4 md:grid-cols-2">
                  {[
                    { label: "Custom software", value: "Engineered" },
                    { label: "AI solutions", value: "Built" },
                    { label: "Web applications", value: "Shipped" },
                    { label: "Automation systems", value: "Delivered" },
                  ].map((item) => (
                    <div key={item.label} className="px-4 py-3 rounded-xl bg-[#F4F6F9] dark:bg-navy-950">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{item.label}</p>
                      <p className="text-xl font-extrabold text-navy-900 dark:text-white">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured projects */}
      {featured.length > 0 && (
        <section className="axiom-section">
          <div className="axiom-section-inner">
            <div className="flex items-center justify-between mb-10">
              <div>
                <p className="axiom-eyebrow-premium">Featured work</p>
                <h2 className="axiom-heading text-3xl lg:text-4xl">Selected projects &amp; products</h2>
              </div>
              <Link href="/company/projects" className="text-sm font-bold text-[#0066FF] hover:underline transition">
                All projects →
              </Link>
            </div>
            <div className="grid gap-6 lg:grid-cols-3">
              {featured.map((p) => (
                <ProjectCard key={p.id} project={p} base="/company/projects" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services preview */}
      <section className="axiom-section bg-[#F4F6F9] dark:bg-[#0E1726]">
        <div className="axiom-section-inner">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="axiom-eyebrow-premium">What we build</p>
              <h2 className="axiom-heading text-3xl lg:text-4xl">Real engineering capabilities</h2>
            </div>
            <Link href="/company/services" className="text-sm font-bold text-[#0066FF] hover:underline transition">
              View all services →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Custom Software Development", desc: "Tailored platforms and internal tools built for your workflow." },
              { title: "Artificial Intelligence Solutions", desc: "AI platform integration, model orchestration, and intelligent automation." },
              { title: "Web Application Engineering", desc: "Modern web applications and client web services." },
            ].map((s) => (
              <div key={s.title} className="axiom-card-premium p-8">
                <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-3">{s.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pt-20 pb-24 lg:pt-28 lg:pb-32">
        <div className="axiom-section-inner">
          <div className="axiom-card-premium p-12 lg:p-20 text-center">
            <h2 className="axiom-heading text-3xl lg:text-4xl mb-4">Ready to engineer your next system?</h2>
            <p className="axiom-lead-premium mx-auto mb-8 max-w-xl">
              Tell us about your project. We respond to every inquiry from our team.
            </p>
            <Link href="/company/contact" className="axiom-btn-premium axiom-btn-premium-accent">
              Get in touch <Icon name="arrowRight" size={16} className="ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </section>
  );
}
