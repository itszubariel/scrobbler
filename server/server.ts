import express from "express";
import type { Request, Response, NextFunction } from "express";
import { prisma } from "../src/db.js";
import { client } from "../src/index.js";
import { createStatusRouter } from "./routes/status.js";
import { startScheduler } from "./scheduler.js";
import {
  checkWebsite,
  checkBot,
  checkLastfm,
  checkDatabase,
  deriveOverallStatus,
} from "./healthChecks.js";
import type {
  CheckResult,
  DailyRecord,
  StatusResponse,
} from "./healthChecks.js";

const ALLOWED_ORIGINS = ["https://scrobbler.top"];

function isAllowedOrigin(origin: string | undefined): boolean {
  if (!origin) return false;
  return ALLOWED_ORIGINS.includes(origin);
}

const app = express();

const LEGACY_HOSTS: Record<string, string> = {
  "scrobbler.is-a.bot": "scrobbler.top",
  "www.scrobbler.is-a.bot": "scrobbler.top",
  "app.scrobbler.is-a.bot": "app.scrobbler.top",
  "scrobbler.netlify.app": "scrobbler.top",
};

app.use((req: Request, res: Response, next: NextFunction) => {
  const host = (req.headers.host ?? "").toLowerCase().split(":")[0] ?? "";
  const target = LEGACY_HOSTS[host];
  if (target) {
    res.redirect(301, `https://${target}${req.originalUrl}`);
    return;
  }
  next();
});

app.use((req: Request, res: Response, next: NextFunction) => {
  const origin = req.headers.origin;
  if (isAllowedOrigin(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin!);
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  next();
});

app.use("/api/status", createStatusRouter(prisma, client));

app.get("/api", (_req: Request, res: Response) => {
  res.json({ status: "ok", name: "scrobbler api", version: "1.6.0" });
});

import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use((req: Request, res: Response, next: NextFunction) => {
  if (req.path.endsWith(".html")) {
    const clean = req.path.slice(0, -5);
    res.redirect(301, clean === "/index" ? "/" : clean);
    return;
  }
  next();
});

const WEB_DIST = path.join(__dirname, "../web/dist");

app.use(
  express.static(WEB_DIST, {
    dotfiles: "allow",
    setHeaders: (res, filePath) => {
      const file = path.basename(filePath);
      if (file.endsWith(".html")) {
        res.setHeader("Cache-Control", "no-cache");
      } else if (/-[\w-]{8,}\.(js|css|woff2?)$/.test(file)) {
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      } else {
        res.setHeader("Cache-Control", "public, max-age=86400");
      }
    },
  }),
);

app.use((req: Request, res: Response, next: NextFunction) => {
  if (
    (req.method !== "GET" && req.method !== "HEAD") ||
    req.path.startsWith("/api") ||
    path.extname(req.path)
  ) {
    next();
    return;
  }
  res.setHeader("Cache-Control", "no-cache");
  res.sendFile(path.join(WEB_DIST, "index.html"), (err) => {
    if (err) next();
  });
});

const PORT = parseInt(process.env.PORT ?? "3001", 10);

app.listen(PORT, () => {
  console.log(`[server] listening on port ${PORT}`);
  startScheduler(prisma, client);
});

export async function runHealthChecks(): Promise<CheckResult[]> {
  return Promise.all([
    checkWebsite(),
    checkBot(client),
    checkLastfm(),
    checkDatabase(prisma),
  ]);
}

export function buildStatusResponse(
  results: CheckResult[],
  history: DailyRecord[][],
): StatusResponse {
  const overall = deriveOverallStatus(results);
  const checkedAt =
    results[0]?.checkedAt.toISOString() ?? new Date().toISOString();

  return {
    overall,
    checkedAt,
    services: results.map((r, i) => ({
      name: r.service,
      status: r.status,
      responseTime: r.responseTime,
      history: history[i] ?? [],
    })),
  };
}

export default app;
