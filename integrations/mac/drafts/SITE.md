# LinkOpen for Drafts

**One sentence:** A Drafts action that turns the selected app link into a LinkOpen link, or copies a
LinkOpen link to the current draft that you can paste into Slack, Notion, GitHub or email.

**Slug:** `drafts`
**Platforms:** Drafts on Mac, iPhone and iPad
**Listing URL:** _TODO: the Drafts Directory page, after upload_
**Source:** `integrations/mac/drafts/linkopen.js`

## How it works

- With an app link selected in a draft (`obsidian://…`, `things:///…`, `slack://…`), run **LinkOpen**:
  the selection becomes its LinkOpen link.
- With nothing selected, run **LinkOpen**: a LinkOpen link to the current draft
  (`drafts://open?uuid=…`) is on the clipboard. Paste it into a task, a note or a chat with
  yourself; clicking it opens that draft on any of your devices with Drafts.

The action sends the app link to linkopen.app's API, which makes the same link as the site, and
sends nothing else. Links open the app straight away; to get links that show an Open button first,
edit the script and set `MODE` to `'manual'`.

## Install

1. Open the action's page in the Drafts Directory and choose **Install**. Drafts opens and adds the
   **LinkOpen** action.
2. Run it from the action list, the action bar or the command palette (⌘K on a Mac).

## Screenshots

1. A draft with an app link selected and the **LinkOpen** action in the action list.
2. The same draft after: the selection is now a `https://linkopen.app/…` link, with the "Converted"
   message.
3. The "Copied a LinkOpen link to this draft" message, with nothing selected.
