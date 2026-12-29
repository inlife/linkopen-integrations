# remark-linkopen

A [remark](https://github.com/remarkjs/remark) plugin that turns app links in Markdown, such as
`obsidian://`, `slack://` and `vscode://`, into [LinkOpen](https://linkopen.app) links when your site
is built.

```md
See [the roadmap](obsidian://open?vault=Notes&file=Projects%2FRoadmap).
```

becomes

```html
<p>See <a href="https://linkopen.app/s/1kAHDkPYC4KYM6PAHAFATmAVlAxhGBSATAGIBKYAhgCYC2pADkA">the roadmap</a>.</p>
```

An https link stays clickable where an app link doesn't: in feeds, emails and pages copied to Slack,
Notion or GitHub, and behind sanitizers. `react-markdown` and `rehype-sanitize`, for example, remove
the address of an app link and keep LinkOpen's.

The links are the ones [linkopen.app](https://linkopen.app) makes. The plugin makes them offline and
sends nothing anywhere.

## Install

```bash
npm install remark-linkopen
```

It needs Node 20 or later and is an ES module.

## Set it up

### Docusaurus

In `docusaurus.config.js`. Docs, blog and pages each have their own `remarkPlugins`:

```js
import remarkLinkopen from 'remark-linkopen'

export default {
    presets: [
        ['classic', {
            docs: { remarkPlugins: [remarkLinkopen] },
            blog: { remarkPlugins: [remarkLinkopen] },
            pages: { remarkPlugins: [remarkLinkopen] },
        }],
    ],
}
```

### Astro 7

Astro 7 renders Markdown with Sätteri, which takes the plugin from `remark-linkopen/satteri`. In
`astro.config.mjs`:

```js
import { satteri } from '@astrojs/markdown-satteri'
import { defineConfig } from 'astro/config'
import linkopen from 'remark-linkopen/satteri'

export default defineConfig({
    markdown: {
        processor: satteri({ mdastPlugins: [linkopen()] }),
    },
})
```

If your site uses the unified processor instead:

```js
import { unified } from '@astrojs/markdown-remark'
import { defineConfig } from 'astro/config'
import remarkLinkopen from 'remark-linkopen'

export default defineConfig({
    markdown: {
        processor: unified({ remarkPlugins: [remarkLinkopen] }),
    },
})
```

### Astro 6

```js
import { defineConfig } from 'astro/config'
import remarkLinkopen from 'remark-linkopen'

export default defineConfig({
    markdown: { remarkPlugins: [remarkLinkopen] },
})
```

### react-markdown

```jsx
<Markdown remarkPlugins={[remarkLinkopen]}>{markdown}</Markdown>
```

### remark and unified

```js
import { remark } from 'remark'
import remarkLinkopen from 'remark-linkopen'

String(await remark().use(remarkLinkopen).process('[Slack](slack://open)'))
// [Slack](https://linkopen.app/1/slack%3A%2F%2Fopen)
```

For VitePress and other markdown-it sites, use
[markdown-it-linkopen](https://www.npmjs.com/package/markdown-it-linkopen).

## Options

| Option | Default | What it does |
|---|---|---|
| `auto` | `true` | The link opens the app at once. With `false`, it shows a page with an Open button first. |
| `bare` | `false` | Also turns app links written out in the text, such as `obsidian://open?vault=Notes`, into links. Only links with `://` count. |

Pass them as remark plugins take options, `[remarkLinkopen, { bare: true }]`, or to the function for
Sätteri, `linkopen({ bare: true })`.

`bare` is off because a text can name an address without meaning a link, such as
`postgres://localhost/test`.

## What it changes

It changes the address in `[text](slack://open)`, `<slack://open>` and `[ref]: slack://open`, in
Markdown and MDX.

It leaves alone:

- links that work without it: `http:`, `https:`, `mailto:`, `tel:`, `sms:`, `irc:`, `ircs:`, `xmpp:`
- `file:`, `blob:`, `about:` and Docusaurus's `pathname:`
- `javascript:`, `data:` and `vbscript:`, which LinkOpen refuses
- code, images, and HTML or JSX attributes such as `<a href="slack://open">`

## Examples

[`examples/`](https://github.com/inlife/linkopen-integrations/tree/main/integrations/remark/examples)
has a small Docusaurus site and a small Astro site. CI builds both and checks their links.

## Releasing

For maintainers of this package.

1. Set `version` in `package.json`, add it to `CHANGELOG.md`, run `npm install` and merge.
2. On npmjs.com, open the package's Settings, Trusted publishing, and delete the GitHub Actions entry
   if it has expired. Add one: `inlife/linkopen-integrations`, workflow `d-remark.yml`, `npm publish`
   allowed. It expires if nothing is published within 2 days.
3. Push the tag `remark-linkopen@<version>` on the merged commit. The workflow publishes it.

The first version can't go this way, because a trusted publisher needs a package that exists. Publish
it from this folder with `npm publish`. That needs `linkopen` set to its npm version in
`package.json`, not `file:`; the command stops if it isn't.

## License

MIT
