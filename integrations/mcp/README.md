# linkopen-mcp

An MCP server for [LinkOpen](https://linkopen.app). It gives an AI assistant the tools to turn app links such as
`obsidian://`, `slack://` and `vscode://` into https links that stay clickable in Slack, Notion, GitHub and Gmail,
and to read such links back.

Links are made on your computer, and are the same links linkopen.app makes. No account, no API key.

## Install

It needs [Node.js](https://nodejs.org) 20 or later.

**Claude Code**

```bash
claude mcp add linkopen -- npx -y linkopen-mcp
```

**Codex**

```bash
codex mcp add linkopen -- npx -y linkopen-mcp
```

**VS Code**

```bash
code --add-mcp '{"name":"linkopen","command":"npx","args":["-y","linkopen-mcp"]}'
```

**Claude Desktop, Grok Build (formerly Cursor) and other clients:** add this to the client's MCP settings file
(`claude_desktop_config.json`, `~/.cursor/mcp.json`):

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

## Try it

- “Post the link to my roadmap note, obsidian://open?vault=Notes&file=Roadmap, as a comment on issue 12.”
- “Which app does https://linkopen.app/1/slack%3A%2F%2Fopen open?”
- “Make a link that opens src/index.js at line 12 in VS Code.”

## Tools

| Tool | Input | Answer |
|---|---|---|
| `make_link` | `url`, the app link; `mode`, `auto` (the default) or `manual` | `{ link, url, mode }` |
| `decode_link` | `link`, a LinkOpen link | `{ link, url, mode }` |
| `list_app_link_formats` | none | `{ schemes: [{ app, scheme, example, note?, docs? }] }` |

- An `auto` link opens the app as soon as it's clicked. A `manual` link shows a page with an Open button first. Links
  to websites are always `manual`.
- Links can be up to 2048 characters. `javascript:`, `data:` and `vbscript:` links are refused.
- `list_app_link_formats` gives the link formats of about 30 apps, so the assistant can write a link it doesn't know.

## Privacy

`make_link` and `decode_link` work offline. `list_app_link_formats` downloads the public list at
https://linkopen.app/schemes.json, sends nothing about you or your links, and uses a bundled copy when there is no
network. The server collects nothing. See the [privacy policy](https://linkopen.app/privacy).

## Development

```bash
npm ci
npm test
npx @modelcontextprotocol/inspector node index.js
```

The tests run the server over stdio against [`packages/core/vectors.json`](../../packages/core/vectors.json), the links
linkopen.app makes. `npm run schemes` refreshes the bundled list. Releases: [PUBLISHING.md](PUBLISHING.md).

## License

MIT
