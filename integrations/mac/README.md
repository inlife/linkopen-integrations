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

`assets/icon.svg` and `assets/icon.png` (512 px) are the site's favicon, drawn larger. Swap them for
the brand kit's icon once it exists, then rebuild.
