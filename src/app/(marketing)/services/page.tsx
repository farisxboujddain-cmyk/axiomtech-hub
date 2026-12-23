import Link from "next/link";
import { Metadata } from "next";
import { ScrollReveal } from "@/components/public/ScrollReveal";

export const metadata: Metadata = {
  title: "Services",
  description: "AXIOMTECH services: Custom Software Development, Artificial Intelligence Solutions, Web Application Engineering, Automation Systems, Digital Product Development, and Technology Consulting.",
};

const SERVICES = [
  {
    title: "Custom Software Development",
    desc: "Tailored platforms, internal tools, and product engineering built around your workflows and owned by your team.",
    tag: "Engineering",
  },
  {
    title: "Artificial Intelligence Solutions",
    desc: "AI platform integration, model orchestration, and intelligent automation applied to real business processes.",
    tag: "AI",
  },
  {
    title: "Web Application Engineering",
    desc: "Modern web applications and client web services designed for performance, accessibility, and maintainability.",
    tag: "Web",
  },
  {
    title: "Automation Systems",
    desc: "Automation that removes repetition from engineering and operational work — scripts, pipelines, and tooling you can audit.",
    tag: "Automation",
  },
  {
    title: "Digital Product Development",
    desc: "Reusable digital products, libraries, and prompt assets from concept to shipped product.",
    tag: "Product",
  },
  {
    title: "Technology Consulting",
    desc: "Engineering-led guidance on architecture, technology selection, and modernizing legacy systems.",
    tag: "Consulting",
  },
];

export default function ServicesPage() {
  return (
    <section className="axiom-section" id="main-content">
      <div className="axiom-section-inner">
        <ScrollReveal className="text-center mb-20" delay={0.05}>
          <p className="axiom-eyebrow-premium">Services</p>
          <h2 className="axiom-heading text-3xl lg:text-5xl mb-6">Engineering capabilities</h2>
          <p className="axiom-lead-premium mx-auto max-w-2xl">
            We build custom software, AI solutions, web applications, automation systems, digital
            products, and provide technology consulting. Every engagement is staffed by engineers
            who ship production systems.
          </p>
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <ScrollReveal key={s.title} delay={0.1 + i * 0.08}>
              <div className="axiom-depth-card card p-8 lg:p-10 flex flex-col group">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0066FF] mb-4 group-hover:text-[#1A2A44] dark:group-hover:text-[#5b9cf5] transition-colors duration-300">
                  {s.tag}
                </span>
                <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-3 group-hover:text-[#0066FF] dark:group-hover:text-[#5b9cf5] transition-colors duration-300">{s.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8 flex-1">{s.desc}</p>
                <Link
                  href="/company/contact"
                  className="axiom-btn-premium axiom-btn-premium-ghost w-fit self-start hover-lift"
                >
                  Discuss this service <span className="ml-1">→</span>
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-20" delay={0.6}>
          <div className="axiom-card-premium p-10 lg:p-16 text-center border-2 border-dashed border-slate-200 dark:border-navy-800">
            <h2 className="axiom-heading text-2xl lg:text-3xl mb-4">No retainers. No proprietary lock-in.</h2>
            <p className="axiom-lead-premium mx-auto max-w-2xl mb-8">
              We engineer systems that are correct by construction, easy to operate, and built to
              last — owned by the people who use them.
            </p>
            <Link href="/company/contact" className="axiom-btn-premium axiom-btn-premium-primary hover-lift">
              Start a conversation
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
