# LinkOpen for Zapier

A Zapier integration built with the [Zapier Platform CLI](https://docs.zapier.com/platform/build-cli/overview).
No auth. Two actions, both calling `GET https://linkopen.app/api/link`:

| Action | Key | Inputs | Output |
|---|---|---|---|
| Make Link | `make_link` | `url` (app link), `mode` (`auto` or `manual`, default `auto`) | `link`, `url`, `mode` |
| Decode Link | `decode_link` | `link` (a LinkOpen link) | `link`, `url`, `mode` |

## Develop

```bash
npm ci
npm test            # mocked HTTP, runs offline
npm run validate    # Zapier's schema check, offline
```

## Publish

Needs a Zapier developer account and the owner's yes.

Run the CLI through `npx zapier-platform-cli@19.3.0`, the version `npm run validate` uses. Since
version 19 its command is `zapier-platform` only (`zapier` is gone), and `npx zapier` fetches an
unrelated placeholder package.

Steps 1–3 are done: the integration is App252444 (`.zapierapprc`), and version 1.0.0 is pushed, private.
Rule numbers are from Zapier's
[publishing requirements](https://docs.zapier.com/platform/publish/integration-publishing-requirements).

1. `npx zapier-platform-cli@19.3.0 login`.
2. In this folder: `npx zapier-platform-cli@19.3.0 register "LinkOpen"`. Answer the questions
   (category: Developer Tools; audience: public). This writes `.zapierapprc`; commit it.
3. `npx zapier-platform-cli@19.3.0 push`. The integration is now private to the account.
4. In the [developer platform](https://developer.zapier.com), Settings (the gear icon): fill in the
   fields from `LISTING.md`, and replace the description `register` stored.
5. Test Zaps (rule 5.3): each action needs a Classic Zap that is turned on, has at least one
   successful run in Zap History, and is never deleted. The free plan allows two-step Zaps, so make
   two, each with the trigger Schedule by Zapier, Every Day:
   - LinkOpen **Make Link**: App Link `obsidian://open?vault=Notes&file=Inbox`, Mode Auto. The test
     returns LinkOpen Link `https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA`.
   - LinkOpen **Decode Link**: LinkOpen Link `https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA`.
     The test returns App Link `obsidian://open?vault=Notes&file=Inbox`.

   Turn both on. Each run uses one task, so daily runs use about 62 of the free plan's 100 tasks a
   month. Hourly runs would use them up in two days, and Zapier would then hold the actions of every
   Zap in the account until the next billing period. One Zap with Make Link then Decode Link has
   three steps, which needs a paid plan.
6. Team (rule 7.2): invite hello@linkopen.app as an admin team member, and accept the invite from
   that mailbox.
7. Publishing → follow the checklist and submit, with the answers under "Publishing form" in
   `LISTING.md`.
8. Once approved, LinkOpen appears in Zapier's app directory with a Beta tag, and stays in Beta
   for 90 days.
