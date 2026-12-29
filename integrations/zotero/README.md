# LinkOpen for Zotero

Copy a link to any Zotero item that you can paste anywhere.

Zotero's own item links start with `zotero://`, and Notion, Slack, GitHub, Gmail and most other apps
don't make those clickable. This plugin copies the same link as an https link from
[LinkOpen](https://linkopen.app). Clicking it opens Zotero with the item selected.

## Install

1. Download `zotero-linkopen.xpi` from the
   [latest release](https://github.com/inlife/zotero-linkopen/releases/latest). In Firefox, right-click
   the file and choose **Save Link As…**, or Firefox tries to install it itself.
2. In Zotero, open **Tools → Plugins** and drag the file into the window.

Needs Zotero 8 or newer. Zotero installs updates by itself.

## Copy a link

Right-click an item and choose **Copy LinkOpen Link**. With several items selected, you get one link
per line.

## Good to know

- An item in **My Library** opens for you, on any computer where Zotero syncs with your account.
- An item in a **group library** opens for everyone in the group. To share an item with someone, put
  it in a group first.
- The link points to the item. It doesn't share the item's file or details.
- Items in feeds have no link, so the command is hidden there.

## Privacy

The plugin makes the link on your computer and sends nothing anywhere. The item's address, which holds
the item's key and the group's number, is inside the link itself. LinkOpen has no account and no
database. [Privacy policy](https://linkopen.app/privacy).

## Development

```bash
npm install
npm test
npm run build
```

`build/zotero-linkopen.xpi` is the plugin. The source lives in
[inlife/linkopen-integrations](https://github.com/inlife/linkopen-integrations/tree/main/integrations/zotero);
`inlife/zotero-linkopen` is a copy that holds the releases. Questions: hello@linkopen.app.

## License

MIT, see `LICENSE`.
