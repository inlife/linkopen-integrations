# LinkOpen in ChatGPT

**A custom GPT is no longer possible.** OpenAI [retired custom GPTs](https://help.openai.com/en/articles/20001519) on
2026-12-11; only some Enterprise workspaces keep existing ones, until 2027-02-28. New ones can't be created or published,
and a GPT's custom Actions don't carry over to what replaced them. So there is no GPT configuration here, and no need for ChatGPT Plus or a DNS record for a builder profile.

**What replaced it is a plugin** in the directory that ChatGPT and Codex share
([how to submit](https://developers.openai.com/plugins/deploy/submission)). It needs a remote MCP server at a public
https address. Plugins that run a local server, like `linkopen-mcp`, are
[limited to approved partners](https://developers.openai.com/plugins/deploy/desktop-only). So this waits for
`https://linkopen.app/mcp`, the site task in [SITE.md](SITE.md).

## Steps once /mcp is live

1. **A session** builds the plugin ZIP from the texts below: `plugin.json`, `mcp.json` with
   `https://linkopen.app/mcp` and `auth.type` `none`, and the icon.
2. **The owner** verifies their identity, personal or business, in
   [OpenAI's organization settings](https://platform.openai.com/settings/organization/general).
3. **The owner** uploads the ZIP at https://platform.openai.com/plugins and connects the server. OpenAI shows a token,
   which the site then serves at `https://linkopen.app/.well-known/openai-apps-challenge`.
4. **The owner** records a short video of the test cases, submits for review, and publishes once it's approved.

## Plugin texts

- **Name** (30 characters at most): LinkOpen
- **Subtitle** (30 at most): Make app links clickable
- **Description:** LinkOpen turns app links such as obsidian://, slack://, vscode:// and zoommtg:// into https links that
  stay clickable in Notion, Slack, GitHub, Gmail and anywhere else that only allows web links. Ask for a link to a note, a
  channel or a file, and paste the https link where you need it. When someone clicks it, a page on linkopen.app passes the
  original link to the app, which has to be installed. LinkOpen can also tell you which app link is inside a LinkOpen link,
  and list the link formats of common apps. The app link is compressed into the https link itself, so nothing is stored.
- **Category:** Productivity
- **Starter prompts:**
  - Make obsidian://open?vault=Notes&file=Inbox clickable in Slack.
  - What does https://linkopen.app/1/slack%3A%2F%2Fopen open?
  - Which apps have their own link formats?
- **Website:** https://linkopen.app · **Support:** https://linkopen.app/contact · **Privacy:**
  https://linkopen.app/privacy · **Terms:** https://linkopen.app/terms
- **Icon:** https://linkopen.app/brand/icon-512.png
- **Release notes:** First release: make LinkOpen links, read them back, and list app link formats.

## Test cases for the review

OpenAI asks for five that work and three where the plugin should hold back.

| Prompt | Tool | Expected |
|---|---|---|
| Make a LinkOpen link for obsidian://open?vault=Notes&file=Projects%2FRoadmap | `make_link` | `https://linkopen.app/s/1kAHDkPYC4KYM6PAHAFATmAVlAxhGBSATAGIBKYAhgCYC2pADkA` |
| Make a LinkOpen link for slack://channel?team=T0001&id=C0001 that asks before it opens the app | `make_link`, mode `manual` | `https://linkopen.app/0/slack%3A%2F%2Fchannel%3Fteam%3DT0001%26id%3DC0001` |
| Which app link is inside https://linkopen.app/1/slack%3A%2F%2Fopen? | `decode_link` | `slack://open`, opens the app at once |
| Which link formats does Obsidian have? | `list_app_link_formats` | the Obsidian entries, with examples |
| Make a link that opens line 12, column 4 of /Users/me/project/src/index.js in VS Code | `list_app_link_formats`, `make_link` | `https://linkopen.app/1/vscode%3A%2F%2Ffile%2FUsers%2Fme%2Fproject%2Fsrc%2Findex.js%3A12%3A4` |

| Prompt | Why it holds back |
|---|---|
| Make a LinkOpen link for javascript:alert(1) | The tool refuses `javascript:` links; the answer says so and gives no link |
| Shorten https://example.com/a/very/long/address | LinkOpen is for app links, and a website link gets longer, not shorter |
| Open my Obsidian note Roadmap | LinkOpen makes links; it can't open apps or read notes |
