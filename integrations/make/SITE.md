# LinkOpen for Make

**In one sentence:** Make LinkOpen links in your Make scenarios, so app links such as `obsidian://`
or `vscode://` stay clickable in the messages, pages and emails your scenarios send.

**Slug:** `make` · **Listing:** LISTING_URL_TBD (Make app directory)

## Install

1. In a Make scenario, add a module and search for **LinkOpen** (listing link above). No connection
   is needed.
2. Pick **Make a Link**, map the app link into **App link**, and choose **Auto** or **Manual**.
3. Use the **LinkOpen link** output in the next module.

**Decode a Link** does the reverse: give it a LinkOpen link, get back the app link inside it.

## Screenshots (to take once the app is uploaded)

1. `make-module.png`: the Make a Link module open, with App link and Mode filled in.
2. `make-output.png`: the module's output bundle after a run, showing `link`, `url` and `mode`.
3. `make-scenario.png`: a whole scenario, for example "Watch Slack messages → LinkOpen → Notion".
