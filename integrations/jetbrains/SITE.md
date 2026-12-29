# LinkOpen for JetBrains IDEs

**In one sentence:** Copy a link to a line of code from IntelliJ IDEA, WebStorm, PyCharm or another
JetBrains IDE; it stays clickable in Slack, Notion or GitHub and opens that line in the reader's IDE.

**Slug:** `jetbrains` · **Listing:** LISTING_URL_TBD (JetBrains Marketplace)

## Install

1. In the IDE, open **Settings → Plugins → Marketplace**, search for **LinkOpen** and click **Install**.
2. Right-click a line in the editor and choose **Copy LinkOpen Link**.
3. Paste the link anywhere.

To use the keyboard, find **Copy LinkOpen Link** under **Settings → Keymap** and give it a shortcut.

## Screenshots

Not taken yet; `LISTING.md` says how.

1. `screenshots/1-menu.png`: the editor's context menu with Copy LinkOpen Link.
2. `screenshots/2-copied.png`: the same line after the click, with the "LinkOpen link copied" hint.

## Notes for the page

- **What the reader needs:** the same kind of IDE (a link copied in WebStorm opens WebStorm), a project
  with the same name that they've opened before, and the JetBrains Toolbox App or a recent IDE's own
  link service to pass the link on.
- **Works across machines:** the link has the project's name and the path inside it, not the path on
  your disk.
- **Compared with the IDE's Toolbox URL:** that one is a `jetbrains://` link, which Slack or Notion show
  as plain text, and it opens one line too low
  ([IJPL-3839](https://youtrack.jetbrains.com/issue/IJPL-3839)).
- **Sends:** nothing. Links are made offline.
- **IDEs:** IntelliJ IDEA, PyCharm, WebStorm, PhpStorm, GoLand, RubyMine, CLion, Rider, RustRover,
  DataGrip, DataSpell and Android Studio, 2024.3 and later.
