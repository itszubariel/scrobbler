export interface Command {
  cmd: string;
  usage: string;
  desc: string;
}

export interface CommandGroup {
  group: string;
  items: Command[];
}

export const commandGroups: CommandGroup[] = [
  {
    "group": "Account",
    "items": [
      {
        "cmd": "/link",
        "desc": "Link your Last.fm account to scrobbler. Run this once and all commands will use your listening data.",
        "usage": "/link username:your_lastfm_name"
      },
      {
        "cmd": "/unlink",
        "desc": "Unlink your Last.fm account and permanently remove your data from scrobbler's database.",
        "usage": "/unlink"
      },
      {
        "cmd": "/profile",
        "desc": "View a Last.fm profile summary, total scrobbles, top artists, and how long the account has been active.",
        "usage": "/profile [user]"
      },
      {
        "cmd": "/help",
        "desc": "Show a list of all available scrobbler commands with brief descriptions.",
        "usage": "/help"
      }
    ]
  },
  {
    "group": "Now Playing",
    "items": [
      {
        "cmd": "/np",
        "desc": "Show what you or another user is currently listening to, track, artist, album, listener count, genre tags, and a link to their Last.fm profile.",
        "usage": "/np [user]"
      },
      {
        "cmd": "/recent",
        "desc": "Show your recent scrobble history, the last tracks you've listened to in order.",
        "usage": "/recent [user]"
      },
      {
        "cmd": "/loved",
        "desc": "View a paginated list of your loved tracks from Last.fm.",
        "usage": "/loved [user]"
      }
    ]
  },
  {
    "group": "Charts",
    "items": [
      {
        "cmd": "/chart artists",
        "desc": "Generate a 3×3, 4×4, or 5×5 mosaic image of your top artists for any time period.",
        "usage": "/chart artists [period] [grid]"
      },
      {
        "cmd": "/chart albums",
        "desc": "Generate a mosaic chart of your top albums with cover art and play counts.",
        "usage": "/chart albums [period] [grid]"
      },
      {
        "cmd": "/chart tracks",
        "desc": "Generate a mosaic chart of your top tracks for any time period.",
        "usage": "/chart tracks [period] [grid]"
      },
      {
        "cmd": "/chart server",
        "desc": "Show a combined chart of the most-played artists across your entire server.",
        "usage": "/chart server [period]"
      }
    ]
  },
  {
    "group": "Timelines",
    "items": [
      {
        "cmd": "/timeline artists",
        "desc": "Line chart of unique artists discovered over time.",
        "usage": "/timeline artists [period]"
      },
      {
        "cmd": "/timeline albums",
        "desc": "Line chart of unique albums discovered over time.",
        "usage": "/timeline albums [period]"
      },
      {
        "cmd": "/timeline tracks",
        "desc": "Line chart of total scrobbles over time.",
        "usage": "/timeline tracks [period]"
      },
      {
        "cmd": "/timeline genres",
        "desc": "Line chart of your top genres and trends over time.",
        "usage": "/timeline genres [period]"
      },
      {
        "cmd": "/timeline server",
        "desc": "Server-wide combined scrobble trends and genre growth over time.",
        "usage": "/timeline server [period]"
      }
    ]
  },
  {
    "group": "Info",
    "items": [
      {
        "cmd": "/info artist",
        "desc": "Look up an artist, biography, top tracks, global listener count, and your personal play stats.",
        "usage": "/info artist [name]"
      },
      {
        "cmd": "/info album",
        "desc": "Look up an album, tracklist, release year, and how many times you've played it.",
        "usage": "/info album [name]"
      },
      {
        "cmd": "/info track",
        "desc": "Look up a track, duration, global play count, and whether you've loved it on Last.fm.",
        "usage": "/info track [name]"
      },
      {
        "cmd": "/info genre",
        "desc": "Explore a genre tag, top artists in that genre and how much of your library fits it.",
        "usage": "/info genre [genre]"
      }
    ]
  },
  {
    "group": "Insights",
    "items": [
      {
        "cmd": "/taste user",
        "desc": "See your full genre breakdown as a colour-coded bar chart, paginated across 5 pages of 10 genres each.",
        "usage": "/taste user [period]"
      },
      {
        "cmd": "/taste server",
        "desc": "Compare genre taste across your whole server, see what genres dominate the room.",
        "usage": "/taste server [period]"
      },
      {
        "cmd": "/personality",
        "desc": "Get an AI-generated music personality blurb based on your listening history and top artists.",
        "usage": "/personality [user]"
      },
      {
        "cmd": "/discovery",
        "desc": "Discover new artists you might like based on your listening history, find what you haven't heard yet.",
        "usage": "/discovery [user]"
      },
      {
        "cmd": "/compat",
        "desc": "Check compatibility between two users, a detailed breakdown of shared taste and common artists.",
        "usage": "/compat user1 user2"
      },
      {
        "cmd": "/streak",
        "desc": "Show your current listening streak, how many consecutive days you've scrobbled at least one track.",
        "usage": "/streak [user]"
      },
      {
        "cmd": "/wrapped",
        "desc": "Your personalized music recap with charts, stats, and listening milestones.",
        "usage": "/wrapped [period]"
      },
      {
        "cmd": "/era",
        "desc": "Discover your current music era based on your listening habits and top artists.",
        "usage": "/era [user]"
      },
      {
        "cmd": "/milestone",
        "desc": "Track your listening milestones and progress to the next one.",
        "usage": "/milestone [user]"
      },
      {
        "cmd": "/bingo",
        "desc": "Generate a music taste bingo card from your listening history.",
        "usage": "/bingo [user]"
      },
      {
        "cmd": "/onthisday",
        "desc": "See what you were listening to on today's date in each past year.",
        "usage": "/onthisday [user]"
      },
      {
        "cmd": "/obsession",
        "desc": "Find the artists you're playing far more than usual this week.",
        "usage": "/obsession [user]"
      },
      {
        "cmd": "/clock",
        "desc": "A heatmap of the hours and weekdays you listen the most, plus your listening type.",
        "usage": "/clock [user] [utc_offset]"
      },
      {
        "cmd": "/roast",
        "desc": "A friendly roast of your music taste that changes every day.",
        "usage": "/roast [user]"
      },
      {
        "cmd": "/guess",
        "desc": "A 5 round game where you name the artist behind tracks from your own library.",
        "usage": "/guess"
      }
    ]
  },
  {
    "group": "Server",
    "items": [
      {
        "cmd": "/stats scrobbles",
        "desc": "Server-wide scrobble leaderboard, see who has listened the most overall.",
        "usage": "/stats scrobbles"
      },
      {
        "cmd": "/stats artists",
        "desc": "See which server members have the most unique artists in their listening history.",
        "usage": "/stats artists"
      },
      {
        "cmd": "/stats albums",
        "desc": "Leaderboard of who has the most unique albums across their entire listening history.",
        "usage": "/stats albums"
      },
      {
        "cmd": "/stats genres",
        "desc": "See who in the server has the most diverse genre taste based on their top artists.",
        "usage": "/stats genres"
      },
      {
        "cmd": "/overlap",
        "desc": "Find music shared between you and up to 9 other users.",
        "usage": "/overlap user1 user2..."
      }
    ]
  },
  {
    "group": "Recommendations",
    "items": [
      {
        "cmd": "/rec artists",
        "desc": "Get artist recommendations based on your taste",
        "usage": "/rec artists [period] [user]"
      },
      {
        "cmd": "/rec tracks",
        "desc": "Get track recommendations based on your taste",
        "usage": "/rec tracks [period] [user]"
      },
      {
        "cmd": "/rec albums",
        "desc": "Get album recommendations based on your taste",
        "usage": "/rec albums [period] [user]"
      }
    ]
  },
  {
    "group": "Who Knows",
    "items": [
      {
        "cmd": "/wk artist",
        "desc": "Find the top listeners for any artist in your server, with a ranked leaderboard and combined server play count.",
        "usage": "/wk artist [name]"
      },
      {
        "cmd": "/wk album",
        "desc": "Find who in your server has listened to a specific album the most times.",
        "usage": "/wk album [name]"
      },
      {
        "cmd": "/wk track",
        "desc": "Find who in your server has played a specific track the most times.",
        "usage": "/wk track [name]"
      },
      {
        "cmd": "/wk genre",
        "desc": "Find who in your server listens to a specific genre the most, based on their top artists.",
        "usage": "/wk genre [genre]"
      }
    ]
  }
];
