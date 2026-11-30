# Hookmark: dropped

Checked 2026-11-30 against Hookmark 7.3 and its docs. Hookmark has no way to add a "Copy as LinkOpen
link" command, so there is no Hookmark integration.

- **No custom copy actions or link formats.** Copy Link and Copy Markdown Link have fixed output
  (`[Name](hook://…)`), and Hookmark staff have said changing the format isn't possible
  (discourse.hookproductivity.com/t/6866). "Templates" are file templates for Hook to New, not link
  formats. There are no extensions or plug-ins.
- **The only hook is the per-app Get Address script** (Hookmark Pro, Scripts tab). It can run a shell
  command, so it could call the LinkOpen API, but it runs every time Hookmark is invoked in that app
  and its result becomes the stored bookmark. Every bookmark in that app would turn into a
  linkopen.app link, it would have to be set up app by app, and it would make a network call on each
  use. Not something to publish.
- **Outside Hookmark it works, with a side effect.** AppleScript and the Shortcuts action "Get Bookmark
  From Active Window" (Hookmark Pro, macOS 12+) return the current item's address, which the LinkOpen
  shortcut could convert. But that call bookmarks the item whether you want it or not
  (discourse.hookproductivity.com/t/7840), and for files it returns `hook://file/…` links that only
  open for people with Hookmark. People who want this can already do it with the Shortcuts
  integration on any app link Hookmark copies.

If Hookmark adds custom copy formats or actions later, this is worth another look.
