# linkopen

[LinkOpen](https://linkopen.app) turns app links such as `obsidian://`, `slack://` and `vscode://`
into https links that stay clickable in Notion, Slack, GitHub and Gmail. This package makes the same
links linkopen.app makes, byte for byte, without a network call. One dependency: `lz-string`.

## CLI

```bash
npx linkopen 'obsidian://open?vault=Notes&file=Projects%2FRoadmap'
# https://linkopen.app/s/1kAHDkPYC4KYM6PAHAFATmAVlAxhGBSATAGIBKYAhgCYC2pADkA
```

```bash
pbpaste | npx linkopen | pbcopy
```

To keep it installed: `npm install -g linkopen` or `brew install inlife/tap/linkopen`.

```
linkopen <url>... [--manual] [--json]
<command> | linkopen [--manual] [--json]
```

- With no `<url>`, it reads one URL per line from stdin.
- `--manual` makes a link that shows a page with an Open button instead of opening the app at once.
- `--json` prints `{"link", "url", "mode"}` per URL, the same as the API's `format=json`.
- A refused URL (no scheme, or `javascript:`, `data:`, `vbscript:`) prints a message that names it
  to stderr, or `{"url", "error"}` with `--json`, and the exit code is 1. The other URLs still print.

## Library

```js
import { makeLink, decodeLink } from 'linkopen'

makeLink('slack://open')
// 'https://linkopen.app/1/slack%3A%2F%2Fopen'

makeLink('slack://open', { auto: false })
// 'https://linkopen.app/0/slack%3A%2F%2Fopen'

decodeLink('https://linkopen.app/1/slack%3A%2F%2Fopen')
// { url: 'slack://open', auto: true }
```

- `makeLink(url, { auto = true })` returns the link. `auto: true` opens the app as soon as the page
  loads; `auto: false` shows a page with an Open button first. Website links (`http:`, `https:`)
  always get the Open button. It picks the compressed `/s/` form or the plain `/0/` and `/1/` form,
  whichever is shorter. It throws if the URL is empty, has no scheme, or uses `javascript:`, `data:`
  or `vbscript:`. It uses the URL exactly as given, so trim it first if it may carry spaces.
- `decodeLink(link)` reads a LinkOpen link back: `{ url, auto }`, where `auto` says whether the page
  opens the app at once. It reads links the way `GET /api/link?link=` does, with the same code. It
  takes the hosts the site redirects to linkopen.app too (`www.linkopen.app`, and
  `shortlink.studio`, the name before the rename), and `/0/` and `/1/` links that an app decoded on
  the way: `https://linkopen.app/1/altstore:/install?url=…` gives `altstore://install?url=…`. It
  throws for anything linkopen.app wouldn't open.
- `schemeOf(url)`, `isWebUrl(url)`, `isBlockedUrl(url)` and `isOpenableUrl(url)` are the checks the
  site uses. `schemeOf` reads the scheme the way browsers do.
- `LINK_ORIGIN` is `https://linkopen.app`.

Types ship in `index.d.ts`. The code is plain ES modules with no build step: it runs in Node 18.3
and later, and any bundler takes it into a browser build.

## Same links as the site

`src/codec.js`, `src/link-policy.js` and `src/make-link.js` are copies of the site's `utils/` files;
only the import paths differ. `decodeLink` wraps the site's `readLink` from `src/make-link.js`.

`vectors.json` holds inputs and the links linkopen.app makes for them, auto and manual, taken from
`GET https://linkopen.app/api/link`. It covers compressed links, the plain `/0/` and `/1/` form,
website links and refused inputs. Its `reads` are links and what `GET /api/link?link=` reads out
of them, including links an app decoded on the way and links it refuses. `npm test` checks this
package against both. A port to another language should pass them too:

```json
{
    "about": "…",
    "vectors": [
        { "url": "slack://open", "auto": "https://linkopen.app/1/slack%3A%2F%2Fopen", "manual": "https://linkopen.app/0/slack%3A%2F%2Fopen" },
        { "url": "javascript:alert(1)", "refused": true }
    ],
    "reads": [
        { "link": "https://linkopen.app/1/altstore:/install?url=x", "url": "altstore://install?url=x", "mode": "auto" },
        { "link": "https://linkopen.app/1/javascript:/alert(1)", "refused": true }
    ]
}
```

To check that the site still makes these links:

```bash
npm run vectors && git diff --exit-code vectors.json
```

The API trims the URL and refuses URLs longer than 2048 characters. `makeLink` does neither. The
CLI trims like the API but has no length limit.

## The dictionary

Compressed links replace common URL parts with tokens from a dictionary in `src/codec.js`. Links in
the wild depend on it, so it only grows: never change or remove an entry. A new entry ships on
linkopen.app first, then here, because every client's links have to open on the site.

## License

MIT
