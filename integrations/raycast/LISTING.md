# Raycast Store

Raycast lists an extension when a pull request to `raycast/extensions` is merged. `npm run publish`
opens that pull request from the owner's GitHub. It copies everything in `extension/`, so `SITE.md`
and this file stay outside that folder. Rules checked on 2026-12-29:
https://developers.raycast.com/basics/prepare-an-extension-for-store

## Listing text

The Store reads it all from `extension/`: title, description, commands, categories and keywords from
`package.json`, the icon from `assets/icon.png` (the brand kit's `icon-512.png`), the page text from
`README.md`, version history from `CHANGELOG.md`, and screenshots from `metadata/`.

- **Title:** LinkOpen
- **Description:** Turn app links like obsidian://, slack:// and vscode:// into web links that stay
  clickable in Slack, Notion, GitHub and email.
- **Categories:** Productivity, Web

## Before publishing

Run everything in `integrations/raycast/extension`.

1. Install: `npm ci`.
2. Sign in: `npx ray login`. The owner's handle is `inlife`, the same as `author` in `package.json`
   (checked with `npx ray profile` on 2026-12-30).
3. Try it: `npm run dev` adds the extension to Raycast. Type `app link` and check:

   | Do this | Expect |
   |---|---|
   | Copy `slack://open`, run **Convert App Link in Clipboard** | "Copied LinkOpen Link"; the clipboard has `https://linkopen.app/1/slack%3A%2F%2Fopen` |
   | Run it again right away | "No app link in the clipboard"; the clipboard is unchanged |
   | Select `obsidian://open?vault=Notes&file=Inbox` in Notes, run **Convert Selected App Link** | the clipboard has `https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA` |
   | Select nothing, run it | "No app link selected" |
   | **Convert App Link**, type `slack://open`, choose **Show an Open link button first**, press ⌘↩ | the clipboard has `https://linkopen.app/0/slack%3A%2F%2Fopen` |
   | The same form with `hello` | an error under the field; nothing copied |
   | **Search App Link Formats**, type `zoom`, press ↩ | the form opens with Zoom's example |

4. Screenshots: done on 2026-12-30, in `extension/metadata/` (2000×1250). They're the owner's macOS window
   captures (⌘⇧4, Space, click) of the three views below, placed at 138, 74 on one orange gradient, with the green
   development icons in the third covered, as Raycast's own **Capture Window** hides them. To take them again, use that
   command (give it a hotkey, tick **Save to Metadata**) or the same steps:
   1. **Convert App Link** with `obsidian://open?vault=Notes&file=Projects%2FRoadmap` typed in
   2. **Search App Link Formats** with Obsidian selected
   3. Raycast's search with `app link` typed, without personal results
5. Run `node --test ../test/link.test.mjs`, `npm run lint` and `npm run build`, then commit. The build also puts itself
   in Raycast, so repeat step 3 on it. The tests are outside `extension/` because Raycast's review robot refuses them
   there; its rules are in https://github.com/raycast/extensions/blob/main/.greptile/config.json.

## Publish (needs the owner's yes)

1. `npm run publish`. It asks to authorize GitHub in the browser, then opens the pull request.
2. Put this in the pull request's description, and tick the checklist:

   > LinkOpen turns app links such as `obsidian://`, `slack://` and `vscode://` into https links that
   > stay clickable in Slack, Notion, GitHub and email. Four commands: convert an app link from a
   > form, the clipboard or the selected text, and search the link formats of popular apps.
   >
   > No setup, account or preferences. Links are made on the device with the open source `linkopen`
   > npm package; the only request is `GET https://linkopen.app/schemes.json` for the list of
   > formats. I'm the author of LinkOpen. Tested on macOS; not yet on Windows, but the
   > extension uses only cross-platform APIs.

   For **Screencast**, attach the three screenshots or a short recording of **Convert Selected App
   Link**.
3. Raycast's bot says the first review can take 10–15 business days. Answer comments within 14 days,
   or the pull request goes stale; it closes after 21. After fixing something, run `npm run publish`
   again.
4. When it's merged, the bot posts the Store link. Put it in `SITE.md` and on the board, and link
   GitHub at https://www.raycast.com/settings/account.

## Next versions

Change the code, add a `## [Title] - {PR_MERGE_DATE}` section at the top of `CHANGELOG.md`, and run
`npm run publish`. If someone changed the extension in Raycast's repo, the command stops: run
`npx @raycast/api@latest pull-contributions` first.
