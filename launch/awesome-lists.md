# Awesome lists

Best first, checked on 2026-12-30. None of them mentions LinkOpen yet. Pull requests come from `inlife`, one per
list.

| # | List | Item | Do we meet the rules? |
|---|---|---|---|
| 1 | [awesome-obsidian](https://github.com/thebigby10/awesome-obsidian) | Obsidian plugin | yes, [sent](https://github.com/thebigby10/awesome-obsidian/pull/89) on 2026-12-30 |
| 2 | [remark plugins](https://github.com/remarkjs/remark/blob/main/doc/plugins.md) | `remark-linkopen` | yes |
| 3 | [wong2/awesome-mcp-servers](https://github.com/wong2/awesome-mcp-servers) | MCP server | yes, submitted on 2026-12-30 |
| 4 | [public-api-lists](https://github.com/public-api-lists/public-api-lists) | API | yes, slow queue; [sent](https://github.com/public-api-lists/public-api-lists/pull/1326) on 2026-12-30 |
| 5 | [awesome-cli-apps-in-a-csv](https://github.com/toolleeo/awesome-cli-apps-in-a-csv) | command line tool | yes, but over 600 pull requests are waiting |

None of the five asks for a minimum age or number of stars.

## 1. awesome-obsidian

[Rules](https://github.com/thebigby10/awesome-obsidian/blob/main/CONTRIBUTING.md): one item per pull request, one factual
sentence, a direct link, updated in the last 12 months, alphabetical order. The section isn't sorted today and new
entries sit at its end, so add it there. Merges daily.

- **Where:** `README.md`, end of **Editor & Writing Enhancements**
- **Title:** `Add LinkOpen to Editor & Writing Enhancements`

```markdown
* **[LinkOpen](https://github.com/inlife/obsidian-linkopen)** — Copies an https link to the current note, heading, or block that stays clickable in apps that only accept web links.
```

## 2. remark plugins

[Rules](https://github.com/remarkjs/.github/blob/main/contributing.md): fill in their template and say why it belongs.
Their template has the author agree to the code of conduct, so the owner says yes first.
Reviewers read the plugin's code, and turn away plugins that produce HTML, which belong in rehype. Ours only changes
link addresses in the Markdown tree.

- **Where:** `doc/plugins.md`, after `remark-linkify-regex`, before `remark-lint`
- **Title:** `` Add `remark-linkopen` to list of plugins ``

```markdown
* 🟢 [`remark-linkopen`](https://github.com/inlife/linkopen-integrations/tree/main/integrations/remark)
  — turn app links such as `obsidian://` into https links
```

> Adds `remark-linkopen`, which changes the address of links such as `obsidian://` and `slack://` to an https link that
> opens the app. `rehype-sanitize`, for example, removes the address of such links. It works on the Markdown tree and adds no HTML.
> I made it.

## 3. wong2/awesome-mcp-servers

It takes no pull requests, only the form at https://mcpservers.org/submit. Free, reviewed within two weeks; skip the $39
option. Submitted on 2026-12-30 with the answers below and "No authentication"; the answer goes to hello@linkopen.app.

| Field | Answer |
|---|---|
| Server Name | `LinkOpen` |
| Category | Productivity |
| Short Description | `Turn app links such as obsidian://, slack:// and vscode:// into https links that stay clickable anywhere, and read them back.` |
| Repository, Website or Documentation | `https://github.com/inlife/linkopen-integrations/tree/main/integrations/mcp` |
| Official MCP Registry Name | `io.github.inlife/linkopen` |
| Supports remote connections | yes: `https://linkopen.app/mcp` |
| Contact Email | `hello@linkopen.app` |

## 4. public-api-lists

[Rules](https://github.com/public-api-lists/public-api-lists/blob/master/.github/CONTRIBUTING.md): free public APIs, no
marketing, alphabetical, no full stop at the end, one commit, and their template. A check runs on every pull request.
The last merges were on 14 September, and over 500 are waiting.

- **Where:** `README.md`, **URL Shorteners**, after Bitly, before Rebrandly
- **Title:** `Add LinkOpen API`

```markdown
| [LinkOpen](https://linkopen.app/integrations/api) | Turn app links like obsidian:// and slack:// into https links that stay clickable | No | Yes | Yes |
```

## 5. awesome-cli-apps-in-a-csv

[Rules](https://github.com/toolleeo/awesome-cli-apps-in-a-csv/blob/master/CONTRIBUTING.md): change the CSV file, not the
README. Only four pull requests were merged since April, the last on 10 November, so do this one last.

- **Where:** `data/apps.csv`, a new last line (the file has no line break at its end, so add one first)
- **Title:** `Add linkopen (productivity category)`

```csv
productivity,linkopen,https://www.npmjs.com/package/linkopen,https://github.com/inlife/linkopen-integrations,"Turns app links such as obsidian:// and slack:// into https links that stay clickable in apps that only accept web links."
```

## Later

| List | Waits for |
|---|---|
| [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | Glama: [steps 4 and 5](../integrations/mcp/PUBLISHING.md#4-glama-owner-github-sign-in) |
| [awesome-raycast](https://github.com/j3lte/awesome-raycast) | the extension in Raycast's store |
| [awesome-logseq](https://github.com/logseq/awesome-logseq) | the plugin in Logseq's marketplace |
| [awesome-vscode](https://github.com/viatsko/awesome-vscode) | a few thousand installs; the owner closes newer ones |

## Left out

| List | Why |
|---|---|
| [MohamedElashri/awesome-zotero](https://github.com/MohamedElashri/awesome-zotero) | no AI help in a contribution, and projects at least two months old |
| [free-for-dev](https://github.com/ripienaar/free-for-dev) | no AI-written pull requests, no converters |
| [awesome-readme](https://github.com/matiassingers/awesome-readme) | text written by a person, tools people already use widely |
| [awesome-badges](https://github.com/badges/awesome-badges) | three months public and three independent projects using it |
| [awesome-docusaurus](https://github.com/webbertakken/awesome-docusaurus) | plugin names must start with `docusaurus-plugin-` |
