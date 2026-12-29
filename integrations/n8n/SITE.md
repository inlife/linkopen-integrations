# LinkOpen for n8n

**In one sentence:** A LinkOpen node for n8n that makes LinkOpen links in your workflows, so app
links such as `obsidian://` or `vscode://` stay clickable wherever the workflow posts them.

**Slug:** `n8n` · **Listing:** LISTING_URL_TBD (npm `n8n-nodes-linkopen`; n8n's node panel once verified)

## Install

1. In n8n, open **Settings → Community nodes → Install** and enter `n8n-nodes-linkopen`. Until n8n
   verifies the node, this works only on self-hosted n8n with `N8N_UNVERIFIED_PACKAGES_ENABLED=true`.
   Once it's verified, it shows up in the nodes panel: search for **LinkOpen**.
2. Add the **LinkOpen** node and pick **Make Link**.
3. Map the app link into **App Link**, choose **Auto** or **Manual**, and use `{{ $json.link }}` in
   the next node.

**Decode Link** does the reverse. The node also works as a tool for n8n's AI Agent.

## Screenshots (to take with `npm run dev`)

1. `n8n-node.png`: the LinkOpen node open on Make Link, with App Link and Mode filled in.
2. `n8n-output.png`: the node's output after a test run, showing `link`, `url` and `mode`.
3. `n8n-workflow.png`: a whole workflow, for example "Webhook → LinkOpen → Slack".
