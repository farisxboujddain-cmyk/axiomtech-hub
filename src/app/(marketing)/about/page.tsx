import Link from "next/link";
import { Icon } from "@/components/ui/icons";
import { Metadata } from "next";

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
            <p className="axiom-eyebrow-premium">About AXIOMTECH</p>
            <h2 className="axiom-heading text-3xl lg:text-4xl">A digital innovation &amp; engineering company</h2>
            <p className="axiom-lead-premium">
              AXIOMTECH is an independent technology company focused on custom software development,
              artificial intelligence solutions, web application engineering, automation systems,
              digital product development, and technology consulting.
            </p>
            <p className="axiom-lead-premium mt-4">
              We operate as a lean engineering practice. Every engagement is staffed by engineers who
              ship production systems — not account managers. Our position is that technology should be
              maintainable, verifiable, and owned by the people who use it.
            </p>
          </div>

          <div className="axiom-card-premium p-8 lg:p-12">
            <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-4">Company profile</h3>
            <dl className="grid gap-4 text-sm">
              <div className="grid grid-cols-2 gap-2">
                <dt className="font-semibold text-slate-600 dark:text-slate-400">Name</dt>
                <dd className="text-navy-900 dark:text-white">AXIOMTECH</dd>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <dt className="font-semibold text-slate-600 dark:text-slate-400">Positioning</dt>
                <dd className="text-navy-900 dark:text-white">Digital Innovation &amp; Engineering</dd>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <dt className="font-semibold text-slate-600 dark:text-slate-400">Contact</dt>
                <dd className="text-navy-900 dark:text-white">
                  <a href="mailto:techaxiom0@gmail.com" className="text-[#0066FF] hover:underline">techaxiom0@gmail.com</a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="axiom-card-premium p-8 lg:p-12">
            <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-4 flex items-center gap-2">
              <Icon name="target" size={20} className="text-[#0066FF]" /> Vision
            </h3>
            <p className="axiom-lead-premium">
              To be the engineering partner organizations trust when the system matters.
            </p>
          </div>
          <div className="axiom-card-premium p-8 lg:p-12">
            <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-4 flex items-center gap-2">
              <Icon name="target" size={20} className="text-[#0066FF]" /> Mission
            </h3>
            <p className="axiom-lead-premium">
              Design, build, and ship software systems that are correct by construction, easy to
              operate, and built to last — without proprietary lock-in or opaque services.
            </p>
          </div>
        </div>

        {/* Engineering philosophy */}
        <div className="mt-16">
          <p className="axiom-eyebrow-premium mb-2">Engineering philosophy</p>
          <h2 className="axiom-heading text-3xl mb-6">How we build</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              "Maintainable by default",
              "Verifiable behavior",
              "No opaque dependencies",
              "Owned by its operators",
              "Ship production systems",
              "Long-term technological ambition",
            ].map((p) => (
              <div key={p} className="axiom-card-premium p-6">
                <span className="text-sm font-medium text-[#1A2A44] dark:text-white">{p}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Founder */}
        <div className="mt-16 axiom-card-premium p-8 lg:p-12 border-t border-slate-200 dark:border-navy-800">
          <p className="axiom-eyebrow-premium mb-2">Founder</p>
          <h2 className="axiom-heading text-3xl mb-4">Fares Boujeddien</h2>
          <p className="axiom-lead-premium mb-6">
            Founder of AXIOMTECH. Engineer focused on systems, automation, and AI-assisted
            development. Builds in public where it helps others, and ships tools that remove
            repetition from engineering work.
          </p>
          <div className="flex gap-4">
            <a href="https://x.com/FBoujeddaien" rel="noopener noreferrer" target="_blank" className="axiom-btn-premium axiom-btn-premium-ghost">
              X
            </a>
            <a href="https://www.linkedin.com/in/fares-boujeddien-b28115384/" rel="noopener noreferrer" target="_blank" className="axiom-btn-premium axiom-btn-premium-ghost">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
