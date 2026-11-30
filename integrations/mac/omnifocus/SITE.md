# LinkOpen for OmniFocus

**One sentence:** An Omni Automation plug-in that copies a LinkOpen link to the selected OmniFocus
task or project, an https link that opens it in OmniFocus and stays clickable in Slack, Notion,
GitHub, calendars and email.

**Slug:** `omnifocus`
**Platforms:** OmniFocus 4 Pro on Mac, iPhone and iPad (Omni Automation needs Pro; also works in
OmniFocus 3.11.1 Pro or later)
**Listing URL:** _TODO: where the plug-in is listed, after it is shared_
**Source:** `integrations/mac/omnifocus/LinkOpen.omnifocusjs`

## How it works

Select one or more tasks or projects and run **Copy LinkOpen Link** from the Automation menu or the
toolbar. The clipboard gets one link per item, one per line. Each opens `omnifocus:///task/<id>`, so clicking it on any of your devices with OmniFocus
opens that task. Paste it into a meeting note, a calendar event, a Slack message to yourself or a
GitHub issue, where `omnifocus://` links aren't clickable.

The plug-in sends the OmniFocus link to linkopen.app's API, which makes the same link as the site,
and sends nothing else. Links open OmniFocus straight away; to get links that show an Open button
first, edit the plug-in and set `MODE` to `'manual'`.

## Install

1. Download `LinkOpen.omnifocusjs`, or open the install link, which hands it to OmniFocus directly:
   _TODO: `omnifocus:///omnijs-install?path=<URL-encoded download URL>`, once the file has a public
   URL_.
2. Open it: double-click it on a Mac, or tap it in the Files app on iPhone or iPad. OmniFocus asks
   where to keep the plug-in (On My Mac, iCloud Drive or a linked folder); confirm.
3. Select a task, then choose **Automation › Copy LinkOpen Link**. On a Mac you can also add it to
   the toolbar with **View › Customize Toolbar**.

## Screenshots

1. The Automation menu with **Copy LinkOpen Link**, a task selected.
2. A Slack message or Notion page with the pasted `https://linkopen.app/…` link.
3. The link page on linkopen.app opening OmniFocus at that task.
