import { prisma } from "./db.js";

const MAX_MEMORY_ENTRIES = 2000;
const MAX_MEMORY_TTL_MS = 10 * 60 * 1000;

const memory = new Map<string, { data: unknown; expiresAt: number }>();

function remember(key: string, data: unknown, expiresAt: number): void {
  memory.delete(key);
  memory.set(key, {
    data,
    expiresAt: Math.min(expiresAt, Date.now() + MAX_MEMORY_TTL_MS),
  });
  if (memory.size > MAX_MEMORY_ENTRIES) {
    const oldest = memory.keys().next().value;
    if (oldest !== undefined) memory.delete(oldest);
  }
}

export async function getCache<T>(key: string): Promise<T | null> {
  const hot = memory.get(key);
  if (hot) {
    if (hot.expiresAt > Date.now()) return hot.data as T;
    memory.delete(key);
  }

  try {
    const cached = await prisma.cache.findUnique({
      where: { key },
    });

    if (!cached) return null;

    if (cached.expiresAt < new Date()) {
      prisma.cache.delete({ where: { key } }).catch(() => {});
      return null;
    }

    remember(key, cached.data, cached.expiresAt.getTime());
    return cached.data as T;
  } catch {
    return null;
  }
}

export async function setCache(
  key: string,
  data: any,
  ttlMinutes: number,
): Promise<void> {
  try {
    const expiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000);
    remember(key, data, expiresAt.getTime());

    await prisma.cache.upsert({
      where: { key },
      create: {
        key,
        data,
        expiresAt,
      },
      update: {
        data,
        expiresAt,
      },
    });
  } catch (error) {
    console.error(`Failed to set cache for key ${key}:`, error);
  }
}

export async function invalidateCache(key: string): Promise<void> {
  memory.delete(key);
  try {
    await prisma.cache.delete({ where: { key } });
  } catch {}
}

export async function invalidateUserCache(discordId: string): Promise<void> {
  for (const key of memory.keys()) {
    if (key.includes(discordId)) memory.delete(key);
  }
  try {
    await prisma.cache.deleteMany({
      where: {
        key: {
          contains: discordId,
        },
      },
    });
  } catch (error) {
    console.error(`Failed to invalidate user cache for ${discordId}:`, error);
  }
}

export async function sweepExpiredCache(): Promise<void> {
  const now = Date.now();
  for (const [key, entry] of memory) {
    if (entry.expiresAt <= now) memory.delete(key);
  }
  try {
    await prisma.cache.deleteMany({ where: { expiresAt: { lt: new Date() } } });
  } catch (error) {
    console.error("Failed to sweep expired cache:", error);
  }
}
