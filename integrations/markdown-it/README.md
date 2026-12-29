# markdown-it-linkopen

A [markdown-it](https://github.com/markdown-it/markdown-it) plugin that turns app links in Markdown,
such as `obsidian://`, `slack://` and `vscode://`, into [LinkOpen](https://linkopen.app) links when
your site is built.

```md
See [the roadmap](obsidian://open?vault=Notes&file=Projects%2FRoadmap).
```

becomes

```html
<p>See <a href="https://linkopen.app/s/1kAHDkPYC4KYM6PAHAFATmAVlAxhGBSATAGIBKYAhgCYC2pADkA">the roadmap</a>.</p>
```

An https link stays clickable where an app link doesn't: in feeds, emails and pages copied to Slack,
Notion or GitHub, and behind HTML sanitizers.

The links are the ones [linkopen.app](https://linkopen.app) makes. The plugin makes them offline and
sends nothing anywhere.

## Install

```bash
npm install markdown-it-linkopen
```

It needs Node 20 or later and markdown-it 14 or 15, and is an ES module.

## Set it up

### VitePress

In `.vitepress/config.js`:

```js
import linkopen from 'markdown-it-linkopen'
import { defineConfig } from 'vitepress'

export default defineConfig({
    markdown: {
        config: md => md.use(linkopen),
    },
})
```

### markdown-it

```js
import MarkdownIt from 'markdown-it'
import linkopen from 'markdown-it-linkopen'

new MarkdownIt().use(linkopen).render('[Slack](slack://open)')
// <p><a href="https://linkopen.app/1/slack%3A%2F%2Fopen">Slack</a></p>
```

For Docusaurus, Astro and other remark sites, use
[remark-linkopen](https://www.npmjs.com/package/remark-linkopen).

## Options

| Option | Default | What it does |
|---|---|---|
| `auto` | `true` | The link opens the app at once. With `false`, it shows a page with an Open button first. |
| `bare` | `false` | Also turns app links written out in the text, such as `obsidian://open?vault=Notes`, into links. Only links with `://` count. |

Pass them as the second argument: `md.use(linkopen, { bare: true })`.

`bare` is off because a text can name an address without meaning a link, such as
`postgres://localhost/test`. It doesn't need markdown-it's `linkify`, and works next to it.

## What it changes

It changes the address in `[text](slack://open)`, `<slack://open>` and `[ref]: slack://open`.

It leaves alone:

- links that work without it: `http:`, `https:`, `mailto:`, `tel:`, `sms:`, `irc:`, `ircs:`, `xmpp:`
- `file:`, `blob:`, `about:` and Docusaurus's `pathname:`
- `javascript:`, `data:` and `vbscript:`, which LinkOpen refuses
- code, and HTML such as `<a href="slack://open">`

It wraps `md.normalizeLink`, so a plugin or a config that replaces that function has to come first.

## Example

[`examples/vitepress`](https://github.com/inlife/linkopen-integrations/tree/main/integrations/markdown-it/examples/vitepress)
is a small VitePress site. CI builds it and checks its links.

## Releasing

For maintainers of this package.

1. Set `version` in `package.json`, add it to `CHANGELOG.md`, run `npm install` and merge.
2. On npmjs.com, open the package's Settings, Trusted publishing, and delete the GitHub Actions entry
   if it has expired. Add one: `inlife/linkopen-integrations`, workflow `d-markdown-it.yml`,
   `npm publish` allowed. It expires if nothing is published within 2 days.
3. Push the tag `markdown-it-linkopen@<version>` on the merged commit. The workflow publishes it.

The first version can't go this way, because a trusted publisher needs a package that exists. Publish
it from this folder with `npm publish`. That needs `linkopen` set to its npm version in
`package.json`, not `file:`; the command stops if it isn't.

## License

MIT
