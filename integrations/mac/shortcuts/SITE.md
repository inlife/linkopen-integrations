# LinkOpen for Apple Shortcuts

**One sentence:** A shortcut, "Copy as LinkOpen Link", that turns an app link from the share sheet,
the Services menu or the clipboard into a LinkOpen link on iPhone, iPad and Mac.

**Slug:** `shortcuts`
**Platforms:** iOS, iPadOS and macOS with the Shortcuts app
**Listing URL:** _TODO: the RoutineHub page_
**iCloud link:** _TODO: `https://www.icloud.com/shortcuts/…`, made by the owner (see `BUILD.md`)_

## How it works

- **Share sheet:** select or share an app link in Safari, Notes, Mail or any app, tap **Share**, then
  **Copy as LinkOpen Link**.
- **Mac Services menu:** select an app link in any app, then **Services › Copy as LinkOpen Link** from
  the app menu or the right-click menu. Give it a keyboard shortcut in System Settings › Keyboard ›
  Keyboard Shortcuts › Services.
- **Clipboard:** copy an app link, then run the shortcut from the Shortcuts app, a widget, the Action
  button, Siri or Spotlight.

The LinkOpen link is on the clipboard, with a "Copied" notification. If the input isn't an app link,
an alert says why. The shortcut sends the link to linkopen.app's API, which makes the same link as the
site, and sends nothing else. It replaces the manual recipe on the integrations page.

## Install

1. Open the iCloud link (or the RoutineHub page and tap **Get Shortcut**) on the iPhone, iPad or Mac.
2. Tap **Add Shortcut**. It syncs to your other devices through iCloud.
3. On a Mac, to use it from the Services menu, open the shortcut's details and check that **Use as
   Quick Action › Services Menu** is on.

## Screenshots

1. The share sheet over a selected app link, with **Copy as LinkOpen Link**.
2. The "Copied" notification with the LinkOpen link.
3. The shortcut in the Shortcuts editor, for people who want to see what it does.
