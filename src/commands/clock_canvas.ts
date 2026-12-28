import { createCanvas } from "@napi-rs/canvas";
import "../fonts.js";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const WIDTH = 900;
const HEIGHT = 420;
const LEFT = 70;
const RIGHT = 30;
const TOP = 96;
const BOTTOM = 54;

function hourLabel(h: number) {
  if (h === 0) return "12a";
  if (h === 12) return "12p";
  return h < 12 ? `${h}a` : `${h - 12}p`;
}

export function buildClockCanvas(
  grid: number[][],
  title: string,
  subtitle: string,
): Buffer {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#111111";
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.fillStyle = "#f1f0e3";
  ctx.font = "bold 26px Inter";
  ctx.textAlign = "left";
  ctx.fillText(title, LEFT, 44);
  ctx.fillStyle = "#8a8a80";
  ctx.font = "15px Inter";
  ctx.fillText(subtitle, LEFT, 70);

  const cellW = (WIDTH - LEFT - RIGHT) / 24;
  const cellH = (HEIGHT - TOP - BOTTOM) / 7;
  const max = Math.max(...grid.flat(), 1);

  for (let d = 0; d < 7; d++) {
    ctx.fillStyle = "#8a8a80";
    ctx.font = "13px Inter";
    ctx.textAlign = "right";
    ctx.fillText(DAYS[d]!, LEFT - 12, TOP + d * cellH + cellH / 2 + 5);

    for (let h = 0; h < 24; h++) {
      const v = grid[d]![h]!;
      const x = LEFT + h * cellW;
      const y = TOP + d * cellH;
      ctx.fillStyle = v === 0 ? "#1c1c1c" : "#b89af0";
      if (v > 0) ctx.globalAlpha = 0.18 + 0.82 * (v / max);
      ctx.beginPath();
      ctx.roundRect(x + 2, y + 2, cellW - 4, cellH - 4, 5);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  ctx.fillStyle = "#8a8a80";
  ctx.font = "12px Inter";
  ctx.textAlign = "center";
  for (let h = 0; h < 24; h += 3) {
    ctx.fillText(hourLabel(h), LEFT + h * cellW + cellW / 2, HEIGHT - 26);
  }

  return canvas.toBuffer("image/png");
}

export { hourLabel };
