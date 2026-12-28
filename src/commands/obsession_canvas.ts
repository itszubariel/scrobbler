import { createCanvas } from "@napi-rs/canvas";
import "../fonts.js";

export interface ObsessionRow {
  name: string;
  week: number;
  baseline: number;
  spike: number | null;
}

const WIDTH = 900;
const ROW_H = 64;
const TOP = 96;
const BOTTOM = 30;
const LEFT = 56;
const RIGHT = 36;
const NAME_W = 190;
const PILL_W = 92;

function fit(ctx: any, text: string, max: number) {
  if (ctx.measureText(text).width <= max) return text;
  let t = text;
  while (t.length > 1 && ctx.measureText(`${t}…`).width > max) t = t.slice(0, -1);
  return `${t}…`;
}

export function buildObsessionCanvas(
  rows: ObsessionRow[],
  title: string,
  subtitle: string,
): Buffer {
  const height = TOP + rows.length * ROW_H + BOTTOM;
  const canvas = createCanvas(WIDTH, height);
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#111111";
  ctx.fillRect(0, 0, WIDTH, height);

  ctx.textAlign = "left";
  ctx.fillStyle = "#f1f0e3";
  ctx.font = "bold 26px Inter";
  ctx.fillText(title, LEFT, 44);
  ctx.fillStyle = "#8a8a80";
  ctx.font = "15px Inter";
  ctx.fillText(subtitle, LEFT, 70);

  const barX = LEFT + 28 + NAME_W;
  const barW = WIDTH - RIGHT - PILL_W - 56 - barX;
  const max = Math.max(...rows.flatMap((r) => [r.week, r.baseline]), 1);

  rows.forEach((r, i) => {
    const y = TOP + i * ROW_H;
    const mid = y + ROW_H / 2;

    ctx.fillStyle = "#8a8a80";
    ctx.font = "bold 16px Inter";
    ctx.fillText(String(i + 1), LEFT, mid + 6);

    ctx.fillStyle = "#f1f0e3";
    ctx.font = "bold 18px Inter";
    ctx.fillText(fit(ctx, r.name, NAME_W - 12), LEFT + 28, mid + 6);

    const weekW = Math.max((r.week / max) * barW, 6);
    const baseW = Math.max((r.baseline / max) * barW, r.baseline > 0 ? 6 : 0);

    ctx.fillStyle = "#b89af0";
    ctx.beginPath();
    ctx.roundRect(barX, mid - 17, weekW, 18, 5);
    ctx.fill();

    if (baseW > 0) {
      ctx.fillStyle = "#4a4a46";
      ctx.beginPath();
      ctx.roundRect(barX, mid + 3, baseW, 12, 4);
      ctx.fill();
    }

    ctx.fillStyle = "#f1f0e3";
    ctx.font = "bold 13px Inter";
    ctx.fillText(`${r.week}`, barX + weekW + 8, mid - 3);
    if (baseW > 0) {
      ctx.fillStyle = "#8a8a80";
      ctx.font = "12px Inter";
      ctx.fillText(`${Math.round(r.baseline)}`, barX + baseW + 8, mid + 13);
    }

    const label = r.spike ? `${r.spike.toFixed(1)}x` : "new";
    const px = WIDTH - RIGHT - PILL_W;
    ctx.fillStyle = r.spike ? "#2a2240" : "#1f3a2a";
    ctx.beginPath();
    ctx.roundRect(px, mid - 15, PILL_W, 30, 15);
    ctx.fill();
    ctx.fillStyle = r.spike ? "#b89af0" : "#8fd4a4";
    ctx.font = "bold 15px Inter";
    ctx.textAlign = "center";
    ctx.fillText(label, px + PILL_W / 2, mid + 5);
    ctx.textAlign = "left";
  });

  ctx.fillStyle = "#b89af0";
  ctx.fillRect(WIDTH - RIGHT - 260, 32, 14, 10);
  ctx.fillStyle = "#8a8a80";
  ctx.font = "13px Inter";
  ctx.fillText("this week", WIDTH - RIGHT - 240, 42);
  ctx.fillStyle = "#4a4a46";
  ctx.fillRect(WIDTH - RIGHT - 150, 32, 14, 10);
  ctx.fillStyle = "#8a8a80";
  ctx.fillText("usual week", WIDTH - RIGHT - 130, 42);

  return canvas.toBuffer("image/png");
}
