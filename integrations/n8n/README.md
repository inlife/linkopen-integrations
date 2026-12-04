# n8n-nodes-linkopen

This is an n8n community node. It lets you use [LinkOpen](https://linkopen.app) in your n8n workflows.

LinkOpen turns app links such as `obsidian://`, `slack://`, `vscode://` and `zoommtg://` into https
links that stay clickable in Notion, Slack, GitHub, Gmail and anywhere else that only allows web links.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) ·
[Compatibility](#compatibility) · [Usage](#usage) · [Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the
n8n community nodes documentation, and install `n8n-nodes-linkopen`.

## Operations

- **Make Link**: turn an app link into a LinkOpen link.
  - *App Link*: the link to share, such as `obsidian://open?vault=Notes&file=Inbox`. It must start
    with a scheme.
  - *Mode*: **Auto** opens the app as soon as the link is clicked. **Manual** shows a page with an
    Open link button first. Links to websites (http, https) always come back as manual.
- **Decode Link**: find the app link inside a LinkOpen link.

Both return one item per input item:

```json
{
  "link": "https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA",
  "url": "obsidian://open?vault=Notes&file=Inbox",
  "mode": "auto"
}
```

The node calls the public LinkOpen API, `GET https://linkopen.app/api/link`. It sends only the link
you give it, and LinkOpen stores nothing.

## Credentials

None. The LinkOpen API needs no account or key.

## Compatibility

Built with `@n8n/node-cli` 0.58 against `n8n-workflow` 2.49. The node has no runtime dependencies.

## Usage

A typical workflow: a trigger that receives an app link (a form, a Slack command, a row in a sheet),
then **LinkOpen → Make Link**, then a node that posts `{{ $json.link }}` to Slack, Notion or an email.

The node can also be used as a tool by n8n's AI Agent.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [LinkOpen API documentation](https://linkopen.app/integrations)

## Development

```bash
npm ci
npm run lint    # n8n's linter
npm run build
npm run dev     # opens n8n locally with this node loaded
```

Releases are published by `.github/workflows/a-n8n-publish.yml` at the repository root, with npm
provenance, when a tag like `n8n-nodes-linkopen@0.1.0` is pushed. Bump `version` in `package.json`
and add a line to `CHANGELOG.md` first.
