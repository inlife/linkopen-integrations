# Zapier listing text

Checked against Zapier's
[publishing requirements](https://docs.zapier.com/platform/publish/integration-publishing-requirements)
on 2026-12-04. Rule numbers below are theirs.

## Settings

The gear icon next to the integration's name in the developer platform.

- **Name:** LinkOpen
- **Description (140 characters max):** LinkOpen turns app links into https links that open the app and
  stay clickable anywhere.
  Rule 6.2: lead with the name, no URLs, and no mention of Zapier or other apps. `register` stored an
  older description; replace it with this one.
- **Homepage:** https://linkopen.app
- **Logo:** https://linkopen.app/brand/icon-512.png (512×512 transparent PNG; the branding guidelines
  ask for at least 512)
- **Intended audience:** public
- **Role:** employee
- **Category:** Developer Tools (second choice: Productivity)

## Publishing form

- **API documentation (rule 5.2):** https://linkopen.app/integrations/api and
  https://linkopen.app/openapi.json
- **Test account (rule 7.1):** there is none to give. Say in the form that LinkOpen has no accounts or
  logins, and its API is open.
- **Test Zaps (rule 5.3):** one per action, turned on, with a successful run (README step 5). Share
  them if Zapier asks.
- **Admin team member (rule 7.2):** hello@linkopen.app
- **Privacy policy:** https://linkopen.app/privacy
- **Support contact:** hello@linkopen.app
- **Primary colour:** #ffad33 (Amber, the arrow in the logo; see https://linkopen.app/brand). Zapier
  asks for it when the integration goes public and uses it as the background of the directory page.

## Actions

- **Make Link:** Turns an app link, such as obsidian:// or slack://, into an https link that stays
  clickable in any app.
- **Decode Link:** Finds the app link inside a LinkOpen link.
