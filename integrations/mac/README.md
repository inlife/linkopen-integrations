# LinkOpen Mac pack

Small LinkOpen integrations for Mac (and iPhone and iPad) tools. Each one sends the app link to
`GET https://linkopen.app/api/link` and uses the link it gets back, so every link matches the site's.
They send nothing else anywhere.

| Folder | Tool | What it does | Ships to |
|---|---|---|---|
| `alfred/` | Alfred 5+ | `linkopen` keyword and a hotkey: convert the argument, the selection or the clipboard, and copy | Alfred Gallery |
| `popclip/` | PopClip | a button on a selected app link that copies its LinkOpen link | PopClip Extensions Directory |
| `shortcuts/` | Apple Shortcuts | "Copy as LinkOpen Link" in the share sheet and the Services menu | RoutineHub |
| `drafts/` | Drafts | convert the selected app link, or copy a LinkOpen link to the draft | Drafts Directory |
| `omnifocus/` | OmniFocus | copy a LinkOpen link to the selected tasks or projects | Omni forum and Learn OmniFocus (Omni has no directory) |

Hookmark is not here; see `hookmark.md` for why.

Each folder has a `SITE.md` (the brief for its page on linkopen.app) and a `LISTING.md` (the text
for its directory and the steps to submit it).

## Build and test

```bash
npm test        # runs every tool's script against mocks of its app, calling the live API
npm run build   # writes dist/LinkOpen.alfredworkflow
```

Tests need network access: the expected link is what linkopen.app returns for the same input, sent
correctly encoded. Node 20 or later, no dependencies.

## Icons

- **Alfred:** `alfred/icon.png` is the brand kit's 256 px icon, https://linkopen.app/brand/icon-256.png,
  the size the Alfred Gallery asks for. Rebuild after changing it.
- **PopClip:** `linkopen.svg` is the lit arrow of the mark's small cut (the site's `public/favicon.svg`,
  drawn for 16 and 32 px), in one colour, as PopClip draws its buttons. A new icon ships as a new
  `popclip-v…` tag.
- **Drafts, Shortcuts, OmniFocus:** Drafts actions and shortcuts take only the app's own glyphs, and a
  single-file OmniFocus plug-in only an SF Symbol in its `image`, so there is no brand file to use.
  Each uses an arrow pointing up and right, like the mark's, tinted orange (the nearest to its amber)
  where the app has tints.
