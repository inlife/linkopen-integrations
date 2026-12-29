# LinkOpen for Chrome, Edge and Firefox

Right-click an app link (`obsidian://`, `slack://`, `vscode://`…) or app link text you've selected,
choose **Copy as LinkOpen link**, and paste an https link that stays clickable in Notion, GitHub and
email. The toolbar popup converts a link you paste, and lets you choose whether it opens the app right
away or asks first.

Links are made in the browser with the [`linkopen`](https://www.npmjs.com/package/linkopen) package
and are the same links linkopen.app makes. The extension sends nothing anywhere and stores nothing.

## Permissions

| Permission | Why |
|---|---|
| `contextMenus` | The right-click item. The extension gets only the link or text that was clicked. |
| `clipboardWrite` | Puts the link on the clipboard from the background, where there's no page to copy from. It never reads the clipboard. Chrome shows this one at install as "Modify data that you copy and paste". |

There is no access to any site. Text that isn't an app link opens the popup, which says why.

## Build

Needs Node 22 or later and npm, on any system. CI builds it on Ubuntu with Node 24.

```bash
npm ci
npm run build
```

`dist/chrome` is for Chrome and Edge, `dist/firefox` for Firefox. They differ only in the manifest keys
in `build.js`. esbuild bundles `src/` with `linkopen` and `lz-string`; nothing is minified. The Geist
fonts come unchanged from the `@fontsource-variable` packages.

To try it: `chrome://extensions` or `edge://extensions` → Developer mode → Load unpacked →
`dist/chrome`; `about:debugging#/runtime/this-firefox` → Load Temporary Add-on →
`dist/firefox/manifest.json`.

Chrome and Edge need version 157, the first whose service workers can write to the clipboard. Firefox
needs 142, the first that reads the "collects no data" declaration on every platform. Firefox for
Android isn't offered: it has no right-click menu for extensions.

## Check

```bash
npm test              # the links against vectors.json, and what's refused
npm run test:chrome   # the built extension in the Chrome on this machine, with a throwaway profile
npm run lint          # Mozilla's linter on dist/firefox
npm run screenshots   # redraws store/screenshots
npm run package       # the three ZIPs for the stores, in dist/
```

Store texts and the steps to publish are in [store/LISTING.md](store/LISTING.md).

## Later: app links on GitHub and Notion

GitHub and Notion show `obsidian://…` as plain text. The extension could make it clickable there:

- A switch per site in the popup asks for that site only, through `optional_host_permissions`
  (`https://github.com/*`, `https://www.notion.so/*`) and the optional `scripting` permission. Installing
  the extension still asks for nothing new, and saying no changes nothing else.
- Once allowed, `scripting.registerContentScripts` adds a script to that site. It finds the schemes
  LinkOpen lists (`schemes.json`, bundled) in plain text, skips anything being edited, and wraps each in
  a link to its LinkOpen page. A `MutationObserver` covers text that arrives later.
- Stores review extensions that change pages more strictly, so it ships as its own version, after the
  first one is approved, with its own justifications and a new look at the privacy answers.
