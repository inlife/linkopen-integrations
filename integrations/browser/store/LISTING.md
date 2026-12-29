# Publishing the browser extension

Checked against each store's docs on 2026-12-29. Nothing has been submitted.

## First, once

1. **`linkopen@0.1.2` on npm.** Then point the extension at it, so Mozilla's reviewers can build it from
   the source ZIP alone:

   ```bash
   cd integrations/browser
   rm .npmrc && npm install --save-dev linkopen@^0.1.2
   npm test && npm run test:chrome && npm run lint
   git commit -am "Browser extension: linkopen from npm"
   ```

2. **A paragraph on https://linkopen.app/privacy**, live before submitting. Chrome wants the policy to
   cover data that is only handled on the device, and to carry the Limited Use sentence:

   > The browser extension uses the link or text you right-click, and what you type into its popup, only
   > to make a LinkOpen link in your browser and put it on your clipboard. It stores nothing and sends
   > nothing. Its use of information received from Google APIs adheres to the Chrome Web Store User Data
   > Policy, including the Limited Use requirements.

3. **The packages:** `npm run package` makes `dist/linkopen-chrome.zip` (Chrome and Edge),
   `dist/linkopen-firefox.zip` and `dist/linkopen-firefox-source.zip`. Commit first: the source ZIP is
   made from the last commit.
4. **Right-click once yourself.** Load `dist/chrome` unpacked, select `obsidian://open?vault=Work` on
   any page, right-click, **Copy as LinkOpen link**, paste. The automatic check can't click Chrome's own
   menu.

Images: `store/screenshots/*.png` (1280 × 800, for all three stores), and from the brand kit
[icon-store-128.png](https://linkopen.app/brand/icon-store-128.png),
[icon-128.png](https://linkopen.app/brand/icon-128.png),
[icon-512.png](https://linkopen.app/brand/icon-512.png),
[tile-440x280.png](https://linkopen.app/brand/tile-440x280.png),
[tile-1400x560.png](https://linkopen.app/brand/tile-1400x560.png).

## Text for every store

**Name:** LinkOpen (from the manifest)

**Summary** (from the manifest, 121 characters; Chrome allows 132, Firefox 250):

> Copy app links like obsidian:// or slack:// as https links that stay clickable anywhere. Works offline and sends nothing.

**Description** (names no browser, as Edge requires):

```
LinkOpen turns app links such as obsidian://, slack://, vscode:// and zoommtg:// into https links that stay clickable in Notion, Slack, GitHub, Gmail and anywhere else that only allows web links.

Right-click an app link, or the text of one you've selected, and choose "Copy as LinkOpen link". The https link is on your clipboard, ready to paste.

Or open LinkOpen from the toolbar and paste an app link there. You choose what happens when someone clicks it: the app opens right away, or a page asks first.

When someone clicks the link, a page on linkopen.app passes the original link to the app. Links to websites always ask first.

Links are made on your computer, and the extension sends nothing anywhere. It has no access to the sites you visit: it gets only the link or text you right-click, or what you paste into it. It needs two permissions, one for the right-click item and one to put the link on your clipboard.

There's no account and no database. The app link is compressed into the https link itself, so nothing is stored and links don't expire. LinkOpen is free and open source: https://github.com/inlife/linkopen-integrations
```

**Single purpose** (Chrome, Edge):

> Copies an app link, such as obsidian:// or slack://, as an https link that stays clickable where only web links are allowed.

**Permission justifications** (Chrome, Edge):

- `contextMenus`:
  > Adds one item, "Copy as LinkOpen link", to the right-click menu of links and selected text. The extension receives only the link or text the user right-clicked, and only when they choose the item.
- `clipboardWrite`:
  > Puts the finished https link on the clipboard when the user chooses the right-click item. The click is handled in the service worker, which can write to the clipboard only with this permission. The extension never reads the clipboard.

**Remote code** (Chrome, Edge, if asked): No, I am not using remote code. Everything is in the package.

**Data usage** (Chrome, Edge): tick **Website content** only, then every certification under it.
Chrome's [user data FAQ](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq)
(question 3) asks to disclose data even when it's only processed on the device, and the extension reads
the link or text the user right-clicks. The listing will then say the extension handles website content.
Leaving it unticked reads better but goes against that answer.

**Privacy policy:** https://linkopen.app/privacy

**Website:** https://linkopen.app · **Support:** hello@linkopen.app

## Chrome Web Store

Needs: the developer account (have) with 2-Step Verification on and the contact email verified.

1. [Developer Dashboard](https://chrome.google.com/webstore/devconsole) → **Add new item** → upload
   `linkopen-chrome.zip`.
2. **Store listing:** the description above; category **Tools**; language English. Store icon
   `icon-store-128.png`; the three screenshots in order; small promo tile `tile-440x280.png`; marquee
   `tile-1400x560.png`. Homepage URL https://linkopen.app; support URL https://linkopen.app/contact;
   mature content off.
3. **Privacy:** single purpose, both justifications, remote code, data usage and the policy URL, as above.
4. **Distribution:** free, Public, all regions. If the account has no trader status yet, declare it in the
   account settings: trader or non-trader is the owner's call.
5. **Test instructions:** leave empty. They're for items that need a login.
6. **Submit for Review.** To pick the launch day, untick publishing automatically in the last dialog; an
   approved version then waits up to 30 days.

## Firefox Add-ons

Needs: a Mozilla account. The add-on's ID, `browser@linkopen.app`, can't change after the first upload.

1. [Developer Hub](https://addons.mozilla.org/developers/) → **Submit a New Add-on** → **On this site**.
2. **Select a file:** `linkopen-firefox.zip`. Platforms: Firefox only, not Firefox for Android.
3. "Do you need to submit source code?" **Yes** (it's bundled): `linkopen-firefox-source.zip`.
4. **Describe Add-on:** the summary and description above; category **Social & Communication**; support
   email and website; license **MIT**. Tick "This add-on has a privacy policy" and paste:
   > LinkOpen makes links in your browser. It uses the link or text you right-click, and what you type into its popup, only to make a link and put it on your clipboard. It stores nothing and sends nothing. The full policy: https://linkopen.app/privacy
5. **Notes for reviewers:**
   > To build: unzip the source, then "npm ci" and "npm run build" (Node 22 or later). The result is dist/firefox. The code is bundled with esbuild and not minified; the libraries are linkopen (ours, https://www.npmjs.com/package/linkopen) and lz-string.
   > To test: on any page select the text obsidian://open?vault=Work, right-click it and choose "Copy as LinkOpen link", then paste. Selecting other text opens the popup with the reason. No account is needed.
6. **Submit Version.** Then on the add-on's page: icon `icon-128.png`, the three screenshots in order, tags
   `links`, `productivity`.

## Edge Add-ons

Needs: a Partner Center developer account, registered with a personal Microsoft account. It's free. Choose
**Individual**: the type can't be changed later, and a company takes days to weeks to verify.

1. [Partner Center](https://partner.microsoft.com/dashboard/microsoftedge/overview) → **Create new
   extension** → upload `linkopen-chrome.zip`, the same file as for Chrome.
2. **Availability:** Public, all markets.
3. **Properties:** category **Productivity**; website and support contact as above; mature content off.
4. **Privacy:** the same answers as for Chrome.
5. **Store listings → English → Edit details:** the description above; logo `icon-512.png`; small tile
   `tile-440x280.png`; large tile `tile-1400x560.png`; the three screenshots. Search terms (7 at most):
   `app link`, `deep link`, `url scheme`, `clickable link`, `obsidian`, `slack`, `vscode`.
6. **Publish**, with these notes for certification:
   > No account is needed. On any page select the text obsidian://open?vault=Work, right-click it and choose "Copy as LinkOpen link", then paste. Selecting other text opens the popup with the reason.

   Review takes up to seven business days. Edge isn't installed on this Mac, so the extension hasn't run in
   it. Before submitting, load `dist/chrome` at `edge://extensions` and do the right-click check there too.

## After each listing is live

Put its URL in `SITE.md` and tell the controller. For a new version, raise `version` in `package.json`,
run the checks, `npm run package`, and upload the new files to the same items.
