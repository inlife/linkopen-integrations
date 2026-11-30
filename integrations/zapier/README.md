# LinkOpen for Zapier

A Zapier integration built with the [Zapier Platform CLI](https://docs.zapier.com/platform/build-cli/overview).
No auth. Two actions, both calling `GET https://linkopen.app/api/link`:

| Action | Key | Inputs | Output |
|---|---|---|---|
| Make Link | `make_link` | `url` (app link), `mode` (`auto` or `manual`, default `auto`) | `link`, `url`, `mode` |
| Decode Link | `decode_link` | `link` (a LinkOpen link) | `link`, `url`, `mode` |

Decode Link needs the API's `link=` parameter, which is a site task (see the A section of the
integrations plan). Until it ships on linkopen.app, Decode Link answers "url is missing".

## Develop

```bash
npm ci
npm test            # mocked HTTP, runs offline
npm run validate    # Zapier's schema check, offline
```

## Publish

Needs a Zapier developer account and the owner's yes. Public listing also needs the privacy page
(F2) and an icon (256×256 PNG, from F2's brand kit).

1. `npm install -g zapier-platform-cli` and `zapier login`.
2. In this folder: `zapier register "LinkOpen"`. Answer the questions (category: Developer Tools;
   audience: public). This writes `.zapierapprc`; commit it.
3. `zapier push`. The integration is now private to the account; try both actions in a Zap.
4. In the [developer platform](https://developer.zapier.com): Settings → icon, homepage
   `https://linkopen.app`, description and intro from `LISTING.md`; set the privacy policy URL.
5. Publishing → follow the checklist and submit for review. Zapier's
   [integration publishing requirements](https://docs.zapier.com/platform/publish/integration-publishing-requirements)
   ask for a test Zap that has run successfully for each action; the "Make Link" sample in `index.js`
   shows a working input. Decode Link can only pass once the site ships `link=`, so wait for that or
   remove Decode Link before submitting.
