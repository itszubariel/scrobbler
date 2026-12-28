const originalFetch = globalThis.fetch.bind(globalThis);

const DEFAULT_TIMEOUT_MS = 20_000;
const MAX_ENTRIES = 3000;
const MAX_BODY_BYTES = 512 * 1024;
const LASTFM_CONCURRENCY = 10;
const RETRY_DELAYS_MS = [400, 1200];

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

interface Stored {
  status: number;
  statusText: string;
  contentType: string;
  body: Uint8Array;
}

const cache = new Map<string, { expires: number; value: Stored }>();
const inflight = new Map<string, Promise<Stored>>();

let active = 0;
const waiting: (() => void)[] = [];

async function acquire(): Promise<void> {
  if (active < LASTFM_CONCURRENCY) {
    active++;
    return;
  }
  await new Promise<void>((resolve) => waiting.push(resolve));
}

function release(): void {
  const next = waiting.shift();
  if (next) next();
  else active--;
}

function ttlFor(url: URL): number | null {
  if (url.hostname === "ws.audioscrobbler.com") {
    const method = (url.searchParams.get("method") ?? "").toLowerCase();
    const personal =
      url.searchParams.has("user") || url.searchParams.has("username");
    switch (method) {
      case "user.getrecenttracks":
        return 0;
      case "artist.gettoptags":
      case "tag.getinfo":
      case "tag.gettopartists":
        return 7 * DAY;
      case "artist.getinfo":
      case "album.getinfo":
      case "track.getinfo":
        return personal ? 30_000 : DAY;
      case "artist.getsimilar":
      case "artist.gettopalbums":
      case "track.getsimilar":
        return DAY;
      case "user.getinfo":
      case "user.getlovedtracks":
        return 30_000;
      case "user.gettopartists":
      case "user.gettopalbums":
      case "user.gettoptracks":
        return MINUTE;
      default:
        return method.startsWith("user.") ? 2 * MINUTE : null;
    }
  }
  if (url.hostname === "api.deezer.com" && url.pathname.startsWith("/search")) {
    return 7 * DAY;
  }
  if (url.hostname === "itunes.apple.com" && url.pathname.startsWith("/search")) {
    return 7 * DAY;
  }
  return null;
}

function cacheKey(url: URL): string {
  const copy = new URL(url);
  copy.searchParams.delete("api_key");
  return copy.toString();
}

function shouldRetry(stored: Stored, url: URL): boolean {
  if (stored.status === 429 || stored.status >= 500) return true;
  if (url.hostname !== "ws.audioscrobbler.com") return false;
  const head = new TextDecoder().decode(stored.body.slice(0, 160));
  return /"error":\s*(11|16|29)\b/.test(head);
}

function isErrorBody(stored: Stored): boolean {
  if (stored.status < 200 || stored.status >= 300) return true;
  const head = new TextDecoder().decode(stored.body.slice(0, 160));
  return /"error":\s*\d+/.test(head);
}

async function download(
  input: string | URL,
  init: RequestInit | undefined,
  url: URL,
): Promise<Stored> {
  const throttled = url.hostname === "ws.audioscrobbler.com";
  let lastError: unknown;
  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
    if (throttled) await acquire();
    try {
      const res = await originalFetch(input, init);
      const stored: Stored = {
        status: res.status,
        statusText: res.statusText,
        contentType: res.headers.get("content-type") ?? "application/json",
        body: new Uint8Array(await res.arrayBuffer()),
      };
      if (attempt < RETRY_DELAYS_MS.length && shouldRetry(stored, url)) {
        lastError = new Error(`retryable status ${stored.status}`);
      } else {
        return stored;
      }
    } catch (error) {
      lastError = error;
      if (attempt === RETRY_DELAYS_MS.length) throw error;
    } finally {
      if (throttled) release();
    }
    await new Promise((r) => setTimeout(r, RETRY_DELAYS_MS[attempt]));
  }
  throw lastError;
}

function respond(stored: Stored): Response {
  return new Response(stored.body as unknown as BodyInit, {
    status: stored.status,
    statusText: stored.statusText,
    headers: { "content-type": stored.contentType },
  });
}

function withTimeout(init: RequestInit | undefined): RequestInit {
  const timeout = AbortSignal.timeout(DEFAULT_TIMEOUT_MS);
  const signal =
    init?.signal && typeof AbortSignal.any === "function"
      ? AbortSignal.any([init.signal, timeout])
      : (init?.signal ?? timeout);
  return { ...init, signal };
}

async function patchedFetch(
  input: string | URL | Request,
  init?: RequestInit,
): Promise<Response> {
  if (input instanceof Request) return originalFetch(input, init);

  const method = (init?.method ?? "GET").toUpperCase();
  let url: URL;
  try {
    url = new URL(input);
  } catch {
    return originalFetch(input, init);
  }

  const ttl = method === "GET" ? ttlFor(url) : null;
  if (ttl === null) return originalFetch(input, withTimeout(init));

  const key = cacheKey(url);
  const now = Date.now();
  const hit = cache.get(key);
  if (hit && hit.expires > now) return respond(hit.value);

  let pending = inflight.get(key);
  if (!pending) {
    pending = download(input, withTimeout(init), url)
      .then((stored) => {
        if (
          ttl > 0 &&
          !isErrorBody(stored) &&
          stored.body.byteLength <= MAX_BODY_BYTES
        ) {
          if (cache.size >= MAX_ENTRIES) {
            const oldest = cache.keys().next().value;
            if (oldest !== undefined) cache.delete(oldest);
          }
          cache.set(key, { expires: Date.now() + ttl, value: stored });
        }
        return stored;
      })
      .finally(() => {
        inflight.delete(key);
      });
    inflight.set(key, pending);
  }
  return respond(await pending);
}

globalThis.fetch = patchedFetch as typeof fetch;

export function sweepHttpCache(): void {
  const now = Date.now();
  for (const [key, entry] of cache) {
    if (entry.expires <= now) cache.delete(key);
  }
}
