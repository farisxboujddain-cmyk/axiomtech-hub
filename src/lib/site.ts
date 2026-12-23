export const OFFICIAL_NAME = "AXIOMTECH";
export const OFFICIAL_EMAIL = "contact@axiomtech.example";
// NOTE: placeholder public contact until the company publishes a real address.

export const PRODUCT_NAMES = [
  "AXIOMTECH AI Hub",
  "AXIOMTECH Prompt Studio",
  "OrgaAI",
  "Kraken",
  "Android AI",
  "White-label AI Library",
  "AXIOMTECH Web Services",
  "Future Projects",
] as const;

export const DEPARTMENTS = [
  { slug: "software-development", name: "Software Development", icon: "code", description: "Core platforms, internal tools and product engineering." },
  { slug: "artificial-intelligence", name: "Artificial Intelligence", icon: "sparkles", description: "AI platform, model integrations and intelligent automation." },
  { slug: "web-development", name: "Web Development", icon: "globe", description: "Company websites, web applications and client web services." },
  { slug: "mobile-applications", name: "Mobile Applications", icon: "phone", description: "Android and mobile-first AI products." },
  { slug: "digital-products", name: "Digital Products", icon: "layers", description: "Reusable digital products, libraries and prompt assets." },
  { slug: "research-innovation", name: "Research & Innovation", icon: "flask", description: "Exploration of future products and emerging technology." },
] as const;

export const PROJECT_STATUSES = ["planning", "in-development", "active", "completed", "on-hold", "archived"] as const;
export const PROJECT_CATEGORIES = ["Artificial Intelligence", "Productivity", "Security Software", "Mobile", "AI Solutions", "Web Services", "Internal Platform", "Future Concepts"] as const;

export function statusLabel(s: string): string {
  return s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

// ===== Public corporate website contact info (additive) =====
export const PUBLIC_CONTACT_EMAIL = "techaxiom0@gmail.com";
export const PUBLIC_X_URL = "https://x.com/FBoujeddaien";
export const PUBLIC_LINKEDIN_URL = "https://www.linkedin.com/in/fares-boujeddien-b28115384/";

/** Projects explicitly approved for public display on the corporate website. Hard-coded allowlist — no DB change. */
export const PUBLIC_PROJECT_ALLOWLIST = [
  "axiomtech-ai-hub",
  "axiomtech-prompt-studio",
  "orgaai",
  "kraken",
  "android-ai",
  "white-label-ai-library",
  "axiomtech-web-services",
] as const;

export type PublicProjectSlug = (typeof PUBLIC_PROJECT_ALLOWLIST)[number];

export function isPublicProject(slug: string): boolean {
  return PUBLIC_PROJECT_ALLOWLIST.includes(slug as PublicProjectSlug);
}
