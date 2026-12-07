import { describe, expect, it } from "vitest";
import { escapeLike, initials, pct } from "@/lib/format";
import { techList, projectSchema } from "@/lib/validation";
import { hashPassword, verifyPassword } from "@/lib/password";
import { slugify } from "@/lib/db";

describe("format helpers", () => {
  it("initials", () => { expect(initials("AXIOMTECH AI Hub")).toBe("AA"); expect(initials("Kraken")).toBe("K"); });
  it("pct guards zero", () => { expect(pct(1, 0)).toBe(0); expect(pct(1, 4)).toBe(25); });
  it("escapeLike escapes wildcards", () => { expect(escapeLike("50%_x")).toBe("50\\%\\_x"); });
  it("slugify", () => { expect(slugify("AXIOMTECH AI Hub!")).toBe("axiomtech-ai-hub"); });
});
describe("validation", () => {
  it("parses tech list", () => { expect(techList("Next.js, SQLite,, TS")).toEqual(["Next.js", "SQLite", "TS"]); });
  it("rejects progress > 100", () => {
    const r = projectSchema.safeParse({ name: "X Project", progress: 150, status: "planning", department_id: null });
    expect(r.success).toBe(false);
  });
  it("accepts a valid project", () => {
    const r = projectSchema.safeParse({ name: "Good Project", progress: 10, status: "active", department_id: null, github_url: "" });
    expect(r.success).toBe(true);
  });
});
describe("passwords", () => {
  it("round-trips and rejects wrong password", () => {
    const h = hashPassword("correct-horse-1");
    expect(verifyPassword("correct-horse-1", h)).toBe(true);
    expect(verifyPassword("nope-nope-nope", h)).toBe(false);
  });
});
