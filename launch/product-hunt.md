# Product Hunt

**Don't launch yet.** It waits for all of these:

| | State on 2026-12-30 |
|---|---|
| VS Code extension, MCP server | live |
| Chrome and Firefox extensions | not live, in review |
| Raycast extension | not live: needs the owner's check and screenshots, then Raycast's review |
| Two months since the last launch | from **18 January 2027** |

## This is a relaunch

LinkOpen [launched on 18 November 2026](https://www.producthunt.com/products/linkopen) with 3 points. Product Hunt
allows [another launch](https://help.producthunt.com/en/articles/17734411-7-relaunch-your-product) after two months if
there's a major update, and names a browser extension as an example. Before that date it takes a request their team
reviews. So:

- keep the address `https://linkopen.app` and pick LinkOpen in the **Launching again?** box
- lead with what's new instead of repeating the first launch

## Steps for the owner

1. Use the personal account `inlife`, with a verified email and a
   [full profile](https://help.producthunt.com/en/articles/3615694-community-guidelines): name, photo, headline.
2. Pick a day [from tomorrow to 30 days ahead](https://help.producthunt.com/en/articles/17734355-3-set-your-goals-and-pick-your-launch-date),
   not a holiday. The launch goes live at 12:01 AM Pacific and runs all day, so keep that day free for answers.
3. Fill in the form with the texts below, rewrite the first comment in your own words, and choose **Schedule launch**.
4. On the day, ask people for feedback, never for upvotes: asking for them can get the launch or the account removed.

## The form

Limits from [Build your product page](https://help.producthunt.com/en/articles/17834537-4-build-your-product-page).

| Field | Limit | Answer |
|---|---|---|
| Link | direct, no shortener | `https://linkopen.app` |
| Name | 40 | `LinkOpen` |
| Tagline | 60 | below |
| Description | 500 | below |
| More links | optional | the Raycast, VS Code, Chrome and Firefox listings, `https://linkopen.app/integrations/mcp`, `https://github.com/inlife/linkopen` |
| Launch tags | 3 | Productivity, Developer Tools, Open Source |
| Logo | 240 × 240, 2 MB | `images/icon-240.png` |
| Gallery | 1270 × 760, 3 or more | below |
| Video, demo, promo code, shoutouts | optional | leave empty |
| Pricing | | Free |
| Role | | I made this |
| Company info | optional | Open source, with the GitHub address |

The tags exist as [topics](https://www.producthunt.com/topics/open-source) on the site; the form's own list needs a
sign-in, so check them there.

**Tagline** (58 of 60)

```text
Clickable app links from Raycast, VS Code and your browser
```

**Description** (434 of 500)

```text
LinkOpen turns app links like obsidian:// and slack:// into https links that stay clickable in Notion, GitHub and email. New since our first launch: extensions for Raycast, VS Code, Chrome and Firefox, and an MCP server so AI assistants can make the links too. The extensions make links on your own computer. The app link sits inside the https link, so there's no account and no database, and links don't expire. Free and open source.
```

## Gallery

| # | Image | Caption |
|---|---|---|
| 1 | `images/1-converter.png` | Paste an app link, copy an https link that stays clickable |
| 2 | Raycast, **missing** | Convert the app link you copied or selected, from Raycast |
| 3 | `images/3-vscode.png` | Copy a link to the line you're on in VS Code |
| 4 | `images/2-browser-extension.png` | Make links from any page in Chrome and Firefox |
| 5 | `images/4-mcp.png` | Let Claude, Codex and other assistants make the links |
| 6 | `images/5-ask-first.png` | Choose whether a link opens right away or asks first |

The help pages don't mention captions, so use these as image descriptions if the form asks.

For image 2, wait for the owner's real screenshots, planned as `integrations/raycast/extension/metadata/linkopen-1.png`
to `-3.png`, and add one call to `beside()` in `images/build.js`.

## First comment

Up to 5,000 characters. This is a draft to rewrite: Product Hunt marks comments it takes for AI writing and lists
them last.

```text
Hi Product Hunt! I made LinkOpen because I got tired of app links that stop working when you paste them somewhere else. Notion, GitHub and Gmail only make web links clickable, so obsidian://, slack:// and vscode:// links end up as plain text. LinkOpen turns them into https links that open the app.

In November it was mostly a website. Now you can make the links where you already are:

- Raycast: convert the app link you copied or selected
- VS Code: copy a link to the line you're on, or a team link that opens the line in a teammate's own copy of the project
- Chrome and Firefox: right-click an app link and copy it as an https link
- MCP server: Claude, Codex and other assistants can make the links for you, with nothing to install

The extensions make links on your computer. There's no account and no database, because the app link is inside the https link. You choose whether it opens the app right away or asks first, and links to websites always ask first. It's free and MIT licensed.

It's for anyone who works in desktop apps and shares links in web ones.

Which app's links do you share most, and where do they break? I'd like to fix those next.
```

## Likely questions

**How is this different from a URL shortener?**
A shortener keeps your link in its database and sends people to a website. LinkOpen opens an app, and the link carries the app link inside it, so there's nothing to store.

**What if linkopen.app goes away?**
The links need the site to open an app. The app link inside can always be read back without it: `decodeLink` in the `linkopen` npm package does that offline. The site's code is open source too.

**Do you see my links?**
Links aren't stored. The site counts visits with Google Analytics and Vercel Analytics, but pages that open a shared link don't load Google Analytics, and Vercel gets the kind of app instead of the link. The [privacy page](https://linkopen.app/privacy) has the details.

**Are the links private?**
No. They're compressed, not encrypted. Anyone who has the link can read the app link in it.

**Can someone hide a bad website behind it?**
Links to websites never open by themselves. They show the address and a button first. `javascript:`, `data:` and `vbscript:` links are refused.

**What if I don't have the app?**
The page stays open and says the app might not be installed.

**Which apps work?**
Any app with its own link scheme. The site [lists the formats](https://linkopen.app/tools/url-scheme-registry) of 31, such as Slack, Obsidian, Zoom and Things.

**Does it work on a phone?**
Yes, if the app is installed there and handles the link. There's also a shortcut for iPhone and iPad that makes links.

**Why launch again?**
The first launch was the website. This one is the extensions and the MCP server.

**How do you make money?**
I don't. It's free, with no paid plan.
