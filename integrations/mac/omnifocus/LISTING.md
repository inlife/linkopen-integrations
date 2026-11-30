# Sharing the OmniFocus plug-in

Omni has no directory or submission process for community plug-ins (checked 2026-11-30:
omni-automation.com lists only its own; there is no community page). Plug-ins are shared as a file
or an install link, and announced in two places:

1. **Omni forum, Automation category** (https://discourse.omnigroup.com/c/automation/44): a post
   with the text below. Needs a forum account.
2. **Learn OmniFocus plug-ins** (https://learnomnifocus.com/plug-ins/): a curated collection with no
   form. Ask them by email to include it, with the same text.

Both need a public download URL first: the file in this repo once it is public, or a GitHub release
asset. With that URL, the install link is
`omnifocus:///omnijs-install?path=<URL-encoded download URL>`, which hands the file to OmniFocus.

## Post

**Title:** Copy LinkOpen Link: share clickable links to OmniFocus tasks in Slack, Notion and GitHub

**Body:**

> `omnifocus:///task/…` links are plain text in Slack, Notion, GitHub, Google Docs and most email
> apps. This plug-in copies a LinkOpen link to the selected tasks or projects instead: an https link
> (`https://linkopen.app/…`) that is clickable everywhere and opens the task in OmniFocus.
>
> - Select one or more tasks or projects and choose **Automation › Copy LinkOpen Link**. One link
>   per item, one per line.
> - Works on Mac, iPhone and iPad. Needs OmniFocus Pro (Omni Automation).
> - Privacy: the plug-in sends the `omnifocus:///task/<id>` link to the LinkOpen API
>   (linkopen.app/api/link) to make the https link, and nothing else. LinkOpen doesn't save it.
> - Links open OmniFocus straight away. For links that show an Open button first, set `MODE` to
>   `'manual'` at the top of the plug-in.
>
> Install: _install link_ · Download: _download URL_ · Source: _repo URL_
>
> More: https://linkopen.app/integrations

## Steps

Needs: the owner's yes, OmniFocus Pro on a Mac or iPhone to test, a public download URL, and an Omni
forum account.

1. Test it: double-click `integrations/mac/omnifocus/LinkOpen.omnifocusjs` and install it. Select a
   task, run **Automation › Copy LinkOpen Link**, paste into Notes: the link must open
   `https://linkopen.app/…` and then OmniFocus at that task. Do the same with a project selected in
   the Projects perspective, and with two tasks selected (two lines). Turn off Wi-Fi and run it: an
   alert must say why it failed.
2. Make the download URL public (the repo or a GitHub release), and fill in the install link above
   and in `SITE.md`.
3. Post on the Omni forum; email Learn OmniFocus.
4. Put the forum post URL in `SITE.md` as the listing URL.
