# Launch kit

Texts and images for listing LinkOpen on AlternativeTo and SaaSHub, launching on Product Hunt and joining
awesome lists. Every rule was read on the sites on 2026-12-30. Sent that day: two of the awesome lists and mcpservers.org.

| # | Step | Waits for | Who |
|---|---|---|---|
| 1 | [SaaSHub](saashub.md) | nothing | owner: sign in and submit, then verify |
| 2 | [AlternativeTo](alternativeto.md), free queue | nothing | owner: account with a verified email |
| 3 | [Awesome lists](awesome-lists.md) 1 to 4 | nothing | owner's yes, then pull requests from `inlife`; the owner fills in the form for 3 |
| 4 | Add Chrome and Firefox to SaaSHub and AlternativeTo | the store reviews | owner |
| 5 | [Product Hunt](product-hunt.md) | all four of the below, and 18 January 2027 | owner: day, account, form, first comment |

## What Product Hunt waits for

| | State on 2026-12-30 |
|---|---|
| VS Code extension | live, [0.1.0](https://marketplace.visualstudio.com/items?itemName=linkopen.linkopen) |
| MCP server | live, at https://linkopen.app/mcp and on [npm](https://www.npmjs.com/package/linkopen-mcp) |
| Browser extension | **not live**: Chrome and Firefox are in review, Edge isn't submitted |
| Raycast extension | **not live**: [sent](https://github.com/raycast/extensions/pull/36277) on 2026-12-30, waiting for Raycast's review |

LinkOpen already [launched on Product Hunt](https://www.producthunt.com/products/linkopen) on 18 November 2026, so
this is a relaunch, and those need two months in between.

## Only the owner can

- make or sign in to the accounts, accept the sites' terms and pass their bot checks
- decide whether to pay for a faster review; nothing here needs it
- choose the launch day, and write the first comment in their own words

## Images

In [images](images). The same set serves all three sites: only Product Hunt publishes a screenshot size.

| File | Size | For |
|---|---|---|
| `icon-240.png` | 240 × 240 | Product Hunt logo |
| `icon-512.png` | 512 × 512, transparent corners | AlternativeTo and SaaSHub icon |
| `1-` to `6-….png` | 1270 × 760 | screenshots and Product Hunt gallery |

`npm install && npm run build` in that folder takes them again from the live site and the extensions' screenshots.
