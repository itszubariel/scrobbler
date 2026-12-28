# Changelog

All notable changes to scrobbler are documented here.

## [1.6.0] : 2026-12-28

### New Commands

- `/onthisday` shows what you were listening to on today's date in each past year, with scrobble counts and your top artist and track for every year
- `/obsession` finds the artists you're playing far more than usual this week, compared with the 23 days before, drawn as a bar chart of this week against a usual week
- `/clock` draws a heatmap of the hours and weekdays you listen the most, with an optional UTC offset for your timezone, and tells you whether you're a night owl or an early bird
- `/roast` gives you a friendly roast of your music taste, and a different one every day
- `/guess` is a 5 round game where you name the artist behind tracks from your own library

### Speed and Caching

- Added a shared request layer to the bot with timeouts, automatic retries, a limit on simultaneous Last.fm requests and merging of identical requests, so one slow response no longer holds up a command
- Short lived caching for Last.fm, Deezer and iTunes lookups, tuned per kind of data: scrobble counts stay within 30 seconds, top lists within a minute, and artist tags and similar artists are kept for days. Now playing and recent tracks are never cached
- Added an in-memory layer in front of the database cache and a 30 second cache for user lookups, and expired cache rows are now cleaned up every hour
- Chart images are downloaded in parallel and cached while drawing, and `/np` now fetches the track, artist and album details at the same time
- Server charts and artist charts use a smaller artist picture that matches the size they're drawn at
- Optional hourly cleanup of old files in Supabase storage, controlled by `STORAGE_RETENTION_DAYS`. It leaves files that were re-uploaded recently alone
- The website now caches its built files for a year and always checks the page itself for updates

### Web App

- The dashboard is now scrobbler web: the bot in your browser, cut down to five pages (home, charts, insights, discover and wrapped) with tabs inside each one
- Covers `/np`, `/profile`, `/recent`, `/loved`, `/onthisday`, `/obsession`, `/chart`, `/timeline`, `/taste`, `/clock`, `/personality`, `/compat`, `/era`, `/milestone`, `/streak`, `/bingo`, `/roast`, `/rec`, `/discovery`, `/guess` and `/wrapped`. Only the commands that depend on Discord, like `/link` and the server commands, stay in the bot
- New tabs for loved tracks, on this day, obsession, a timeline of your listening, a listening clock in your own timezone, era, milestones, bingo you can download as an image, a roast and a guessing game
- Wrapped is now a story that fills the whole page, with 9 animated slides in the scrobbler colours (your totals, top artist, top artists, top song, top songs, genres, how underground you are and a summary card), automatic playback, pause and hold-to-pause, tap or arrow keys to move, fullscreen, and your scrobbles counted for the exact period you pick
- Old links to recent, taste and streaks keep working and open the new tabs
- New look that matches the website, with a floating top navigation bar, a command palette (`Ctrl+K`), keyboard shortcuts (`1` to `5` for the pages) and a mobile tab bar
- Sections and images load as soon as the data arrives, and the rest fills in afterwards. Old data is shown instantly and refreshed in the background
- Returning visitors skip the login check and go straight to their page
- Last.fm requests now go through a cached proxy, so the API key is no longer in the code sent to the browser
- Each tab loads on demand, which makes the first load about 20% smaller
- Recent tracks refresh every 30 seconds while the tab is open
- Added a 404 page for unknown addresses and replaced the dotted background with a plain one

### Infrastructure

- Turned on row level security for all database tables and added a missing index on server members
- Bumped the package version to 1.6.0

---

## [1.5.0] : 2026-12-19

### Website Redesign

- Brand new look for the whole website, with the same soft white, soft black and purple, now with a Fraunces and Bricolage Grotesque type pairing, flat colors and hard offset shadows
- New home page with a curtain intro, a headline whose letters stretch as your cursor gets close, and floating record sleeves you can click to scrobble
- Live Discord demo that plays through 8 commands on its own (`/np`, `/chart`, `/taste`, `/wk`, `/wrapped`, `/compat`, `/timeline` and `/streak`), and you can click any command to replay it
- Animated stats band with an odometer and scrambling text, a searchable and click-to-copy command reference, a community chat that plays out its testimonials, and a mini player at the bottom of the page
- Added doll and aera to the community testimonials and to the live scrobble toasts in the hero
- Redesigned About, Changelog, Legal, Status, 404 and Invite pages in the same style. Changelog has a version timeline and jump buttons, Legal has a sticky table of contents that follows your scroll, and Status has animated 60 day bars with hover details
- The curtain intro now plays on whichever page you land on first, with no white flash on refresh
- Nav shows the home page sections (home, commands, reference, community, faq) on the home page and the other pages (home, about, changelog, status, legal) everywhere else. Section links scroll smoothly and keep the address bar clean
- Winter themed logo across the website
- Respects reduced motion settings, works on phones, and supports light and dark mode

### Infrastructure

- Rebuilt the website as a React and TypeScript app (Vite) in `web/`, replacing the old static HTML pages
- The Express server now serves the built site with clean URLs and redirects from the old domains
- Moved from `scrobbler.is-a.bot` to `scrobbler.top`, with redirects from the old domain and the old Netlify address. Bot stats now come from `api.scrobbler.top`
- Added `web:dev`, `web:build` and `web:preview` scripts, and the build now runs as part of the Heroku and Netlify deploys
- Bumped the package version to 1.5.0

---

## [1.4.3] : 2026-08-18

### Fixes & Improvements

- Fixed `/wrapped` cover card always showing all-time scrobble count regardless of selected time period. The cover card now displays period-specific scrobble totals (e.g. last 7 days, last month) instead of always using the all-time count from `user.getinfo`.

---

## [1.4.2] : 2026-07-28

### Fixes & Improvements

- Fixed stale image issues in Discord by implementing cache busting for all canvas-generated images uploaded to Supabase Storage. All images now use a unique, timestamp-based filename.

---

## [1.4.1] : 2026-07-17

### New Commands

- `/loved` : View your paginated list of loved tracks from Last.fm, complete with cached pages and Discord native timestamps

---

## [1.4.0] : 2026-07-06

### New Commands

- `/era` : Your current music era based on dominant genre, with top 3 artists and most played track for the period. Supports all time periods, defaults to last month
- `/milestone` : Canvas progress card showing how close you are to the next milestone across scrobbles, artists, albums, and tracks
- `/overlap` : Find music shared across you and up to 9 other users, shows artists, tracks, albums, and genres every single person has in common
- `/bingo` : 3x3 music taste bingo card with 9 challenges checked against your real listening history. Each cell shows your actual stat so you can see how close you are

---

## [1.3.1] : 2026-07-06

### New Commands

- `/timeline artists` : Line chart of unique artists discovered per month
- `/timeline albums` : Line chart of unique albums listened to per month
- `/timeline tracks` : Line chart of total scrobbles per month
- `/timeline genres` : Multi-line chart showing your top 3 genre trends over time
- `/timeline server` : Server-wide combined scrobble trend per month

### Improvements

- All timeline commands support a `months` option (3, 6, or 12 months) and an optional `user` parameter
- Timeline images cached for 60 minutes via Supabase Storage (`timeline-cache` bucket)

### Internal

- Built custom line chart canvas renderer with smooth bezier curves, area fill, grid lines, and multi-series legend support

---

## [1.3.0] : 2026-05-06

### New Commands

- `/rec artists` : Get personalized artist recommendations based on your listening history
- `/rec tracks` : Get personalized track recommendations based on your listening history
- `/rec albums` : Get personalized album recommendations based on your listening history

### Improvements

- All recommendation commands use Groq AI (llama-3.1-8b-instant) with JSON mode for reliable, contextual descriptions
- Recommendations are cached for 6 hours per user per time period
- Each recommendation includes a personalized reason referencing your actual top artists/tracks
- Recommendations support all time periods: last 7 days, last month, 3 months, 6 months, last year, and all time
- Recommendations can be generated for other users by using the optional `user` parameter

### Internal

- Implemented generic caching system with `Cache` model replacing all specific cache tables
- Removed deprecated cache models: `WrappedCache`, `RecentCache`, `TasteUserCache`, `TasteServerCache`, `StatsScrobblesCache`, `StatsArtistsCache`, `StatsAlbumsCache`, `StatsGenresCache`, `WkCache`
- All commands now use unified `getCache()` and `setCache()` utilities from `cache.ts`
- Supabase Storage buckets continue to store images, Cache table stores URLs and metadata as JSON
- Added cache invalidation on `/link` and `/unlink` to clear stale user data

---

## [1.2.1] : 2026-05-05

### Improvements

- Status page degraded threshold changed from "any service degraded" to
  "majority of services degraded", minor issues no longer mark the
  entire status page as degraded
- Database health check timeout increased from 1.2s to 2.0s to better
  reflect acceptable response times and reduce false degraded states

### Internal

- Codebase-wide formatting pass across 65 files (no logic changes)

---

## [1.2.0] : 2026-04-25

### Fixes & Improvements

- `/stats`, `/wk`, `/taste`, and `/recent` now cache all pages upfront on first run, page navigation is instant with no API calls on button clicks
- Canvas images are pre-rendered and stored in Supabase Storage (`stats-cache`, `wk-cache`, `taste-cache` buckets), same approach as `/wrapped`
- `/stats artists`, `/stats albums`, `/stats genres` now show all linked members with full pagination (was incorrectly capped at top 10)
- `/stats` and `/wk` commands no longer require a minimum of 2 linked members, works with any number
- `/taste server` footer now shows member count (e.g. `Page 1 of 5 • 12 members • All time`)
- Page footer shows `Page 1` instead of `Page 1 of 1` when there's only a single page
- All command references in bot messages now use proper Discord command mentions instead of plain text (e.g. `/link`)
- Added `RecentCache`, `TasteUserCache`, `TasteServerCache`, `StatsScrobblesCache`, `StatsArtistsCache`, `StatsAlbumsCache`, `StatsGenresCache`, and `WkCache` Prisma models

---

## [1.1.0] : 2026-04-18

### New Commands

- `/info artist` : Artist info with bio, listeners, tags, similar artists, and personal playcount
- `/info album` : Album info with track list, duration, release year, and personal playcount
- `/info track` : Track info with duration, tags, wiki, loved status, and personal playcount
- `/info genre` : Genre info with reach, taggings, wiki, and top artists
- `/taste user` : User's top 50 genres (refactored from `/taste`)
- `/taste server` : Server's aggregated top 50 genres
- `/discovery` : Underground vs mainstream score based on top 100 artists
- `/personality` : Music personality type with 5 dimension bars (loyalty, diversity, mainstream, intensity, nostalgia)
- `/streak` : Top listening streaks over the last 90 days across artists, tracks, and albums
- `/wrapped` : Personalized Scrobbler Wrapped with 5 navigable canvas cards, cached via Supabase Storage

### Improvements

- Autocomplete for `/wk` and `/info` now searches Last.fm globally when typing, shows personal top 20 when empty
- Image fetching switched to iTunes API for tracks/albums (better K-pop coverage), Deezer for artists with exact name matching
- `/stats` genre/artist/album leaderboards fixed to include all linked members (was incorrectly slicing to 10)
- `/chart server tracks` now keys by `track|||artist` to prevent wrong covers for same-named tracks by different artists
- All chart commands use consistent image sources: Deezer `picture_xl` for artists, iTunes for albums/tracks with Last.fm fallback

### Infrastructure

- Added `WrappedCache` Prisma model for Supabase Storage URL caching
- Added `SUPABASE_URL` and `SUPABASE_SERVICE_KEY` environment variables

---

## [1.0.0] : 2026-04-16

### Initial Release

#### Commands

- `/link` : Last.fm OAuth flow with background polling (no redirect needed)
- `/unlink` : Disconnect Last.fm account
- `/profile` : Music profile with AI-generated bio via Groq
- `/np` : Now playing with dynamic layout, genre tags, release year, play count
- `/recent` : Paginated recent tracks with hyperlinked song names
- `/taste` : Genre breakdown bar chart (up to 50 genres, paginated)
- `/compat` : Music compatibility score across artists, tracks, albums, and genres with canvas bar chart
- `/chart artists` : Top artists grid chart (3x3 / 4x4 / 5x5) via Deezer images
- `/chart albums` : Top albums grid chart using Last.fm album art
- `/chart tracks` : Top tracks grid chart via Deezer
- `/chart server` : Server-wide aggregated chart for artists, albums, or tracks
- `/stats scrobbles` : Server scrobble leaderboard with canvas image and pagination
- `/stats artists` : Unique artist count leaderboard
- `/stats albums` : Unique album count leaderboard
- `/stats genres` : Unique genre diversity leaderboard
- `/help` : Interactive help with select menus per section

#### Infrastructure

- PostgreSQL via Prisma with `User`, `Server`, `ServerMember`, `Play`, and `PendingLink` models
- Components V2 embeds throughout
- Canvas-generated images for stats, taste, compat, and chart commands
- Custom emoji support via `E` object
- Guild commands in development, global commands in production
