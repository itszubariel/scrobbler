import "dotenv/config";
import pkg from "discord.js";
import { E } from "../emojis.js";
import { getCache, setCache } from "../cache.js";
import { uploadToSupabase } from "../uploadToSupabase.js";
import { buildClockCanvas, hourLabel } from "./clock_canvas.js";
import { lfmGet, replyText, resolveLinkedUser } from "./shared_user.js";
import type { Command } from "../index.ts";

const {
  SlashCommandBuilder,
  MessageFlags,
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  MediaGalleryBuilder,
  MediaGalleryItemBuilder,
} = pkg;

const MAX_PAGES = 10;

interface CachedClock {
  imageUrl: string;
  total: number;
  peak: string;
  type: string;
  busiest: string;
}

async function fetchStamps(lfmUsername: string, from: number) {
  const page = (n: number) =>
    lfmGet({
      method: "user.getrecenttracks",
      user: lfmUsername,
      from: String(from),
      limit: "200",
      page: String(n),
    });

  const first = await page(1);
  if (!first) return null;
  const totalPages = Math.min(
    Number(first.recenttracks?.["@attr"]?.totalPages) || 1,
    MAX_PAGES,
  );
  const rest = await Promise.all(
    Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => page(i + 2)),
  );

  const stamps: number[] = [];
  for (const data of [first, ...rest]) {
    const raw = data?.recenttracks?.track;
    const arr: any[] = Array.isArray(raw) ? raw : raw ? [raw] : [];
    for (const t of arr) if (t?.date?.uts) stamps.push(Number(t.date.uts));
  }
  return stamps;
}

function classify(hours: number[]) {
  const sum = (hs: number[]) => hs.reduce((n, h) => n + hours[h]!, 0);
  const night = sum([22, 23, 0, 1, 2, 3, 4]);
  const morning = sum([5, 6, 7, 8, 9, 10]);
  const day = sum([11, 12, 13, 14, 15, 16]);
  const evening = sum([17, 18, 19, 20, 21]);
  const best = Math.max(night, morning, day, evening);
  if (best === night) return "Night owl";
  if (best === morning) return "Early bird";
  if (best === day) return "Daytime listener";
  return "Evening listener";
}

export const clockCommand: Command = {
  data: new SlashCommandBuilder()
    .setName("clock")
    .setDescription("When in the day and week you listen the most")
    .addUserOption((option) =>
      option
        .setName("user")
        .setDescription("Check another user (optional)")
        .setRequired(false),
    )
    .addIntegerOption((option) =>
      option
        .setName("utc_offset")
        .setDescription("Your timezone as an hour offset from UTC, like -5 or 2")
        .setMinValue(-12)
        .setMaxValue(14)
        .setRequired(false),
    ),

  async execute(interaction) {
    await interaction.deferReply();
    const who = await resolveLinkedUser(interaction);
    if (!who) return;

    const offset = interaction.options.getInteger("utc_offset") ?? 0;
    const cacheKey = `clock_${who.target.id}_${offset}`;
    let data = await getCache<CachedClock>(cacheKey);

    if (!data) {
      const from = Math.floor(Date.now() / 1000) - 30 * 86400;
      const stamps = await fetchStamps(who.lfmUsername, from);
      if (!stamps) {
        await replyText(
          interaction,
          `${E.reject} Couldn't fetch Last.fm data for **${who.lfmUsername}**.`,
        );
        return;
      }
      if (stamps.length < 20) {
        await replyText(
          interaction,
          `${E.reject} Not enough scrobbles in the last 30 days to draw a clock.`,
        );
        return;
      }

      const grid = Array.from({ length: 7 }, () => new Array<number>(24).fill(0));
      const hours = new Array<number>(24).fill(0);
      const days = new Array<number>(7).fill(0);
      for (const ts of stamps) {
        const d = new Date((ts + offset * 3600) * 1000);
        const weekday = (d.getUTCDay() + 6) % 7;
        const hour = d.getUTCHours();
        grid[weekday]![hour]!++;
        hours[hour]!++;
        days[weekday]!++;
      }

      const peakHour = hours.indexOf(Math.max(...hours));
      const busiestDay = days.indexOf(Math.max(...days));
      const dayNames = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ];
      const tz = `UTC${offset >= 0 ? "+" : ""}${offset}`;

      const buffer = buildClockCanvas(
        grid,
        `${who.lfmUsername}'s Listening Clock`,
        `Last 30 days • ${stamps.length.toLocaleString()} scrobbles • ${tz}`,
      );
      const url = await uploadToSupabase(
        buffer,
        "stats-cache",
        `clock_${who.target.id}_${offset}.png`,
      );

      data = {
        imageUrl: `${url}?v=${Date.now()}`,
        total: stamps.length,
        peak: hourLabel(peakHour),
        type: classify(hours),
        busiest: dayNames[busiestDay]!,
      };
      await setCache(cacheKey, data, 30);
    }

    const container = new ContainerBuilder()
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
          `### ${E.listening} Listening Clock — ${who.lfmUsername}`,
        ),
        new TextDisplayBuilder().setContent(`# ${data.type}`),
        new TextDisplayBuilder().setContent(
          `-# Peak hour: **${data.peak}** • Busiest day: **${data.busiest}**`,
        ),
      )
      .addSeparatorComponents(
        new SeparatorBuilder()
          .setDivider(true)
          .setSpacing(SeparatorSpacingSize.Small),
      )
      .addMediaGalleryComponents(
        new MediaGalleryBuilder().addItems(
          new MediaGalleryItemBuilder().setURL(data.imageUrl),
        ),
      )
      .addSeparatorComponents(
        new SeparatorBuilder()
          .setDivider(true)
          .setSpacing(SeparatorSpacingSize.Small),
      )
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
          `-# Based on ${data.total.toLocaleString("en-US")} scrobbles from the last 30 days`,
        ),
      );

    await interaction.editReply({
      components: [container],
      flags: MessageFlags.IsComponentsV2,
    });
  },
};
