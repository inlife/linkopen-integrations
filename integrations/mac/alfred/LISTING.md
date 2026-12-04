# Alfred Gallery

The Gallery takes workflows by invitation only (checked 2026-11-30, https://alfred.app/submit/):
share the workflow on the Alfred forum first, and once it is stable the Alfred team may invite you
to submit it. So there are two steps: a forum post now, a Gallery submission if invited.

## 1. Forum post

Needs: the owner's yes, an Alfred forum account, and the public download: the GitHub release
`alfred-v1.0` with `LinkOpen.alfredworkflow` attached. It waits as a draft on the repo's Releases
page; test the attached file in Alfred (**Test it first**, below), then click **Publish release**.

Post in **Share your Workflows** (https://www.alfredforum.com/forum/3-share-your-workflows/).

**Title:** LinkOpen: make obsidian://, slack:// and other app links clickable anywhere

**Body:**

> App links like `obsidian://open?vault=Notes&file=Inbox`, `things:///show?id=today` or
> `slack://channel?team=T0001&id=C0001` open straight into an app, but Slack, Notion, GitHub, Google
> Docs and most email apps show them as plain text. [LinkOpen](https://linkopen.app) turns them into
> https links that are clickable everywhere and open the app.
>
> **Usage**
>
> - Type `linkopen` and an app link, then press ↩. The LinkOpen link is copied.
> - Type just `linkopen` to convert the app link on the clipboard.
> - Configure the Hotkey to convert the selected app link in any app, or the clipboard when nothing
>   is selected.
>
> In the Workflow's Configuration you can change the keyword, and choose links that open the app at
> once or links that show an Open button first.
>
> **Privacy:** the workflow sends the app link to the LinkOpen API (linkopen.app/api/link) to make the
> link, and nothing else. LinkOpen doesn't save it.
>
> No dependencies: one zsh script using curl. Source: https://github.com/inlife/linkopen-integrations/tree/main/integrations/mac/alfred
>
> Download: https://github.com/inlife/linkopen-integrations/releases/tag/alfred-v1.0

Attach the three screenshots from `SITE.md`.

## 2. Gallery submission (only after an invitation)

Needs: the invitation, a GitHub account, the screenshots.

1. Open a pull request to https://github.com/alfredapp/gallery-edits adding
   `workflows/linkopen/linkopen/` with:
   - `icon.png`: a copy of `integrations/mac/alfred/icon.png`, the brand kit's 256 × 256 icon
   - `images/`: the screenshots
   - `readme.md`, below (Gallery style guide: Usage first, keywords in backticks)
2. Open a **Submit New Workflow** issue (https://github.com/alfredapp/gallery-edits/issues/new/choose)
   with: Homepage https://github.com/inlife/linkopen-integrations/tree/main/integrations/mac/alfred,
   Alfred Forum page _forum post URL_, Tags `links, clipboard, url-scheme, productivity`, no Homebrew
   dependencies. Tick the checks; the workflow meets them
   (keyword of 3+ characters and configurable, 256 px icon, no auto-updater, no downloads, no
   binaries).
3. Once it's live, put the Gallery URL in `SITE.md`.

For later versions: bump `version` in `alfred/info.plist`, rebuild, attach to a new release, and open
an **Update Existing Workflow** issue with the Gallery URL, the new version and a changelog.

**`readme.md` for gallery-edits:**

```markdown
## Usage

Turn an app link, such as `obsidian://open?vault=Notes&file=Inbox` or `slack://channel?team=T0001&id=C0001`, into a [LinkOpen](https://linkopen.app) link via the `linkopen` keyword. The link is copied, ready to paste into Slack, Notion, GitHub or email, where app links aren't clickable. With no argument, it converts the app link on the clipboard.

![Alfred search for linkopen](images/keyword.png)

Configure the Hotkey to convert the selected app link, or the clipboard when nothing is selected.

In the [Workflow’s Configuration](https://www.alfredapp.com/help/workflows/user-configuration/), choose the link type: links that open the app at once, or links that show an Open button first.

The workflow sends the app link to the LinkOpen API (linkopen.app/api/link) to make the link, and nothing else.
```

## Test it first

Needs Alfred with the Powerpack.

1. Download `LinkOpen.alfredworkflow` from the `alfred-v1.0` release (or run `npm run build` in
   `integrations/mac` and use `dist/LinkOpen.alfredworkflow`), double-click it and import.
2. Type `linkopen obsidian://open?vault=Notes&file=Inbox`, press ↩, paste: it must be
   `https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA`, with a "Copied LinkOpen link" notification.
3. Copy `slack://channel?team=T0001&id=C0001`, type `linkopen`, press ↩, paste:
   `https://linkopen.app/1/slack%3A%2F%2Fchannel%3Fteam%3DT0001%26id%3DC0001`.
4. Type `linkopen hello`, press ↩: a notification says "url must start with a scheme, like
   obsidian:", and the clipboard is unchanged.
5. Record a hotkey on the trigger, select an app link in Notes, press it: the link is converted.
6. In Configure Workflow, set Link type to "Show an Open button first" and repeat step 2: the link
   starts with `https://linkopen.app/s/0`.
