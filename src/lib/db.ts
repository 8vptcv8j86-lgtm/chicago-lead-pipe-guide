import { mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import pg from "pg";

// Quote storage order:
// 1. DATABASE_URL or SUPABASE_DB_URL — Postgres (use Supabase transaction pooler on Vercel).
// 2. SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY — Supabase Data API (server-side only).
// 3. Otherwise a local PGlite directory (for local development/tests only).
const databaseUrl =
  process.env.DATABASE_URL?.trim() || process.env.SUPABASE_DB_URL?.trim() || "";
const supabaseUrl = process.env.SUPABASE_URL?.trim().replace(/\/+$/, "") || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || "";

const cache = globalThis as unknown as {
  dbPool?: pg.Pool;
  pgReady?: Promise<void>;
  dbLocal?: Promise<PGlite>;
  dataDir?: Promise<string>;
};

const DEFAULT_DATA_DIR = path.join(process.cwd(), ".pglite");
const TMP_DATA_DIR = path.join("/tmp", "chicago-lead-pipe-guide");

export type QuoteRecord = {
  id: string;
  created_at?: string;
  city: string;
  zip: string;
  pipe_status: string;
  interest: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  consent_given: boolean;
  source_ip_hash: string;
};

function hasSupabaseRest(): boolean {
  return databaseUrl === "" && supabaseUrl !== "" && supabaseServiceKey !== "";
}

function getPool(): pg.Pool {
  if (!cache.dbPool) {
    const isLocal = /localhost|127\.0\.0\.1/i.test(databaseUrl);
    cache.dbPool = new pg.Pool({
      connectionString: databaseUrl,
      max: 2,
      connectionTimeoutMillis: 10000,
      idleTimeoutMillis: 10000,
      ssl: isLocal ? false : { rejectUnauthorized: false },
    });
  }
  return cache.dbPool;
}

async function ensurePostgresSchema(pool: pg.Pool): Promise<void> {
  cache.pgReady ??= (async () => {
    await pool.query(`
      create table if not exists quote_requests (
        id uuid primary key,
        created_at timestamptz not null default now(),
        city text not null,
        zip text not null,
        pipe_status text not null,
        interest text not null,
        name text not null,
        email text not null,
        phone text not null,
        notes text not null default '',
        consent_given boolean not null default true,
        source_ip_hash text not null default ''
      );
      alter table quote_requests add column if not exists consent_given boolean not null default true;
      alter table quote_requests add column if not exists source_ip_hash text not null default '';
      create index if not exists quote_requests_created_at_idx on quote_requests (created_at desc);
      create index if not exists quote_requests_dedupe_idx on quote_requests (lower(email), phone, created_at desc);
    `);
  })().catch((error: unknown) => {
    cache.pgReady = undefined;
    throw error;
  });
  await cache.pgReady;
}

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  if (databaseUrl !== "") {
    const pool = getPool();
    await ensurePostgresSchema(pool);
    return (await pool.query(text, params)).rows as T[];
  }
  cache.dbLocal ??= startLocal().catch((error: unknown) => {
    cache.dbLocal = undefined;
    throw error;
  });
  return (await (await cache.dbLocal).query<T>(text, params)).rows;
}

export async function hasRecentDuplicateQuote(email: string, phone: string): Promise<boolean> {
  if (hasSupabaseRest()) {
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const filter = `or=(email.ilike.${encodeURIComponent(email)},phone.eq.${encodeURIComponent(phone)})&created_at=gte.${encodeURIComponent(since)}&select=id&limit=1`;
    const res = await fetch(`${supabaseUrl}/rest/v1/quote_requests?${filter}`, {
      headers: {
        apikey: supabaseServiceKey,
        Authorization: `Bearer ${supabaseServiceKey}`,
      },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return false;
    const rows = (await res.json()) as unknown[];
    return Array.isArray(rows) && rows.length > 0;
  }

  const rows = await sql<{ id: string }>(
    `select id from quote_requests
      where (lower(email) = lower($1) or phone = $2)
        and created_at >= now() - interval '10 minutes'
      limit 1`,
    [email, phone],
  );
  return rows.length > 0;
}

export async function insertQuoteRecord(record: QuoteRecord): Promise<void> {
  if (hasSupabaseRest()) {
    const res = await fetch(`${supabaseUrl}/rest/v1/quote_requests`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        apikey: supabaseServiceKey,
        Authorization: `Bearer ${supabaseServiceKey}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      throw new Error(`Supabase REST insert failed with status ${res.status}`);
    }
    return;
  }

  await sql(
    `insert into quote_requests
      (id, city, zip, pipe_status, interest, name, email, phone, notes, consent_given, source_ip_hash)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
    [
      record.id,
      record.city,
      record.zip,
      record.pipe_status,
      record.interest,
      record.name,
      record.email,
      record.phone,
      record.notes,
      record.consent_given,
      record.source_ip_hash,
    ],
  );
}

export async function listQuoteRecords(limit = 500): Promise<QuoteRecord[]> {
  const safeLimit = Math.max(1, Math.min(limit, 1000));
  if (hasSupabaseRest()) {
    const res = await fetch(
      `${supabaseUrl}/rest/v1/quote_requests?select=id,created_at,city,zip,pipe_status,interest,name,email,phone,notes,consent_given&order=created_at.desc&limit=${safeLimit}`,
      {
        headers: {
          apikey: supabaseServiceKey,
          Authorization: `Bearer ${supabaseServiceKey}`,
        },
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!res.ok) {
      throw new Error(`Supabase REST list failed with status ${res.status}`);
    }
    return (await res.json()) as QuoteRecord[];
  }

  return sql<QuoteRecord>(
    `select id, created_at, city, zip, pipe_status, interest, name, email, phone, notes, consent_given
       from quote_requests
      order by created_at desc
      limit $1`,
    [safeLimit],
  );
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
  } catch {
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
