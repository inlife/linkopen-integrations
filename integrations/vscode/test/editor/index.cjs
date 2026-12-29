// Runs inside the editor against the installed extension. Uses the real
// clipboard and puts its text back at the end.
const assert = require('node:assert/strict')
const { commands, env, extensions, Range, Selection, Uri, window, workspace } = require('vscode')

const ID = 'linkopen.linkopen'

const folder = name => workspace.workspaceFolders.find(f => f.uri.path.endsWith(`/${name}`)).uri

const show = async (uri, ...selection) =>
    window.showTextDocument(await workspace.openTextDocument(uri), { selection: new Range(...selection) })

const run = async command => {
    await env.clipboard.writeText('untouched')
    await commands.executeCommand(command)
    return env.clipboard.readText()
}

// The same package the extension bundles; it is an ES module
let core

const target = link => core.decodeLink(link).url

const waitFor = async check => {
    for (let i = 0; i < 100; i++) {
        if (check()) return
        await new Promise(resolve => setTimeout(resolve, 100))
    }
    assert.fail(`waited 10 s for ${check}`)
}

const openLink = async url => {
    await commands.executeCommand('workbench.action.closeAllEditors')
    await commands.executeCommand('vscode.open', Uri.parse(url, true))
}

// Compares addresses as text, which writes a Windows drive one way: a path can have C: or c:
const opened = async (uri, from, to) => {
    await waitFor(() => window.activeTextEditor?.document.uri.toString() === uri.toString())
    const { start, end } = window.activeTextEditor.selection
    assert.deepEqual([start.line + 1, end.line + 1], [from, to])
}

const tests = {
    async 'is installed from the package'() {
        const extension = extensions.getExtension(ID)
        assert.ok(extension, `${ID} is not installed`)
        assert.ok(extension.extensionPath.includes(`${ID}-`), extension.extensionPath)
    },

    async 'copies a link to this line in this editor'() {
        const { document } = await show(Uri.joinPath(folder('plain'), 'notes.md'), 0, 4, 0, 4)
        assert.equal(target(await run('linkopen.copyLink')), `${env.uriScheme}://file${document.uri.path}:1`)
    },

    async 'copies a team link with the repository name, not the folder name'() {
        const file = Uri.joinPath(folder('worktree-7'), 'lib/a.js')
        await show(file, 1, 0, 3, 2)
        const link = await run('linkopen.copyTeamLink')
        assert.equal(target(link), `${env.uriScheme}://${ID}/core/lib/a.js#L2-L4`)
        await openLink(target(link))
        await opened(file, 2, 4)
    },

    async 'opens a team link with special characters in a renamed clone'() {
        const file = Uri.joinPath(folder('my-clone'), 'app/[id]/100% a b.js')
        await openLink(`${env.uriScheme}://${ID}/spx/app/%5Bid%5D/100%25%20a%20b.js#L3`)
        await opened(file, 3, 3)
        assert.equal(target(await run('linkopen.copyTeamLink')), `${env.uriScheme}://${ID}/spx/app/%5Bid%5D/100%25%20a%20b.js#L3`)
    },

    async 'opens a project without Git, and projects inside an open folder'() {
        await openLink(`${env.uriScheme}://${ID}/plain/notes.md`)
        await opened(Uri.joinPath(folder('plain'), 'notes.md'), 1, 1)
        await openLink(`${env.uriScheme}://${ID}/nested/src/b.js#L5`)
        await opened(Uri.joinPath(folder('projects'), 'nested/src/b.js'), 5, 5)
        await openLink(`${env.uriScheme}://${ID}/kept/src/c.js#L2`)
        await opened(Uri.joinPath(folder('projects'), 'other-name/src/c.js'), 2, 2)
    },

    async 'opens nothing outside the project'() {
        for (const path of ['plain/%2E%2E/main/lib/a.js', 'nowhere/a.js', 'plain/missing.js']) {
            await openLink(`${env.uriScheme}://${ID}/${path}`)
            await new Promise(resolve => setTimeout(resolve, 700))
            assert.equal(window.activeTextEditor, undefined, path)
        }
    },

    async 'converts every selected app link in place'() {
        const editor = await show(Uri.joinPath(folder('plain'), 'notes.md'), 0, 0, 0, 0)
        const text = editor.document.getText()
        const select = url => new Selection(0, text.indexOf(url), 0, text.indexOf(url) + url.length)
        editor.selections = [select('obsidian://open?vault=Notes'), select('slack://open')]
        await commands.executeCommand('linkopen.convertSelection')
        assert.equal(editor.document.getText(), `See ${core.makeLink('obsidian://open?vault=Notes')} and ${core.makeLink('slack://open')} today.\n`)
        await commands.executeCommand('undo')
        assert.equal(editor.document.getText(), text)
        await commands.executeCommand('workbench.action.files.revert')
    },

    async 'converts what is selected and skips a cursor without a selection'() {
        const editor = await window.showTextDocument(await workspace.openTextDocument({ content: 'slack://open\n\n' }))
        editor.selections = [new Selection(1, 0, 1, 0), new Selection(0, 0, 0, 12)]
        await commands.executeCommand('linkopen.convertSelection')
        assert.equal(editor.document.getText(), `${core.makeLink('slack://open')}\n\n`)
    },

    async 'converts the clipboard, and leaves it alone when it holds no app link'() {
        await env.clipboard.writeText(' slack://open\n')
        await commands.executeCommand('linkopen.convertClipboard')
        assert.equal(await env.clipboard.readText(), core.makeLink('slack://open'))
        await env.clipboard.writeText('TODO: fix this')
        await commands.executeCommand('linkopen.convertClipboard')
        assert.equal(await env.clipboard.readText(), 'TODO: fix this')
    },

    async 'copies nothing without a saved file'() {
        await commands.executeCommand('workbench.action.closeAllEditors')
        assert.equal(await run('linkopen.copyLink'), 'untouched')
        await window.showTextDocument(await workspace.openTextDocument({ content: 'draft' }))
        assert.equal(await run('linkopen.copyLink'), 'untouched')
        assert.equal(await run('linkopen.copyTeamLink'), 'untouched')
    },
}

exports.run = async () => {
    core = await import('linkopen')
    const clipboard = await env.clipboard.readText()
    try {
        for (const [name, test] of Object.entries(tests)) {
            await test()
            console.log(`ok - ${name}`)
        }
    } finally {
        await env.clipboard.writeText(clipboard)
    }
}
