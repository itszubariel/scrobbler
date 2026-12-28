export type Part = string | { code: string } | { strong: string } | { href: string; text: string } | { dim: Part[] };

export interface ChangeGroup {
  label: string;
  items: Part[][];
}

export interface Release {
  version: string;
  date: string;
  latest?: boolean;
  groups: ChangeGroup[];
}

export const releases: Release[] = [
  {
    "version": "v1.6.0",
    "date": "december 28, 2026",
    "latest": true,
    "groups": [
      {
        "label": "new commands",
        "items": [
          [
            {
              "code": "/onthisday"
            },
            " shows what you were listening to on today's date in each past year, with scrobble counts and your top artist and track for every year"
          ],
          [
            {
              "code": "/obsession"
            },
            " finds the artists you're playing far more than usual this week, compared with the 23 days before, drawn as a bar chart of this week against a usual week"
          ],
          [
            {
              "code": "/clock"
            },
            " draws a heatmap of the hours and weekdays you listen the most, with an optional UTC offset for your timezone, and tells you whether you're a night owl or an early bird"
          ],
          [
            {
              "code": "/roast"
            },
            " gives you a friendly roast of your music taste, and a different one every day"
          ],
          [
            {
              "code": "/guess"
            },
            " is a 5 round game where you name the artist behind tracks from your own library"
          ]
        ]
      },
      {
        "label": "speed and caching",
        "items": [
          [
            "Added a shared request layer to the bot with timeouts, automatic retries, a limit on simultaneous Last.fm requests and merging of identical requests, so one slow response no longer holds up a command"
          ],
          [
            "Short lived caching for Last.fm, Deezer and iTunes lookups, tuned per kind of data: scrobble counts stay within 30 seconds, top lists within a minute, and artist tags and similar artists are kept for days. Now playing and recent tracks are never cached"
          ],
          [
            "Added an in-memory layer in front of the database cache and a 30 second cache for user lookups, and expired cache rows are now cleaned up every hour"
          ],
          [
            "Chart images are downloaded in parallel and cached while drawing, and ",
            {
              "code": "/np"
            },
            " now fetches the track, artist and album details at the same time"
          ],
          [
            "Server charts and artist charts use a smaller artist picture that matches the size they're drawn at"
          ],
          [
            "Optional hourly cleanup of old files in Supabase storage, controlled by ",
            {
              "code": "STORAGE_RETENTION_DAYS"
            },
            ". It leaves files that were re-uploaded recently alone"
          ],
          [
            "The website now caches its built files for a year and always checks the page itself for updates"
          ]
        ]
      },
      {
        "label": "web app",
        "items": [
          [
            "The dashboard is now scrobbler web: the bot in your browser, cut down to five pages (home, charts, insights, discover and wrapped) with tabs inside each one"
          ],
          [
            "Covers ",
            {
              "code": "/np"
            },
            ", ",
            {
              "code": "/profile"
            },
            ", ",
            {
              "code": "/recent"
            },
            ", ",
            {
              "code": "/loved"
            },
            ", ",
            {
              "code": "/onthisday"
            },
            ", ",
            {
              "code": "/obsession"
            },
            ", ",
            {
              "code": "/chart"
            },
            ", ",
            {
              "code": "/timeline"
            },
            ", ",
            {
              "code": "/taste"
            },
            ", ",
            {
              "code": "/clock"
            },
            ", ",
            {
              "code": "/personality"
            },
            ", ",
            {
              "code": "/compat"
            },
            ", ",
            {
              "code": "/era"
            },
            ", ",
            {
              "code": "/milestone"
            },
            ", ",
            {
              "code": "/streak"
            },
            ", ",
            {
              "code": "/bingo"
            },
            ", ",
            {
              "code": "/roast"
            },
            ", ",
            {
              "code": "/rec"
            },
            ", ",
            {
              "code": "/discovery"
            },
            ", ",
            {
              "code": "/guess"
            },
            " and ",
            {
              "code": "/wrapped"
            },
            ". Only the commands that depend on Discord, like ",
            {
              "code": "/link"
            },
            " and the server commands, stay in the bot"
          ],
          [
            "New tabs for loved tracks, on this day, obsession, a timeline of your listening, a listening clock in your own timezone, era, milestones, bingo you can download as an image, a roast and a guessing game"
          ],
          [
            "Wrapped is now a story that fills the whole page, with 9 animated slides in the scrobbler colours (your totals, top artist, top artists, top song, top songs, genres, how underground you are and a summary card), automatic playback, pause and hold-to-pause, tap or arrow keys to move, fullscreen, and your scrobbles counted for the exact period you pick"
          ],
          [
            "Old links to recent, taste and streaks keep working and open the new tabs"
          ],
          [
            "New look that matches the website, with a floating top navigation bar, a command palette (",
            {
              "code": "Ctrl+K"
            },
            "), keyboard shortcuts (",
            {
              "code": "1"
            },
            " to ",
            {
              "code": "5"
            },
            " for the pages) and a mobile tab bar"
          ],
          [
            "Sections and images load as soon as the data arrives, and the rest fills in afterwards. Old data is shown instantly and refreshed in the background"
          ],
          [
            "Returning visitors skip the login check and go straight to their page"
          ],
          [
            "Last.fm requests now go through a cached proxy, so the API key is no longer in the code sent to the browser"
          ],
          [
            "Each tab loads on demand, which makes the first load about 20% smaller"
          ],
          [
            "Recent tracks refresh every 30 seconds while the tab is open"
          ],
          [
            "Added a 404 page for unknown addresses and replaced the dotted background with a plain one"
          ]
        ]
      },
      {
        "label": "infrastructure",
        "items": [
          [
            "Turned on row level security for all database tables and added a missing index on server members"
          ],
          [
            "Bumped the package version to 1.6.0"
          ]
        ]
      }
    ]
  },
  {
    "version": "v1.5.0",
    "date": "december 19, 2026",
    "groups": [
      {
        "label": "website redesign",
        "items": [
          [
            "Brand new look for the whole website, with the same soft white, soft black and purple, now with a Fraunces and Bricolage Grotesque type pairing, flat colors and hard offset shadows"
          ],
          [
            "New home page with a curtain intro, a headline whose letters stretch as your cursor gets close, and floating record sleeves you can click to scrobble"
          ],
          [
            "Live Discord demo that plays through 8 commands on its own (",
            {
              "code": "/np"
            },
            ", ",
            {
              "code": "/chart"
            },
            ", ",
            {
              "code": "/taste"
            },
            ", ",
            {
              "code": "/wk"
            },
            ", ",
            {
              "code": "/wrapped"
            },
            ", ",
            {
              "code": "/compat"
            },
            ", ",
            {
              "code": "/timeline"
            },
            " and ",
            {
              "code": "/streak"
            },
            "), and you can click any command to replay it"
          ],
          [
            "Animated stats band with an odometer and scrambling text, a searchable and click-to-copy command reference, a community chat that plays out its testimonials, and a mini player at the bottom of the page"
          ],
          [
            "Added doll and aera to the community testimonials and to the live scrobble toasts in the hero"
          ],
          [
            "Redesigned About, Changelog, Legal, Status, 404 and Invite pages in the same style. Changelog has a version timeline and jump buttons, Legal has a sticky table of contents that follows your scroll, and Status has animated 60 day bars with hover details"
          ],
          [
            "The curtain intro now plays on whichever page you land on first, with no white flash on refresh"
          ],
          [
            "Nav shows the home page sections (home, commands, reference, community, faq) on the home page and the other pages (home, about, changelog, status, legal) everywhere else. Section links scroll smoothly and keep the address bar clean"
          ],
          [
            "Winter themed logo across the website"
          ],
          [
            "Respects reduced motion settings, works on phones, and supports light and dark mode"
          ]
        ]
      },
      {
        "label": "infrastructure",
        "items": [
          [
            "Rebuilt the website as a React and TypeScript app (Vite) in ",
            {
              "code": "web/"
            },
            ", replacing the old static HTML pages"
          ],
          [
            "The Express server now serves the built site with clean URLs and redirects from the old domains"
          ],
          [
            "Moved from ",
            {
              "code": "scrobbler.is-a.bot"
            },
            " to ",
            {
              "code": "scrobbler.top"
            },
            ", with redirects from the old domain and the old Netlify address. Bot stats now come from ",
            {
              "code": "api.scrobbler.top"
            }
          ],
          [
            "Added ",
            {
              "code": "web:dev"
            },
            ", ",
            {
              "code": "web:build"
            },
            " and ",
            {
              "code": "web:preview"
            },
            " scripts, and the build now runs as part of the Heroku and Netlify deploys"
          ],
          [
            "Bumped the package version to 1.5.0"
          ]
        ]
      }
    ]
  },
  {
    "version": "v1.4.3",
    "date": "august 18, 2026",
    "groups": [
      {
        "label": "fixes & improvements",
        "items": [
          [
            "Fixed ",
            {
              "code": "/wrapped"
            },
            " cover card always showing all-time scrobble count regardless of selected time period. The cover card now displays period-specific scrobble totals (e.g. last 7 days, last month) instead of always using the all-time count from ",
            {
              "code": "user.getinfo"
            },
            "."
          ]
        ]
      }
    ]
  },
  {
    "version": "v1.4.2",
    "date": "july 28, 2026",
    "groups": [
      {
        "label": "fixes & improvements",
        "items": [
          [
            "Fixed stale image issues in Discord by implementing cache busting for all canvas-generated images uploaded to Supabase Storage. All images now use a unique, timestamp-based filename."
          ]
        ]
      }
    ]
  },
  {
    "version": "v1.4.1",
    "date": "july 17, 2026",
    "groups": [
      {
        "label": "new commands",
        "items": [
          [
            {
              "code": "/loved"
            },
            " ",
            {
              "dim": [
                "— view your paginated list of loved tracks from last.fm, complete with cached pages and discord native timestamps"
              ]
            }
          ]
        ]
      }
    ]
  },
  {
    "version": "v1.4.0",
    "date": "july 6, 2026",
    "groups": [
      {
        "label": "new commands",
        "items": [
          [
            {
              "code": "/era"
            },
            " ",
            {
              "dim": [
                "— your current music era based on dominant genre, with top 3 artists and most played track for the period. supports all time periods, defaults to last month"
              ]
            }
          ],
          [
            {
              "code": "/milestone"
            },
            " ",
            {
              "dim": [
                "— canvas progress card showing how close you are to the next milestone across scrobbles, artists, albums, and tracks"
              ]
            }
          ],
          [
            {
              "code": "/overlap"
            },
            " ",
            {
              "dim": [
                "— find music shared across you and up to 9 other users — shows artists, tracks, albums, and genres every single person has in common"
              ]
            }
          ],
          [
            {
              "code": "/bingo"
            },
            " ",
            {
              "dim": [
                "— 3×3 music taste bingo card with 9 challenges checked against your real listening history. each cell shows your actual stat so you can see how close you are"
              ]
            }
          ]
        ]
      }
    ]
  },
  {
    "version": "v1.3.1",
    "date": "july 6, 2026",
    "groups": [
      {
        "label": "new commands",
        "items": [
          [
            {
              "code": "/timeline artists"
            },
            " ",
            {
              "dim": [
                "— line chart of unique artists discovered per month"
              ]
            }
          ],
          [
            {
              "code": "/timeline albums"
            },
            " ",
            {
              "dim": [
                "— line chart of unique albums listened to per month"
              ]
            }
          ],
          [
            {
              "code": "/timeline tracks"
            },
            " ",
            {
              "dim": [
                "— line chart of total scrobbles per month"
              ]
            }
          ],
          [
            {
              "code": "/timeline genres"
            },
            " ",
            {
              "dim": [
                "— multi-line chart showing your top 3 genre trends over time"
              ]
            }
          ],
          [
            {
              "code": "/timeline server"
            },
            " ",
            {
              "dim": [
                "— server-wide combined scrobble trend per month"
              ]
            }
          ]
        ]
      },
      {
        "label": "improvements",
        "items": [
          [
            {
              "dim": [
                "all timeline commands support a ",
                {
                  "code": "months"
                },
                " option (3, 6, or 12 months) and an optional ",
                {
                  "code": "user"
                },
                " parameter"
              ]
            }
          ],
          [
            {
              "dim": [
                "timeline images cached for 60 minutes via supabase storage (",
                {
                  "code": "timeline-cache"
                },
                " bucket)"
              ]
            }
          ]
        ]
      },
      {
        "label": "internal",
        "items": [
          [
            {
              "dim": [
                "built custom line chart canvas renderer with smooth bezier curves, area fill, grid lines, and multi-series legend support"
              ]
            }
          ]
        ]
      }
    ]
  },
  {
    "version": "v1.3.0",
    "date": "may 6, 2026",
    "groups": [
      {
        "label": "new commands",
        "items": [
          [
            {
              "code": "/rec artists"
            },
            " ",
            {
              "dim": [
                "— get personalized artist recommendations based on your listening history"
              ]
            }
          ],
          [
            {
              "code": "/rec tracks"
            },
            " ",
            {
              "dim": [
                "— get personalized track recommendations based on your listening history"
              ]
            }
          ],
          [
            {
              "code": "/rec albums"
            },
            " ",
            {
              "dim": [
                "— get personalized album recommendations based on your listening history"
              ]
            }
          ]
        ]
      },
      {
        "label": "improvements",
        "items": [
          [
            {
              "dim": [
                "All recommendation commands use Groq AI (llama-3.1-8b-instant) with JSON mode for reliable, contextual descriptions"
              ]
            }
          ],
          [
            {
              "dim": [
                "Recommendations are cached for 6 hours per user per time period"
              ]
            }
          ],
          [
            {
              "dim": [
                "Each recommendation includes a personalized reason referencing your actual top artists/tracks"
              ]
            }
          ],
          [
            {
              "dim": [
                "Recommendations support all time periods: last 7 days, last month, 3 months, 6 months, last year, and all time"
              ]
            }
          ],
          [
            {
              "dim": [
                "Recommendations can be generated for other users by using the optional ",
                {
                  "code": "user"
                },
                " parameter"
              ]
            }
          ]
        ]
      },
      {
        "label": "internal",
        "items": [
          [
            {
              "dim": [
                "Implemented generic caching system with ",
                {
                  "code": "Cache"
                },
                " model replacing all specific cache tables"
              ]
            }
          ],
          [
            {
              "dim": [
                "Removed deprecated cache models: ",
                {
                  "code": "WrappedCache"
                },
                ", ",
                {
                  "code": "RecentCache"
                },
                ", ",
                {
                  "code": "TasteUserCache"
                },
                ", ",
                {
                  "code": "TasteServerCache"
                },
                ", ",
                {
                  "code": "StatsScrobblesCache"
                },
                ", ",
                {
                  "code": "StatsArtistsCache"
                },
                ", ",
                {
                  "code": "StatsAlbumsCache"
                },
                ", ",
                {
                  "code": "StatsGenresCache"
                },
                ", ",
                {
                  "code": "WkCache"
                }
              ]
            }
          ],
          [
            {
              "dim": [
                "All commands now use unified ",
                {
                  "code": "getCache()"
                },
                " and ",
                {
                  "code": "setCache()"
                },
                " utilities from ",
                {
                  "code": "cache.ts"
                }
              ]
            }
          ],
          [
            {
              "dim": [
                "Supabase Storage buckets continue to store images, Cache table stores URLs and metadata as JSON"
              ]
            }
          ],
          [
            {
              "dim": [
                "Added cache invalidation on ",
                {
                  "code": "/link"
                },
                " and ",
                {
                  "code": "/unlink"
                },
                " to clear stale user data"
              ]
            }
          ]
        ]
      }
    ]
  },
  {
    "version": "v1.2.1",
    "date": "may 5, 2026",
    "groups": [
      {
        "label": "improvements",
        "items": [
          [
            {
              "dim": [
                "Status page degraded threshold changed from \"any service degraded\" to \"majority of services degraded\", minor issues no longer mark the entire status page as degraded"
              ]
            }
          ],
          [
            {
              "dim": [
                "Database health check timeout increased from 1.2s to 2.0s to better reflect acceptable response times and reduce false degraded states"
              ]
            }
          ]
        ]
      },
      {
        "label": "internal",
        "items": [
          [
            {
              "dim": [
                "Codebase-wide formatting pass across 65 files (no logic changes)"
              ]
            }
          ]
        ]
      }
    ]
  },
  {
    "version": "v1.2.0",
    "date": "april 25, 2026",
    "groups": [
      {
        "label": "fixes & improvements",
        "items": [
          [
            {
              "dim": [
                {
                  "code": "/stats"
                },
                ", ",
                {
                  "code": "/wk"
                },
                ", ",
                {
                  "code": "/taste"
                },
                ", and ",
                {
                  "code": "/recent"
                },
                " now cache all pages upfront on first run — page navigation is instant with no API calls on button clicks"
              ]
            }
          ],
          [
            {
              "dim": [
                "Canvas images are pre-rendered and stored in Supabase Storage (",
                {
                  "code": "stats-cache"
                },
                ", ",
                {
                  "code": "wk-cache"
                },
                ", ",
                {
                  "code": "taste-cache"
                },
                " buckets) — same approach as ",
                {
                  "code": "/wrapped"
                }
              ]
            }
          ],
          [
            {
              "dim": [
                {
                  "code": "/stats artists"
                },
                ", ",
                {
                  "code": "/stats albums"
                },
                ", ",
                {
                  "code": "/stats genres"
                },
                " now show all linked members with full pagination (was incorrectly capped at top 10)"
              ]
            }
          ],
          [
            {
              "dim": [
                {
                  "code": "/stats"
                },
                " and ",
                {
                  "code": "/wk"
                },
                " commands no longer require a minimum of 2 linked members — works with any number"
              ]
            }
          ],
          [
            {
              "dim": [
                {
                  "code": "/taste server"
                },
                " footer now shows member count (e.g. ",
                {
                  "code": "Page 1 of 5 • 12 members • All time"
                },
                ")"
              ]
            }
          ],
          [
            {
              "dim": [
                "Page footer shows ",
                {
                  "code": "Page 1"
                },
                " instead of ",
                {
                  "code": "Page 1 of 1"
                },
                " when there's only a single page"
              ]
            }
          ],
          [
            {
              "dim": [
                "All command references in bot messages now use proper Discord command mentions instead of plain text (e.g. ",
                {
                  "code": "/link"
                },
                ")"
              ]
            }
          ],
          [
            {
              "dim": [
                "Added ",
                {
                  "code": "RecentCache"
                },
                ", ",
                {
                  "code": "TasteUserCache"
                },
                ", ",
                {
                  "code": "TasteServerCache"
                },
                ", ",
                {
                  "code": "StatsScrobblesCache"
                },
                ", ",
                {
                  "code": "StatsArtistsCache"
                },
                ", ",
                {
                  "code": "StatsAlbumsCache"
                },
                ", ",
                {
                  "code": "StatsGenresCache"
                },
                ", and ",
                {
                  "code": "WkCache"
                },
                " Prisma models"
              ]
            }
          ]
        ]
      }
    ]
  },
  {
    "version": "v1.1.0",
    "date": "april 18, 2026",
    "groups": [
      {
        "label": "new commands",
        "items": [
          [
            {
              "code": "/info artist"
            },
            " ",
            {
              "dim": [
                "— artist info with bio, listeners, tags, similar artists, and personal playcount"
              ]
            }
          ],
          [
            {
              "code": "/info album"
            },
            " ",
            {
              "dim": [
                "— album info with track list, duration, release year, and personal playcount"
              ]
            }
          ],
          [
            {
              "code": "/info track"
            },
            " ",
            {
              "dim": [
                "— track info with duration, tags, wiki, loved status, and personal playcount"
              ]
            }
          ],
          [
            {
              "code": "/info genre"
            },
            " ",
            {
              "dim": [
                "— genre info with reach, taggings, wiki, and top artists"
              ]
            }
          ],
          [
            {
              "code": "/taste user"
            },
            " ",
            {
              "dim": [
                "— user's top 50 genres (refactored from /taste)"
              ]
            }
          ],
          [
            {
              "code": "/taste server"
            },
            " ",
            {
              "dim": [
                "— server's aggregated top 50 genres"
              ]
            }
          ],
          [
            {
              "code": "/discovery"
            },
            " ",
            {
              "dim": [
                "— underground vs mainstream score based on top 100 artists"
              ]
            }
          ],
          [
            {
              "code": "/personality"
            },
            " ",
            {
              "dim": [
                "— music personality type with 5 dimension bars (loyalty, diversity, mainstream, intensity, nostalgia)"
              ]
            }
          ],
          [
            {
              "code": "/streak"
            },
            " ",
            {
              "dim": [
                "— top listening streaks over the last 90 days across artists, tracks, and albums"
              ]
            }
          ],
          [
            {
              "code": "/wrapped"
            },
            " ",
            {
              "dim": [
                "— personalized scrobbler wrapped with 5 navigable canvas cards, cached via Supabase Storage"
              ]
            }
          ]
        ]
      },
      {
        "label": "improvements",
        "items": [
          [
            {
              "dim": [
                "Autocomplete for ",
                {
                  "code": "/wk"
                },
                " and ",
                {
                  "code": "/info"
                },
                " now searches Last.fm globally when typing, shows personal top 20 when empty"
              ]
            }
          ],
          [
            {
              "dim": [
                "Image fetching switched to iTunes API for tracks/albums (better K-pop coverage), Deezer for artists with exact name matching"
              ]
            }
          ],
          [
            {
              "dim": [
                {
                  "code": "/stats"
                },
                " genre/artist/album leaderboards fixed to include all linked members (was incorrectly slicing to 10)"
              ]
            }
          ],
          [
            {
              "dim": [
                {
                  "code": "/chart server tracks"
                },
                " now keys by ",
                {
                  "code": "track|||artist"
                },
                " to prevent wrong covers for same-named tracks by different artists"
              ]
            }
          ],
          [
            {
              "dim": [
                "All chart commands use consistent image sources: Deezer ",
                {
                  "code": "picture_xl"
                },
                " for artists, iTunes for albums/tracks with Last.fm fallback"
              ]
            }
          ]
        ]
      },
      {
        "label": "infrastructure",
        "items": [
          [
            {
              "dim": [
                "Added ",
                {
                  "code": "WrappedCache"
                },
                " Prisma model for Supabase Storage URL caching"
              ]
            }
          ],
          [
            {
              "dim": [
                "Added ",
                {
                  "code": "SUPABASE_URL"
                },
                " and ",
                {
                  "code": "SUPABASE_SERVICE_KEY"
                },
                " environment variables"
              ]
            }
          ]
        ]
      }
    ]
  },
  {
    "version": "v1.0.0",
    "date": "april 16, 2026",
    "groups": [
      {
        "label": "initial release",
        "items": [
          [
            {
              "code": "/link"
            },
            " ",
            {
              "dim": [
                "— Last.fm OAuth flow with background polling (no redirect needed)"
              ]
            }
          ],
          [
            {
              "code": "/unlink"
            },
            " ",
            {
              "dim": [
                "— disconnect Last.fm account"
              ]
            }
          ],
          [
            {
              "code": "/profile"
            },
            " ",
            {
              "dim": [
                "— music profile with AI-generated bio via Groq"
              ]
            }
          ],
          [
            {
              "code": "/np"
            },
            " ",
            {
              "dim": [
                "— now playing with dynamic layout, genre tags, release year, play count"
              ]
            }
          ],
          [
            {
              "code": "/recent"
            },
            " ",
            {
              "dim": [
                "— paginated recent tracks with hyperlinked song names"
              ]
            }
          ],
          [
            {
              "code": "/taste"
            },
            " ",
            {
              "dim": [
                "— genre breakdown bar chart (up to 50 genres, paginated)"
              ]
            }
          ],
          [
            {
              "code": "/compat"
            },
            " ",
            {
              "dim": [
                "— music compatibility score across artists, tracks, albums, and genres with canvas bar chart"
              ]
            }
          ],
          [
            {
              "code": "/chart artists"
            },
            " ",
            {
              "dim": [
                "— top artists grid chart (3×3 / 4×4 / 5×5) via Deezer images"
              ]
            }
          ],
          [
            {
              "code": "/chart albums"
            },
            " ",
            {
              "dim": [
                "— top albums grid chart using Last.fm album art"
              ]
            }
          ],
          [
            {
              "code": "/chart tracks"
            },
            " ",
            {
              "dim": [
                "— top tracks grid chart via Deezer"
              ]
            }
          ],
          [
            {
              "code": "/chart server"
            },
            " ",
            {
              "dim": [
                "— server-wide aggregated chart for artists, albums, or tracks"
              ]
            }
          ],
          [
            {
              "code": "/stats scrobbles"
            },
            " ",
            {
              "dim": [
                "— server scrobble leaderboard with canvas image and pagination"
              ]
            }
          ],
          [
            {
              "code": "/stats artists"
            },
            " ",
            {
              "dim": [
                "— unique artist count leaderboard"
              ]
            }
          ],
          [
            {
              "code": "/stats albums"
            },
            " ",
            {
              "dim": [
                "— unique album count leaderboard"
              ]
            }
          ],
          [
            {
              "code": "/stats genres"
            },
            " ",
            {
              "dim": [
                "— unique genre diversity leaderboard"
              ]
            }
          ],
          [
            {
              "code": "/help"
            },
            " ",
            {
              "dim": [
                "— interactive help with select menus per section"
              ]
            }
          ]
        ]
      },
      {
        "label": "infrastructure",
        "items": [
          [
            {
              "dim": [
                "PostgreSQL via Prisma with ",
                {
                  "code": "User"
                },
                ", ",
                {
                  "code": "Server"
                },
                ", ",
                {
                  "code": "ServerMember"
                },
                ", ",
                {
                  "code": "Play"
                },
                ", and ",
                {
                  "code": "PendingLink"
                },
                " models"
              ]
            }
          ],
          [
            {
              "dim": [
                "Components V2 embeds throughout"
              ]
            }
          ],
          [
            {
              "dim": [
                "Canvas-generated images for stats, taste, compat, and chart commands"
              ]
            }
          ],
          [
            {
              "dim": [
                "Custom emoji support via ",
                {
                  "code": "E"
                },
                " object"
              ]
            }
          ],
          [
            {
              "dim": [
                "Guild commands in development, global commands in production"
              ]
            }
          ]
        ]
      }
    ]
  }
];
