import { ObjectId, WithId, Document } from "mongodb";
import { getMongoDb, ensureMongoCollections } from "./mongo";

/** Prototype-only Project shape. Separate from the SQLite `Project` type in types.ts. */
export interface MongoProject {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: string;
  status: "planning" | "in-development" | "active" | "completed" | "on-hold" | "archived";
  progress: number;
  technologies: string[];
  github_url: string;
  live_url: string;
  docs_url: string;
  media_url: string;
  department_id: string | null;
  is_product: boolean;
  featured: boolean;
  created_by: string | null;
  created_at: Date;
  updated_at: Date;
  department_name?: string | null;
  creator_name?: string | null;
}

export interface MongoDepartment {
  id: string;
  slug: string;
  name: string;
  description: string;
  lead: string;
  icon: string;
  created_at: Date;
}

export interface MongoUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
  created_at: Date;
}

const PROJECT_STATUS = [
  "planning", "in-development", "active", "completed", "on-hold", "archived",
] as const;

function toMongoProject(doc: WithId<Document> & Partial<MongoProject>): MongoProject {
  return {
    id: doc._id.toString(),
    slug: doc.slug ?? "",
    name: doc.name ?? "",
    description: doc.description ?? "",
    category: doc.category ?? "General",
    status: (doc.status ?? "planning") as MongoProject["status"],
    progress: doc.progress ?? 0,
    technologies: Array.isArray(doc.technologies) ? doc.technologies : [],
    github_url: doc.github_url ?? "",
    live_url: doc.live_url ?? "",
    docs_url: doc.docs_url ?? "",
    media_url: doc.media_url ?? "",
    department_id: doc.department_id ?? null,
    is_product: Boolean(doc.is_product),
    featured: Boolean(doc.featured),
    created_by: doc.created_by ?? null,
    created_at: doc.created_at ?? new Date(),
    updated_at: doc.updated_at ?? new Date(),
    department_name: doc.department_name ?? null,
    creator_name: doc.creator_name ?? null,
  };
}

function toObjectId(id: string): ObjectId {
  try { return new ObjectId(id); } catch { throw new Error(`Invalid id: ${id}`); }
}

function normalizeProjectInput(data: Partial<MongoProject>) {
  const status = PROJECT_STATUS.includes(data.status as any)
    ? (data.status as MongoProject["status"])
    : "planning";
  return {
    slug: data.slug,
    name: data.name,
    description: data.description ?? "",
    category: data.category ?? "General",
    status,
    progress: Math.min(100, Math.max(0, data.progress ?? 0)),
    technologies: Array.isArray(data.technologies) ? data.technologies : [],
    github_url: data.github_url ?? "",
    live_url: data.live_url ?? "",
    docs_url: data.docs_url ?? "",
    media_url: data.media_url ?? "",
    department_id: data.department_id ?? null,
    is_product: Boolean(data.is_product),
    featured: Boolean(data.featured),
    created_by: data.created_by ?? null,
    created_at: data.created_at ?? new Date(),
    updated_at: new Date(),
  };
}

/** Initialize collections and indexes for the prototype. Safe to call repeatedly. */
export async function ensureMongoProjectsIndexes(): Promise<void> {
  const db = await getMongoDb();
  await ensureMongoCollections(db);
}

/** Create a project. Throws if slug already exists. */
export async function createProject(data: Partial<MongoProject>): Promise<MongoProject> {
  const db = await getMongoDb();
  await ensureMongoCollections(db);

  const slug = data.slug || data.name ? String(data.name ?? "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item" : "item";
  const existing = await db.collection("projects").findOne({ slug });
  if (existing) throw new Error(`Project with slug "${slug}" already exists.`);

  const doc = normalizeProjectInput({ ...data, slug });
  const result = await db.collection("projects").insertOne(doc);
  const created = await db.collection("projects").findOne({ _id: result.insertedId });
  if (!created) throw new Error("Failed to read created project.");
  return toMongoProject(created);
}

/** Get a project by its MongoDB id. */
export async function getProjectById(id: string): Promise<MongoProject | null> {
  const db = await getMongoDb();
  const doc = await db.collection("projects").findOne({ _id: toObjectId(id) });
  return doc ? toMongoProject(doc) : null;
}

/** Get a project by slug. */
export async function getProjectBySlug(slug: string): Promise<MongoProject | null> {
  const db = await getMongoDb();
  const doc = await db.collection("projects").findOne({ slug });
  return doc ? toMongoProject(doc) : null;
}

/** List projects with optional status/department filters. */
export async function listProjects(filter?: {
  status?: MongoProject["status"];
  department_id?: string;
}): Promise<MongoProject[]> {
  const db = await getMongoDb();
  const query: Record<string, unknown> = {};
  if (filter?.status) query.status = filter.status;
  if (filter?.department_id) query.department_id = filter.department_id;
  const docs = await db.collection("projects").find(query).sort({ updated_at: -1 }).toArray();
  return docs.map(toMongoProject);
}

/** Update a project by id. Returns null if not found. */
export async function updateProject(id: string, data: Partial<MongoProject>): Promise<MongoProject | null> {
  const db = await getMongoDb();
  const existing = await db.collection("projects").findOne({ _id: toObjectId(id) });
  if (!existing) return null;

  const update = normalizeProjectInput(data);
  delete (update as any)._id;
  // Preserve original created_at; only update updated_at.
  update.created_at = existing.created_at;
  update.updated_at = new Date();

  if (update.slug && update.slug !== existing.slug) {
    const dup = await db.collection("projects").findOne({ slug: update.slug, _id: { $ne: existing._id } });
    if (dup) throw new Error(`Project with slug "${update.slug}" already exists.`);
  }

  await db.collection("projects").updateOne({ _id: existing._id }, { $set: update });
  const doc = await db.collection("projects").findOne({ _id: existing._id });
  return doc ? toMongoProject(doc) : null;
}

/** Delete a project by id with orphan-reference safeguard. */
export async function deleteProject(id: string): Promise<boolean> {
  const db = await getMongoDb();
  const objectId = toObjectId(id);
  const existing = await db.collection("projects").findOne({ _id: objectId });
  if (!existing) return false;

  // Safeguard: refuse deletion if any in-scope MongoDB document references this project,
  // to avoid creating orphaned references. Departments/users are referenced by projects,
  // not the reverse, so this check is currently a no-op but is enforced for extensibility.
  const dependents = await db.collection("projects").countDocuments({
    $or: [
      { department_id: id },
      { created_by: id },
    ],
  });
  if (dependents > 0) {
    throw new Error("Cannot delete project: it is referenced by other records.");
  }

  const result = await db.collection("projects").deleteOne({ _id: objectId });
  return result.deletedCount === 1;
}

/** Resolve department and creator references for a project. */
export async function resolveProjectReferences(project: MongoProject): Promise<MongoProject> {
  const db = await getMongoDb();
  let department_name: string | null = null;
  let creator_name: string | null = null;

  if (project.department_id) {
    const dept = await db.collection("departments").findOne({ _id: toObjectId(project.department_id) });
    if (dept) department_name = (dept as any).name || null;
  }
  if (project.created_by) {
    const user = await db.collection("users").findOne({ _id: toObjectId(project.created_by) });
    if (user) creator_name = (user as any).name || null;
  }

  return { ...project, department_name, creator_name };
}

/** Get a project by id with its department and creator references resolved. */
export async function getProjectWithReferences(id: string): Promise<MongoProject | null> {
  const project = await getProjectById(id);
  if (!project) return null;
  return resolveProjectReferences(project);
}

/** Seed a department and return its id (idempotent by slug). */
export async function ensureDepartment(data: {
  slug: string; name: string; description?: string; lead?: string; icon?: string;
}): Promise<string> {
  const db = await getMongoDb();
  await ensureMongoCollections(db);
  const existing = await db.collection("departments").findOne({ slug: data.slug });
  if (existing) return (existing as WithId<Document>)._id.toString();

  const doc = {
    slug: data.slug,
    name: data.name,
    description: data.description ?? "",
    lead: data.lead ?? "",
    icon: data.icon ?? "layers",
    created_at: new Date(),
  };
  const result = await db.collection("departments").insertOne(doc);
  return result.insertedId.toString();
}

/** Seed a user and return its id (idempotent by email). */
export async function ensureUser(data: {
  name: string; email: string; role?: "admin" | "editor" | "viewer";
}): Promise<string> {
  const db = await getMongoDb();
  await ensureMongoCollections(db);
  const existing = await db.collection("users").findOne({ email: data.email });
  if (existing) return (existing as WithId<Document>)._id.toString();

  const doc = {
    name: data.name,
    email: data.email,
    role: data.role ?? "viewer",
    created_at: new Date(),
  };
  const result = await db.collection("users").insertOne(doc);
  return result.insertedId.toString();
}

/** Drop all prototype collections (test-only helper, never production). */
export async function clearMongoPrototypeData(): Promise<void> {
  const db = await getMongoDb();
  await db.collection("projects").deleteMany({});
  await db.collection("departments").deleteMany({});
  await db.collection("users").deleteMany({});
}
