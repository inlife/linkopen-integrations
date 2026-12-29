# Logseq: how to publish

**Accounts:** GitHub `inlife`. Logseq needs no account.

**Its own repo.** Logseq installs a plugin from the *latest* GitHub release of the repo in its
listing, and takes the version from that release's tag. This monorepo's latest release can be any
integration's, so the releases live in `inlife/logseq-linkopen`, a copy of this folder. The source
stays here; the copy is only ever pushed from here.

## Before the first release

`linkopen` 0.1.2 must be on npm. Then, in this folder, switch to it and commit:

```bash
rm .npmrc && npm install --save-dev linkopen@^0.1.2 && npm test
```

## Release

Run from the root of this repo, on `main`. The first time, create the copy:

```bash
gh repo create inlife/logseq-linkopen --public --homepage https://linkopen.app --description "Copy a link to a Logseq block that stays clickable in Slack, Notion, GitHub and email"
```

For every release, set the version in `package.json` (`npm version <x.y.z> --no-git-tag-version`),
commit, and push this folder with its tag:

```bash
sha=$(git subtree split --prefix=integrations/logseq) && git push https://github.com/inlife/logseq-linkopen.git $sha:refs/heads/main $sha:refs/tags/v1.0.0
```

The copy's Publish workflow tests, builds and attaches `logseq-linkopen.zip` to the release. Logseq
offers later releases to people who have the plugin; the listing doesn't change.

## List it in the marketplace, once

Open a pull request to [logseq/marketplace](https://github.com/logseq/marketplace) that adds two files.
Recent ones were merged in one to four days.

`packages/logseq-linkopen/icon.png`: this folder's `icon.png`.

`packages/logseq-linkopen/manifest.json`:

```json
{
    "title": "LinkOpen",
    "description": "Copy a link to a block that stays clickable in Slack, Notion, GitHub and email.",
    "author": "LinkOpen",
    "repo": "inlife/logseq-linkopen",
    "icon": "./icon.png",
    "supportsDB": true
}
```

**Title:** Add LinkOpen plugin

**Text,** under the headings of the pull request template:

> **Plugin GitHub repo URL:** https://github.com/inlife/logseq-linkopen
>
> Copies an https link to the current block, from the block's menu, the slash menu or the command
> palette. The link opens `logseq://graph/…?block-id=…` through linkopen.app, so it stays clickable in
> apps that only allow web links. It's made locally; the plugin makes no network calls.
>
> - The repo has a legal `package.json`.
> - The Publish workflow builds the release zip.
> - The release has the zip.
> - The README says how it works, with screenshots.
> - MIT license.
>
> Tested in Logseq 2.0.4 (database graph) and 0.10.15 (Markdown graph).

Tick the matching boxes in the template instead of pasting the list if it still has them.
