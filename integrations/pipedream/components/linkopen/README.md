# Overview

[LinkOpen](https://linkopen.app) turns app links such as `obsidian://`, `slack://`, `vscode://` and `zoommtg://` into https links that stay clickable in Notion, Slack, GitHub, Gmail and anywhere else that only allows web links. The LinkOpen API needs no account or key.

# Example Use Cases

- **Clickable links in chat**: make a LinkOpen link for an `obsidian://` note link before posting it to Slack, where custom schemes aren't clickable.
- **Links in tickets and docs**: turn a `vscode://file/...` or `figma://` link into an https link before writing it into a GitHub issue or a Notion page.
- **Read shared links**: decode a LinkOpen link back to the app link it opens, to route or log it.

# Getting Started

No connection is needed. Add the **Make Link** action, enter the app link and pick a mode: `auto` opens the app straight away, `manual` shows a page with an Open link button first.

# Troubleshooting

- `url must start with a scheme, like obsidian:`: the input has no scheme. Pass the whole app link.
- `javascript: links are not allowed`: LinkOpen refuses `javascript:`, `data:` and `vbscript:` links.
- Links to websites (http, https) always come back as `manual`.
