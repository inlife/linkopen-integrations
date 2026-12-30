# Zotero: how to publish

**Accounts:** GitHub `inlife`; a Zotero account for the forum post.

**Its own repo.** Every list below takes a plugin as one GitHub repo and reads its latest release,
and Zotero looks for updates in that release's `update.json`. This monorepo's latest release can be
any integration's, so the releases live in `inlife/zotero-linkopen`, a copy of this folder. The
source stays here; the copy is only ever pushed from here.

## Release

Run from the root of this repo, on `main`. The first time, create the copy:

```bash
gh repo create inlife/zotero-linkopen --public --homepage https://linkopen.app --description "Copy a link to a Zotero item that stays clickable in Slack, Notion, GitHub and email"
```

```bash
gh repo edit inlife/zotero-linkopen --add-topic zotero --add-topic zotero-plugin
```

For every release, set the version in `package.json` (`npm version <x.y.z> --no-git-tag-version`),
commit, and push this folder with its tag:

```bash
sha=$(git subtree split --prefix=integrations/zotero) && git push https://github.com/inlife/zotero-linkopen.git ${sha}:refs/heads/main ${sha}:refs/tags/v1.0.0
```

The copy's Publish workflow tests, builds and attaches `zotero-linkopen.xpi` and `update.json`.
Installed copies update themselves from there.

Then install the `.xpi` from the release in Zotero (**Tools → Plugins**, drag the file in), copy a
link, open it, and take the screenshot described in `SITE.md`.

**When Zotero 12 comes out,** Zotero turns the plugin off until it says it supports 12: check it
there, raise `strict_max_version` in `build.js`, and release.

## Where people find Zotero plugins

Zotero has no official directory yet; its [plugins page](https://www.zotero.org/support/plugins) says
one is planned and sends people to the forums. These lists are the ones in use, best first:

1. **Zotero Forums**, https://forums.zotero.org: a new discussion, with the text below.
2. **Zotero Plugins Atlas**, https://zoteroplugins.org/submit: give the repo's URL. It's added within
   minutes and graded on every release. The form has a bot check, so a person sends it.
   [Listed](https://zoteroplugins.org/p/zotero-linkopen) on 2026-12-30 with grade A, "recommended".
3. **Zotdex**, https://zotdex.jmgirard.com: its bot finds new repos with the `zotero-plugin` topic. To
   skip the wait, open an **Add a plugin** issue in `jmgirard/zotdex` with the repo's URL.
4. **Zotero Chinese community**, https://zotero-chinese.com/en/plugins: a **New plugin** issue in
   `zotero-chinese/zotero-plugins`, with the answers below.
   [Accepted](https://github.com/zotero-chinese/zotero-plugins/issues/550) on 2026-12-30.
5. **Add-on Market for Zotero**, a store inside Zotero: a pull request to `syt2/zotero-addons-scraper`
   that adds the file `addons/inlife@zotero-linkopen` with `{"tags": ["utility", "integration"]}`.
   [Accepted](https://github.com/syt2/zotero-addons-scraper/pull/402) on 2026-12-30.

### Forum post

**Title:** LinkOpen for Zotero: copy item links that stay clickable in Slack, Notion and email

> Zotero's item links start with zotero://, and most apps only make web links clickable. This plugin
> adds "Copy LinkOpen Link" to an item's right-click menu. It copies the same link as an https link,
> and clicking that opens Zotero with the item selected.
>
> It works for items in My Library, which open on your own computers, and in group libraries, which
> open for everyone in the group. The plugin is free and open source (MIT). It makes the link on your
> computer and sends nothing anywhere. Clicking the link opens a page on linkopen.app that passes the
> zotero:// link to Zotero.
>
> Zotero 8 to 11: https://github.com/inlife/zotero-linkopen
>
> I make LinkOpen, and I'd like to hear what's missing.

### Zotero Chinese community form

| Field | Answer |
|---|---|
| Plugin name | LinkOpen |
| Repository URL | https://github.com/inlife/zotero-linkopen (MIT, https://github.com/inlife/zotero-linkopen/blob/main/LICENSE) |
| Purpose | Copy a link to an item that stays clickable in apps that only allow web links, such as Slack, Notion and email. Clicking it opens Zotero with the item selected. |
| Release or download URL | https://github.com/inlife/zotero-linkopen/releases |
| Supported Zotero versions | 8, 9, 10, 11 |
| Pricing | 免费 / Free |
| Open-source status | 开源 / Open source |
| Plugin pricing notes | Free. No paid features, no account, no third-party fees. |
