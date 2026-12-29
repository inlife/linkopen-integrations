# API catalogs

Entries for lists of public APIs. The rules and the state of each list were checked on 2026-12-29.

| List | State | What to do |
|:---|:---|:---|
| [public-apis](https://github.com/public-apis/public-apis) | Merges new APIs every week | [Sent](https://github.com/public-apis/public-apis/pull/11211) on 2026-12-29 |
| [APIs.guru](https://apis.guru) | Has added no API since April 2023 | Optional: one form, don't expect an answer |
| [free-for-dev](https://github.com/ripienaar/free-for-dev) | Merges new entries, LinkOpen doesn't fit | Skip |

## public-apis

One pull request to `master`, one commit, one line. In `README.md`, section "URL Shorteners", between
Kutt and Lix.li:

```
| [LinkOpen](https://linkopen.app/integrations/api) | Turn app links like obsidian:// and slack:// into https links that stay clickable | No | Yes | Yes |
```

- **Commit:** `Add LinkOpen API to URL Shorteners`
- **Title:** `Add LinkOpen API`
- **Description:**

```
Adds LinkOpen to URL Shorteners. It turns app links such as obsidian:// and slack:// into https links that stay clickable in apps that only accept web links.

It's free and needs no key. I made it.

- [x] My submission is formatted according to the guidelines in the [contributing guide](/CONTRIBUTING.md)
- [x] My addition is ordered alphabetically
- [x] My submission has a useful description
- [x] The description does not have more than 100 characters
- [x] The description does not end with punctuation
- [x] Each table column is padded with one space on either side
- [x] I have searched the repository for any relevant issues or pull requests
- [x] Any category I am creating has the minimum requirement of 3 items
- [x] All changes have been squashed into a single commit
```

To open it in the browser: edit
[README.md](https://github.com/public-apis/public-apis/edit/master/README.md) (GitHub makes the fork),
add the line, use the commit message above, then "Propose changes" and "Create pull request".

LinkOpen doesn't shorten links: the app link is inside the https link, so it can be longer. "URL
Shorteners" is still the closest section. If a maintainer names another one, move the line there.

## APIs.guru

New APIs go through a [form](https://apis.guru/add-api/) that opens a GitHub issue, not a pull request.
"Add API" issues were last closed in October 2023 and over 4,000 issues are open. The issue:

- **Title:** `Add "LinkOpen" API`
- **Body:**

```
**Format**: openapi
**Official**: true
**Url**: https://linkopen.app/openapi.json
**Name**: LinkOpen
**Category**: developer_tools
**Logo**: https://linkopen.app/brand/icon-512.png
```

## free-for-dev

It lists hosted services with a free tier for people who run infrastructure. It turns away tools that
work in the browser and general tool sites, which is how LinkOpen would read. It also doesn't take
submissions written by an LLM, so if the owner wants to try anyway, they have to write it themselves.
