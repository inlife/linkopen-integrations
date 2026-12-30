# LinkOpen integrations

[LinkOpen](https://linkopen.app) turns app links such as `obsidian://`, `slack://` and `vscode://`
into https links that stay clickable in Notion, Slack, GitHub and Gmail. This repo brings it into the
tools where people make and paste those links.

## Layout

- `packages/core`: the `linkopen` npm package, with the codec, `makeLink`, `decodeLink`, the URL
  checks, a CLI and `vectors.json`, the links the site makes for a set of inputs.
- `integrations/<name>`: one folder per integration. Each has its own `package.json` and lockfile
  and a `SITE.md`, the brief for its page on linkopen.app.

## Rules

- An integration makes byte-for-byte the link linkopen.app makes: through `packages/core`, through
  the [API](https://linkopen.app/integrations), or through a port tested against `vectors.json`.
- Integrations collect no analytics and send nothing anywhere except the call to the LinkOpen API,
  when they use it.

## Integrations

| Folder | What | Where |
|---|---|---|
| `packages/core` | the `linkopen` package and CLI | [npm](https://www.npmjs.com/package/linkopen) |
| `integrations/mac` | Alfred, PopClip, Apple Shortcuts, Drafts, OmniFocus | Shortcuts on [RoutineHub](https://routinehub.co/shortcut/27232/); the rest not listed yet |
| `integrations/zapier` | Zapier app | not listed yet |
| `integrations/make` | Make app | not listed yet |
| `integrations/n8n` | n8n community node `n8n-nodes-linkopen` | [npm](https://www.npmjs.com/package/n8n-nodes-linkopen) |
| `integrations/pipedream` | Pipedream actions | [requested](https://github.com/PipedreamHQ/pipedream/issues/23046) |
| `integrations/raycast` | Raycast extension | [in review](https://github.com/raycast/extensions/pull/36277) |
| `integrations/vscode` | VS Code extension, also for Grok Build (formerly Cursor) and Windsurf | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=linkopen.linkopen) |
| `integrations/jetbrains` | JetBrains IDE plugin | not listed yet |
| `integrations/browser` | Chrome, Edge and Firefox extension | in review for Chrome and Firefox |
| `integrations/mcp` | MCP server `linkopen-mcp` | [npm](https://www.npmjs.com/package/linkopen-mcp), [MCP Registry](https://registry.modelcontextprotocol.io/?q=io.github.inlife/linkopen) |
| `integrations/remark` | remark plugin `remark-linkopen`, for Docusaurus and Astro | [npm](https://www.npmjs.com/package/remark-linkopen) |
| `integrations/markdown-it` | markdown-it plugin `markdown-it-linkopen`, for VitePress | [npm](https://www.npmjs.com/package/markdown-it-linkopen) |
| `integrations/logseq` | Logseq plugin | [releases](https://github.com/inlife/logseq-linkopen/releases); in review for [Logseq's marketplace](https://github.com/logseq/marketplace/pull/1013) |
| `integrations/zotero` | Zotero plugin | [releases](https://github.com/inlife/zotero-linkopen/releases/latest) |
| `integrations/coda` | Coda Pack | not listed yet |
| `integrations/api-catalogs` | Entries for lists of public APIs | sent to [public-apis](https://github.com/public-apis/public-apis/pull/11211) |

## License

MIT, see `LICENSE`.
