# Coda: how to publish

**What changed.** Coda is Superhuman Docs since July 2026, and the SDK calls Packs "plugins" since
October. Your Coda account, coda.io docs and the Packs gallery still work. Packs that people use in
docs go to the **Docs Gallery**. The **Superhuman Go Store** is a separate store for the Go assistant,
with a review; it's optional and comes last here.

**Account:** a Coda (Superhuman) account that owns the Pack. Everything below happens in it, so it's
the owner's to do. This Pack stays in the monorepo: only the compiled Pack is uploaded.

## Upload

In this folder, on `main`:

```bash
npm ci && npx shp register --open
```

This opens the page that makes an API token. Give the token to `npx shp register <token>`. It's saved
in `.coda.json`, which git ignores; never commit it.

```bash
npx shp create src/index.js --name "LinkOpen" --description "Make obsidian://, slack:// and other app links clickable anywhere"
```

This writes the Pack's ID to `.coda-pack.json`. Commit that file: later uploads need it.

```bash
npx shp upload src/index.js --notes "LinkOpen formula and App Link column format"
```

## Check it in a doc

These need the uploaded Pack, so nobody has seen them yet:

1. In a new doc, add the Pack: `npx shp create` prints its page, which has the button for it.
2. Type `=LinkOpen("slack://open")` on the page: it shows the https link, and clicking it opens Slack.
3. Make a table, set a column's type to **App Link**, and paste `obsidian://open?vault=Notes` into it: the
   cell shows a link. An empty cell stays empty.
4. Take the two screenshots in `SITE.md`.

## List and publish in the Docs Gallery

Open https://docs.superhuman.com/docs, click the workspace's name, then **Packs**, then **LinkOpen**. That's
the Plugin Studio. Then:

1. **Listing** tab: fill it in from the table below and add the screenshots. It shows the image sizes it wants.
2. Release the version:

   ```bash
   npx shp release src/index.js --useLatest --notes "First release"
   ```

3. **Share**, the **Publish** tab, **Publish** puts the Pack in the gallery. The
   [help page](https://help.superhuman.com/hc/en-us/articles/46210111941389-Share-or-publish-a-Pack)
   blocks automated reading, so check there whether the gallery reviews a free Pack first or needs a
   paid plan.

| Field | Text |
|---|---|
| Name | LinkOpen |
| Tagline or short description | Make obsidian://, slack:// and other app links clickable anywhere |
| Icon | `icon-200.png` |
| Category | Productivity, or the closest one offered |
| Support email | hello@linkopen.app |
| Website | https://linkopen.app |
| Privacy policy | https://linkopen.app/privacy |
| Terms | https://linkopen.app/terms |
| Pricing | Free |

**Description:**

> Links that open an app, such as obsidian://, slack://, vscode:// or zoommtg://, often stay plain text
> where people paste them. LinkOpen turns them into https links you can click.
>
> Use the LinkOpen() formula anywhere, or set a column's type to App Link and paste app links into it.
> Clicking a link opens the app right away; links to websites show a page with an Open button first.
>
> There's nothing to sign in to. The Pack makes the links itself, sends nothing anywhere and stores
> nothing. LinkOpen is free and open source: https://linkopen.app

## Superhuman Go Store, optional

It takes a separate publishing account on a team mailbox, added to the Pack as an admin, then **Submit
for verification**, which takes up to three business days and repeats for every release. It uses the
same fields plus a 1200 × 1200 image. Worth doing only if people ask for LinkOpen in Go: column formats
don't work there.
