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
    "version": "v1.5.0",
    "date": "december 19, 2026",
    "latest": true,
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
