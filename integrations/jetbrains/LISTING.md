# JetBrains Marketplace listing text

Checked on 2026-12-29 against JetBrains'
[approval guidelines](https://plugins.jetbrains.com/docs/marketplace/jetbrains-marketplace-approval-guidelines.html)
and [listing advice](https://plugins.jetbrains.com/docs/marketplace/best-practices-for-listing.html).

The Marketplace reads the name, description, change notes, vendor and icon from the uploaded file
(`src/main/resources/META-INF/`). Change them there, not on the site: the next upload brings them back.

- **Name:** LinkOpen (free on 2026-12-29)
- **Plugin ID:** `app.linkopen` (free on 2026-12-29; permanent after the first upload)
- **Icon:** `pluginIcon.svg`, the site's favicon at 40×40 with JetBrains' padding
- **License:** MIT, https://github.com/inlife/linkopen-integrations/blob/main/LICENSE
- **Source code:** https://github.com/inlife/linkopen-integrations/tree/main/integrations/jetbrains
- **Tags:** Navigation, TeamWork, Productivity
- **Channel:** Stable (the default)
- **Contains ads:** no
- **Screenshots:** not taken yet, see below
- **Issue tracker:** https://github.com/inlife/linkopen-integrations/issues
- **Privacy policy:** https://linkopen.app/privacy

## Screenshots

Two, both at least 1200×760 and the same shape, in the IDE's default theme:

1. `screenshots/1-menu.png`: the editor's context menu with **Copy LinkOpen Link** highlighted.
2. `screenshots/2-copied.png`: the same line after the click, with the "LinkOpen link copied" hint.

`./gradlew runIde` opens an IDE with the plugin. It starts with JetBrains' User Agreement, which only the
owner can accept. Use a sample project: the project's name and code are in the picture.

## First upload

Only the first one is by hand. It needs a [JetBrains Account](https://account.jetbrains.com).

1. Build the file: `./gradlew buildPlugin` makes `build/distributions/linkopen-jetbrains-0.1.0.zip`.
2. Sign in at https://plugins.jetbrains.com, then your name → **Upload plugin**.
3. Accept the Marketplace Developer Agreement and make the vendor profile:
   - **Vendor ID:** `linkopen`. It can't be changed later.
   - **Public name:** LinkOpen
   - **Email:** hello@linkopen.app
   - **Website:** https://linkopen.app
   - **Trader or non-trader** under EU consumer law: the owner's own answer.
4. Upload the zip and fill in the form from the list above.
5. On the plugin's page, add the two screenshots, the issue tracker and the source link.
6. JetBrains reviews it. If there's no answer in 3 to 4 working days, write to marketplace@jetbrains.com.

## Signing

JetBrains signs every plugin it serves. Its docs also ask authors to sign theirs, and say an unsigned
one can show a warning when it's installed. To sign, make a key as in
[Plugin Signing](https://plugins.jetbrains.com/docs/intellij/plugin-signing.html), keep it out of the
repository, set `CERTIFICATE_CHAIN`, `PRIVATE_KEY` and `PRIVATE_KEY_PASSWORD`, run
`./gradlew signPlugin`, and upload `build/distributions/linkopen-jetbrains-0.1.0-signed.zip`.

## Later versions

Raise `version` in `build.gradle.kts`, change `<change-notes>` in `plugin.xml`, then
`PUBLISH_TOKEN=… ./gradlew publishPlugin` with a token from
https://plugins.jetbrains.com/author/me/tokens.
