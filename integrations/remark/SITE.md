# remark plugin: page brief

- **Slug:** `remark`
- **Name:** remark (Docusaurus and Astro)
- **Listing:** https://www.npmjs.com/package/remark-linkopen
- **One sentence:** Turn the app links in your Docusaurus or Astro docs into https links that stay
  clickable everywhere, when the site is built.
- **Platforms:** Docusaurus, Astro, react-markdown, anything built on remark
- **Sends:** nothing. Links are made offline during the build.
- **Source:** https://github.com/inlife/linkopen-integrations/tree/main/integrations/remark

## Install

1. `npm install remark-linkopen`
2. Docusaurus: add it to `remarkPlugins` in `docusaurus.config.js`, for docs, blog and pages.
3. Astro 7: also `npm install @astrojs/markdown-satteri`, then pass `linkopen()` from `remark-linkopen/satteri` to `satteri({ mdastPlugins: [] })` in
   `astro.config.mjs`. Astro 6: add `remarkLinkopen` to `markdown.remarkPlugins`.

The snippets are in the README, and the two sites in `examples/` build with them.

## What to show

1. A snippet pair: the Markdown `[the roadmap](obsidian://open?vault=Notes&file=Projects%2FRoadmap)`
   and the HTML it becomes. Both are in the README; the link is real output.
2. The Docusaurus config.
3. The Astro config.

Plain code blocks are enough. A screenshot, if the page needs one: the example Docusaurus site with
the pointer on the link and the linkopen.app address in the browser's status bar.

## Notes for the page

- App links written out in the text stay as they are unless `bare: true` is set.
- `auto: false` makes links that show an Open button first.
- Image addresses stay as they are; markdown-it-linkopen changes them.
- One page could cover this and markdown-it as "Docs sites"; the setups differ, the behaviour doesn't.
