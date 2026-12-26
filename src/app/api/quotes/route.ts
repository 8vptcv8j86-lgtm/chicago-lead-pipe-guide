import { createHash, createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { hasRecentDuplicateQuote, insertQuoteRecord, listQuoteRecords } from "@/lib/db";
import { parseQuote } from "@/lib/quotes";
import { SITE_URL } from "@/lib/site";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16 * 1024;
const WINDOW_MS = 60 * 60 * 1000;
const ACCEPTED_LIMIT = 5;
const INVALID_LIMIT = 20;
const MIN_FILL_MS = 1200;

const acceptedHits = new Map<string, number[]>();
const invalidHits = new Map<string, number[]>();

function clientIp(request: Request): string {
  const vercelIp = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (vercelIp) return vercelIp;
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || "local";
}

function hashIp(ip: string): string {
  return createHash("sha256").update(`clpg:${ip}`).digest("hex").slice(0, 16);
}

function pruneAndCheck(store: Map<string, number[]>, key: string, max: number, record: boolean): boolean {
  const now = Date.now();
  // Periodic eviction so in-memory map stays bounded
  if (store.size > 500) {
    for (const [k, times] of store) {
      const kept = times.filter((t) => now - t < WINDOW_MS);
      if (kept.length === 0) store.delete(k);
      else store.set(k, kept);
    }
  }
  const recent = (store.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= max) {
    store.set(key, recent);
    return true;
  }
  if (record) {
    recent.push(now);
    store.set(key, recent);
  }
  return false;
}

function isCrossSite(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site && site !== "same-origin" && site !== "none") return true;

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      const originHost = new URL(origin).host.toLowerCase();
      const reqHost = (request.headers.get("host") ?? "").toLowerCase();
      const siteHost = new URL(SITE_URL).host.toLowerCase();
      if (originHost !== reqHost && originHost !== siteHost) {
        return true;
      }
    } catch {
      return true;
    }
  }
  return false;
}

async function notifyWebhook(payload: {
  id: string;
  city: string;
  zip: string;
  pipeStatus: string;
  interest: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
}): Promise<void> {
  const webhookUrl = process.env.LEAD_ALERT_WEBHOOK_URL?.trim();
  if (!webhookUrl) return;
  try {
    const rawBody = JSON.stringify({
      event: "quote_request.created",
      source: "chicago-lead-pipe-guide",
      receivedAt: new Date().toISOString(),
      lead: payload,
    });
    const headers: Record<string, string> = { "content-type": "application/json" };
    const signingSecret = process.env.LEAD_ALERT_WEBHOOK_SECRET?.trim();
    if (signingSecret) {
      const t = Math.floor(Date.now() / 1000);
      const v1 = createHmac("sha256", signingSecret).update(`${t}.${rawBody}`).digest("hex");
      headers["x-clpg-signature"] = `t=${t},v1=${v1}`;
    }
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: rawBody,
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) {
      console.error("Lead alert webhook returned non-2xx status:", response.status);
    }
  } catch (error) {
    console.error("Lead alert webhook failed:", error instanceof Error ? error.message : error);
  }
}

export async function POST(request: Request) {
  if (isCrossSite(request)) {
    return Response.json({ error: "Request blocked." }, { status: 403 });
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return Response.json({ error: "Content-Type must be application/json." }, { status: 415 });
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return Response.json({ error: "Request payload too large." }, { status: 413 });
    }
  }

  const ip = clientIp(request);
  const ipHash = hashIp(ip);

  if (
    pruneAndCheck(acceptedHits, ipHash, ACCEPTED_LIMIT, false) ||
    pruneAndCheck(invalidHits, ipHash, INVALID_LIMIT, false)
  ) {
    return Response.json({ error: "Too many requests. Try again later." }, { status: 429 });
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return Response.json({ error: "Could not read request body." }, { status: 400 });
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return Response.json({ error: "Request payload too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(rawText);
  } catch {
    pruneAndCheck(invalidHits, ipHash, INVALID_LIMIT, true);
    return Response.json({ error: "Send the form as valid JSON." }, { status: 400 });
  }

  const parsed = parseQuote(body);
  if (!parsed.data) {
    if (parsed.errors.website) {
      pruneAndCheck(invalidHits, ipHash, INVALID_LIMIT, true);
      return Response.json({ error: "Unable to accept this request." }, { status: 400 });
    }
    return Response.json(
      { errors: parsed.errors, error: "Check the highlighted fields." },
      { status: 400 },
    );
  }

  const startedAt = parsed.data.startedAt;
  const elapsed = typeof startedAt === "number" ? Date.now() - startedAt : Number.NEGATIVE_INFINITY;
  // Missing, future, or too-fast startedAt values are treated as automated submissions.
  // A future timestamp used to skip this check, and omitting startedAt skipped it too.
  if (elapsed < MIN_FILL_MS) {
    pruneAndCheck(invalidHits, ipHash, INVALID_LIMIT, true);
    return Response.json({ error: "Please take a moment to review the form before submitting." }, { status: 400 });
  }

  const row = parsed.data;
  try {
    if (await hasRecentDuplicateQuote(row.email, row.phone)) {
      return Response.json(
        {
          error:
            "We already received a request with this email or phone number within the last 10 minutes.",
        },
        { status: 409 },
      );
    }

    const id = randomUUID();
    await insertQuoteRecord({
      id,
      city: row.city,
      zip: row.zip,
      pipe_status: row.pipeStatus,
      interest: row.interest,
      name: row.name,
      email: row.email,
      phone: row.phone,
      notes: row.notes,
      consent_given: row.consent,
      source_ip_hash: ipHash,
    });

    pruneAndCheck(acceptedHits, ipHash, ACCEPTED_LIMIT, true);
    await notifyWebhook({
      id,
      city: row.city,
      zip: row.zip,
      pipeStatus: row.pipeStatus,
      interest: row.interest,
      name: row.name,
      email: row.email,
      phone: row.phone,
      notes: row.notes,
    });

    return Response.json({ ok: true, id }, { status: 201 });
  } catch {
    return Response.json(
      { error: "The request could not be saved. Try again later." },
      { status: 503 },
    );
  }
}

function constantTimeMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export async function GET(request: Request) {
  const adminKey = process.env.ADMIN_API_KEY?.trim();
  if (!adminKey) {
    return Response.json({ error: "Not found." }, { status: 404 });
  }

  const auth = request.headers.get("authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!token || !constantTimeMatch(token, adminKey)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const quotes = await listQuoteRecords(500);
    return Response.json(
      { ok: true, count: quotes.length, quotes },
      { headers: { "cache-control": "no-store" } },
    );
  } catch {
    return Response.json({ error: "Could not load quote requests." }, { status: 503 });
  }
}
