# LinkOpen for Logseq

Copy a link to any Logseq block that you can paste anywhere.

Logseq's own block links start with `logseq://`, and Notion, Slack, GitHub, Gmail and most other apps
don't make those clickable. This plugin copies the same link as an https link from
[LinkOpen](https://linkopen.app). Clicking it opens the block in Logseq.

![The Copy LinkOpen link command in Logseq's slash menu](./screenshots/slash-command.png)

## Copy a link

Any of these copies a link to the block:

- Right-click the block's bullet and choose **Copy LinkOpen link**.
- Type `/linkopen` in the block and press Enter.
- With the cursor in the block, open the command palette and run **Copy LinkOpen link**.

![Copy LinkOpen link at the end of a block's menu](./screenshots/block-menu.png)

## Good to know

- The link opens the block for people who have the same graph, under the same name, in Logseq on that
  device: you on your other computer, or a team with a shared graph. It doesn't publish the block.
- In a Markdown or Org graph the plugin writes the block's `id::` property, as Logseq's own **Copy
  block URL** does, so the link still works after a restart. Database graphs don't need it.
- Works in Logseq 2.x (database graphs) and 0.10.x (Markdown and Org graphs).

## Privacy

The plugin makes the link on your computer and sends nothing anywhere. The block's address, which
holds the graph's name and the block's ID, is inside the link itself, so anyone with the link can read
those two. LinkOpen has no account and no database. [Privacy policy](https://linkopen.app/privacy).

## Development

```bash
npm install
npm test
npm run build
```

Then turn on Developer mode in Logseq, open **Plugins → Load unpacked plugin** and pick this folder.

The source lives in [inlife/linkopen-integrations](https://github.com/inlife/linkopen-integrations/tree/main/integrations/logseq);
`inlife/logseq-linkopen` is a copy that holds the releases. Questions: hello@linkopen.app.

## License

MIT, see `LICENSE`.
