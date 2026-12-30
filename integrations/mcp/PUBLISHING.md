# Publishing linkopen-mcp

0.1.1 is on [npm](https://www.npmjs.com/package/linkopen-mcp) and in the [MCP Registry](https://registry.modelcontextprotocol.io/?q=io.github.inlife/linkopen)
since 2026-12-30, with the address https://linkopen.app/mcp. Next is step 4. Requirements checked on 2026-12-29.

| Where | What it takes | Cost |
|---|---|---|
| npm | done | free |
| MCP Registry | done | free |
| Glama | submitted 2026-12-30, in review; then step 4 | free |
| awesome-mcp-servers | step 5, needs Glama first | free |
| PulseMCP, mcp.so | step 6, optional | PulseMCP free, mcp.so from $69 |
| Smithery | nothing: it [closed accounts and publishing](https://smithery.ai/future) on 2026-10-31 | |

## 1. Before publishing

Merge the branch to main and push. `linkopen` already comes from npm (`^0.1.2`, the same files as `packages/core`).

## 2. npm (owner)

**First version,** in `integrations/mcp`, then confirm in the browser within about 5 minutes:

```bash
npm ci && npm publish
```

npm shows a placeholder, `0.0.0-stage`, for a few minutes. When this prints `0.1.0`, go on:

```bash
npm view linkopen-mcp version
```

**Later versions** come from GitHub Actions, with provenance ([trusted publishers](https://docs.npmjs.com/trusted-publishers)).
Set the version in `package.json` and `server.json` (a test compares them) and run `npm install`, refresh the list with
`npm run schemes`, and merge. The first time, trust the workflow just before the tag, because the trust expires after 2 days
unless a publish succeeds:

```bash
npm trust github linkopen-mcp --file ai-mcp.yml --repo inlife/linkopen-integrations --allow-publish
```

Then push the tag `linkopen-mcp@<version>` and repeat step 3 below.

## 3. MCP Registry (owner, GitHub account `inlife`)

The name is `io.github.inlife/linkopen`; `server.json` holds the listing. The registry checks `mcpName` in the published
npm package, so npm comes first. A published version can't be changed.

```bash
brew install mcp-publisher
```

The sign-in expires soon, so sign in and publish in one go:

```bash
mcp-publisher validate && mcp-publisher login github && mcp-publisher publish
```

Check: `curl 'https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.inlife/linkopen'`

## 4. Glama (owner, GitHub sign-in)

There are two listings. Glama takes https://linkopen.app/mcp from the MCP Registry by itself, every hour; it shows up at
https://glama.ai/mcp/connectors, and the owner can claim it there. The server that runs from source was submitted on
2026-12-30 with **Add Server**. Glama reviews it, then emails the owner, and it's searchable once its checks pass:

1. Wait for the email. The address will be https://glama.ai/mcp/servers/inlife/linkopen-integrations.
2. Claim it on its **Score** tab. The owner of the repository can do this at once, without a `glama.json`.
3. **Admin → Dockerfile**: build step `cd integrations/mcp && npm ci`, command `node integrations/mcp/index.js`, no
   environment variables. **Deploy**, then **Make Release** with version 0.1.1
   ([guide](https://glama.ai/blog/2026-03-15-how-to-make-a-release)). Without a release the server gets no quality score.
   Both work on a fresh clone (2026-12-30) but are untested on Glama; the build log shows whether the paths fit.

## 5. awesome-mcp-servers (pull request from `inlife`)

Their [rules](https://github.com/punkpeye/awesome-mcp-servers/blob/main/CONTRIBUTING.md) want a link to the Glama listing
in our README first, and a note about it in the pull request.

1. Add the Glama badge to `integrations/mcp/README.md` and push.
2. In their `README.md`, under **🛠️ Other Tools and Integrations**, add this line in alphabetical order (after
   `imprvhub/…`, before `integromat/…`). Copy the two Glama addresses from the live listing:

   ```markdown
   - [inlife/linkopen-integrations](https://github.com/inlife/linkopen-integrations/tree/main/integrations/mcp) [![inlife/linkopen-integrations MCP server](https://glama.ai/mcp/servers/inlife/linkopen-integrations/badges/score.svg)](https://glama.ai/mcp/servers/inlife/linkopen-integrations) 🎖️ 📇 ☁️ 🏠 🍎 🪟 🐧 - Turn app links such as obsidian://, slack:// and vscode:// into https links that stay clickable anywhere, and read them back.
   ```

3. Title: `Add LinkOpen`. Text:

   > Adds LinkOpen, an MCP server that turns app links such as obsidian://, slack:// and vscode:// into https links that
   > stay clickable in Slack, Notion, GitHub and email. It runs at https://linkopen.app/mcp, or locally with
   > `npx -y linkopen-mcp`.
   >
   > The Glama listing is linked from the server's README:
   > https://github.com/inlife/linkopen-integrations/tree/main/integrations/mcp

## 6. Optional

- **PulseMCP** (owner): submit `https://linkopen.app/.well-known/ai-catalog.json`, live since 2026-12-30, at
  https://www.pulsemcp.com/submit.
- **mcp.so** shows only paid listings, $69 and $99: https://mcp.so/submit?type=server. Not worth it for now. The free way is an
  issue at https://github.com/chatmcp/mcpso/issues, which rarely gets an answer. Repository URL and name as for Glama.

## Listing texts

- **Name:** LinkOpen
- **Short:** Make obsidian://, slack:// and other app links clickable anywhere, and read LinkOpen links back
- **Long:** LinkOpen turns app links such as obsidian://, slack://, vscode:// and zoommtg:// into https links that stay
  clickable in Notion, Slack, GitHub, Gmail and anywhere else that only allows web links. This MCP server gives AI
  assistants three tools: make a link, read a link back, and list the link formats of common apps. Connect it at
  https://linkopen.app/mcp with nothing to install, or run it on your computer. No account and no API key.
- **Category:** Productivity, or Developer Tools
- **Tags:** deep links, url schemes, app links, obsidian, slack, vscode
- **Address:** https://linkopen.app/mcp · **Install:** `npx -y linkopen-mcp`
- **Icon:** https://linkopen.app/brand/icon-512.png
- **Website:** https://linkopen.app · **Privacy:** https://linkopen.app/privacy · **Terms:** https://linkopen.app/terms ·
  **Contact:** hello@linkopen.app
