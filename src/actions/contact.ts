"use server";

import { getDb } from "@/lib/db";
import { isRateLimited } from "@/lib/rate-limit";
import { z } from "zod";
import { fail, ok, type FormState } from "@/lib/form-state";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(120),
  email: z.string().trim().email("Enter a valid email address."),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(4000),
  // Honeypot field — must be empty. Bots often fill every field.
  honeypot: z.string().optional(),
});

export async function submitContactAction(_prev: FormState, fd: FormData): Promise<FormState> {
  const raw = {
    name: fd.get("name"),
    email: fd.get("email"),
    message: fd.get("message"),
    honeypot: fd.get("honeypot"),
  };

  // Honeypot check: any value means a bot.
  if (typeof raw.honeypot === "string" && raw.honeypot.trim().length > 0) {
    return fail("Submission rejected.");
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      error: "Please fix the highlighted fields.",
      success: "",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const { name, email, message } = parsed.data;

  // Rate limit per email address (5 per 15 minutes).
  const rateKey = `contact:${email.toLowerCase()}`;
  if (isRateLimited(rateKey, 5, 15 * 60 * 1000)) {
    return fail("Too many submissions from this email. Please wait before trying again.");
  }

  try {
    const db = getDb();
    db.prepare(
      "INSERT INTO contact_submissions (name, email, message, honeypot) VALUES (?, ?, ?, ?)"
    ).run(name, email, message, "");
  } catch {
    return fail("Could not save submission. Please try again later.");
  }

  return ok("Thank you. Your message has been received and we will get back to you.");
}

export type { FormState };
