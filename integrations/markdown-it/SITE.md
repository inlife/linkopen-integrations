# markdown-it plugin: page brief

- **Slug:** `markdown-it`
- **Name:** markdown-it (VitePress)
- **Listing:** https://www.npmjs.com/package/markdown-it-linkopen
- **One sentence:** Turn the app links in your VitePress docs into https links that stay clickable
  everywhere, when the site is built.
- **Platforms:** VitePress, anything built on markdown-it 14 or 15
- **Sends:** nothing. Links are made offline during the build.
- **Source:** https://github.com/inlife/linkopen-integrations/tree/main/integrations/markdown-it

## Install

1. `npm install markdown-it-linkopen`
2. In `.vitepress/config.js`, set `markdown: { config: md => md.use(linkopen) }`.

The snippets are in the README, and the site in `examples/vitepress` builds with them.

## What to show

1. A snippet pair: the Markdown `[the roadmap](obsidian://open?vault=Notes&file=Projects%2FRoadmap)`
   and the HTML it becomes. Both are in the README; the link is real output.
2. The VitePress config.

Plain code blocks are enough. A screenshot, if the page needs one: the example VitePress site with the
pointer on the link and the linkopen.app address in the browser's status bar.

## Notes for the page

- App links written out in the text stay as they are unless `bare: true` is set.
- `auto: false` makes links that show an Open button first.
- It changes image addresses too; remark-linkopen leaves them alone.
- One page could cover this and remark as "Docs sites"; the setups differ, the behaviour doesn't.
