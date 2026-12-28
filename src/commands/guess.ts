import "dotenv/config";
import pkg from "discord.js";
import { E } from "../emojis.js";
import { getCache, setCache } from "../cache.js";
import { lfmGet, replyText, resolveLinkedUser } from "./shared_user.js";
import type { Command } from "../index.ts";

const {
  SlashCommandBuilder,
  MessageFlags,
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = pkg;

const ROUNDS = 5;
const SESSION_MINUTES = 30;

interface Round {
  track: string;
  artist: string;
  plays: number;
  options: string[];
}

interface GuessState {
  owner: string;
  name: string;
  rounds: Round[];
  index: number;
  score: number;
  answered: boolean;
}

function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j] as T, a[i] as T];
  }
  return a;
}

function clip(text: string, max = 78) {
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function toArray(raw: any): any[] {
  return Array.isArray(raw) ? raw : raw ? [raw] : [];
}

function header(state: GuessState) {
  return `### Guess the Artist — ${state.name}`;
}

function roundLine(state: GuessState) {
  return `-# Round ${Math.min(state.index + 1, ROUNDS)} of ${ROUNDS} • Score ${state.score}`;
}

function sep() {
  return new SeparatorBuilder()
    .setDivider(true)
    .setSpacing(SeparatorSpacingSize.Small);
}

function questionContainer(id: string, state: GuessState) {
  const round = state.rounds[state.index]!;
  const row = new ActionRowBuilder().addComponents(
    ...round.options.map((opt, i) =>
      new ButtonBuilder()
        .setCustomId(`guess_pick_${id}_${i}`)
        .setLabel(clip(opt))
        .setStyle(ButtonStyle.Secondary),
    ),
  );
  return new ContainerBuilder()
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(header(state)),
      new TextDisplayBuilder().setContent(`# ${round.track}`),
      new TextDisplayBuilder().setContent(
        `-# Who is the artist? • You've played it ${round.plays.toLocaleString("en-US")} time${round.plays === 1 ? "" : "s"}\n${roundLine(state)}`,
      ),
    )
    .addSeparatorComponents(sep())
    .addActionRowComponents(row as any);
}

function answerContainer(id: string, state: GuessState, picked: number) {
  const round = state.rounds[state.index]!;
  const correctIdx = round.options.indexOf(round.artist);
  const right = picked === correctIdx;
  const last = state.index >= ROUNDS - 1;

  const buttons = round.options.map((opt, i) =>
    new ButtonBuilder()
      .setCustomId(`guess_done_${id}_${i}`)
      .setLabel(clip(opt))
      .setStyle(
        i === correctIdx
          ? ButtonStyle.Success
          : i === picked
            ? ButtonStyle.Danger
            : ButtonStyle.Secondary,
      )
      .setDisabled(true),
  );
  const next = new ButtonBuilder()
    .setCustomId(`guess_next_${id}`)
    .setLabel(last ? "See result" : "Next")
    .setStyle(ButtonStyle.Primary);

  return new ContainerBuilder()
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(header(state)),
      new TextDisplayBuilder().setContent(`# ${round.track}`),
      new TextDisplayBuilder().setContent(
        `${right ? `${E.accept} Correct, it's **${round.artist}**.` : `${E.reject} Not quite, it's **${round.artist}**.`}\n${roundLine(state)}`,
      ),
    )
    .addSeparatorComponents(sep())
    .addActionRowComponents(
      new ActionRowBuilder().addComponents(...buttons, next) as any,
    );
}

function finalContainer(state: GuessState) {
  const verdict =
    state.score === ROUNDS
      ? "A perfect score. You know your library."
      : state.score >= 3
        ? "Solid. You know what you listen to."
        : state.score >= 1
          ? "Rough. Maybe pay attention to who's singing."
          : "Zero. Are you sure this is your account?";
  return new ContainerBuilder()
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(header(state)),
      new TextDisplayBuilder().setContent(`# ${state.score} / ${ROUNDS}`),
      new TextDisplayBuilder().setContent(`-# ${verdict}`),
    )
    .addSeparatorComponents(sep())
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        `-# Based on your top tracks from the last 12 months`,
      ),
    );
}

export async function handleGuessButton(interaction: any): Promise<void> {
  const parts = String(interaction.customId).split("_");
  const kind = parts[1];
  const id = parts[2];
  if (!id) return;

  const key = `guess_${id}`;
  const state = await getCache<GuessState>(key);
  if (state && interaction.user.id !== state.owner) return;

  await interaction.deferUpdate();

  if (!state) {
    await interaction.editReply({
      components: [
        new ContainerBuilder().addTextDisplayComponents(
          new TextDisplayBuilder().setContent(
            `${E.reject} This game has expired. Start a new one with \`/guess\`.`,
          ),
        ),
      ],
      flags: MessageFlags.IsComponentsV2,
    });
    return;
  }

  if (kind === "pick") {
    const picked = Number(parts[3]);
    const round = state.rounds[state.index];
    if (!round || state.answered || round.options[picked] === undefined) return;
    state.answered = true;
    if (round.options[picked] === round.artist) state.score++;
    await setCache(key, state, SESSION_MINUTES);
    await interaction.editReply({
      components: [answerContainer(id, state, picked)],
      flags: MessageFlags.IsComponentsV2,
    });
    return;
  }

  if (kind === "next") {
    state.index++;
    state.answered = false;
    if (state.index >= ROUNDS) {
      await interaction.editReply({
        components: [finalContainer(state)],
        flags: MessageFlags.IsComponentsV2,
      });
      return;
    }
    await setCache(key, state, SESSION_MINUTES);
    await interaction.editReply({
      components: [questionContainer(id, state)],
      flags: MessageFlags.IsComponentsV2,
    });
  }
}

export const guessCommand: Command = {
  data: new SlashCommandBuilder()
    .setName("guess")
    .setDescription("Name the artist behind tracks from your own library"),

  async execute(interaction) {
    await interaction.deferReply();
    const who = await resolveLinkedUser(interaction);
    if (!who) return;

    const [tracksData, artistsData] = await Promise.all([
      lfmGet({
        method: "user.gettoptracks",
        user: who.lfmUsername,
        period: "12month",
        limit: "60",
      }),
      lfmGet({
        method: "user.gettopartists",
        user: who.lfmUsername,
        period: "overall",
        limit: "40",
      }),
    ]);

    const tracks = toArray(tracksData?.toptracks?.track).map((t) => ({
      track: t.name as string,
      artist: (t.artist?.name ?? "") as string,
      plays: Number(t.playcount) || 0,
    }));
    const artists = [
      ...new Set([
        ...toArray(artistsData?.topartists?.artist).map((a) => a.name as string),
        ...tracks.map((t) => t.artist),
      ]),
    ].filter(Boolean);

    if (tracks.length < ROUNDS || artists.length < 4) {
      await replyText(
        interaction,
        `${E.reject} You need more listening history to play. Scrobble a few more tracks and try again.`,
      );
      return;
    }

    const rounds: Round[] = shuffle(tracks)
      .slice(0, ROUNDS)
      .map((t) => {
        const decoys = shuffle(artists.filter((a) => a !== t.artist)).slice(0, 3);
        return { ...t, options: shuffle([t.artist, ...decoys]) };
      });

    const state: GuessState = {
      owner: interaction.user.id,
      name: interaction.user.username,
      rounds,
      index: 0,
      score: 0,
      answered: false,
    };
    const id = Math.random().toString(36).slice(2, 8);
    await setCache(`guess_${id}`, state, SESSION_MINUTES);

    await interaction.editReply({
      components: [questionContainer(id, state)],
      flags: MessageFlags.IsComponentsV2,
    });
  },
};
