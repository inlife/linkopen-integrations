// The links, without the editor: everything here is plain strings and numbers
import { isWebUrl, makeLink } from 'linkopen'

// VS Code decodes the address once. Colons stay as they are: c: is a drive.
const encodePath = path => path.split('/').map(encodeURIComponent).join('/').replaceAll('%3A', ':')

/** The https link for an app link, the one linkopen.app makes. */
export const link = url => makeLink(url)

/**
 * The editor's own link to a file on this machine or on its remote, like
 * vscode://file/Users/me/a.js:12. It holds the file's full path. A selection
 * adds the column it starts at; this kind of link has no place for its end.
 */
export function fileUrl(scheme, uri, { isEmpty, start }) {
    const place = uri.scheme === 'vscode-remote' ? `vscode-remote/${uri.authority}` : uri.authority ? `file//${uri.authority}` : 'file'
    const position = isEmpty ? start.line + 1 : `${start.line + 1}:${start.character + 1}`
    return `${scheme}://${encodePath(place + uri.path)}:${position}`
}

/**
 * A link this extension opens, like vscode://linkopen.linkopen/spx/utils/codec.js#L12-L20:
 * the project's name and the path inside it, so it works on every machine that
 * has the project.
 */
export function teamUrl(scheme, extensionId, project, path, { start, end }) {
    // Selecting whole lines ends the selection at the start of the next one
    const last = end.character === 0 && end.line > start.line ? end.line - 1 : end.line
    const lines = last > start.line ? `L${start.line + 1}-L${last + 1}` : `L${start.line + 1}`
    return `${scheme}://${extensionId}/${encodePath(`${project}/${path}`)}#${lines}`
}

/**
 * What a team link points at, with lines counted from 1, or null when it names
 * no file or one outside the project. Anyone can write such a link, so nothing
 * in it is trusted. A backslash counts as a slash: on Windows it is one.
 */
export function readTeamUrl({ path, fragment }) {
    const [, project, file] = path.match(/^\/([^/]+)\/(.+)$/) ?? []
    if (!file || path.split(/[\\/]/).includes('..')) return null
    const [, from, to] = fragment.match(/^L(\d+)(?:-L(\d+))?$/) ?? []
    const first = Math.max(Number(from ?? 1), 1)
    return { project, path: file, from: first, to: Math.max(Number(to ?? first), first) }
}

/** A file's path inside a folder. The root of a drive, /d:/, ends in a slash; other folders don't. */
export const pathInside = (folder, file) => file.slice(folder.length).replace(/^\//, '')

/**
 * Text that is safe in a message. The editor turns [name](command:…) there into
 * a link that runs the command, and names from a team link could hold one.
 */
export const plain = text => text.replaceAll('](', '] (')

/** The repository's name in the address of origin, read from the text of a Git config. */
export function repositoryName(config) {
    const url = config.match(/^\[remote "origin"\]\s*\n(?:(?!\[).*\n)*?\s*url\s*=\s*(.+)/m)?.[1]
    return url?.trim().match(/([^/:\\]+?)(?:\.git)?\/*$/)?.[1]
}

// A scheme of two letters or more (C:\ is a path), then either // and
// anything on that line or no spaces at all, so "TODO: fix this" isn't one
const APP_LINK = /^[a-z][a-z0-9+.-]+:(?:\/\/.*|\S+)$/i

/** Text with its app link turned into a LinkOpen link. Spaces around the link stay. */
export function convert(text) {
    const url = text.trim()
    if (isWebUrl(url)) throw new Error('That is a web link already. LinkOpen is for app links, such as obsidian:// or slack://.')
    if (!APP_LINK.test(url)) throw new Error('That is not an app link. App links look like obsidian://open?vault=Notes.')
    return text.replace(url, () => makeLink(url))
}
