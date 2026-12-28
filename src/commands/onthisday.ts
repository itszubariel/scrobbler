import "dotenv/config";
import pkg from "discord.js";
import { prisma } from "../db.js";
import { E } from "../emojis.js";
import { getCache, setCache } from "../cache.js";
import { cmdMention } from "../utils.js";
import type { Command } from "../index.ts";

const {
  SlashCommandBuilder,
  MessageFlags,
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
} = pkg;

const MAX_YEARS = 8;

interface YearSummary {
  year: number;
  total: number;
  topArtist: { name: string; plays: number } | null;
  topTrack: { name: string; artist: string; plays: number } | null;
  uniqueArtists: number;
}

interface CachedOnThisDay {
  label: string;
  years: YearSummary[];
}

function top<T>(counts: Map<string, T & { plays: number }>) {
  let best: (T & { plays: number }) | null = null;
  for (const v of counts.values()) if (!best || v.plays > best.plays) best = v;
  return best;
}

async function fetchDay(
  lfmUsername: string,
  apiKey: string,
  year: number,
  month: number,
  day: number,
): Promise<YearSummary | null> {
  const from = Math.floor(Date.UTC(year, month, day) / 1000);
  const to = from + 86400 - 1;
  const url =
    `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks` +
    `&user=${encodeURIComponent(lfmUsername)}&api_key=${apiKey}&format=json` +
    `&limit=200&from=${from}&to=${to}`;
  const res = await fetch(url);
  const data = (await res.json()) as any;
  if (data.error) return null;

  const raw: any[] = Array.isArray(data.recenttracks?.track)
    ? data.recenttracks.track
    : [data.recenttracks?.track].filter(Boolean);
  const tracks = raw.filter((t) => t?.date);
  const total = Number(data.recenttracks?.["@attr"]?.total) || tracks.length;
  if (total === 0) return { year, total: 0, topArtist: null, topTrack: null, uniqueArtists: 0 };

  const artists = new Map<string, { name: string; plays: number }>();
  const songs = new Map<string, { name: string; artist: string; plays: number }>();
  for (const t of tracks) {
    const artist = t.artist?.["#text"] ?? "Unknown Artist";
    const name = t.name ?? "Unknown Track";
    const a = artists.get(artist) ?? { name: artist, plays: 0 };
    a.plays++;
    artists.set(artist, a);
    const key = `${artist}|||${name}`;
    const s = songs.get(key) ?? { name, artist, plays: 0 };
    s.plays++;
    songs.set(key, s);
  }

  return {
    year,
    total,
    topArtist: top(artists),
    topTrack: top(songs),
    uniqueArtists: artists.size,
  };
}

const MEDALS = ["🥇", "🥈", "🥉"];

function plays(n: number) {
  return `${n.toLocaleString("en-US")} play${n === 1 ? "" : "s"}`;
}

function buildContainer(lfmUsername: string, data: CachedOnThisDay) {
  const active = data.years.filter((y) => y.total > 0);
  const grand = active.reduce((n, y) => n + y.total, 0);

  const container = new ContainerBuilder().addTextDisplayComponents(
    new TextDisplayBuilder().setContent(`### On This Day — ${lfmUsername}`),
    new TextDisplayBuilder().setContent(`# ${data.label}`),
    new TextDisplayBuilder().setContent(
      active.length
        ? `-# ${grand.toLocaleString("en-US")} scrobbles across ${active.length} year${active.length === 1 ? "" : "s"}`
        : "-# Nothing scrobbled on this date yet",
    ),
  );
  container
    .addSeparatorComponents(
      new SeparatorBuilder()
        .setDivider(true)
        .setSpacing(SeparatorSpacingSize.Small),
    );

  if (active.length === 0) {
    container.addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        `${E.reject} No scrobbles on this date in any past year.`,
      ),
    );
    return container;
  }

  active.forEach((y, i) => {
    const lines = [
      `**${E.musicalNote} ${y.year}**`,
      `${MEDALS[0]} **${y.topArtist?.name ?? "Unknown Artist"}** — ${plays(y.topArtist?.plays ?? 0)}`,
    ];
    if (y.topTrack) {
      lines.push(
        `${E.tracks} **${y.topTrack.name}** by ${y.topTrack.artist} — ${plays(y.topTrack.plays)}`,
      );
    }
    lines.push(
      `-# ${y.total.toLocaleString("en-US")} scrobble${y.total === 1 ? "" : "s"} • ${y.uniqueArtists} artist${y.uniqueArtists === 1 ? "" : "s"}`,
    );
    if (i > 0) {
      container.addSeparatorComponents(
        new SeparatorBuilder()
          .setDivider(false)
          .setSpacing(SeparatorSpacingSize.Small),
      );
    }
    container.addTextDisplayComponents(
      new TextDisplayBuilder().setContent(lines.join("\n")),
    );
  });

  container
    .addSeparatorComponents(
      new SeparatorBuilder()
        .setDivider(true)
        .setSpacing(SeparatorSpacingSize.Small),
    )
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        `-# Based on your Last.fm scrobbles • days are UTC`,
      ),
    );
  return container;
}

export const onThisDayCommand: Command = {
  data: new SlashCommandBuilder()
    .setName("onthisday")
    .setDescription("What you were listening to on this date in past years")
    .addUserOption((option) =>
      option
        .setName("user")
        .setDescription("Check another user (optional)")
        .setRequired(false),
    ),

  async execute(interaction) {
    await interaction.deferReply();

    const apiKey = process.env.LASTFM_API_KEY!;
    const targetDiscordUser =
      interaction.options.getUser("user") ?? interaction.user;
    const isOwnProfile = targetDiscordUser.id === interaction.user.id;

    const dbUser = await prisma.user.findUnique({
      where: { discordId: targetDiscordUser.id },
    });

    if (!dbUser?.lastfmUsername) {
      const container = new ContainerBuilder().addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
          isOwnProfile
            ? `${E.reject} You haven't linked your Last.fm account yet! Use ${cmdMention("link")} to get started.`
            : `${E.reject} **${targetDiscordUser.username}** hasn't linked their Last.fm account yet.`,
        ),
      );
      await interaction.editReply({
        components: [container],
        flags: MessageFlags.IsComponentsV2,
      });
      return;
    }

    const lfmUsername = dbUser.lastfmUsername;
    const now = new Date();
    const month = now.getUTCMonth();
    const day = now.getUTCDate();
    const thisYear = now.getUTCFullYear();
    const cacheKey = `onthisday_${targetDiscordUser.id}_${month}_${day}`;

    let data = await getCache<CachedOnThisDay>(cacheKey);

    if (!data) {
      const infoRes = await fetch(
        `https://ws.audioscrobbler.com/2.0/?method=user.getinfo&user=${encodeURIComponent(lfmUsername)}&api_key=${apiKey}&format=json`,
      );
      const info = (await infoRes.json()) as any;
      if (info.error) {
        const container = new ContainerBuilder().addTextDisplayComponents(
          new TextDisplayBuilder().setContent(
            `${E.reject} Couldn't fetch Last.fm data for **${lfmUsername}**.`,
          ),
        );
        await interaction.editReply({
          components: [container],
          flags: MessageFlags.IsComponentsV2,
        });
        return;
      }

      const registered = Number(info.user?.registered?.unixtime) || 0;
      const firstYear = registered
        ? new Date(registered * 1000).getUTCFullYear()
        : thisYear - MAX_YEARS;
      const startYear = Math.max(firstYear, thisYear - MAX_YEARS);

      const years: number[] = [];
      for (let y = thisYear - 1; y >= startYear; y--) years.push(y);

      const results = await Promise.all(
        years.map((y) => fetchDay(lfmUsername, apiKey, y, month, day)),
      );

      data = {
        label: now.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          timeZone: "UTC",
        }),
        years: results.filter((r): r is YearSummary => r !== null),
      };
      await setCache(cacheKey, data, 30);
    }

    await interaction.editReply({
      components: [buildContainer(lfmUsername, data)],
      flags: MessageFlags.IsComponentsV2,
    });
  },
};
