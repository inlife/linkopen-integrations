# linkopen-integrations

Integrations for LinkOpen. The site is `~/Projects/00-personal/spx` (GitHub `inlife/linkopen`); the
Obsidian plugin is `~/Projects/00-personal/obsidian-linkopen`.

The plan, the progress board and the rules for every session are in
`/Users/inlife/Projects/00-personal/spx/docs/plans/2026-11-30-integrations.md`. Read its "Rules for
every session" and your direction's section before changing anything.

- Touch only your direction's folders. Root files (this file, README, .gitignore) belong to the
  controller chat; add CI as your own `.github/workflows/<id>.yml`.
- Every link must equal the site's: use `packages/core` (`"linkopen": "file:../../packages/core"`
  until it's on npm) or the API, and test against `packages/core/vectors.json`.
- Each package keeps its own `package.json` and lockfile. No npm workspaces, so parallel branches
  never share a lockfile.
- No npm publish, store submission, git remote or pull request to someone else's repo without the
  owner's yes, which comes through the controller.
- Code style follows `spx`: 4-space indent, single quotes, no semicolons, plain ESM where the
  platform allows it.
