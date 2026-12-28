import "dotenv/config";
import pkg from "discord.js";
import { E } from "../emojis.js";
import { lfmGet, replyText, resolveLinkedUser } from "./shared_user.js";
import type { Command } from "../index.ts";

const {
  SlashCommandBuilder,
  MessageFlags,
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
} = pkg;

interface Facts {
  top: string;
  topShare: number;
  topPlays: number;
  total: number;
  perDay: number;
  years: number;
  topFive: string[];
  tag: string | null;
  distinctInTop: number;
}

interface Line {
  when: (f: Facts) => boolean;
  say: (f: Facts) => string;
}

const LINES: Line[] = [
  {
    when: (f) => f.topShare >= 0.2,
    say: (f) =>
      `**${f.top}** is ${Math.round(f.topShare * 100)}% of everything you've played. That's not a favorite artist, that's a lifestyle with a Last.fm page.`,
  },
  {
    when: (f) => f.topShare >= 0.1 && f.topShare < 0.2,
    say: (f) =>
      `${f.topPlays.toLocaleString()} plays of **${f.top}**. At this point they should be paying you rent.`,
  },
  {
    when: (f) => f.topShare < 0.04,
    say: (f) =>
      `Your top artist, **${f.top}**, is only ${(f.topShare * 100).toFixed(1)}% of your plays. Commitment issues, but make it music.`,
  },
  {
    when: (f) => f.perDay >= 80,
    say: (f) =>
      `${Math.round(f.perDay)} scrobbles a day. Do you ever stop the music, or does it stop you?`,
  },
  {
    when: (f) => f.perDay < 15,
    say: (f) =>
      `${Math.round(f.perDay)} scrobbles a day. Is your music taste really that private, or is the app just closed?`,
  },
  {
    when: (f) => f.total >= 100000,
    say: (f) =>
      `${f.total.toLocaleString()} scrobbles. Touching grass is free, you know.`,
  },
  {
    when: (f) => f.total < 5000,
    say: (f) =>
      `${f.total.toLocaleString()} scrobbles in total. Bold of you to have opinions about music with that sample size.`,
  },
  {
    when: (f) => f.years >= 8,
    say: (f) =>
      `${Math.round(f.years)} years on Last.fm and this is the result. Nobody can say you didn't have time to improve.`,
  },
  {
    when: (f) => f.tag !== null,
    say: (f) =>
      `The top tag on **${f.top}** is "${f.tag}". Yes, that tracks for the rest of your library too.`,
  },
  {
    when: (f) => f.topFive.length >= 5,
    say: (f) =>
      `${f.topFive[0]}, ${f.topFive[1]}, ${f.topFive[2]}, ${f.topFive[3]} and ${f.topFive[4]}. Your playlist reads like a group chat nobody left.`,
  },
  {
    when: (f) => f.distinctInTop >= 9,
    say: () =>
      `Ten top artists and almost no overlap. Either you have range or you just can't pick a lane.`,
  },
  {
    when: () => true,
    say: (f) =>
      `You've played **${f.top}** more than most people have played anything. Respect, and also concern.`,
  },
  {
    when: () => true,
    say: () =>
      `Somewhere there's a person who knows you only through this list and they have questions.`,
  },
];

function pick<T>(items: T[], seed: number, n: number): T[] {
  const pool = [...items];
  const out: T[] = [];
  let s = seed;
  while (out.length < n && pool.length) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    out.push(pool.splice(s % pool.length, 1)[0] as T);
  }
  return out;
}

export const roastCommand: Command = {
  data: new SlashCommandBuilder()
    .setName("roast")
    .setDescription("A friendly roast of your music taste")
    .addUserOption((option) =>
      option
        .setName("user")
        .setDescription("Roast someone else (optional)")
        .setRequired(false),
    ),

  async execute(interaction) {
    await interaction.deferReply();
    const who = await resolveLinkedUser(interaction);
    if (!who) return;

    const [topData, info] = await Promise.all([
      lfmGet({
        method: "user.gettopartists",
        user: who.lfmUsername,
        period: "overall",
        limit: "10",
      }),
      lfmGet({ method: "user.getinfo", user: who.lfmUsername }),
    ]);

    const raw = topData?.topartists?.artist;
    const artists: any[] = Array.isArray(raw) ? raw : raw ? [raw] : [];
    if (!info || artists.length === 0) {
      await replyText(
        interaction,
        `${E.reject} Not enough Last.fm data on **${who.lfmUsername}** to roast. Listen to something first.`,
      );
      return;
    }

    const total = Number(info.user?.playcount) || 0;
    const registered = Number(info.user?.registered?.unixtime) || 0;
    const days = registered
      ? Math.max((Date.now() / 1000 - registered) / 86400, 1)
      : 365;
    const topPlays = Number(artists[0].playcount) || 0;

    const tagData = await lfmGet({
      method: "artist.gettoptags",
      artist: artists[0].name,
    });
    const tagRaw = tagData?.toptags?.tag;
    const tag: string | null = Array.isArray(tagRaw)
      ? (tagRaw[0]?.name ?? null)
      : (tagRaw?.name ?? null);

    const facts: Facts = {
      top: artists[0].name,
      topPlays,
      topShare: total ? topPlays / total : 0,
      total,
      perDay: total / days,
      years: days / 365,
      topFive: artists.slice(0, 5).map((a) => a.name),
      tag,
      distinctInTop: new Set(artists.map((a) => a.name)).size,
    };

    const day = Math.floor(Date.now() / 86400000);
    const seed =
      day + [...who.target.id].reduce((n, c) => n + c.charCodeAt(0), 0);
    const specific = LINES.filter((l) => l.when(facts)).slice(0, -2);
    const generic = LINES.slice(-2);
    const chosen = [...pick(specific, seed, 3), ...pick(generic, seed, 1)];

    const container = new ContainerBuilder()
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(`### Roast — ${who.lfmUsername}`),
        new TextDisplayBuilder().setContent(`# ${facts.top} enjoyer`),
        new TextDisplayBuilder().setContent(
          `-# ${facts.total.toLocaleString("en-US")} scrobbles • ${Math.round(facts.perDay)} a day`,
        ),
      )
      .addSeparatorComponents(
        new SeparatorBuilder()
          .setDivider(true)
          .setSpacing(SeparatorSpacingSize.Small),
      )
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
          chosen.map((l) => `${E.musicalNote} ${l.say(facts)}`).join("\n\n"),
        ),
      )
      .addSeparatorComponents(
        new SeparatorBuilder()
          .setDivider(true)
          .setSpacing(SeparatorSpacingSize.Small),
      )
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
          `-# Based on your top artists and playcount • all in good fun`,
        ),
      );

    await interaction.editReply({
      components: [container],
      flags: MessageFlags.IsComponentsV2,
    });
  },
};
