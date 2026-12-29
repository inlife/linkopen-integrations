// Installs dist/linkopen.vsix into an editor with an empty profile and runs
// index.cjs in it. Downloads VS Code, the version in VSCODE_VERSION or the
// latest, unless EDITOR_PATH names an installed one's executable.
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { downloadAndUnzipVSCode, resolveCliArgsFromVSCodeExecutablePath, runTests } from '@vscode/test-electron'

const here = path => fileURLToPath(new URL(path, import.meta.url))

const editor = process.env.EDITOR_PATH ?? await downloadAndUnzipVSCode(process.env.VSCODE_VERSION)
const temp = realpathSync(mkdtempSync(join(tmpdir(), 'lo-')))

try {
    const profile = ['--user-data-dir', join(temp, 'user'), '--extensions-dir', join(temp, 'ext')]
    const [cli] = resolveCliArgsFromVSCodeExecutablePath(editor, { reuseMachineInstall: true })
    execFileSync(cli, [...profile, '--install-extension', here('../../dist/linkopen.vsix')], { stdio: 'inherit', shell: process.platform === 'win32' })

    // Links the tests open must not stop at "Allow this extension to open this URI?"
    mkdirSync(join(temp, 'user/User'), { recursive: true })
    writeFileSync(join(temp, 'user/User/settings.json'), JSON.stringify({
        'extensions.confirmedUriHandlerExtensionIds': ['linkopen.linkopen'],
        'security.workspace.trust.enabled': false,
    }))

    await runTests({
        vscodeExecutablePath: editor,
        extensionDevelopmentPath: here('.'),
        extensionTestsPath: here('index.cjs'),
        launchArgs: [makeWorkspace(), ...profile],
    })
} finally {
    rmSync(temp, { recursive: true, force: true, maxRetries: 5 })
}

// A window with four folders: a clone under another name, a worktree of a
// second repository, a folder without Git, and a folder that keeps projects
function makeWorkspace() {
    const git = (dir, ...args) => execFileSync('git', ['-C', join(temp, dir), '-c', 'user.name=t', '-c', 'user.email=t@t', ...args], { stdio: 'ignore' })
    const file = (path, text = 'one\ntwo\nthree\nfour\nfive\n') => {
        mkdirSync(join(temp, path, '..'), { recursive: true })
        writeFileSync(join(temp, path), text)
    }

    file('my-clone/app/[id]/100% a b.js')
    git('my-clone', 'init')
    git('my-clone', 'remote', 'add', 'origin', 'git@github.com:inlife/spx.git')

    file('main/lib/a.js')
    git('main', 'init')
    git('main', 'remote', 'add', 'origin', 'https://github.com/inlife/core.git')
    git('main', 'add', '.')
    git('main', 'commit', '-m', 'first')
    git('main', 'worktree', 'add', join(temp, 'worktree-7'))

    file('plain/notes.md', 'See obsidian://open?vault=Notes and slack://open today.\n')
    file('projects/nested/src/b.js')
    file('projects/other-name/src/c.js')
    git('projects/other-name', 'init')
    git('projects/other-name', 'remote', 'add', 'origin', 'https://github.com/inlife/kept.git')

    const folders = ['my-clone', 'worktree-7', 'plain', 'projects'].map(path => ({ path }))
    writeFileSync(join(temp, 'test.code-workspace'), JSON.stringify({ folders }))
    return join(temp, 'test.code-workspace')
}
