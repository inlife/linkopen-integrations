# AlternativeTo

Ready to submit to the free queue. LinkOpen isn't listed yet.

1. The owner signs up at https://alternativeto.net, confirms the email, and picks **Suggest new application** at the
   top right.
2. Choose the normal queue. It holds several thousand apps, so expect a very long wait.
   **My submissions › Get reviewed sooner** moves a waiting app forward for a one-time fee at any time, usually to 1–2
   business days. The best moment is when the browser extension is live.
3. After approval, ask for [developer access](https://alternativeto.net/developers/) with `hello@linkopen.app`, so
   edits go live without review.

The form needs a sign-in, so its limits couldn't be read. The fields below come from the
[FAQ](https://alternativeto.net/faq/) and from public listings.

| Field | Answer |
|---|---|
| Name | `LinkOpen` |
| Official website | `https://linkopen.app` (no tracking tags) |
| Creator | `inlife`, `https://github.com/inlife` |
| License | Free, Open Source |
| Source code | `https://github.com/inlife/linkopen` |
| Platforms | Online, Mac, Windows, Linux, iPhone, iPad |
| Custom platforms | Obsidian, Visual Studio Code, Zotero; Google Chrome and Mozilla Firefox once live |
| Application type | leave empty if it can be; not URL Shortener |
| Features | Deeplinking, Ad-free |
| Tags | `link-management`, `redirect-links` |
| Alternative to | Hookmark, Onelink.to, Rift Deep Links |
| Icon | `images/icon-512.png`; they suggest a square PNG or SVG of 280 × 280 or more, transparent |
| Screenshots | `images/1-converter.png`, `3-vscode.png`, `4-mcp.png`, `5-ask-first.png`; no size is published |

**Short description**

```text
Turns links to Obsidian notes, Slack channels, lines of code and other app links into https links that stay clickable anywhere. Free and open source, with plugins, an API and an MCP server.
```

**Description** (written without web addresses, which they don't allow)

```text
LinkOpen makes links to desktop and mobile apps work in places that only accept web links. A link to an Obsidian note, a Slack channel, a Zoom call or a line in VS Code turns into plain text in Notion, GitHub or Gmail. LinkOpen wraps it in an https link that stays clickable and opens the app.

Make links where you work:
- plugins for Obsidian, VS Code and Zotero
- a shortcut for iPhone, iPad and Mac
- a command line tool, a JavaScript library and an API
- an MCP server for AI assistants, and a node for self-hosted n8n
- Markdown plugins for documentation sites
- the website

You choose whether a link opens the app right away or shows a button first. Links to websites always show the button.

There is no account and no database. The app link is compressed into the https link itself, so nothing is stored and links don't expire. It isn't encrypted: anyone with the link can read the app link inside. Free and open source under the MIT license.
```

## Alternatives, checked on the site

| App | Why |
|---|---|
| [Hookmark](https://alternativeto.net/software/hook/about/) | The closest: copies links to notes, files and emails |
| [Onelink.to](https://alternativeto.net/software/onelink-to/about/) | One https link that leads to an app |
| [Rift Deep Links](https://alternativeto.net/software/rift-deep-links/about/) | Open source deep links, for mobile app makers |

"Alternative" there means the same main task, so leave out plain URL shorteners such as Bitly.

## What could get it refused

From the [FAQ](https://alternativeto.net/faq/):

- **The main risk: "simple online tools".** They turn down pages that do one thing, and name converters, generators
  and URL shorteners. So the text leads with the plugins, the API and the open source code, and never says
  "converter" or "shortener". An extension in a browser store makes the case stronger.
- web addresses, email addresses or phone numbers in the description
- a closed beta or an app for one country only: neither applies
- a second entry: list the plugins as platforms of one LinkOpen, not as separate apps

A later change of the name or the official website needs approval again.
