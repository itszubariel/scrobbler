import "dotenv/config";
import pkg from "discord.js";
import { E } from "../emojis.js";
import { getCache, setCache } from "../cache.js";
import { uploadToSupabase } from "../uploadToSupabase.js";
import { buildObsessionCanvas } from "./obsession_canvas.js";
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

interface Obsession {
  name: string;
  week: number;
  baseline: number;
  spike: number | null;
}

interface CachedObsession {
  imageUrl: string | null;
  items: Obsession[];
  weekTotal: number;
}

function toList(data: any): { name: string; plays: number }[] {
  const raw = data?.topartists?.artist;
  const arr: any[] = Array.isArray(raw) ? raw : raw ? [raw] : [];
  return arr.map((a) => ({
    name: a.name as string,
    plays: Number(a.playcount) || 0,
  }));
}

function build(lfmUsername: string, data: CachedObsession) {
  const [first] = data.items;
  const container = new ContainerBuilder().addTextDisplayComponents(
    new TextDisplayBuilder().setContent(`### Obsessions — ${lfmUsername}`),
  );

  if (!first || !data.imageUrl) {
    container
      .addSeparatorComponents(
        new SeparatorBuilder()
          .setDivider(true)
          .setSpacing(SeparatorSpacingSize.Small),
      )
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
          `${E.reject} Nothing stands out this week. Listen to an artist a few times and check back.`,
        ),
      );
    return container;
  }

  const tag = (i: Obsession) =>
    i.spike ? `${i.spike.toFixed(1)}x your usual` : "brand new to you";

  container
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(`# ${first.name}`),
      new TextDisplayBuilder().setContent(
        `-# ${first.week} plays this week • ${tag(first)}`,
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
        `-# Last 7 days compared with the 23 days before`,
      ),
    );
  return container;
}

export const obsessionCommand: Command = {
  data: new SlashCommandBuilder()
    .setName("obsession")
    .setDescription("The artists you're playing far more than usual this week")
    .addUserOption((option) =>
      option
        .setName("user")
        .setDescription("Check another user (optional)")
        .setRequired(false),
    ),

  async execute(interaction) {
    await interaction.deferReply();
    const who = await resolveLinkedUser(interaction);
    if (!who) return;

    const cacheKey = `obsession_${who.target.id}`;
    let data = await getCache<CachedObsession>(cacheKey);

    if (!data) {
      const [weekData, monthData] = await Promise.all([
        lfmGet({
          method: "user.gettopartists",
          user: who.lfmUsername,
          period: "7day",
          limit: "30",
        }),
        lfmGet({
          method: "user.gettopartists",
          user: who.lfmUsername,
          period: "1month",
          limit: "200",
        }),
      ]);

      if (!weekData || !monthData) {
        await replyText(
          interaction,
          `${E.reject} Couldn't fetch Last.fm data for **${who.lfmUsername}**.`,
        );
        return;
      }

      const month = new Map(toList(monthData).map((a) => [a.name, a.plays]));
      const week = toList(weekData);

      const scored: (Obsession & { excess: number })[] = week
        .filter((a) => a.plays >= 4)
        .map((a) => {
          const before = Math.max((month.get(a.name) ?? a.plays) - a.plays, 0);
          const baseline = (before * 7) / 23;
          const spike = baseline >= 1 ? a.plays / baseline : null;
          return {
            name: a.name,
            week: a.plays,
            baseline,
            spike,
            excess: a.plays - baseline,
          };
        })
        .filter((a) => a.spike === null || a.spike >= 1.5)
        .sort((a, b) => b.excess - a.excess)
        .slice(0, 5);

      const items = scored.map(({ excess: _e, ...rest }) => rest);
      let imageUrl: string | null = null;
      if (items.length > 0) {
        const buffer = buildObsessionCanvas(
          items,
          `${who.lfmUsername}'s Obsessions`,
          "Plays in the last 7 days vs a usual week",
        );
        const url = await uploadToSupabase(
          buffer,
          "stats-cache",
          `obsession_${who.target.id}.png`,
        );
        imageUrl = `${url}?v=${Date.now()}`;
      }

      data = {
        imageUrl,
        items,
        weekTotal: week.reduce((n, a) => n + a.plays, 0),
      };
      await setCache(cacheKey, data, 15);
    }

    await interaction.editReply({
      components: [build(who.lfmUsername, data)],
      flags: MessageFlags.IsComponentsV2,
    });
  },
};
