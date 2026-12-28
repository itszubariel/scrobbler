# scrobbler

A Discord bot that brings your Last.fm listening history to life. Track what you're playing, compare taste with friends, generate charts, and explore your music identity, all inside Discord.

![scrobbler banner](assets/images/scrobbler_banner.png)

---

## What is scrobbler?

scrobbler connects your Last.fm account to Discord. Once linked, you can see what you're listening to, compare music taste with friends, generate visual charts of your top artists and albums, and compete on server leaderboards, all without leaving Discord.

---

## Commands

| Command | Description |
|---|---|
| `/link` | Connect your Last.fm account |
| `/unlink` | Disconnect your Last.fm account |
| `/profile` | Your music profile with an AI-generated bio |
| `/np` | See what you're scrobbling right now |
| `/recent` | Your recently scrobbled tracks |
| `/loved` | Your loved tracks from Last.fm |
| `/chart artists` | Grid chart of your top artists |
| `/chart albums` | Grid chart of your top albums |
| `/chart tracks` | Grid chart of your top tracks |
| `/chart server` | Server-wide top artists, albums or tracks |
| `/timeline artists` | Line chart of unique artists discovered over time |
| `/timeline albums` | Line chart of unique albums listened to over time |
| `/timeline tracks` | Line chart of total scrobbles over time |
| `/timeline genres` | Your top genre trends over time |
| `/timeline server` | Server-wide combined scrobble trend |
| `/info artist` | Detailed info about an artist |
| `/info album` | Detailed info about an album |
| `/info track` | Detailed info about a track |
| `/info genre` | Detailed info about a genre |
| `/taste user` | Your top 50 genres |
| `/taste server` | This server's top genres |
| `/compat` | See how your taste compares to another user |
| `/discovery` | See how underground or mainstream your taste is |
| `/personality` | Discover your music personality type |
| `/streak` | Your top listening streaks over the last 90 days |
| `/wrapped` | Your personalized Scrobbler Wrapped |
| `/era` | What's your current music era? |
| `/milestone` | Your listening milestones and progress to the next one |
| `/bingo` | Your music taste bingo card |
| `/onthisday` | What you were listening to on this date in past years |
| `/obsession` | The artists you're playing far more than usual this week |
| `/clock` | A heatmap of when in the day and week you listen the most |
| `/roast` | A friendly roast of your music taste |
| `/guess` | Name the artist behind tracks from your own library |
| `/rec artists` | Get personalized artist recommendations |
| `/rec tracks` | Get personalized track recommendations |
| `/rec albums` | Get personalized album recommendations |
| `/wk artist` | Who has listened to this artist the most |
| `/wk album` | Who has listened to this album the most |
| `/wk track` | Who has listened to this track the most |
| `/wk genre` | Who listens to this genre the most |
| `/stats scrobbles` | Who has scrobbled the most in this server |
| `/stats artists` | Who has listened to the most unique artists |
| `/stats albums` | Who has listened to the most unique albums |
| `/stats genres` | Who has the most diverse taste |
| `/overlap` | Find music shared between you and up to 9 others |

---

## Add to your server

> [Invite scrobbler now](https://scrobbler.top/invite)

**Website:** [scrobbler.top](https://scrobbler.top)  
**Web app:** [app.scrobbler.top](https://app.scrobbler.top)

---

## Source Availability

This repository is public so all users can verify what the bot does and confirm it is safe to use. The source code is **not open source** you may not copy, self-host, or redistribute it. See [LICENSE.md](LICENSE.md) for details.

---

## Tech Stack

- [discord.js](https://discord.js.org) v14 with Components V2
- [Prisma](https://prisma.io) with PostgreSQL (Supabase)
- [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas) for image generation
- [Groq](https://groq.com) (llama-3.1-8b-instant) for AI bios
- [Last.fm API](https://www.last.fm/api) for music data
- [Deezer API](https://developers.deezer.com) for artist artwork
- [iTunes Search API](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI) for album/track artwork
- [Supabase Storage](https://supabase.com/storage) for chart, wrapped and listening clock image caching
- [React](https://react.dev), [Vite](https://vite.dev) and TypeScript for the website in `web/` (`npm run web:dev` to work on it, `npm run web:build` to ship it)
