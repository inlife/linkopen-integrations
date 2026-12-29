import * as vscode from 'vscode'
import { convert, fileUrl, link, readTeamUrl, teamUrl } from './links.js'
import { findProject, projectOf } from './project.js'

const { commands, env, window, workspace } = vscode

export function activate(context) {
    const command = (name, action) => commands.registerCommand(`linkopen.${name}`, () => report(action))

    context.subscriptions.push(
        command('copyLink', copyLink),
        command('copyTeamLink', () => copyTeamLink(context.extension.id)),
        command('convertSelection', convertSelection),
        command('convertClipboard', convertClipboard),
        window.registerUriHandler({ handleUri: uri => report(() => openTeamLink(uri)) }),
    )
}

// Says how it went: the text an action returns, or why it failed
async function report(action) {
    try {
        const done = await action()
        if (done) window.setStatusBarMessage(`$(link) ${done}`, 5000)
    } catch (error) {
        window.showWarningMessage(error.message)
    }
}

async function copyLink() {
    const { document, selection } = savedFile()
    await env.clipboard.writeText(link(fileUrl(env.uriScheme, document.uri, selection)))
    return 'LinkOpen link copied'
}

async function copyTeamLink(extensionId) {
    const { document, selection } = savedFile()
    const project = await projectOf(document.uri)
    if (!project) throw new Error('A team link needs a project. Open the folder this file is in, then copy the link again.')
    await env.clipboard.writeText(link(teamUrl(env.uriScheme, extensionId, project.name, project.path, selection)))
    return 'LinkOpen team link copied. It opens for people who have this project and the LinkOpen extension.'
}

function savedFile() {
    const editor = window.activeTextEditor
    if (!editor || !['file', 'vscode-remote'].includes(editor.document.uri.scheme)) {
        throw new Error('Open a saved file first, then copy a link to it.')
    }
    return editor
}

async function convertSelection() {
    const editor = window.activeTextEditor
    if (!editor || editor.selection.isEmpty) throw new Error('Select an app link first, such as obsidian://open?vault=Notes.')
    const links = editor.selections.map(selection => [selection, convert(editor.document.getText(selection))])
    const edited = await editor.edit(edit => links.forEach(([selection, text]) => edit.replace(selection, text)))
    if (!edited) throw new Error('This file is read-only. Copy the app link and run “Convert Clipboard to LinkOpen Link”.')
}

async function convertClipboard() {
    await env.clipboard.writeText(convert(await env.clipboard.readText()).trim())
    return 'LinkOpen link copied'
}

async function openTeamLink(uri) {
    const target = readTeamUrl(uri)
    if (!target) throw new Error('This LinkOpen link doesn’t name a file.')

    const root = await findProject(target.project)
    if (!root) {
        const open = 'Open Folder…'
        const answer = await window.showWarningMessage(`${target.project} isn’t open in this window. Open it here or switch to its window, then open the link again.`, open)
        if (answer === open) await commands.executeCommand('vscode.openFolder')
        return
    }

    const file = vscode.Uri.joinPath(root, target.path)
    // A link must not reach outside the project it names
    const document = file.path.startsWith(`${root.path}/`) && await workspace.openTextDocument(file).then(null, () => null)
    if (!document) throw new Error(`${target.path} isn’t in your copy of ${target.project}. It may be on another branch.`)

    const lines = new vscode.Range(target.from - 1, 0, target.to - 1, target.to > target.from ? Number.MAX_SAFE_INTEGER : 0)
    await window.showTextDocument(document, { selection: document.validateRange(lines) })
}
