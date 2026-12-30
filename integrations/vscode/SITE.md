# LinkOpen for VS Code, Grok Build and Windsurf

**One sentence:** Copy an https link to the line you're on; it stays clickable in Slack, Notion and
GitHub, and opens that line in the editor, for you or for your team.

**Slug:** `vscode` · **Group:** `editors`
**Platforms:** VS Code 1.90 or later, Grok Build (formerly Cursor), Windsurf; macOS, Windows, Linux
**Sends:** Nothing. Links are made on the user's machine.
**Listing URLs:**
- VS Code Marketplace: https://marketplace.visualstudio.com/items?itemName=linkopen.linkopen (live since 2026-12-29)
- Open VSX (Grok Build, Windsurf, VSCodium): _published 2026-12-30, hidden until the namespace claim is granted;_
  `https://open-vsx.org/extension/linkopen/linkopen`

**Source:** `integrations/vscode/`

## How it works

Four commands, in the Command Palette under `LinkOpen`; the first three are in the right-click menu too:

- **Copy LinkOpen Link to This Line:** for yourself. Opens the file at the line, or where the selection
  starts.
- **Copy LinkOpen Team Link to This Line:** for other people. Opens the line or the selected lines in
  their own copy of the project.
- **Convert Selection to LinkOpen Link:** replaces a selected app link, such as
  `obsidian://open?vault=Notes`, with its https link.
- **Convert Clipboard to LinkOpen Link:** the same for an app link you copied.

A link opens the editor it was copied in: VS Code, Grok Build or another editor built on VS Code.

## Links for a team

An editor's own link to a file, `vscode://file/Users/you/my-app/src/index.js:12`, holds the full path on
your machine. For a teammate that path doesn't exist, and it shows them your folder names. So there are
two kinds of link:

| | Link to this line | Team link |
|---|---|---|
| App link | `vscode://file/Users/you/my-app/src/index.js:12` | `vscode://linkopen.linkopen/my-app/src/index.js#L12-L20` |
| Holds | the file's full path | the project's name and the path inside it |
| Opens on | your machine | every machine that has the project |
| The reader needs | nothing | the extension, and the project (or the folder it's kept in) open in the window they used last |

If the reader doesn't have the extension, the editor offers to install it and then opens the link. If the
project isn't open, the extension says which one to open.

The project's name comes from the address of the Git remote `origin`, so renamed clones, worktrees and
forks match; without Git it's the name of the open folder. The link opens the file as it is in the
reader's copy, so on another branch the lines can differ. For code people only need to read, a link from
GitHub or GitLab is the better choice.

## Install

1. In the editor, open **Extensions** and search for **LinkOpen**.
2. Click **Install**.
3. Right-click a line and choose **Copy LinkOpen Link to This Line**.

The editor asks before it lets LinkOpen open a team link, every time until you tick **Do not ask me again
for this extension**.

## Screenshots

In `images/`, 2560 × 1600, in the brand frame, taken in VS Code 1.125 with the site's own code:

1. `menu.png`: the right-click menu with the LinkOpen commands.
2. `team-link.png`: lines 12 to 20 selected after opening a team link.
3. `palette.png`: the four commands in the Command Palette.
