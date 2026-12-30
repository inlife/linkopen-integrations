# MCP server: page brief

- **Slug:** `mcp` · **Group:** `ai`
- **Listing:** https://www.npmjs.com/package/linkopen-mcp and the
  [MCP Registry](https://registry.modelcontextprotocol.io/?q=io.github.inlife/linkopen) (`io.github.inlife/linkopen`)
- **One sentence:** Let Claude, Codex, VS Code and other AI assistants make LinkOpen links, so the app links they write
  stay clickable.
- **Platforms:** MCP clients on the web, computers and phones; the local server needs Node.js 20 or later
- **What leaves the device:** The links it makes or reads go to linkopen.app, which doesn't keep them. With the local
  server, nothing about you or your links: only the list of app link formats is downloaded.

## Install

Claude Code:

```bash
claude mcp add linkopen -- npx -y linkopen-mcp
```

Claude Desktop, Grok Build (Cursor until 2026-11-30, still `~/.cursor/mcp.json`) and other clients, in the MCP settings file:

```json
{
    "mcpServers": {
        "linkopen": {
            "command": "npx",
            "args": ["-y", "linkopen-mcp"]
        }
    }
}
```

The README has the commands for Codex and VS Code.

## What to show

The three tools: `make_link`, `decode_link` and `list_app_link_formats` (table in the README).

Screenshots, to take once it's on npm:

1. `mcp-make-link.png`: Claude Desktop, asked to “Write a Slack update that links to my note
   obsidian://open?vault=Notes&file=Roadmap”, with the LinkOpen link in its answer.
2. `mcp-tools.png`: the client's list of LinkOpen's three tools.

## linkopen.app/mcp

Live since 2026-12-30 (inlife/linkopen#35): the same tools over Streamable HTTP, with nothing to install and no sign-in. The
code is in the site: `app/mcp/route.js` and `utils/mcp-server.js`. Its tools and texts are those of `server.js` here, so
change both together, and set `SERVER_INFO.version` there to the version published here.

- `/.well-known/ai-catalog.json` describes it for PulseMCP ([PUBLISHING.md](PUBLISHING.md), step 6).
- For OpenAI's domain check, put their token alone, as plain text, in the site's
  `public/.well-known/openai-apps-challenge` ([CHATGPT.md](CHATGPT.md)).
