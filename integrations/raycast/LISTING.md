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

1. Install: `(cd ../../../packages/core && npm ci) && npm ci`.
2. Sign in and check the handle: `npx ray login`, then `npx ray profile`. `author` in `package.json`
   is `inlife`, a guess from the GitHub name; raycast.com has an account with that handle. If the
   profile shows another handle, put that one in `author`.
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

4. Take the screenshots, with `npm run dev` still running. In Raycast Settings, give **Capture
   Window** a hotkey. Pick one wallpaper with good contrast and keep the same theme throughout. Open
   each view, press the hotkey, tick **Save to Metadata**, and capture:
   1. **Convert App Link** with `obsidian://open?vault=Notes&file=Projects%2FRoadmap` typed in
   2. **Search App Link Formats** with Obsidian selected
   3. Raycast's search with `app link` typed; check that no personal results show

   They land in `metadata/` at 2000×1250. Name them `linkopen-1.png` to `linkopen-3.png`, in this
   order. Raycast's checks refuse other sizes and shots that show the development icon, so don't use
   another tool.
5. Move to the npm package, once `linkopen@0.1.2` is on npm:

   ```bash
   npm install linkopen@^0.1.2 && npm test && npm run lint && npm run build
   ```

   `package-lock.json` must no longer mention `packages/core`: Raycast builds the folder on its own.
6. Commit.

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
