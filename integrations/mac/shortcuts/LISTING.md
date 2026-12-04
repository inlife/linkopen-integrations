# RoutineHub

## Listing

RoutineHub's form (checked 2026-11-30): title, up to two categories, required apps, a brief
description of at most 100 characters, a Markdown description, NSFW, then per version: version
number, minimum iOS version, iCloud link and changelog. No screenshots; the icon comes from the
shortcut. No emoji.

- **Title:** Copy as LinkOpen Link
- **Categories:** Productivity, Utilities
- **Required apps:** none
- **Brief** (89 characters): Turn obsidian://, slack:// and other app links into links that stay clickable everywhere.
- **NSFW:** no
- **Version:** 1.0
- **Minimum iOS version:** 17
- **Changelog:** First release.

**Description:**

> App links like `obsidian://open?vault=Notes&file=Inbox`, `things:///show?id=today` or
> `slack://channel?team=T0001&id=C0001` open straight into an app, but Slack, Notion, GitHub, Google
> Docs and most email apps show them as plain text. LinkOpen turns them into https links that are
> clickable everywhere and open the app.
>
> **How to use it**
>
> - Share an app link from any app and choose Copy as LinkOpen Link.
> - On a Mac, select an app link anywhere and choose Services › Copy as LinkOpen Link.
> - Or copy an app link and run the shortcut from the Shortcuts app, a widget, Siri or the Action
>   button.
>
> The LinkOpen link is copied, ready to paste.
>
> **Privacy:** the shortcut sends the app link to the LinkOpen API (linkopen.app/api/link) to make the
> link, and nothing else. LinkOpen doesn't save the link.
>
> For links that show an Open button before the app opens, edit the shortcut and add `&mode=manual`
> to the end of the URL in the URL action.
>
> More: https://linkopen.app/integrations

## Submit

Needs: the owner's yes, a RoutineHub account, and the iCloud link from `BUILD.md`.

1. Build the shortcut and run the checks in `BUILD.md`, then copy its iCloud link.
2. Sign up at routinehub.co (email and password, then verify the email) and choose to add a
   shortcut.
3. Fill in the fields above and paste the iCloud link (it must start with
   `https://www.icloud.com/shortcuts/`). Agree to the rules: own work, attribution comment at the
   top (step 6 of `BUILD.md`), a title and description that say what it does.
4. Submit. Put the RoutineHub URL and the iCloud link in `SITE.md`.

For a new version: share the changed shortcut again for a new iCloud link, then add it to the
RoutineHub page as a new version with release notes.

**Next version, 1.1:** the live 1.0 still has the old icon, a green link glyph. Change the icon as in
step 2 of `BUILD.md`, then publish it as 1.1 with the changelog "New icon, to match LinkOpen's new
logo."
