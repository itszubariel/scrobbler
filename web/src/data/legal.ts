import type { Part } from "./changelog";

export type Body = { p: Part[] } | { ul: Part[][] };

export interface Clause {
  heading: string;
  body: Body[];
}

export interface LegalSection {
  id: string;
  title: string;
  blocks: Clause[];
}

export const legalUpdated = "April 2026";

export const legalSections: LegalSection[] = [
  {
    "id": "tos-title",
    "title": "Terms of Service",
    "blocks": [
      {
        "heading": "1. Acceptance of Terms",
        "body": [
          {
            "p": [
              "By adding Scrobbler to your Discord server or using any of its commands, you agree to these Terms of Service. If you do not agree, please remove the bot from your server and discontinue use."
            ]
          }
        ]
      },
      {
        "heading": "2. Description of Service",
        "body": [
          {
            "p": [
              "Scrobbler is a Discord bot that integrates with the Last.fm API to provide music tracking, statistics, and social features within Discord servers. The service is provided free of charge."
            ]
          }
        ]
      },
      {
        "heading": "3. Eligibility",
        "body": [
          {
            "p": [
              "You must comply with Discord's Terms of Service and be of the minimum age required to use Discord in your jurisdiction. Scrobbler is not directed at children under 13."
            ]
          }
        ]
      },
      {
        "heading": "4. Acceptable Use",
        "body": [
          {
            "p": [
              "You agree not to:"
            ]
          },
          {
            "ul": [
              [
                "Attempt to abuse, exploit, or overload the bot with automated requests"
              ],
              [
                "Use the bot to harass, spam, or harm other users"
              ],
              [
                "Attempt to reverse-engineer, copy, or redistribute the bot's code without permission"
              ],
              [
                "Use the service for any unlawful purpose"
              ]
            ]
          }
        ]
      },
      {
        "heading": "5. Service Availability",
        "body": [
          {
            "p": [
              "Scrobbler is provided on an \"as is\" and \"as available\" basis. We do not guarantee uninterrupted availability and may modify, suspend, or discontinue the service at any time without notice."
            ]
          }
        ]
      },
      {
        "heading": "6. Third-Party Services",
        "body": [
          {
            "p": [
              "Scrobbler relies on the Last.fm API and Discord API. Your use of those services is governed by their respective terms. We are not responsible for the availability or accuracy of third-party data."
            ]
          }
        ]
      },
      {
        "heading": "7. Limitation of Liability",
        "body": [
          {
            "p": [
              "To the fullest extent permitted by law, Scrobbler and its developers shall not be liable for any indirect, incidental, or consequential damages arising from your use of the service."
            ]
          }
        ]
      },
      {
        "heading": "8. Changes to Terms",
        "body": [
          {
            "p": [
              "We may update these terms at any time. Continued use of the bot after changes constitutes acceptance of the revised terms. The \"last updated\" date at the top of this page will reflect any changes."
            ]
          }
        ]
      },
      {
        "heading": "9. Contact",
        "body": [
          {
            "p": [
              "For questions about these terms, please open an issue on our ",
              {
                "href": "https://github.com/itszubariel/scrobbler",
                "text": "GitHub repository"
              },
              "."
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "privacy-title",
    "title": "Privacy Policy",
    "blocks": [
      {
        "heading": "1. What We Collect",
        "body": [
          {
            "p": [
              "Scrobbler collects and stores only the minimum data required to function:"
            ]
          },
          {
            "ul": [
              [
                {
                  "strong": "Discord User ID"
                },
                " — to identify you across servers"
              ],
              [
                {
                  "strong": "Last.fm username"
                },
                " — to fetch your listening data from Last.fm"
              ],
              [
                {
                  "strong": "Discord Server ID"
                },
                " — to power server-specific features like /whoknows"
              ],
              [
                {
                  "strong": "Cached statistics"
                },
                " — temporary caches of Last.fm data to reduce API calls (e.g. Wrapped data)"
              ]
            ]
          }
        ]
      },
      {
        "heading": "2. What We Do Not Collect",
        "body": [
          {
            "p": [
              "We do not read, store, or process:"
            ]
          },
          {
            "ul": [
              [
                "The content of any Discord messages"
              ],
              [
                "Your Discord username, avatar, or profile information"
              ],
              [
                "Any data beyond what is explicitly listed above"
              ],
              [
                "Payment information of any kind"
              ]
            ]
          }
        ]
      },
      {
        "heading": "3. How We Use Your Data",
        "body": [
          {
            "p": [
              "Your Discord User ID and Last.fm username are used solely to retrieve your listening data from Last.fm and display it in response to slash commands. We do not sell, share, or use your data for advertising or analytics."
            ]
          }
        ]
      },
      {
        "heading": "4. Data Retention",
        "body": [
          {
            "p": [
              "Your linked account data is retained until you run ",
              {
                "code": "/unlink"
              },
              ", which permanently removes your Discord User ID and Last.fm username from our database. Cached data is automatically purged on a rolling basis."
            ]
          }
        ]
      },
      {
        "heading": "5. Third-Party Services",
        "body": [
          {
            "p": [
              "Scrobbler fetches data from the ",
              {
                "href": "https://www.last.fm/api",
                "text": "Last.fm API"
              },
              ". The data returned is governed by Last.fm's own privacy policy. We do not control what Last.fm collects about your listening activity."
            ]
          }
        ]
      },
      {
        "heading": "6. Security",
        "body": [
          {
            "p": [
              "We take reasonable technical measures to protect stored data. However, no system is completely secure, and we cannot guarantee absolute security of your information."
            ]
          }
        ]
      },
      {
        "heading": "7. Your Rights",
        "body": [
          {
            "p": [
              "You may request deletion of your data at any time by running ",
              {
                "code": "/unlink"
              },
              " in any server with Scrobbler, or by contacting us via GitHub. We will process deletion requests promptly."
            ]
          }
        ]
      },
      {
        "heading": "8. Changes to This Policy",
        "body": [
          {
            "p": [
              "We may update this Privacy Policy from time to time. The \"last updated\" date at the top of this page will reflect any changes. Continued use of the bot constitutes acceptance of the updated policy."
            ]
          }
        ]
      },
      {
        "heading": "9. Contact",
        "body": [
          {
            "p": [
              "For privacy-related questions or data deletion requests, please open an issue on our ",
              {
                "href": "https://github.com/itszubariel/scrobbler",
                "text": "GitHub repository"
              },
              "."
            ]
          }
        ]
      }
    ]
  }
];
