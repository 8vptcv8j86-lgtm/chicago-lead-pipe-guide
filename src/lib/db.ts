import { mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";

// Quote storage order:
// 1. DATABASE_URL — Postgres. A Supabase connection string can be pasted here later.
// 2. SUPABASE_DB_URL — optional alias, used only when DATABASE_URL is unset.
// 3. Otherwise a local PGlite directory. The default is `.pglite/` in the project.
//    If that directory is not writable (Vercel serverless is read-only and throws EROFS),
//    the store falls back to `/tmp/chicago-lead-pipe-guide`. `/tmp` is writable on Vercel,
//    but it is ephemeral and not shared across serverless instances. Use Postgres for
//    durable quote storage.
const databaseUrl =
  process.env.DATABASE_URL?.trim() || process.env.SUPABASE_DB_URL?.trim() || "";
const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
const cache = globalThis as unknown as {
  dbPool?: pg.Pool;
  dbLocal?: Promise<PGlite>;
  dataDir?: Promise<string>;
};

const DEFAULT_DATA_DIR = path.join(process.cwd(), ".pglite");
const TMP_DATA_DIR = path.join("/tmp", "chicago-lead-pipe-guide");

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  if (databaseUrl !== "") {
    cache.dbPool ??= new pg.Pool({ connectionString: databaseUrl, max: 5 });
    return (await cache.dbPool.query(text, params)).rows as T[];
  }
  const building =
    process.env.npm_lifecycle_event === "build" ||
    process.env.NEXT_PHASE === "phase-production-build";
  if (published && !building) {
    throw new Error("DATABASE_URL is not set: declare the database in cursor-app.json and publish again");
  }
  cache.dbLocal ??= startLocal().catch((error: unknown) => {
    cache.dbLocal = undefined;
    throw error;
  });
  return (await (await cache.dbLocal).query<T>(text, params)).rows;
}

export async function resolveDataDir(): Promise<string> {
  cache.dataDir ??= chooseDataDir();
  return cache.dataDir;
}

async function chooseDataDir(): Promise<string> {
  if (await isWritableDir(DEFAULT_DATA_DIR)) return DEFAULT_DATA_DIR;
  await mkdir(TMP_DATA_DIR, { recursive: true });
  if (!(await isWritableDir(TMP_DATA_DIR))) {
    throw new Error("No writable directory is available for quote storage");
  }
  return TMP_DATA_DIR;
}

async function isWritableDir(dir: string): Promise<boolean> {
  const probe = path.join(dir, `.write-test-${process.pid}`);
  try {
    await mkdir(dir, { recursive: true });
    await writeFile(probe, "ok");
    await unlink(probe);
    return true;
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM" || code === "ENOENT") {
      return false;
    }
    return false;
  }
}

async function startLocal(): Promise<PGlite> {
  const dataDir = await resolveDataDir();
  const db = new PGlite(dataDir);
  try {
    await db.exec("create table if not exists schema_migrations (name text primary key)");
    const done = new Set(
      (await db.query<{ name: string }>("select name from schema_migrations")).rows.map((r) => r.name),
    );
    const files = (await readdir(path.join(process.cwd(), "migrations")).catch(() => []))
      .filter((f) => f.endsWith(".sql"))
      .sort();
    for (const file of files.filter((f) => !done.has(f))) {
      const migration = await readFile(path.join(process.cwd(), "migrations", file), "utf8");
      await db.transaction(async (tx) => {
        await tx.exec(migration);
        await tx.query("insert into schema_migrations (name) values ($1)", [file]);
      });
    }
    return db;
  } catch (error) {
    await db.close().catch(() => undefined);
    throw error;
  }
}
