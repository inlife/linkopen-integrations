# CLI and npm package: page brief

- **Slug:** `cli`
- **Listing:** https://www.npmjs.com/package/linkopen (live since 2026-11-30, v0.1.0) and the
  Homebrew tap https://github.com/inlife/homebrew-tap (live since 2026-11-30)
- **One sentence:** Make LinkOpen links from the terminal or from JavaScript, offline: the same links
  linkopen.app makes.

## Install

Terminal, no install:

```bash
npx linkopen 'obsidian://open?vault=Notes&file=Projects%2FRoadmap'
```

JavaScript:

```bash
npm install linkopen
```

```js
import { makeLink } from 'linkopen'

makeLink('obsidian://open?vault=Notes&file=Projects%2FRoadmap')
// https://linkopen.app/s/1kAHDkPYC4KYM6PAHAFATmAVlAxhGBSATAGIBKYAhgCYC2pADkA
```

Homebrew:

```bash
brew install inlife/tap/linkopen
```

## What to show

1. Convert the clipboard: `pbpaste | npx linkopen | pbcopy`.
2. A page with an Open button instead of opening the app at once: `npx linkopen --manual <url>`.
3. JSON for scripts, the same shape as the API: `npx linkopen --json <url>` prints
   `{"link":"…","url":"…","mode":"auto"}`.

Screenshots: these three as terminal frames, made with F2's screenshot frame once it exists. Plain
code blocks work too; a CLI page reads fine without images.

## Notes for the page

- Works offline; sends nothing anywhere.
- A refused URL (no scheme, or `javascript:`, `data:`, `vbscript:`) exits with code 1 and a message.
- Today's shell section on /integrations (curl to the API) can link here as the offline option.
