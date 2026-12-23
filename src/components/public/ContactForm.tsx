"use client";

import { useActionState } from "react";
import Link from "next/link";
import { submitContactAction } from "@/actions/contact";
import { PUBLIC_CONTACT_EMAIL, PUBLIC_X_URL, PUBLIC_LINKEDIN_URL } from "@/lib/site";

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactAction, { error: "", success: "", fieldErrors: {} });

  return (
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
          <input name="name" className={`input ${state.fieldErrors.name ? "border-rose-500" : ""}`} placeholder="Your name" required minLength={2} />
          {state.fieldErrors.name && <p className="field-err">{state.fieldErrors.name[0]}</p>}
        </div>
        <div>
          <label className="label">Email address</label>
          <input name="email" type="email" className={`input ${state.fieldErrors.email ? "border-rose-500" : ""}`} placeholder="you@company.com" required />
          {state.fieldErrors.email && <p className="field-err">{state.fieldErrors.email[0]}</p>}
        </div>
        <div>
          <label className="label">Message</label>
          <textarea name="message" rows={5} className={`input ${state.fieldErrors.message ? "border-rose-500" : ""}`} placeholder="Tell us about your project..." required minLength={10} />
          {state.fieldErrors.message && <p className="field-err">{state.fieldErrors.message[0]}</p>}
        </div>
        <div style={{ position: "absolute", width: "1px", height: "1px", padding: 0, margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", border: "0" }}>
          <label>Please leave this field blank.</label><input name="honeypot" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <button type="submit" className={`axiom-btn-premium axiom-btn-premium-accent w-full ${isPending ? "opacity-70" : ""} hover-lift`} disabled={isPending}>{isPending ? "Sending…" : "Send message"}</button>
      </form>
    </div>
  );
}
