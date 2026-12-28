import pkg from "discord.js";
import { prisma } from "../db.js";
import { E } from "../emojis.js";
import { cmdMention } from "../utils.js";

const { MessageFlags, ContainerBuilder, TextDisplayBuilder } = pkg;

export async function replyText(interaction: any, text: string) {
  await interaction.editReply({
    components: [
      new ContainerBuilder().addTextDisplayComponents(
        new TextDisplayBuilder().setContent(text),
      ),
    ],
    flags: MessageFlags.IsComponentsV2,
  });
}

export async function resolveLinkedUser(interaction: any) {
  const target = interaction.options.getUser("user") ?? interaction.user;
  const own = target.id === interaction.user.id;
  const dbUser = await prisma.user.findUnique({
    where: { discordId: target.id },
  });
  if (!dbUser?.lastfmUsername) {
    await replyText(
      interaction,
      own
        ? `${E.reject} You haven't linked your Last.fm account yet! Use ${cmdMention("link")} to get started.`
        : `${E.reject} **${target.username}** hasn't linked their Last.fm account yet.`,
    );
    return null;
  }
  return { target, lfmUsername: dbUser.lastfmUsername as string };
}

export async function lfmGet(params: Record<string, string>): Promise<any> {
  const qs = new URLSearchParams({
    ...params,
    api_key: process.env.LASTFM_API_KEY!,
    format: "json",
  });
  const res = await fetch(`https://ws.audioscrobbler.com/2.0/?${qs}`);
  const data = (await res.json()) as any;
  return data?.error ? null : data;
}
