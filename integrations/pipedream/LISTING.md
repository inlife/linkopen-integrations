# Pipedream listing text

Sent on 2026-12-29: https://github.com/PipedreamHQ/pipedream/issues/23046

Pipedream lists an app once its staff add it, through an issue on PipedreamHQ/pipedream from the
"App / Integration Request" template
(https://github.com/PipedreamHQ/pipedream/issues/new?template=app---service-integration.md), which
adds the labels `app` and `enhancement`. The body follows the template's four questions, checked on
2026-12-29.

**Title:** `[APP] LinkOpen`

**Body:**

```markdown
**Name of app / service**

LinkOpen, https://linkopen.app. Requested slug: `linkopen`.

LinkOpen turns app links such as `obsidian://`, `slack://`, `vscode://` and `zoommtg://` into https links that stay clickable in Notion, Slack, GitHub, Gmail and anywhere else that only allows web links. Its API makes and decodes those links.

**Link to developer documentation**

https://linkopen.app/integrations/api (OpenAPI: https://linkopen.app/openapi.json)

Authentication: none. The API is public and needs no key.

**Is lack of support preventing you from moving forward, or do you have a workaround?**

We make LinkOpen and have the components ready: the app file and two actions, written to your component guidelines and linted with your eslint rules. We'll open the pull request as soon as the app is registered. Until then, an HTTP request step works.

**Are there specific actions or triggers you'd like to see for this app? Please let us know here or use the Action and Trigger issue templates to open requests for each!**

- **Make Link** (`linkopen-make-link`): turn an app link into an https link that stays clickable in any app.
- **Decode Link** (`linkopen-decode-link`): find the app link inside a LinkOpen link.
```
