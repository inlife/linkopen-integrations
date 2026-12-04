# LinkOpen

Select an app link, such as `obsidian://open?vault=Notes&file=Inbox` or `slack://channel?team=T0001&id=C0001`,
and click the LinkOpen button. PopClip copies its [LinkOpen](https://linkopen.app) link: an https
link that opens the app and stays clickable in Slack, Notion, GitHub, Google Docs and email, where
app links are plain text.

The button appears when the selection is a single link with a scheme other than http or https.

## Settings

**Link type:** _Open the app_ (the default) makes links that open the app as soon as they are
clicked. _Show an Open button_ makes links that show a page with an Open button first.

## Privacy

To make the link, the extension sends the selected link to the LinkOpen API at
`https://linkopen.app/api/link`. It sends nothing else. The API doesn't save the link; it works out
the LinkOpen link on each request. See [linkopen.app/integrations](https://linkopen.app/integrations).

## Changelog

- 1.1: the new LinkOpen icon, an arrow of dots.
- 1.0: first release.
