# MCP server: page brief

- **Slug:** `mcp` · **Group:** `ai`
- **Listing:** https://www.npmjs.com/package/linkopen-mcp and the
  [MCP Registry](https://registry.modelcontextprotocol.io/?q=io.github.inlife/linkopen) (`io.github.inlife/linkopen`)
- **One sentence:** Let Claude, Codex, VS Code and other AI assistants make LinkOpen links, so the app links they write
  stay clickable.
- **Platforms:** MCP clients that run local servers, with Node.js 20 or later
- **What leaves the device:** Nothing about you or your links. Links are made on your computer; the list of app link
  formats is downloaded from linkopen.app.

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

## Site task for later: linkopen.app/mcp

A remote endpoint needs no install and no Node.js, and works in claude.ai on the web and on phones. It is also what
ChatGPT needs, now that custom GPTs are gone ([CHATGPT.md](CHATGPT.md)).

- Streamable HTTP at `https://linkopen.app/mcp`, no sign-in, with the same three tools and texts as `server.js` here.
  The SDK's `createMcpHandler(createServer)` gives a `fetch(request)` handler that fits a Next.js route handler. It
  doesn't check `Host` or `Origin`; the SDK has helpers for that.
- Use the site's own `utils/make-link.js` and `utils/data/url-schemes.js`, not this package.
- Links people make would then reach the server, so never log them, and add a line about `/mcp` to /privacy.
- For OpenAI's domain check, serve their token as plain text at `/.well-known/openai-apps-challenge`.
- For PulseMCP, publish `/.well-known/ai-catalog.json` ([PUBLISHING.md](PUBLISHING.md), step 6).
- Afterwards, add it to `server.json` here as
  `"remotes": [{ "type": "streamable-http", "url": "https://linkopen.app/mcp" }]` and publish a new version.
