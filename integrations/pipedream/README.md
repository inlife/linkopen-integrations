# LinkOpen for Pipedream

`components/linkopen/` is laid out as it will be in a pull request to
[PipedreamHQ/pipedream](https://github.com/PipedreamHQ/pipedream): copy that folder to
`components/linkopen/` in their repo. It follows their style (2 spaces, double quotes, semicolons),
not ours, because it's linted by their rules.

- `linkopen.app.mjs`: the app, no auth. `_makeRequest` calls `GET https://linkopen.app/api/link` and
  turns the API's 400 message into a `ConfigurationError`.
- `actions/make-link`: **Make Link** (`linkopen-make-link`), props `url` and `mode` (`auto` or `manual`).
- `actions/decode-link`: **Decode Link** (`linkopen-decode-link`), prop `link`. Needs the API's
  `link=` parameter, a site task; until it ships, it fails with "url is missing".

Both return the API's answer: `{ link, url, mode }`.

The rest of this folder is ours and stays out of the pull request: `package.json` and the lockfile
for dev tools, `eslint.config.mjs` (Pipedream's rules for `.mjs` components, copied from their repo),
and `test/`.

## Develop

```bash
npm ci
npm run lint    # Pipedream's eslint rules
npm test        # mocked HTTP, runs offline
```

## Publish

Needs a GitHub account, a Pipedream account to try the actions, and the owner's yes for the
third-party issue and pull request.

1. Open Pipedream's app integration request for LinkOpen with the text in `LISTING.md`:
   https://github.com/PipedreamHQ/pipedream/issues/new?template=app---service-integration.md.
   Their pull request template says a PR for a new app is reviewed only after the app is integrated.
2. Optional, before the PR: try the actions in your own Pipedream account with the Pipedream CLI,
   `pd login`, then `pd publish components/linkopen/actions/make-link/make-link.mjs`.
3. Once Pipedream has added the app, fork their repo, copy `components/linkopen/` in, run their
   checks (`pnpm install -r`, `npx eslint components/linkopen`), and open the pull request with
   their template. New components start at version `0.0.1`.
