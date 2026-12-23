"use client";

import { Metadata } from "next";
import { useActionState } from "react";
import Link from "next/link";
import { submitContactAction } from "@/actions/contact";
import { PUBLIC_CONTACT_EMAIL, PUBLIC_X_URL, PUBLIC_LINKEDIN_URL } from "@/lib/site";
import { ScrollReveal } from "@/components/public/ScrollReveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact AXIOMTECH. Email: techaxiom0@gmail.com.",
};

export default function ContactPage() {
  const [state, formAction, isPending] = useActionState(submitContactAction, {
    error: "",
    success: "",
    fieldErrors: {},
  });

  return (
    <section className="axiom-section" id="main-content">
      <div className="axiom-section-inner">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <ScrollReveal className="axiom-eyebrow-premium mb-4" delay={0.05}>
              Contact
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="axiom-heading text-3xl lg:text-5xl mb-6">Get in touch</h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="axiom-lead-premium mb-8">
                We respond to every inquiry from our team. Whether you're planning a custom platform,
                exploring AI integration, or need engineering guidance, send us a note.
              </p>
            </ScrollReveal>

            <ScrollReveal className="space-y-6 mt-4" delay={0.3}>
              <div className="flex items-start gap-4">
                <span className="mt-1 h-7 w-7 shrink-0 rounded-full bg-[#0066FF]/10 flex items-center justify-center text-[#0066FF]">
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </span>
                <div>
                  <p className="font-semibold text-navy-900 dark:text-white">Email</p>
                  <a href={`mailto:${PUBLIC_CONTACT_EMAIL}`} className="text-[#0066FF] hover:underline">{PUBLIC_CONTACT_EMAIL}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="mt-1 h-7 w-7 shrink-0 rounded-full bg-[#0066FF]/10 flex items-center justify-center text-[#0066FF]">
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 1-3 3-3 3 0 1 3 3 3 3 0 1 3-3 3-3 0 0 3-3 3-3 0 0 6 3 1"/></svg>
                </span>
                <div>
                  <p className="font-semibold text-navy-900 dark:text-white">X</p>
                  <a href={PUBLIC_X_URL} rel="noopener noreferrer" target="_blank" className="text-[#0066FF] hover:underline">@FBoujeddaien</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="mt-1 h-7 w-7 shrink-0 rounded-full bg-[#0066FF]/10 flex items-center justify-center text-[#0066FF]">
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9" rx="2" ry="2"/><circle cx="4" cy="4" r="2" stroke="none"/></svg>
                </span>
                <div>
                  <p className="font-semibold text-navy-900 dark:text-white">LinkedIn</p>
                  <a href={PUBLIC_LINKEDIN_URL} rel="noopener noreferrer" target="_blank" className="text-[#0066FF] hover:underline">Fares Boujeddien</a>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.25}>
            <div className="axiom-card-premium p-8 lg:p-12">
              {state.success && (
                <div className="mb-5 rounded-xl bg-emerald-50 p-4 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  {state.success}
                </div>
              )}
              {state.error && (
                <div className="mb-5 rounded-xl bg-rose-50 p-4 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                  {state.error}
                </div>
              )}
              <form action={formAction} className="space-y-5">
                <div>
                  <label className="label">Name</label>
                  <input
                    name="name"
                    className={`input ${state.fieldErrors.name ? "border-rose-500" : ""}`}
                    placeholder="Your name"
                    required
                    minLength={2}
                  />
                  {state.fieldErrors.name && (
                    <p className="field-err">{state.fieldErrors.name[0]}</p>
                  )}
                </div>
                <div>
                  <label className="label">Email address</label>
                  <input
                    name="email"
                    type="email"
                    className={`input ${state.fieldErrors.email ? "border-rose-500" : ""}`}
                    placeholder="you@company.com"
                    required
                  />
                  {state.fieldErrors.email && (
                    <p className="field-err">{state.fieldErrors.email[0]}</p>
                  )}
                </div>
                <div>
                  <label className="label">Message</label>
                  <textarea
                    name="message"
                    rows={5}
                    className={`input ${state.fieldErrors.message ? "border-rose-500" : ""}`}
                    placeholder="Tell us about your project..."
                    required
                    minLength={10}
                  />
                  {state.fieldErrors.message && (
                    <p className="field-err">{state.fieldErrors.message[0]}</p>
                  )}
                </div>
                {/* Honeypot — hidden from humans, filled by bots. */}
                <div style={{ position: "absolute", width: "1px", height: "1px", padding: 0, margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", border: "0" }}>
                  <label>Please leave this field blank.</label>
                  <input name="honeypot" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                <button type="submit" className={`axiom-btn-premium axiom-btn-premium-accent w-full ${isPending ? "opacity-70" : ""} hover-lift`} disabled={isPending}>
                  {isPending ? "Sending…" : "Send message"}
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
