# LinkOpen for Pipedream

**In one sentence:** LinkOpen actions for Pipedream workflows, so app links such as `obsidian://` or
`vscode://` stay clickable wherever your workflow posts them.

**Slug:** `pipedream` · **Listing:** LISTING_URL_TBD (https://pipedream.com/apps/linkopen once merged)

## Install

1. In a Pipedream workflow, add a step and search for **LinkOpen** (listing link above). No account
   connection is needed.
2. Pick **Make Link**, enter or map the app link, and choose `auto` or `manual`.
3. Use the step's `link` output in the next step.

**Decode Link** does the reverse: give it a LinkOpen link, get back the app link inside it.

## Screenshots (to take once the actions are live)

1. `pipedream-action.png`: the Make Link step with App Link and Mode filled in.
2. `pipedream-result.png`: the step's result after a test, showing `link`, `url` and `mode`.
