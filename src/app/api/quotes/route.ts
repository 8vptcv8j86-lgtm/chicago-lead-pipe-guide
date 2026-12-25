import { randomUUID } from "node:crypto";
import { sql } from "@/lib/db";
import { parseQuote } from "@/lib/quotes";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for") ?? "";
  return forwarded.split(",")[0]?.trim() || "local";
}

function limited(key: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= 8) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

function crossSite(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return true;
  return false;
}

export async function POST(request: Request) {
  if (crossSite(request)) {
    return Response.json({ error: "Request blocked." }, { status: 403 });
  }
  if (limited(clientKey(request))) {
    return Response.json({ error: "Too many requests. Try again later." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  const parsed = parseQuote(body);
  if (!parsed.data) {
    return Response.json({ errors: parsed.errors, error: "Check the highlighted fields." }, { status: 400 });
  }

  const id = randomUUID();
  const row = parsed.data;
  try {
    await sql(
      `insert into quote_requests
        (id, city, zip, pipe_status, interest, name, email, phone, notes)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [id, row.city, row.zip, row.pipeStatus, row.interest, row.name, row.email, row.phone, row.notes],
    );
  } catch {
    return Response.json(
      { error: "The request could not be saved. Try again later." },
      { status: 503 },
    );
  }

  return Response.json({ ok: true, id });
}

export async function GET() {
  return Response.json({ error: "Not found." }, { status: 404 });
}
