# Build the "Copy as LinkOpen Link" shortcut

Shortcuts can't be built reliably from a file, so this shortcut is made by hand once, on a Mac,
iPhone or iPad, then shared as an iCloud link. It syncs to your other devices through iCloud.

What it does: takes an app link from the share sheet, the Services menu on a Mac, or the clipboard
when it gets nothing, asks linkopen.app for the LinkOpen link, and copies it.

Takes about five minutes. Action names checked against Shortcuts on macOS 27 (iOS 27 names them the
same); iOS 17 and macOS 14 and later have every action used here.

## Steps

1. Open **Shortcuts** and create a shortcut (**+**). Name it **Copy as LinkOpen Link**.
2. Set the icon: an orange glyph of an arrow pointing up and right, as in the LinkOpen logo (search
   the glyphs for "arrow").
3. Open the shortcut's details (**ⓘ** on iPhone and iPad, the **ⓘ** sidebar on a Mac):
   - turn on **Show in Share Sheet**;
   - on a Mac, also turn on **Use as Quick Action** and tick **Services Menu**.

   An input action appears at the top: **Receive** _(input types)_ **from Share Sheet** (on a Mac:
   from Share Sheet and Quick Actions).
4. In that action, tap the input types, choose **Clear**, then pick only **Text** and **URLs**.
5. In the same action, set **If there's no input** to **Get Clipboard**.
6. Add a **Comment** action, right under the input action. Text: `Copy as LinkOpen Link 1.0 by
   LinkOpen (linkopen.app). Sends the app link to linkopen.app/api/link to make an https link, and
   nothing else.` RoutineHub's rules ask for attribution in a comment at the top.
7. Add **URL Encode** (search "encode"). It reads **URL Encode Shortcut Input**; leave it on
   **Encode**.
8. Add **URL**. Type `https://linkopen.app/api/link?url=` and then insert the **URL Encoded Text**
   variable right after the `=`, with no space.
9. Add **Get Contents of URL**. It picks up the URL from step 8. Leave the method on GET. When
   LinkOpen refuses an input, it answers with a short reason instead of a link; the next step
   tells the two apart.
10. Add **If**. Set it to **If Contents of URL begins with** `https://`. If the condition list only
    offers "has any value", tap the **Contents of URL** variable and set its type to **Text**.
11. Inside the If, add **Copy to Clipboard** with **Contents of URL**, then **Show Notification**
    with the text `Copied` and the **Contents of URL** variable after it.
12. Under **Otherwise**, add **Show Alert** with **Contents of URL** as its message. This shows
    LinkOpen's reason when the input isn't an app link.

The finished shortcut, top to bottom:

```
Receive Text and URLs from Share Sheet (and Quick Actions)
  If there's no input: Get Clipboard
Comment  Copy as LinkOpen Link 1.0 by LinkOpen (linkopen.app). …
URL Encode  Shortcut Input
URL  https://linkopen.app/api/link?url=[URL Encoded Text]
Get Contents of  [URL]
If  [Contents of URL]  begins with  https://
    Copy  [Contents of URL]  to Clipboard
    Show Notification  Copied [Contents of URL]
Otherwise
    Show Alert  [Contents of URL]
End If
```

For links that show an Open button before the app opens, add `&mode=manual` at the end of the URL
in step 8. Keep the shared version on the default (no `mode`).

## Check it

Run each check from the Shortcuts app with the input on the clipboard, then paste. The result must
match exactly. The first three catch a URL Encode step that leaves `&`, `+`, `#`, spaces or `%2F`
alone: each of those would change or cut the link.

| Copy this | Paste must give |
|---|---|
| `obsidian://open?vault=Notes&file=Inbox` | `https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA` |
| `obsidian://open?vault=My Notes&file=Projects%2FRoadmap#Next steps` | `https://linkopen.app/s/1kAHFkJ4AQHIPYC4FMDOh4A4AoCcYCsEGM4kBSAJgDEAlGAQwBMBbagBwGIoEAPOCJRJpIA` |
| `mailto:ann+news@example.com?subject=Hi there` | `https://linkopen.app/1/mailto%3Aann%2Bnews%40example.com%3Fsubject%3DHi%20there` |
| `slack://channel?team=T0001&id=C0001` | `https://linkopen.app/1/slack%3A%2F%2Fchannel%3Fteam%3DT0001%26id%3DC0001` |
| `hello` | an alert: "url must start with a scheme, like obsidian:" |

If `hello` stops the shortcut with a Shortcuts error instead of that alert, Get Contents of URL
treats LinkOpen's 400 answer as a failure on this OS version. The shortcut still copies nothing, so
it's fine to ship, but tell the controller so `SITE.md` describes it right.

Then try the share sheet: in Safari or Notes, select an app link, tap **Share**, choose **Copy as
LinkOpen Link**. On a Mac, select an app link in any app and choose **Services › Copy as LinkOpen
Link** from the app menu or the right-click menu.

Screenshots for `SITE.md` (RoutineHub has no screenshot field), taken while doing this:

1. The share sheet with **Copy as LinkOpen Link** on an app link.
2. The "Copied" notification.
3. The finished shortcut in the editor (all actions visible).

## Share it

1. On the shortcut, choose **Share › Copy iCloud Link** (iPhone: long-press the shortcut, then
   **Share**). The link looks like `https://www.icloud.com/shortcuts/<id>`.
2. Put that link in `SITE.md` and the RoutineHub listing (see `LISTING.md`).

A changed shortcut needs a new iCloud link: share it again and update RoutineHub with a new version.
