import { loadImage } from "@napi-rs/canvas";

type CanvasImage = Awaited<ReturnType<typeof loadImage>>;

const MAX_ENTRIES = 150;
const MAX_BYTES = 48 * 1024 * 1024;
const FETCH_TIMEOUT_MS = 10_000;

const buffers = new Map<string, Buffer>();
const inflight = new Map<string, Promise<Buffer | null>>();
let totalBytes = 0;

function remember(url: string, buffer: Buffer): void {
  buffers.set(url, buffer);
  totalBytes += buffer.byteLength;
  for (const [key, value] of buffers) {
    if (buffers.size <= MAX_ENTRIES && totalBytes <= MAX_BYTES) break;
    if (key === url) continue;
    buffers.delete(key);
    totalBytes -= value.byteLength;
  }
}

async function download(url: string): Promise<Buffer | null> {
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    const buffer = Buffer.from(await res.arrayBuffer());
    remember(url, buffer);
    return buffer;
  } catch {
    return null;
  }
}

export async function loadImageCached(
  url: string | null | undefined,
): Promise<CanvasImage | null> {
  if (!url) return null;
  let buffer: Buffer | null | undefined = buffers.get(url);
  if (buffer) {
    buffers.delete(url);
    buffers.set(url, buffer);
  } else {
    let pending = inflight.get(url);
    if (!pending) {
      pending = download(url).finally(() => {
        inflight.delete(url);
      });
      inflight.set(url, pending);
    }
    buffer = await pending;
  }
  if (!buffer) return null;
  try {
    return await loadImage(buffer);
  } catch {
    return null;
  }
}

export async function preloadImages(
  urls: (string | null | undefined)[],
): Promise<(CanvasImage | null)[]> {
  return Promise.all(urls.map((url) => loadImageCached(url)));
}
