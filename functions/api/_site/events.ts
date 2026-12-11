// POST /api/_site/events Pages Function.
// Inserts into the D1 binding DB, table shipsite_events.
// Payment names are refused with 400 and nothing is stored.
// id is evt_ plus 16 lowercase hex characters.

interface D1RunResult {
  success: boolean;
}

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<D1RunResult>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface Env {
  DB?: D1Database;
}

interface EventContext {
  request: Request;
  env: Env;
  waitUntil?: (promise: Promise<unknown>) => void;
}

const NAME_RE = /^[a-z][a-z0-9_]{1,39}$/;
const SID_RE = /^[a-f0-9]{16}$/;
const REFUSED_NAMES = new Set([
  "purchase",
  "refund",
  "checkout_started",
  "checkout_completed",
]);

const RATE_WINDOW_MS = 60000;
const RATE_MAX = 240;
const RETENTION_MS = 90 * 24 * 60 * 60 * 1000;
const MAX_PROPS_JSON = 2048;
const MAX_PATH = 512;

const buckets = new Map<string, { start: number; count: number }>();

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function methodNotAllowed(): Response {
  return new Response(JSON.stringify({ ok: false, error: "method_not_allowed" }), {
    status: 405,
    headers: {
      allow: "POST",
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function eventId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `evt_${hex}`;
}

function visitorKey(request: Request): string {
  const qaVisit = request.headers.get("x-shipsite-qa-visit");
  if (qaVisit) return `qa:${qaVisit.slice(0, 128)}`;
  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    request.headers.get("cf-connecting-ip") ||
    (forwarded ? forwarded.split(",")[0].trim() : "") ||
    "anonymous";
  return `ip:${ip.slice(0, 128)}`;
}

function isRateLimited(key: string, now: number): boolean {
  const bucket = buckets.get(key);
  if (!bucket || now - bucket.start >= RATE_WINDOW_MS) {
    buckets.set(key, { start: now, count: 1 });
    if (buckets.size > 2000) {
      buckets.forEach((value, storedKey) => {
        if (now - value.start >= RATE_WINDOW_MS) buckets.delete(storedKey);
      });
    }
    return false;
  }
  bucket.count += 1;
  return bucket.count > RATE_MAX;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function propsJson(value: unknown): string | null {
  if (value === undefined || value === null) return "{}";
  if (!isPlainObject(value)) return null;
  let encoded: string;
  try {
    encoded = JSON.stringify(value);
  } catch {
    return null;
  }
  if (encoded.length > MAX_PROPS_JSON) return null;
  return encoded;
}

async function handlePost(context: EventContext): Promise<Response> {
  if (context.request.method !== "POST") return methodNotAllowed();

  let payload: unknown;
  try {
    const raw = await context.request.text();
    if (!raw || raw.length > 8192) return json(400, { ok: false, error: "invalid_body" });
    payload = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "invalid_json" });
  }
  if (!isPlainObject(payload)) return json(400, { ok: false, error: "invalid_body" });

  const name = payload.name;
  if (typeof name !== "string" || !NAME_RE.test(name)) {
    return json(400, { ok: false, error: "invalid_name" });
  }
  if (REFUSED_NAMES.has(name)) {
    return json(400, { ok: false, error: "refused" });
  }

  let path = "";
  if (payload.path !== undefined) {
    if (typeof payload.path !== "string" || payload.path.length > MAX_PATH) {
      return json(400, { ok: false, error: "invalid_path" });
    }
    path = payload.path;
  }

  const props = propsJson(payload.props);
  if (props === null) return json(400, { ok: false, error: "invalid_props" });

  const sid = typeof payload.sid === "string" && SID_RE.test(payload.sid) ? payload.sid : null;

  const now = Date.now();
  if (isRateLimited(visitorKey(context.request), now)) {
    return json(429, { ok: false, error: "rate_limited" });
  }

  const DB = context.env.DB;
  if (!DB) return json(503, { ok: false, error: "db_unbound" });

  const id = eventId();
  const occurredAt = new Date(now).toISOString();
  const cutoff = new Date(now - RETENTION_MS).toISOString();

  try {
    const purge = DB.prepare("DELETE FROM shipsite_events WHERE occurred_at < ?")
      .bind(cutoff)
      .run()
      .then(() => undefined)
      .catch(() => undefined);
    if (typeof context.waitUntil === "function") context.waitUntil(purge);
    else await purge;
  } catch {
    // Retention is best-effort; a failed purge must not drop the new event.
  }

  try {
    const inserted = await DB.prepare(
      "INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)",
    )
      .bind(id, name, path, props, occurredAt, sid)
      .run();
    if (inserted && inserted.success === false) {
      return json(500, { ok: false, error: "store_failed" });
    }
  } catch {
    return json(500, { ok: false, error: "store_failed" });
  }

  return json(200, { ok: true });
}

export function onRequestPost(context: EventContext): Promise<Response> {
  return handlePost(context);
}

export function onRequest(context: EventContext): Promise<Response> | Response {
  if (context.request.method === "POST") return handlePost(context);
  return methodNotAllowed();
}
