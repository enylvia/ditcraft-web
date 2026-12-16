interface WorkerEnv extends Env {
  DEMO_API_KEY?: string;
}

type LinkKind = "profile" | "qr" | "workspace";
type LinkPrefix = "p" | "q" | "w";

interface ShortLinkRequest {
  type?: unknown;
  slug?: unknown;
  payload?: unknown;
}

interface StoredDemoRecord {
  type: LinkKind;
  slug: string;
  payload: Record<string, unknown>;
  updatedAt: string;
}

const MAX_BODY_BYTES = 8192;

const KIND_TO_PREFIX: Record<LinkKind, LinkPrefix> = {
  profile: "p",
  qr: "q",
  workspace: "w",
};

function isAllowedCorsOrigin(origin: string | null): string | null {
  if (!origin) return null;
  if (
    origin === "https://ditcraft.acrossthis.net" ||
    origin === "https://review.acrossthis.net" ||
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
  ) {
    return origin;
  }
  return null;
}

function buildCorsHeaders(request: Request): Record<string, string> {
  const allowed = isAllowedCorsOrigin(request.headers.get("Origin"));
  const headers: Record<string, string> = {
    Vary: "Origin",
  };
  if (allowed) {
    headers["Access-Control-Allow-Origin"] = allowed;
    headers["Access-Control-Allow-Methods"] = "GET, OPTIONS";
    headers["Access-Control-Allow-Headers"] = "Content-Type";
    headers["Access-Control-Max-Age"] = "86400";
  }
  return headers;
}

async function verifyBearerSecret(provided: string, expected: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const [providedHash, expectedHash] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(provided)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected)),
  ]);
  return crypto.subtle.timingSafeEqual(providedHash, expectedHash);
}

function randomShortSlug(): string {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function sanitizeSlug(raw: unknown): string {
  const cleaned = String(raw || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 56)
    .replace(/-+$/g, "");
  return cleaned.length >= 2 ? cleaned : `demo-${randomShortSlug()}`;
}

function buildShortUrl(kind: LinkKind, slug: string): string {
  if (kind === "qr") {
    return `https://review.acrossthis.net/r/?k=${encodeURIComponent(slug)}`;
  }
  if (kind === "workspace") {
    return `https://ditcraft.acrossthis.net/w/${encodeURIComponent(slug)}`;
  }
  return `https://ditcraft.acrossthis.net/p/${encodeURIComponent(slug)}`;
}

async function handleCreateShortLink(request: Request, env: WorkerEnv): Promise<Response> {
  if (!env.DEMO_API_KEY) {
    return Response.json({ error: "Shortener API key is not configured" }, { status: 503 });
  }

  const authHeader = request.headers.get("Authorization") || "";
  const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  if (!match || !(await verifyBearerSecret(match[1], env.DEMO_API_KEY))) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const contentLength = Number(request.headers.get("Content-Length") || "0");
  if (contentLength > MAX_BODY_BYTES) {
    return Response.json({ error: "Payload too large" }, { status: 413 });
  }

  const rawText = await request.text();
  if (new TextEncoder().encode(rawText).byteLength > MAX_BODY_BYTES) {
    return Response.json({ error: "Payload too large" }, { status: 413 });
  }

  let body: ShortLinkRequest;
  try {
    body = JSON.parse(rawText) as ShortLinkRequest;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const rawKind = String(body.type || "profile").toLowerCase().trim();
  if (rawKind !== "profile" && rawKind !== "qr" && rawKind !== "workspace") {
    return Response.json({ error: "Invalid type; expected profile, qr, or workspace" }, { status: 400 });
  }
  const kind: LinkKind = rawKind;

  if (!body.payload || typeof body.payload !== "object" || Array.isArray(body.payload)) {
    return Response.json({ error: "Payload must be a JSON object" }, { status: 400 });
  }

  const slug = sanitizeSlug(body.slug);
  const prefix = KIND_TO_PREFIX[kind];
  const record: StoredDemoRecord = {
    type: kind,
    slug,
    payload: body.payload as Record<string, unknown>,
    updatedAt: new Date().toISOString(),
  };

  await env.DEMO_LINKS.put(`${prefix}:${slug}`, JSON.stringify(record));

  return Response.json(
    {
      ok: true,
      type: kind,
      slug,
      shortUrl: buildShortUrl(kind, slug),
    },
    { status: 200 }
  );
}

async function handleGetDemoRecord(
  request: Request,
  env: WorkerEnv,
  prefix: LinkPrefix,
  rawSlug: string
): Promise<Response> {
  const cors = buildCorsHeaders(request);
  const slug = decodeURIComponent(rawSlug).toLowerCase().trim();
  if (!/^[a-z0-9][a-z0-9-]{0,63}$/.test(slug)) {
    return Response.json({ error: "Slug tidak valid" }, { status: 400, headers: cors });
  }

  const record = await env.DEMO_LINKS.get<StoredDemoRecord>(`${prefix}:${slug}`, "json");
  if (!record || !record.payload) {
    return Response.json({ error: "Link demo tidak ditemukan" }, { status: 404, headers: cors });
  }

  return Response.json(record, {
    status: 200,
    headers: {
      ...cors,
      "Cache-Control": "public, max-age=30",
    },
  });
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname;

    try {
      if (pathname === "/api/short-link") {
        if (request.method === "POST") {
          return await handleCreateShortLink(request, env);
        }
        return Response.json({ error: "Method not allowed" }, { status: 405 });
      }

      const demoMatch = /^\/api\/demo\/(p|q|w)\/([^/]+)\/?$/.exec(pathname);
      if (demoMatch) {
        if (request.method === "OPTIONS") {
          return new Response(null, { status: 204, headers: buildCorsHeaders(request) });
        }
        if (request.method === "GET") {
          return await handleGetDemoRecord(
            request,
            env,
            demoMatch[1] as LinkPrefix,
            demoMatch[2]
          );
        }
        return Response.json(
          { error: "Method not allowed" },
          { status: 405, headers: buildCorsHeaders(request) }
        );
      }

      return await env.ASSETS.fetch(request);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      console.error(JSON.stringify({ message: "worker_error", path: pathname, error: message }));
      return Response.json({ error: "Internal server error" }, { status: 500 });
    }
  },
} satisfies ExportedHandler<WorkerEnv>;
