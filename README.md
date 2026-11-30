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

None released yet.
