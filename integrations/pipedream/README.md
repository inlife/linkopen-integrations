# LinkOpen for Pipedream

`components/linkopen/` is laid out as it will be in a pull request to
[PipedreamHQ/pipedream](https://github.com/PipedreamHQ/pipedream): copy that folder to
`components/linkopen/` in their repo. It follows their style (2 spaces, double quotes, semicolons),
not ours, because it's linted by their rules.

- `linkopen.app.mjs`: the app, no auth. `_makeRequest` calls `GET https://linkopen.app/api/link`; a
  bad input fails with the API's answer as the message, as Pipedream's `axios` does it (their
  guidelines say not to wrap API errors in `ConfigurationError`).
- `actions/make-link`: **Make Link** (`linkopen-make-link`), props `url` and `mode` (`auto` or `manual`).
- `actions/decode-link`: **Decode Link** (`linkopen-decode-link`), prop `link`.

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
third-party issue and pull request. Checked against their repo on 2026-12-29: the app request is
still a GitHub issue, and their pull request template says a PR for a new app is reviewed only
after the app is integrated (maintainers label early ones `blocked: app not registered`).

1. Open the app request with the title and body in `LISTING.md`.
2. Wait for Pipedream to create the app. Signs: a staff comment on the issue with
   https://pipedream.com/apps/linkopen, the `triaged` label, and a commit on their `master` named
   "Adding app scaffolding for linkopen" that adds `components/linkopen/linkopen.app.mjs` and
   `package.json` at version 0.0.1.
3. Optional: try the actions in your own Pipedream account, `pd login`, then
   `pd publish components/linkopen/actions/make-link/make-link.mjs --dev`. Before step 2 this fails
   with "Invalid app slug".
4. Fork their repo, branch from `master` after the scaffold commit, and copy
   `components/linkopen/` over the scaffold (our `package.json` is at 0.1.0, above the scaffold's
   0.0.1, because their guidelines want the app's package raised whenever a component changes). Run
   `pnpm install` so `pnpm-lock.yaml` picks up `@pipedream/platform`, then
   `pnpm exec eslint components/linkopen`.
5. Open the pull request with their template, "Closes #<issue>" in the summary and "Allow edits by
   maintainers" on. Say why Make Link is `readOnlyHint: true`: it stores nothing, and the same input
   always gives the same link. Reply to CodeRabbit's comments rather than resolving them.
