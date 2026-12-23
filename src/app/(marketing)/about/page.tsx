import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import { Metadata } from "next";
import { ScrollReveal } from "@/components/public/ScrollReveal";

export const metadata: Metadata = {
  title: "About AXIOMTECH",
  description: "About AXIOMTECH — a digital innovation and engineering company. Our vision, mission, engineering philosophy, and innovation approach.",
};

export default function AboutPage() {
  return (
    <section className="axiom-section" id="main-content">
      <div className="axiom-section-inner">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-6">
            <ScrollReveal className="axiom-eyebrow-premium" delay={0.05}>
              About AXIOMTECH
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="axiom-heading text-3xl lg:text-4xl">A digital innovation &amp; engineering company</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="axiom-lead-premium">
                AXIOMTECH is an independent technology company focused on custom software development,
                artificial intelligence solutions, web application engineering, automation systems,
                digital product development, and technology consulting.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <p className="axiom-lead-premium">
                We operate as a lean engineering practice. Every engagement is staffed by engineers who
                ship production systems — not account managers. Our position is that technology should be
                maintainable, verifiable, and owned by the people who use it.
              </p>
            </ScrollReveal>
          </div>

          <div className="axiom-card-premium p-8 lg:p-12">
            <ScrollReveal delay={0.25}>
              <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-4">Company profile</h3>
            </ScrollReveal>
            <dl className="grid gap-4 text-sm">
              <ScrollReveal delay={0.3}>
                <div className="grid grid-cols-2 gap-2">
                  <dt className="font-semibold text-slate-600 dark:text-slate-400">Name</dt>
                  <dd className="text-navy-900 dark:text-white">AXIOMTECH</dd>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.35}>
                <div className="grid grid-cols-2 gap-2">
                  <dt className="font-semibold text-slate-600 dark:text-slate-400">Positioning</dt>
                  <dd className="text-navy-900 dark:text-white">Digital Innovation &amp; Engineering</dd>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.4}>
                <div className="grid grid-cols-2 gap-2">
                  <dt className="font-semibold text-slate-600 dark:text-slate-400">Contact</dt>
                  <dd className="text-navy-900 dark:text-white">
                    <a href="mailto:techaxiom0@gmail.com" className="text-[#0066FF] hover:underline">techaxiom0@gmail.com</a>
                  </dd>
                </div>
              </ScrollReveal>
            </dl>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="mt-20 grid gap-10 lg:grid-cols-2">
          <ScrollReveal delay={0.1}>
            <div className="axiom-card-premium p-8 lg:p-12">
              <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-4 flex items-center gap-2">
                <Icon name="target" size={20} className="text-[#0066FF]" /> Vision
              </h3>
              <p className="axiom-lead-premium">
                To be the engineering partner organizations trust when the system matters.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="axiom-card-premium p-8 lg:p-12">
              <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-4 flex items-center gap-2">
                <Icon name="target" size={20} className="text-[#0066FF]" /> Mission
              </h3>
              <p className="axiom-lead-premium">
                Design, build, and ship software systems that are correct by construction, easy to
                operate, and built to last — without proprietary lock-in or opaque services.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* Engineering philosophy */}
        <div className="mt-20">
          <ScrollReveal className="axiom-eyebrow-premium mb-2" delay={0.1}>
            Engineering philosophy
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <h2 className="axiom-heading text-3xl mb-6">How we build</h2>
          </ScrollReveal>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              "Maintainable by default",
              "Verifiable behavior",
              "No opaque dependencies",
              "Owned by its operators",
              "Ship production systems",
              "Long-term technological ambition",
            ].map((p, i) => (
              <ScrollReveal key={p} delay={0.3 + i * 0.06}>
                <div className="axiom-depth-card card p-6 group hover-lift">
                  <span className="text-sm font-medium text-[#1A2A44] dark:text-white">{p}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Founder */}
        <div className="mt-20 axiom-card-premium p-8 lg:p-12 border-t border-slate-200 dark:border-navy-800">
          <ScrollReveal className="axiom-eyebrow-premium mb-2" delay={0.1}>
            Founder
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <h2 className="axiom-heading text-3xl mb-4">Fares Boujeddien</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <p className="axiom-lead-premium mb-6">
              Founder of AXIOMTECH. Engineer focused on systems, automation, and AI-assisted
              development. Builds in public where it helps others, and ships tools that remove
              repetition from engineering work.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.4}>
            <div className="flex gap-4">
              <a href="https://x.com/FBoujeddaien" rel="noopener noreferrer" target="_blank" className="axiom-btn-premium axiom-btn-premium-ghost hover-lift">
                X
              </a>
              <a href="https://www.linkedin.com/in/fares-boujeddien-b28115384/" rel="noopener noreferrer" target="_blank" className="axiom-btn-premium axiom-btn-premium-ghost hover-lift">
                LinkedIn
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
