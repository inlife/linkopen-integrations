# LinkOpen for Coda

A Pack for [Coda](https://coda.io), which is called Superhuman Docs since July 2026. It turns app links
such as `obsidian://` or `slack://` into https links you can click in a doc.

- **`LinkOpen(url)`**: a formula. `LinkOpen("slack://open")` gives
  `https://linkopen.app/1/slack%3A%2F%2Fopen`. An empty value stays empty, and a link that can't be
  opened, such as `javascript:`, gives an error that says why.
- **App Link**: a column format. Paste app links into the column and each one shows as an https link.

A link opens the app as soon as someone clicks it. Links to websites show a page with an Open button
first, as on linkopen.app.

## Privacy

The Pack makes links with the open-source [`linkopen`](https://www.npmjs.com/package/linkopen) package.
It makes no network requests and needs no account. The app link is inside the https link itself.

## Development

It's built with [`@superhuman/plugins-sdk`](https://www.npmjs.com/package/@superhuman/plugins-sdk), the
new name of `@codahq/packs-sdk`.

```bash
npm install
npm test
npx shp validate src/index.js
npx shp execute src/index.js LinkOpen "slack://open"
```

`LISTING.md` has the steps to publish it. Questions: hello@linkopen.app.

## License

MIT, see `LICENSE`.
