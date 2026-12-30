# LinkOpen

Copy an https link to the line you're on. It stays clickable in Slack, Notion, GitHub and email, and
opens that line in the editor.

![The right-click menu in the editor with the LinkOpen commands](https://raw.githubusercontent.com/inlife/linkopen-integrations/main/integrations/vscode/images/menu.png)

## Commands

Open the Command Palette and type `LinkOpen`. All but the last are in the editor's right-click menu too.

| Command | What you get |
|---|---|
| **Copy LinkOpen Link to This Line** | A link for yourself: notes, tasks, a daily log. Opens the file at the line, or where the selection starts. |
| **Copy LinkOpen Team Link to This Line** | A link for other people. Opens the line or the selected lines in their own copy of the project. |
| **Convert Selection to LinkOpen Link** | Replaces a selected app link, such as `obsidian://open?vault=Notes`, with its https link. |
| **Convert Clipboard to LinkOpen Link** | The same for an app link you copied. |

No keys are set. To add one, open **Keyboard Shortcuts** and search for `LinkOpen`.

## Which link to copy

**A link to this line** holds the file's full path: `vscode://file/Users/you/my-app/src/index.js:12`.
It opens without this extension, but only where the file is at that same path, which usually means your
own machine. The path also shows your folder names to anyone you send it to.

**A team link** holds the project's name and the path inside it:
`vscode://linkopen.linkopen/my-app/src/index.js#L12-L20`. It opens on every machine that has the
project, wherever it's kept. The person who opens it needs:

- this extension. If it's missing, the editor offers to install it, then opens the link;
- the project, or the folder it's kept in, open in the window they used last. If it isn't, the extension
  says which project to open.

![Lines 12 to 20 selected after opening a team link](https://raw.githubusercontent.com/inlife/linkopen-integrations/main/integrations/vscode/images/team-link.png)

The project's name comes from the address of the Git remote `origin`, so renamed clones, worktrees and
forks all match. Without Git, it's the name of the open folder.

The editor asks before it lets LinkOpen open a team link. Tick **Do not ask me again for this extension**
to be asked only once. The link opens the file as it is in that person's copy, so on another branch the
lines can differ. For code people only need to read, a link from GitHub or GitLab is the better choice.

## Editors

VS Code 1.90 or later, Grok Build (formerly Cursor), Windsurf and other editors built on VS Code. A link
opens the editor it was copied in: a `vscode://` link opens VS Code, a `cursor://` link opens Grok Build.
So a team link is for people who use the same editor as you.

## Privacy

The extension makes links on your machine. It has no analytics and sends nothing anywhere. A link opens a
page on [linkopen.app](https://linkopen.app), which passes the app link to the editor; the link itself
holds everything, so nothing is stored. See the [privacy page](https://linkopen.app/privacy).

## Help

Write to [hello@linkopen.app](mailto:hello@linkopen.app) or open an
[issue](https://github.com/inlife/linkopen-integrations/issues). The
[source](https://github.com/inlife/linkopen-integrations/tree/main/integrations/vscode) is MIT licensed.
