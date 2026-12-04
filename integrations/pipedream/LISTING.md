# Pipedream listing text

Pipedream lists an app once its staff add it, through the app integration request
(https://github.com/PipedreamHQ/pipedream/issues/new?template=app---service-integration.md).

- **App name:** LinkOpen
- **App slug requested:** linkopen
- **Website:** https://linkopen.app
- **API documentation:** https://linkopen.app/integrations
- **Authentication:** none (public API, no key)
- **Description:** LinkOpen turns app links such as obsidian://, slack://, vscode:// and zoommtg://
  into https links that stay clickable in Notion, Slack, GitHub, Gmail and anywhere else that only
  allows web links. Its API makes and decodes those links.
- **Why:** to post app links from workflows into tools that don't make custom schemes clickable.

## Actions (in the pull request)

- **Make Link** (`linkopen-make-link`): Turn an app link, such as `obsidian://` or `slack://`, into an
  https link that stays clickable in any app.
- **Decode Link** (`linkopen-decode-link`): Find the app link inside a LinkOpen link.
