# Publishing linkopen-mcp

Nothing is published yet. Requirements checked on 2026-12-29.

| Where | What it takes | Cost |
|---|---|---|
| npm | step 2 | free |
| MCP Registry | step 3 | free |
| Glama | step 4 | free |
| awesome-mcp-servers | step 5, needs Glama first | free |
| PulseMCP, mcp.so | step 6, optional | PulseMCP free, mcp.so from $69 |
| Smithery | nothing: it [closed accounts and publishing](https://smithery.ai/future) on 2026-10-31 | |

## 1. Before publishing

Merge the branch to main and push. `linkopen` already comes from npm (`^0.1.2`, the same files as `packages/core`).

## 2. npm, first version (owner)

A Trusted Publisher needs a package that exists, and it expires after 2 days unless a publish succeeds. `npm stage
publish` can create the package without releasing anything, so 0.1.0 itself can come from GitHub Actions, with
provenance ([staged publishing](https://docs.npmjs.com/staged-publishing),
[trusted publishers](https://docs.npmjs.com/trusted-publishers)). Do all of it in one sitting, on an up-to-date main,
in `integrations/mcp`. npm asks for the 2FA code at steps 4 and 5.

1. Sign in:

   ```bash
   npm login
   ```

2. Create the package. npm shows a public placeholder, `0.0.0-stage`; 0.1.0 waits for approval and isn't installable.

   ```bash
   npm ci && npm stage publish
   ```

3. Note the stage id:

   ```bash
   npm stage list linkopen-mcp
   ```

4. Trust the workflow:

   ```bash
   npm trust github linkopen-mcp --file ai-mcp.yml --repo inlife/linkopen-integrations --allow-publish
   ```

5. Drop the staged copy, which frees the version number for the workflow. Put in the id from step 3:

   ```
   npm stage reject <stage-id>
   ```

6. Release from GitHub Actions:

   ```bash
   git tag linkopen-mcp@0.1.0 && git push origin linkopen-mcp@0.1.0
   ```

7. When the **AI MCP** run is green, wait a few minutes for npm's scan, then check that this prints `0.1.0`:

   ```bash
   npm view linkopen-mcp version
   ```

If step 4 refuses because only the placeholder exists (npm's docs don't mention this case), run
`npm stage approve <stage-id>` instead of step 5. That releases 0.1.0 without provenance; then repeat step 4 just before
the next version's tag.

**Later versions:** set the version in `package.json` and `server.json` (a test compares them) and run `npm install`, refresh
the list with `npm run schemes`, merge, push the tag `linkopen-mcp@<version>`, then repeat step 3 below.

## 3. MCP Registry (owner, GitHub account `inlife`)

The name is `io.github.inlife/linkopen`; `server.json` holds the listing. The registry checks `mcpName` in the published
npm package, so npm comes first. A published version can't be changed.

```bash
brew install mcp-publisher
```

```bash
mcp-publisher validate && mcp-publisher login github
```

```bash
mcp-publisher publish
```

Check: `curl 'https://registry.modelcontextprotocol.io/v0.1/servers?search=io.github.inlife/linkopen'`

## 4. Glama (owner, GitHub sign-in)

Glama also copies the official registry, so the server may be there already: search https://glama.ai/mcp/servers first.

1. If it isn't there, **Add MCP Server**:
   - Repository: `https://github.com/inlife/linkopen-integrations`
   - Name: `LinkOpen`
   - Description: the short text below
2. Claim it on its **Score** tab. The owner of the repository can do this at once, without a `glama.json`.
3. **Admin → Dockerfile**: build step `cd integrations/mcp && npm ci`, command `node integrations/mcp/index.js`, no
   environment variables. **Deploy**, then **Make Release** with version 0.1.0
   ([guide](https://glama.ai/blog/2026-03-15-how-to-make-a-release)). Without a release the server gets no quality score.
   The build step and command are untested on Glama; the build log shows whether the paths fit.

## 5. awesome-mcp-servers (pull request from `inlife`)

Their [rules](https://github.com/punkpeye/awesome-mcp-servers/blob/main/CONTRIBUTING.md) want a link to the Glama listing
in our README first, and a note about it in the pull request.

1. Add the Glama badge to `integrations/mcp/README.md` and push.
2. In their `README.md`, under **🛠️ Other Tools and Integrations**, add this line in alphabetical order (after
   `imprvhub/…`, before `integromat/…`). Copy the two Glama addresses from the live listing:

   ```markdown
   - [inlife/linkopen-integrations](https://github.com/inlife/linkopen-integrations/tree/main/integrations/mcp) [![inlife/linkopen-integrations MCP server](https://glama.ai/mcp/servers/inlife/linkopen-integrations/badges/score.svg)](https://glama.ai/mcp/servers/inlife/linkopen-integrations) 🎖️ 📇 🏠 🍎 🪟 🐧 - Turn app links such as obsidian://, slack:// and vscode:// into https links that stay clickable anywhere, and read them back.
   ```

3. Title: `Add LinkOpen`. Text:

   > Adds LinkOpen, an MCP server that turns app links such as obsidian://, slack:// and vscode:// into https links that
   > stay clickable in Slack, Notion, GitHub and email. It runs locally with `npx -y linkopen-mcp`.
   >
   > The Glama listing is linked from the server's README:
   > https://github.com/inlife/linkopen-integrations/tree/main/integrations/mcp

## 6. Optional

- **PulseMCP** no longer takes single servers: https://www.pulsemcp.com/submit asks for an AI catalog at
  `https://linkopen.app/.well-known/ai-catalog.json`. That is a site task, best done with `/mcp` ([SITE.md](SITE.md)).
  The site blocks automated reading, so open the page before relying on this.
- **mcp.so** shows only paid listings, $69 and $99: https://mcp.so/submit?type=server. Not worth it for now. The free way is an
  issue at https://github.com/chatmcp/mcpso/issues, which rarely gets an answer. Repository URL and name as for Glama.

## Listing texts

- **Name:** LinkOpen
- **Short:** Make obsidian://, slack:// and other app links clickable anywhere, and read LinkOpen links back
- **Long:** LinkOpen turns app links such as obsidian://, slack://, vscode:// and zoommtg:// into https links that stay
  clickable in Notion, Slack, GitHub, Gmail and anywhere else that only allows web links. This MCP server gives AI
  assistants three tools: make a link, read a link back, and list the link formats of common apps. Links are made on your
  computer, with no account and no API key.
- **Category:** Productivity, or Developer Tools
- **Tags:** deep links, url schemes, app links, obsidian, slack, vscode
- **Install:** `npx -y linkopen-mcp`
- **Icon:** https://linkopen.app/brand/icon-512.png
- **Website:** https://linkopen.app · **Privacy:** https://linkopen.app/privacy · **Terms:** https://linkopen.app/terms ·
  **Contact:** hello@linkopen.app
