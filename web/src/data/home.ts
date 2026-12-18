import type { ReactNode } from "react";

export interface ShowcaseItem {
  id: string;
  cmd: string;
  full: string;
  name: string;
  desc: string;
}

export const showcase: ShowcaseItem[] = [
  {
    id: "np",
    cmd: "/np",
    full: "/np",
    name: "now playing",
    desc: "See what you or anyone in your server is playing right now: track, artist, listener count, album, your own play count and genre tags.",
  },
  {
    id: "chart",
    cmd: "/chart artists",
    full: "/chart artists grid:3x3 period:overall",
    name: "artist chart",
    desc: "A 3×3, 4×4 or 5×5 mosaic of your top artists for any time period, with the name and play count on every tile.",
  },
  {
    id: "taste",
    cmd: "/taste user",
    full: "/taste user period:overall",
    name: "taste profile",
    desc: "Your full genre breakdown as a colour-coded bar chart. Page through all 50 genres and see what your history says about you.",
  },
  {
    id: "wk",
    cmd: "/wk artist",
    full: "/wk artist name:The 1975",
    name: "who knows",
    desc: "Find the top listeners of any artist in your server. Fight for the crown and watch who is closing the gap.",
  },
  {
    id: "wrapped",
    cmd: "/wrapped",
    full: "/wrapped period:7day",
    name: "wrapped",
    desc: "Your stats card with artists, tracks, albums, underground % and daily average. Run it any day of the year, not only in December.",
  },
  {
    id: "compat",
    cmd: "/compat",
    full: "/compat user1:you user2:mira",
    name: "compatibility",
    desc: "Check how well two people's taste lines up: a detailed breakdown of shared artists, genres and tracks.",
  },
  {
    id: "timeline",
    cmd: "/timeline artists",
    full: "/timeline artists period:6month",
    name: "timelines",
    desc: "A line chart of the unique artists you discovered over time. Also works for albums, tracks, genres and your whole server.",
  },
  {
    id: "streak",
    cmd: "/streak",
    full: "/streak artist:The 1975",
    name: "streaks",
    desc: "How many days in a row you've scrobbled an artist, an album or a track. Don't break the chain.",
  },
];

export const mosaic: { name: string; plays: number; hue: number }[] = [
  { name: "The 1975", plays: 312, hue: 268 },
  { name: "Arctic Monkeys", plays: 278, hue: 285 },
  { name: "Taylor Swift", plays: 241, hue: 310 },
  { name: "Lana Del Rey", plays: 189, hue: 245 },
  { name: "Billie Eilish", plays: 154, hue: 295 },
  { name: "The Weeknd", plays: 130, hue: 330 },
  { name: "Olivia Rodrigo", plays: 98, hue: 275 },
  { name: "Phoebe Bridgers", plays: 76, hue: 255 },
  { name: "Frank Ocean", plays: 61, hue: 300 },
];

export const genres: { name: string; pct: number }[] = [
  { name: "Indie", pct: 14 },
  { name: "Pop", pct: 14 },
  { name: "Rnb", pct: 11 },
  { name: "Black Metal", pct: 9 },
  { name: "Hindi", pct: 7 },
  { name: "Folk", pct: 7 },
  { name: "Indie Pop", pct: 5 },
  { name: "British", pct: 4 },
];

export const board: { rank: string; user: string; plays: string }[] = [
  { rank: "👑", user: "user_one", plays: "3,204" },
  { rank: "2", user: "user_two", plays: "2,180" },
  { rank: "3", user: "user_three", plays: "1,509" },
  { rank: "4", user: "user_four", plays: "994" },
  { rank: "5", user: "user_five", plays: "577" },
];

export const wrappedCells: { value: string; label: string }[] = [
  { value: "128", label: "artists" },
  { value: "1,167", label: "tracks" },
  { value: "104", label: "albums" },
  { value: "43%", label: "underground" },
  { value: "Indie", label: "top genre" },
  { value: "32", label: "daily avg" },
];

export const voices: { name: string; img: string; text: string }[] = [
  {
    name: "ryancore",
    img: "testimonial_ryancore.png",
    text: "bro the /wk command destroyed my friendship. turns out my friend has 3x more scrobbles on our “shared favourite artist” than me. i feel betrayed",
  },
  {
    name: "sofialistens",
    img: "testimonial_sofialistens.png",
    text: "finally a music bot that doesn’t make me vote just to skip a song or pay $5 a month to see my own stats. scrobbler actually just works",
  },
  {
    name: "kaito.wav",
    img: "testimonial_kaito.wav.png",
    text: "the wrapped feature is genuinely better than spotify wrapped. i can run it any time and it actually shows me stuff i care about",
  },
  {
    name: "doll",
    img: "testimonial_doll.png",
    text: "placeholder: scrobbler is the first bot my whole server actually uses every single day. the charts alone are worth it",
  },
  {
    name: "aera",
    img: "testimonial_aera.png",
    text: "placeholder: i linked my last.fm once and everything just worked. compat with my friends is dangerously addictive",
  },
];

export interface FaqItem {
  q: string;
  a: ReactNode;
}

export const heroTiles: {
  x: string;
  y: string;
  size: string;
  depth: number;
  rot: number;
  pattern: number;
  artist: string;
  track: string;
  delay: number;
  sticker?: boolean;
}[] = [
  { x: "55%", y: "13%", size: "clamp(96px, 11vw, 158px)", depth: 26, rot: -6, pattern: 1, artist: "The 1975", track: "About You", delay: 0 },
  { x: "75%", y: "8%", size: "clamp(74px, 8vw, 116px)", depth: 54, rot: 5, pattern: 2, artist: "M83", track: "Midnight City", delay: 140 },
  { x: "66%", y: "36%", size: "clamp(120px, 14vw, 205px)", depth: 18, rot: 3, pattern: 3, artist: "Frank Ocean", track: "Nights", delay: 280, sticker: true },
  { x: "88%", y: "30%", size: "clamp(70px, 8.5vw, 124px)", depth: 62, rot: -8, pattern: 4, artist: "Lorde", track: "Ribs", delay: 420 },
  { x: "54%", y: "62%", size: "clamp(80px, 9vw, 134px)", depth: 40, rot: 7, pattern: 5, artist: "Phoebe Bridgers", track: "Motion Sickness", delay: 560 },
  { x: "83%", y: "50%", size: "clamp(100px, 12vw, 176px)", depth: 24, rot: -4, pattern: 6, artist: "Arctic Monkeys", track: "Do I Wanna Know?", delay: 700 },
  { x: "90%", y: "8%", size: "clamp(60px, 6.5vw, 98px)", depth: 72, rot: 10, pattern: 7, artist: "The Weeknd", track: "Blinding Lights", delay: 840 },
  { x: "71%", y: "62%", size: "clamp(64px, 7vw, 104px)", depth: 56, rot: -9, pattern: 8, artist: "Lana Del Rey", track: "Summertime Sadness", delay: 980 },
];

export const feedEvents: { user: string; track: string; artist: string }[] = [
  { user: "kaito.wav", track: "Midnight City", artist: "M83" },
  { user: "sofialistens", track: "Nights", artist: "Frank Ocean" },
  { user: "ryancore", track: "About You", artist: "The 1975" },
  { user: "doll", track: "Summertime Sadness", artist: "Lana Del Rey" },
  { user: "aera", track: "Cruel Summer", artist: "Taylor Swift" },
  { user: "mira", track: "Ribs", artist: "Lorde" },
  { user: "jun", track: "Motion Sickness", artist: "Phoebe Bridgers" },
  { user: "theo", track: "Do I Wanna Know?", artist: "Arctic Monkeys" },
  { user: "ash", track: "Blinding Lights", artist: "The Weeknd" },
  { user: "noor", track: "Blinding Lights", artist: "The Weeknd" },
];

export const marqueeWords = ["scrobble", "compare", "discover", "who knows?", "wrapped", "streaks"];
