# PopClip Extensions Directory

The directory reads the extension from a public GitHub repo; there is no form and no pull request
(the old `pilotmoon/PopClip-Extensions` repo is closed to new extensions). The directory shows the
package's `README.md` as the extension's page and signs the download.

## Listing

The directory takes these from the package, so they are already written:

- **Name:** LinkOpen
- **Identifier:** `app.linkopen.popclip` (can never change)
- **Description** (from `Config.js`): Copy the LinkOpen link for a selected app link, such as
  obsidian:// or slack://, so it stays clickable in Slack, Notion, GitHub and email.
- **Keywords:** app link deep link url scheme obsidian slack notion clickable
- **App:** LinkOpen, https://linkopen.app
- **Page:** `LinkOpen.popclipext/README.md`, which says the selected link goes to linkopen.app, as
  the directory requires.
- **Demo (optional, for a featured slot):** `LinkOpen.popclipext/demo.mp4`, about 10 seconds, no
  sound, between 3:2 and 5:2: select `obsidian://…` in Notes, click LinkOpen, paste into Slack, click
  the link, Obsidian opens.

## Submit

Needs: the owner's yes, a public GitHub repo (this one, made public), and PopClip on a Mac to test.

1. Test it: double-click `integrations/mac/popclip/LinkOpen.popclipext`. PopClip warns that the
   extension is unsigned and uses the network; install it anyway. Select
   `obsidian://open?vault=Notes&file=Inbox` in any app, click the LinkOpen button, and paste: it must
   be `https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA`. Select a plain sentence and an
   `https://` link and check the button doesn't appear for them. Switch **Link type** in the
   extension's settings to the Open button and check the same link now comes out as
   `https://linkopen.app/s/0kAHDkPYC4KYM6PAHBJAdgIzADyA`. Note PopClip's build number (About
   PopClip); if it isn't 6285, set `popclip version` in `Config.js` to it, since the directory
   expects the build the extension was tested on.
2. Make the repo public on GitHub (owner).
3. Install the PopClip Directory GitHub app on the repo: https://github.com/apps/popclip-directory
4. Add `popclip-directory.yaml` at the repo root (a root file, so the controller adds it):

   ```yaml
   include: "integrations/mac/popclip/*.popclipext"
   versionPrefix: popclip-v
   ```

   The path can't change after the first submission, so the extension stays in
   `integrations/mac/popclip/LinkOpen.popclipext`. A front-page listing also wants a license at the
   repo root: the controller adds `LICENSE` (MIT, as in `package.json`).
5. Push a tag: `git tag popclip-v1.0 && git push origin popclip-v1.0`. Every later release needs a
   higher version (`popclip-v1.1`).
6. A "Submission Check" appears on the commit, then a manual review that can take a few days.
7. Once it's listed, put the extension's directory URL in `SITE.md`.

Limits the package meets: under 100 files, every file under 1 MiB, readable source.
