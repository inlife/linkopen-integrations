# LinkOpen for Raycast: page brief

**One sentence:** A Raycast extension that turns the app link you copied, selected or typed into a
LinkOpen link, without sending it anywhere.

- **Slug:** `raycast`
- **Name:** Raycast
- **Group:** `mac`
- **Platforms:** macOS and Windows with Raycast (checked on macOS only)
- **Listing URL:** `LISTING_URL_TBD` (will be `https://www.raycast.com/<handle>/linkopen`, where
  `<handle>` is the manifest's `author`)
- **Install button:** Get it from the Raycast Store
- **Source:** https://github.com/inlife/linkopen-integrations/tree/main/integrations/raycast/extension
- **Sends:** Nothing. Links are made on your device. (Search App Link Formats downloads the public
  list at linkopen.app/schemes.json.)

## Install

1. Open LinkOpen's page in the Raycast Store and select **Install Extension**, or open **Store** in
   Raycast and search for LinkOpen.
2. Type `app link` in Raycast to see the four commands.
3. Optional: in Raycast Settings → Extensions → LinkOpen, give **Convert Selected App Link** a hotkey.

## What it does

- **Convert Selected App Link:** select an app link in any app and run it. The LinkOpen link is
  copied, and the text stays selected, so pasting replaces it.
- **Convert App Link in Clipboard:** copy an app link, run it, paste the LinkOpen link.
- **Convert App Link:** a form with the app link and a choice: open the app right away, or show an
  **Open link** button first. The link shows up as you type.
- **Search App Link Formats:** how Slack, Obsidian, VS Code and other apps write their links, each
  with an example. Press Enter to start from it.

The two one-step commands make links that open the app right away. They leave anything that isn't an
app link alone, website links included, so running one twice doesn't wrap a LinkOpen link again.

## How it relates to the Raycast script page

`/integrations/raycast-script` is the same idea as a script you add by hand: one command, macOS only,
it needs the network because it calls the LinkOpen API, and it takes a typed link only. The extension
replaces it for almost everyone.

- Make `/integrations/raycast` the main Raycast page.
- Keep `/integrations/raycast-script` at its address, for people who'd rather run a script they can
  read and change. Start it with one line: "There's now an extension in the Raycast Store, with more
  commands and no network calls: [LinkOpen for Raycast](/integrations/raycast)."
- Both make the same links. Someone with both sees the script's **Copy LinkOpen Link** next to the
  extension's commands; the script can go.

## Screenshots

From `extension/metadata/`, 2000×1250 PNG, taken by the owner in Raycast (see `LISTING.md`):

1. `linkopen-1.png`: Convert App Link with an Obsidian link typed in and its LinkOpen link below.
2. `linkopen-2.png`: Search App Link Formats with Obsidian selected.
3. `linkopen-3.png`: Raycast's search with `app link` typed and the four commands listed.
