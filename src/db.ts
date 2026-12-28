import "dotenv/config";
import pkgPrisma from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const { PrismaClient } = pkgPrisma;
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

const USER_TTL_MS = 30_000;
const userCache = new Map<string, { expires: number; value: unknown }>();

function simpleDiscordId(args: any): string | null {
  const keys = Object.keys(args ?? {});
  if (keys.length !== 1 || keys[0] !== "where") return null;
  const where = args.where;
  const whereKeys = Object.keys(where ?? {});
  if (whereKeys.length !== 1 || whereKeys[0] !== "discordId") return null;
  return typeof where.discordId === "string" ? where.discordId : null;
}

const base = new PrismaClient({ adapter });

const extended = base.$extends({
  query: {
    user: {
      async findUnique({ args, query }) {
        const discordId = simpleDiscordId(args);
        if (!discordId) return query(args);
        const hit = userCache.get(discordId);
        if (hit && hit.expires > Date.now()) {
          return hit.value ? { ...(hit.value as object) } : hit.value;
        }
        const value = await query(args);
        userCache.set(discordId, { expires: Date.now() + USER_TTL_MS, value });
        return value ? { ...value } : value;
      },
      async update({ args, query }) {
        userCache.clear();
        return query(args);
      },
      async upsert({ args, query }) {
        userCache.clear();
        return query(args);
      },
      async delete({ args, query }) {
        userCache.clear();
        return query(args);
      },
    },
  },
});

export const prisma = extended as unknown as typeof base;
