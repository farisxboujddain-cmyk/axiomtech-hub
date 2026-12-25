import "server-only";
import { MongoClient, Db, ServerApiVersion } from "mongodb";

declare global {
  var __axiomMongoClient: MongoClient | undefined;
}

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME || "axiomtech_prototype";

/** True when a MongoDB connection string is configured. Safe to call at import time. */
export function isMongoConfigured(): boolean {
  return Boolean(uri);
}

export async function getMongoDb(): Promise<Db> {
  if (!uri) {
    throw new Error("MONGODB_URI is required to connect to MongoDB");
  }
  if (!global.__axiomMongoClient) {
    global.__axiomMongoClient = new MongoClient(uri, {
      serverApi: ServerApiVersion.v1,
    });
    await global.__axiomMongoClient.connect();
  }
  return global.__axiomMongoClient.db(dbName);
}

export async function closeMongoDb(): Promise<void> {
  if (global.__axiomMongoClient) {
    await global.__axiomMongoClient.close();
    global.__axiomMongoClient = undefined;
  }
}

export async function ensureMongoCollections(db: Db): Promise<void> {
  await db.createCollection("projects");
  await db.createCollection("departments");
  await db.createCollection("users");

  await db.collection("projects").createIndex({ slug: 1 }, { unique: true });
  await db.collection("projects").createIndex({ department_id: 1 });
  await db.collection("projects").createIndex({ created_by: 1 });
  await db.collection("projects").createIndex({ status: 1 });
  await db.collection("departments").createIndex({ slug: 1 }, { unique: true });
  await db.collection("users").createIndex({ email: 1 }, { unique: true });
}
