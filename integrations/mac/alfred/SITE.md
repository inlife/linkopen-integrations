# LinkOpen for Alfred

**One sentence:** An Alfred workflow that turns the app link you type, select or copy into a
LinkOpen link and copies it, ready to paste into Slack, Notion, GitHub or email.

**Slug:** `alfred`
**Platforms:** macOS with Alfred 5 or later and the Powerpack
**Listing URL:** _TODO: the Alfred Gallery page, after review_
**Source:** `integrations/mac/alfred/` (built with `npm run build` into `LinkOpen.alfredworkflow`)

## How it works

- **Keyword:** type `linkopen` and an app link, then press Return. Type just `linkopen` to convert
  the app link on the clipboard.
- **Hotkey:** set one in the workflow (none is set at install). Select an app link in any app and
  press it; with nothing selected, it converts the clipboard.

The LinkOpen link is on the clipboard, with a notification. If the input isn't an app link, the
notification says why. The workflow's settings change the keyword and the link type: links that
open the app at once (the default) or links that show an Open button first.

It sends the app link to linkopen.app's API, which makes the same link as the site, and sends
nothing else.

## Install

1. Open the workflow's page in the Alfred Gallery and click **Install**, or download
   `LinkOpen.alfredworkflow` and double-click it. Alfred shows the workflow; click **Import**.
2. Optional: in Alfred Preferences › Workflows › LinkOpen, double-click the hotkey trigger and
   record a hotkey. Click **Configure Workflow** to change the keyword or the link type.

## Screenshots

1. Alfred's bar with `linkopen obsidian://open?vault=Notes&file=Inbox` typed and the "Copy LinkOpen
   link" result.
2. The "Copied LinkOpen link" notification.
3. The workflow's settings (keyword and link type).
