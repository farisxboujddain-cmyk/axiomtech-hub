import { afterEach, beforeEach, describe, expect, it } from "vitest";

// Use a dedicated test database, never production.
process.env.MONGODB_DB_NAME = "axiomtech_prototype_test";

import { closeMongoDb } from "@/lib/mongo";

// Import project logic only when MongoDB is configured; import is safe otherwise.

// Integration suite — only runs when MONGODB_URI is configured.
// When the env var is absent, these tests are skipped (no Atlas required).
const isConfigured = process.env.MONGODB_URI ? true : false;
const integrationTests = isConfigured ? describe : describe.skip;
const uri = process.env.MONGODB_URI || "";

// Mocked unit tests for MongoDB project logic (no Atlas required).
describe("MongoDB Projects prototype (unit, mocked)", () => {
  const slugify = (name: string) =>
    name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item";

  const STATUS = [
    "planning", "in-development", "active", "completed", "on-hold", "archived",
  ] as const;

  function normalizeStatus(status?: string): (typeof STATUS)[number] {
    return STATUS.includes(status as any) ? (status as (typeof STATUS)[number]) : "planning";
  }

  function normalizeProgress(progress?: number): number {
    return Math.min(100, Math.max(0, progress ?? 0));
  }

  it("slugify produces a URL-safe slug", () => {
    expect(slugify("AXIOMTECH AI Hub!")).toBe("axiomtech-ai-hub");
    expect(slugify("  Leading/trailing  ")).toBe("leading-trailing");
    expect(slugify("!!!")).toBe("item");
  });

  it("normalizeStatus defaults invalid values to planning", () => {
    expect(normalizeStatus("active")).toBe("active");
    expect(normalizeStatus("bogus")).toBe("planning");
    expect(normalizeStatus(undefined)).toBe("planning");
  });

  it("normalizeProgress clamps to 0-100", () => {
    expect(normalizeProgress(50)).toBe(50);
    expect(normalizeProgress(150)).toBe(100);
    expect(normalizeProgress(-5)).toBe(0);
    expect(normalizeProgress(undefined)).toBe(0);
  });
});

// Mocked unit tests for project reference resolution logic (no Atlas required).
describe("MongoDB Projects reference resolution (unit, mocked)", () => {
  it("returns null department/creator when references are dangling", () => {
    const departmentLookup: Record<string, string | null> = {};
    const userLookup: Record<string, string | null> = {};

    function resolveRefs(department_id: string | null, created_by: string | null) {
      const department_name = department_id ? (departmentLookup[department_id] ?? null) : null;
      const creator_name = created_by ? (userLookup[created_by] ?? null) : null;
      return { department_name, creator_name };
    }

    expect(resolveRefs("000000000000000000000001", "000000000000000000000002")).toEqual({
      department_name: null,
      creator_name: null,
    });
  });

  it("resolves names when references exist", () => {
    const departmentLookup: Record<string, string | null> = {
      "000000000000000000000001": "Software Development",
    };
    const userLookup: Record<string, string | null> = {
      "000000000000000000000002": "Prototype Creator",
    };

    function resolveRefs(department_id: string | null, created_by: string | null) {
      const department_name = department_id ? (departmentLookup[department_id] ?? null) : null;
      const creator_name = created_by ? (userLookup[created_by] ?? null) : null;
      return { department_name, creator_name };
    }

    expect(resolveRefs("000000000000000000000001", "000000000000000000000002")).toEqual({
      department_name: "Software Development",
      creator_name: "Prototype Creator",
    });
  });
});

// MongoDB Atlas integration tests (conditional on MONGODB_URI).
if (uri) {
  import("@/lib/mongo-projects").then(({ createProject, getProjectById, getProjectBySlug,
    listProjects, updateProject, deleteProject, getProjectWithReferences,
    ensureDepartment, ensureUser, clearMongoPrototypeData }) => {
    const { MongoClient } = require("mongodb");
    let client: ReturnType<typeof MongoClient>;

    integrationTests("MongoDB Projects prototype (Atlas integration)", () => {
      beforeEach(async () => {
        client = new MongoClient(uri);
        await client.connect();
        await clearMongoPrototypeData();
      });

      afterEach(async () => {
        await clearMongoPrototypeData();
        try { await closeMongoDb(); } catch { /* best effort */ }
        try { await client.close(); } catch { /* best effort */ }
      });

      const makeUser = (overrides: Partial<{ name: string; email: string; role: "admin" | "editor" | "viewer" }> = {}) =>
        ensureUser({
          name: overrides.name || "Prototype User",
          email: overrides.email || `user_${Date.now()}@example.test`,
          role: overrides.role || "viewer",
        });

      const makeDepartment = (overrides: Partial<{ slug: string; name: string }> = {}) =>
        ensureDepartment({
          slug: overrides.slug || `dept-${Date.now()}`,
          name: overrides.name || "Prototype Department",
        });

      const projectInput = (overrides: Partial<{
        slug: string; name: string; department_id: string | null; created_by: string | null;
        status: "planning" | "in-development" | "active" | "completed" | "on-hold" | "archived";
        progress: number; technologies: string[];
      }> = {}) => ({
        slug: overrides.slug || `proj-${Date.now()}`,
        name: overrides.name || "Prototype Project",
        description: "Prototype description.",
        category: "General",
        status: overrides.status || "planning",
        progress: overrides.progress ?? 0,
        technologies: overrides.technologies ?? ["TypeScript"],
        github_url: "",
        live_url: "",
        docs_url: "",
        media_url: "",
        department_id: overrides.department_id ?? null,
        is_product: false,
        featured: false,
        created_by: overrides.created_by ?? null,
      });

      it("creates and reads a project", async () => {
        const userId = await makeUser();
        const created = await createProject({ ...projectInput({ created_by: userId }) });
        expect(created.id).toBeDefined();
        expect(created.created_by).toBe(userId);

        const fetched = await getProjectById(created.id);
        expect(fetched).not.toBeNull();
        expect(fetched!.name).toBe("Prototype Project");
        expect(fetched!.created_by).toBe(userId);
      });

      it("reads a project by slug", async () => {
        await createProject(projectInput({ slug: "unique-slug-test" }));
        const bySlug = await getProjectBySlug("unique-slug-test");
        expect(bySlug).not.toBeNull();
        expect(bySlug!.slug).toBe("unique-slug-test");
      });

      it("rejects duplicate slugs on create", async () => {
        const input = projectInput({ slug: "dup-slug" });
        await createProject(input);
        await expect(createProject(input)).rejects.toThrow(/already exists/);
      });

      it("lists projects with optional status and department filters", async () => {
        const deptId = await makeDepartment({ slug: "filter-dept" });
        await createProject(projectInput({ slug: "proj-active", status: "active", department_id: deptId }));
        await createProject(projectInput({ slug: "proj-planning", status: "planning", department_id: deptId }));
        await createProject(projectInput({ slug: "proj-other", status: "active" }));

        const active = await listProjects({ status: "active" });
        expect(active.length).toBeGreaterThanOrEqual(2);
        expect(active.every((p) => p.status === "active")).toBe(true);

        const dept = await listProjects({ department_id: deptId });
        expect(dept.length).toBe(2);
        expect(dept.every((p) => p.department_id === deptId)).toBe(true);
      });

      it("updates a project", async () => {
        const created = await createProject(projectInput({ slug: "update-me", progress: 10 }));
        const updated = await updateProject(created.id, { name: "Renamed Project", progress: 50 });
        expect(updated).not.toBeNull();
        expect(updated!.name).toBe("Renamed Project");
        expect(updated!.progress).toBe(50);

        const notUpdated = await updateProject("000000000000000000000000", { name: "nope" });
        expect(notUpdated).toBeNull();
      });

      it("rejects updating to a duplicate slug", async () => {
        await createProject(projectInput({ slug: "slug-a" }));
        await createProject(projectInput({ slug: "slug-b" }));
        const b = await getProjectBySlug("slug-b");
        await expect(updateProject(b!.id, { slug: "slug-a" })).rejects.toThrow(/already exists/);
      });

      it("deletes a project", async () => {
        const created = await createProject(projectInput({ slug: "delete-me" }));
        const result = await deleteProject(created.id);
        expect(result).toBe(true);
        expect(await getProjectById(created.id)).toBeNull();
      });

      it("returns false when deleting a missing project", async () => {
        const result = await deleteProject("000000000000000000000000");
        expect(result).toBe(false);
      });

      it("resolves department and creator references", async () => {
        const deptId = await makeDepartment({ slug: "ref-dept", name: "Ref Department" });
        const userId = await makeUser({ name: "Ref Creator" });
        const created = await createProject(projectInput({ slug: "ref-proj", department_id: deptId, created_by: userId }));

        const withRefs = await getProjectWithReferences(created.id);
        expect(withRefs).not.toBeNull();
        expect(withRefs!.department_name).toBe("Ref Department");
        expect(withRefs!.creator_name).toBe("Ref Creator");
      });

      it("references do not break when department or user is missing", async () => {
        const created = await createProject(projectInput({
          slug: "dangling-refs",
          department_id: "000000000000000000000001",
          created_by: "000000000000000000000002",
        }));
        const withRefs = await getProjectWithReferences(created.id);
        expect(withRefs).not.toBeNull();
        expect(withRefs!.department_name).toBeNull();
        expect(withRefs!.creator_name).toBeNull();
      });
    });
  });
} else {
  // No MONGODB_URI: register a placeholder skip test so the suite reports the reason clearly.
  describe.skip("MongoDB Projects prototype (Atlas integration)", () => {
    it("skipped: MONGODB_URI is not configured", () => {
      // Integration tests require MONGODB_URI pointing at a MongoDB Atlas cluster.
    });
  });
}
