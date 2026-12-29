// Which project a file is in, and where that project is on this machine.
// Reads .git through the editor's file system, so it works on remotes too and
// never runs git.
import * as vscode from 'vscode'
import { pathInside, repositoryName } from './links.js'

const { FileType, Uri, workspace } = vscode

const read = uri => workspace.fs.readFile(uri).then(bytes => new TextDecoder().decode(bytes), () => null)

const baseName = uri => uri.path.split('/').filter(Boolean).at(-1)

const parent = uri => Uri.joinPath(uri, '..')

/** The name of the project a file is in and the file's path inside it, or null outside any project. */
export async function projectOf(file) {
    const project = await repositoryOf(parent(file)) ?? folderProject(workspace.getWorkspaceFolder(file)?.uri)
    // The root of a disk has no name
    return project?.name ? { name: project.name, path: pathInside(project.root.path, file.path) } : null
}

/** The root of the project with this name in this window, or undefined. */
export async function findProject(name) {
    for (const { uri } of workspace.workspaceFolders ?? []) {
        // The open folder can be the project, a part of it, or the folder it is kept in
        for (const dir of [uri, ...await subfolders(uri)]) {
            const project = await repositoryOf(dir) ?? folderProject(dir)
            if (project.name === name) return project.root
        }
    }
}

const subfolders = uri => workspace.fs.readDirectory(uri).then(
    entries => entries.filter(([, type]) => type & FileType.Directory).map(([name]) => Uri.joinPath(uri, name)),
    () => [],
)

const folderProject = root => root ? { root, name: baseName(root) } : null

// The repository around a folder. Its name comes from origin, so clones,
// worktrees and forks share it whatever their folders are called.
async function repositoryOf(dir) {
    for (let root = dir; ; root = parent(root)) {
        const config = await gitConfig(root)
        if (config !== null) return { root, name: repositoryName(config) ?? baseName(root) }
        if (parent(root).path === root.path) return null
    }
}

async function gitConfig(root) {
    const dotGit = Uri.joinPath(root, '.git')
    const config = await read(Uri.joinPath(dotGit, 'config'))
    if (config !== null) return config

    // In a worktree or a submodule .git is a file that says where the real one is
    const target = (await read(dotGit))?.match(/^gitdir: (.+)/)?.[1]
    if (!target) return null
    const gitDir = resolve(root, target)
    const common = (await read(Uri.joinPath(gitDir, 'commondir')))?.trim()
    return await read(Uri.joinPath(common ? resolve(gitDir, common) : gitDir, 'config')) ?? ''
}

// Git writes C:/me/spx on Windows, which is /C:/me/spx in a URI
const resolve = (base, path) => /^(\/|[a-z]:)/i.test(path)
    ? base.with({ path: path.replace(/^(?!\/)/, '/') })
    : Uri.joinPath(base, path)
