# Listing and publishing

Both stores build the listing from the package: the text is `README.md`, the rest is `package.json`.

- **Extension ID:** `linkopen.linkopen`. Team links contain it, so it can't change once the extension is
  out, and it has to be the same in both stores. 0.1.0 has been in the VS Code Marketplace
  since 2026-12-29, and was published to Open VSX on 2026-12-30 (hidden there until step 6 is done).
- **Name:** LinkOpen
- **Description:** Copy an https link to this line that opens in the editor, for you or your team, and
  make obsidian://, slack:// and other app links clickable anywhere.
- **Category:** Other · **Price:** Free · **License:** MIT
- **Tags:** deep link, permalink, share, copy link, url scheme, app link, slack, notion, obsidian
- **Icon:** `images/icon.png`, the brand kit's `icon-256.png`
- **Screenshots:** `images/menu.png` and `images/team-link.png`, shown in the README from this repo's
  `main` branch. `images/palette.png` is a spare.
- **Privacy:** https://linkopen.app/privacy · **Support:** hello@linkopen.app and GitHub issues

## Before publishing

1. Merge this branch and push `main`; the README's pictures load from there.
2. Build and test: `npm ci && npm test && npm run test:editor`. This makes `dist/linkopen.vsix`, the file
   both stores get.

## VS Code Marketplace

Needs a Microsoft account. Uploading the file needs no token and no Azure DevOps organization. (Microsoft
retires the global tokens `vsce publish` used on 2027-01-27.)

1. Sign in at https://marketplace.visualstudio.com/manage and click **Create publisher**: ID `linkopen`
   (it can't be changed), name `LinkOpen`. Set the logo to `images/icon.png` and the website to
   https://linkopen.app.
2. Click **New extension › Visual Studio Code** and upload `dist/linkopen.vsix`. The Marketplace checks it
   before it goes live.
3. Look at https://marketplace.visualstudio.com/items?itemName=linkopen.linkopen.

The verified badge for linkopen.app can be requested once the extension has been out for 6 months.

## Open VSX (Grok Build, Windsurf, VSCodium)

Needs a GitHub account and an Eclipse account that names the same GitHub user.

1. Register at https://accounts.eclipse.org/user/register and fill in **GitHub Username**.
2. Log in at https://open-vsx.org with GitHub. Under **Settings › Profile**, click **Log in with Eclipse**,
   then **Show Publisher Agreement**, read it and agree.
3. Under **Settings › Access Tokens**, generate a token.
4. In this folder, paste the token when the first line waits for it (it isn't shown):

   ```bash
   read -s OVSX_PAT && export OVSX_PAT
   npx ovsx@1.5.0 create-namespace linkopen
   npx ovsx@1.5.0 publish dist/linkopen.vsix
   ```

5. Look at https://open-vsx.org/extension/linkopen/linkopen.
6. Claim the namespace with an issue at https://github.com/EclipseFdn/open-vsx.org/issues/new/choose,
   option 1 (VS Code publisher with a repo). It's needed: the publisher also exists on the VS Code
   Marketplace, so Open VSX says "Published" but answers "Extension not found" until the claim is granted.
   [Sent](https://github.com/EclipseFdn/open-vsx.org/issues/18159) on 2026-12-30.

Grok Build (Cursor until 2026-11-30) shows extensions from Open VSX after its own malware check, so it can
take longer to appear there.

## After publishing

1. In VS Code and Grok Build, install LinkOpen from the Extensions view and copy a team link.
2. Uninstall it, open the link, and check that the editor offers to install it and then opens the file.
   This can't be checked before the extension is in the store.
3. Put the listing URLs in `SITE.md`.

Later versions can be published from GitHub Actions without tokens: both stores support Trusted Publishing
(`vsce publish --oidc`, `ovsx publish --trusted-publishing`).
