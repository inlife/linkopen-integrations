# Browser extension: page brief

- **Slug:** `browser`
- **Listings:** CHROME_URL_TBD (Chrome Web Store) · EDGE_URL_TBD (Edge Add-ons) ·
  FIREFOX_URL_TBD (Firefox Add-ons)
- **One sentence:** Right-click an app link in your browser and copy it as an https link that stays
  clickable in Notion, GitHub and email.
- **What it sends:** nothing. Links are made in the browser. It has no access to the sites you visit: it
  gets only the link or text you right-click, or what you paste into its popup.

## Install

1. Open the listing for your browser and add the extension.
2. Pin LinkOpen to the toolbar if you want the popup one click away. The right-click item works
   without it.

## Use

1. Right-click an app link, or select the text of one and right-click it. Choose **Copy as LinkOpen
   link** and paste.
2. Or click LinkOpen in the toolbar, paste an app link and press Enter. Choose **Ask first** if the page
   should show a button before it opens the app.

If the text isn't an app link, the popup opens and says why.

## Screenshots

In `store/screenshots/`, 1280 × 800, full bleed:

1. `1-menu.png`: the right-click item on a selected app link (the menu itself is drawn).
2. `2-popup.png`: the popup with a link just copied.
3. `3-ask-first.png`: the popup in dark mode, set to ask first.

## Notes for the page

- Needs Chrome or Edge 157, or Firefox 142 on a computer.
- The right-click item makes links that open the app right away. For a link that asks first, use the
  popup. On a website link, it copies a link that always asks first.
