# LinkOpen for PopClip

**One sentence:** A PopClip extension that adds a LinkOpen button to any selected app link on a Mac
and copies its LinkOpen link, ready to paste into Slack, Notion, GitHub or email.

**Slug:** `popclip`
**Platforms:** macOS 13.5 or later with PopClip 2026.11 or later
**Listing URL:** _TODO: the PopClip Extensions Directory page, after review_
**Source:** `integrations/mac/popclip/LinkOpen.popclipext`

## How it works

Select an app link in any app (`obsidian://…`, `things:///…`, `zoommtg://…`) and PopClip shows a
LinkOpen button next to its other actions. Click it and the LinkOpen link is on the clipboard, with
PopClip's "Copied" check. The button only shows for a selection that is a single link with a scheme
other than http or https, so it stays out of the way on ordinary text and web links.

The extension's settings have one choice, **Link type**: links that open the app at once (the
default) or links that show an Open button first.

It sends the selected link to linkopen.app's API, which makes the same link as the site, and sends
nothing else.

## Install

1. Open the extension's page in the PopClip Extensions Directory, download it and open the file;
   PopClip asks to install it.
2. Select an app link anywhere and click **LinkOpen**.

## Screenshots

None taken yet. Worth having:

1. PopClip's bar over a selected `obsidian://` link in Notes, with the LinkOpen button.
2. The "Copied" check after clicking it.
3. The link pasted into Slack, clickable.
