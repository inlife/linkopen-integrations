# LinkOpen for Zapier

**In one sentence:** Make LinkOpen links in your Zaps, so app links such as `obsidian://` or
`vscode://` stay clickable in the Slack messages, Notion pages and emails your Zaps write.

**Slug:** `zapier` · **Listing:** LISTING_URL_TBD (Zapier app directory)

## Install

1. Open the LinkOpen app on Zapier (listing link above) and click **Connect**. No account or key is
   needed.
2. In a Zap, add an action step, pick **LinkOpen** and then **Make Link**.
3. Map the app link from an earlier step into **App Link**, pick **Auto** or **Manual**, and use the
   **LinkOpen Link** output in the next step.

**Decode Link** does the reverse: give it a LinkOpen link, get back the app link inside it.

## Screenshots (to take once the app is pushed)

1. `zapier-action.png`: the Make Link step set up, with App Link and Mode filled in.
2. `zapier-test.png`: the step's test result showing `link`, `url` and `mode`.
3. `zapier-zap.png`: a whole Zap, for example "New Slack message → LinkOpen Make Link → Post to Notion".
