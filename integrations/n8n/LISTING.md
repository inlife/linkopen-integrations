# n8n listing text

What the [n8n Creator Portal](https://creators.n8n.io/nodes) asks for, in its order, checked on
2026-12-07 against n8n's
[submission docs](https://docs.n8n.io/connect/create-nodes/deploy-your-node/submit-community-nodes)
and [verification guidelines](https://docs.n8n.io/connect/create-nodes/build-your-node/reference/verification-guidelines).
The portal needs a login, so the field names come from its public page code.

Submit 0.1.1 or later: it has the example workflow and the action names the guidelines ask for.
Check first that `npx @n8n/scan-community-package n8n-nodes-linkopen` passes (0.1.0 does).

## 1. Submit node package

- **URL to package on npm:** https://www.npmjs.com/package/n8n-nodes-linkopen (no version means
  `latest`; the portal refuses a version without npm provenance)
- **I confirm that I am the author of this node:** on
- **I am an official representative of this integration:** on

## 2. Confirm identity

The portal emails a one-time token. Whether it goes to the npm account's email or to the
package's author email (hello@linkopen.app) isn't documented, so make sure both receive mail.

## 3. Automated checks

They take 2–3 minutes and end with an email. To resubmit after a failure, publish a new npm version.

## 4. Demo video

Upload a file or paste a link (Loom works). 5 minutes or less, one take, the same version as
submitted, installed from npm:

1. Self-hosted n8n with `N8N_UNVERIFIED_PACKAGES_ENABLED=true`: Settings → Community nodes →
   Install → `n8n-nodes-linkopen`.
2. A new workflow: add **LinkOpen**. Say that it has no credentials, because the API is open.
3. **Make Link** with App Link `obsidian://open?vault=Notes&file=Inbox`, Mode Auto. Run it: `link`
   is `https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA`.
4. **Decode Link** with LinkOpen Link `{{ $json.link }}`. Run it: `url` is the `obsidian://` link.
   (Or paste the README's example workflow for steps 2–4.)
5. As a tool: an **AI Agent** node with any chat model, LinkOpen added as its tool, and the chat
   message "Make a LinkOpen link for obsidian://open?vault=Notes&file=Inbox". Show the tool call
   and the answer.

## 5. Review

Up to 4 weeks. n8n picks up new npm versions within 24 hours.

## 6. Node details

Shown to official representatives once the node is approved; it fills the page at
n8n.io/integrations.

- **Logo:** https://linkopen.app/brand/icon-512.png (square PNG, under 5 MB)
- **Integration name:** LinkOpen
- **Author name:** LinkOpen
- **Company website:** https://linkopen.app
- **LinkedIn URL, X company profile URL:** optional, leave empty
- **Integration categories:** Utility, Productivity
- **Long form description (250–300 characters suggested; this is 279):** LinkOpen turns app links
  such as obsidian://, slack://, vscode:// and zoommtg:// into https links that stay clickable in
  Notion, Slack, GitHub, Gmail and anywhere else that only allows web links. The node makes those
  links and decodes them back. No account or credentials needed.

## Operations

- **Make Link:** Turn an app link into an https link that stays clickable.
- **Decode Link:** Find the app link inside a LinkOpen link.
