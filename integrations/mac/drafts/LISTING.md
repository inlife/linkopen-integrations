# Drafts Directory

Actions reach the Drafts Directory from inside Drafts: the action is made once in the app, then
shared from its edit view. Both need Drafts Pro. There is no separate Directory account; only the
Drafts install that shared the action can update it, so share it from the owner's Drafts.

## Make the action

1. In Drafts, open the action list, choose **+** (new action) and name it **LinkOpen**.
2. Set the icon to an arrow pointing up and right, as in the LinkOpen logo, and the tint
   to orange. Description: _Converts the selected app link
   into a LinkOpen link, or copies a LinkOpen link to this draft._
3. Under **Steps**, add a **Script** step (in the Advanced category). Paste the whole of
   `integrations/mac/drafts/linkopen.js`. Leave **Allow asynchronous execution** off.
4. Options: **After Success** _Default_, **Notification** _Error only_ (the script shows its own
   success message), **Log Level** _Errors_.
5. Save.

## Test it

1. Type `obsidian://open?vault=Notes&file=Inbox` in a draft, select it, run **LinkOpen**. The
   selection must become `https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA`.
2. Select ` slack://channel?team=T0001&id=C0001 ` with a space on each side, run it: the spaces stay
   and the link is `https://linkopen.app/1/slack%3A%2F%2Fchannel%3Fteam%3DT0001%26id%3DC0001`.
3. Select nothing and run it, paste into Safari's address bar, open it: Drafts opens this draft.
4. Select the word `hello` and run it: an error banner says "url must start with a scheme, like
   obsidian:", and the text is unchanged.

## Share

1. Edit the action (Mac: secondary-click it; iPhone and iPad: touch and hold), choose **Share to
   Drafts Directory**.
2. **Description** (Markdown):

   > App links like `obsidian://…`, `things:///…` or `drafts://open?uuid=…` aren't clickable in Slack,
   > Notion, GitHub or most email apps. LinkOpen turns them into https links that are clickable
   > everywhere and open the app.
   >
   > - **Text selected:** the selected app link becomes its LinkOpen link.
   > - **Nothing selected:** a LinkOpen link to the current draft is copied. Paste it into a task, a
   >   calendar event or a note; clicking it opens the draft on any of your devices.
   >
   > **Privacy:** the action sends the app link to the LinkOpen API (linkopen.app/api/link) to make
   > the link, and nothing else. LinkOpen doesn't save it.
   >
   > Links open the app straight away. For links that show an Open button first, edit the script
   > and set `MODE` to `'manual'`.
   >
   > More: https://linkopen.app/integrations

3. **Posted by:** LinkOpen
4. Leave **Unlisted** off, share, and copy the action's Directory URL into `SITE.md`.

To update it later, change the action and share it again with update notes (Drafts 26 or later).
