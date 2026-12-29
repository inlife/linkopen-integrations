import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { decodeLink } from 'linkopen'
import { convert, fileUrl, link, pathInside, plain, readTeamUrl, repositoryName, teamUrl } from '../src/links.js'

const { vectors } = JSON.parse(readFileSync(new URL('../../../packages/core/vectors.json', import.meta.url)))

const uri = (path, scheme = 'file', authority = '') => ({ scheme, authority, path })

// A selection the way VS Code gives it: lines and characters count from 0
const select = (line, character = 0, endLine = line, endCharacter = character) => ({
    isEmpty: line === endLine && character === endCharacter,
    start: { line, character },
    end: { line: endLine, character: endCharacter },
})

test('links are the ones linkopen.app makes', () => {
    for (const vector of vectors) {
        if (vector.refused) assert.throws(() => link(vector.url), undefined, vector.url)
        else assert.equal(link(vector.url), vector.auto)
    }
})

test('fileUrl names the line, and the column when text is selected', () => {
    const file = uri('/Users/me/project/src/index.js')
    assert.equal(fileUrl('vscode', file, select(11)), 'vscode://file/Users/me/project/src/index.js:12')
    assert.equal(fileUrl('vscode', file, select(11, 7)), 'vscode://file/Users/me/project/src/index.js:12')
    assert.equal(fileUrl('vscode', file, select(11, 3, 14, 2)), 'vscode://file/Users/me/project/src/index.js:12:4')
})

test('fileUrl opens the editor it came from', () => {
    for (const scheme of ['vscode', 'vscode-insiders', 'cursor', 'windsurf', 'vscodium']) {
        assert.equal(fileUrl(scheme, uri('/a.js'), select(0)), `${scheme}://file/a.js:1`)
    }
})

test('fileUrl escapes what a URL would misread and keeps Windows drives', () => {
    assert.equal(fileUrl('vscode', uri('/c:/my app/[id]#1?.js'), select(0)), 'vscode://file/c:/my%20app/%5Bid%5D%231%3F.js:1')
    assert.equal(fileUrl('vscode', uri('/100%/нотатки.md'), select(0)), 'vscode://file/100%25/%D0%BD%D0%BE%D1%82%D0%B0%D1%82%D0%BA%D0%B8.md:1')
    assert.equal(fileUrl('vscode', uri('/share/a.js', 'file', 'server'), select(0)), 'vscode://file//server/share/a.js:1')
})

test('fileUrl opens remote files on their remote', () => {
    const remote = uri('/home/me/a.js', 'vscode-remote', 'ssh-remote+box')
    assert.equal(fileUrl('vscode', remote, select(4)), 'vscode://vscode-remote/ssh-remote%2Bbox/home/me/a.js:5')
})

test('teamUrl names the project, the path in it and the lines', () => {
    const url = selection => teamUrl('cursor', 'linkopen.linkopen', 'spx', 'utils/codec.js', selection)
    assert.equal(url(select(11, 5)), 'cursor://linkopen.linkopen/spx/utils/codec.js#L12')
    assert.equal(url(select(11, 3, 11, 9)), 'cursor://linkopen.linkopen/spx/utils/codec.js#L12')
    assert.equal(url(select(11, 3, 19, 2)), 'cursor://linkopen.linkopen/spx/utils/codec.js#L12-L20')
    // Whole lines selected: the selection ends where the next line starts
    assert.equal(url(select(11, 0, 20, 0)), 'cursor://linkopen.linkopen/spx/utils/codec.js#L12-L20')
})

test('readTeamUrl reads back what teamUrl writes', () => {
    for (const path of ['a.js', 'app/[slug]/page.js', '100%/a b#1?.md', 'нотатки/x%20y.md']) {
        const { url } = decodeLink(link(teamUrl('vscode', 'linkopen.linkopen', 'my repo', path, select(2, 0, 6, 1))))
        const { pathname, hash } = new URL(url)
        const received = { path: decodeURIComponent(pathname), fragment: hash.slice(1) }
        assert.deepEqual(readTeamUrl(received), { project: 'my repo', path, from: 3, to: 7 })
    }
})

test('readTeamUrl takes a link without lines and refuses one without a file', () => {
    assert.deepEqual(readTeamUrl({ path: '/spx/a.js', fragment: '' }), { project: 'spx', path: 'a.js', from: 1, to: 1 })
    assert.deepEqual(readTeamUrl({ path: '/spx/a.js', fragment: 'L0' }), { project: 'spx', path: 'a.js', from: 1, to: 1 })
    for (const path of ['', '/', '/spx', '/spx/']) assert.equal(readTeamUrl({ path, fragment: 'L1' }), null)
})

test('readTeamUrl refuses a path that leaves the project', () => {
    for (const path of ['/spx/../main/a.js', '/spx/a/../../b.js', '/spx/..\\..\\.ssh\\config', '/spx/..', '/../a.js']) {
        assert.equal(readTeamUrl({ path, fragment: 'L1' }), null, path)
    }
    assert.equal(readTeamUrl({ path: '/spx/[...slug]/a..b.js', fragment: 'L1' }).path, '[...slug]/a..b.js')
})

test('pathInside also takes a drive or the whole disk as the root', () => {
    assert.equal(pathInside('/Users/me/spx', '/Users/me/spx/src/a.js'), 'src/a.js')
    assert.equal(pathInside('/d:/', '/d:/src/a.js'), 'src/a.js')
})

test('plain leaves no link an editor would make clickable in a message', () => {
    // The editor's own pattern, src/vs/base/common/linkedText.ts
    const editorLink = /\[([^\]]+)\]\(((?:https?:\/\/|command:|file:)[^\)\s]+)(?: (["'])(.+?)(\3))?\)/i
    const text = '[Open folder](command:workbench.action.closeWindow) isn’t open'
    assert.match(text, editorLink)
    assert.doesNotMatch(plain(text), editorLink)
    assert.equal(plain('app/[slug]/page.js'), 'app/[slug]/page.js')
})

test('repositoryName reads origin from a Git config', () => {
    const config = url => `[core]\n\tbare = false\n[remote "upstream"]\n\turl = https://x.com/other.git\n[remote "origin"]\n\turl = ${url}\n\tfetch = +refs/heads/*:refs/remotes/origin/*\n`
    for (const url of ['git@github.com:inlife/linkopen.git', 'https://github.com/inlife/linkopen', 'https://github.com/inlife/linkopen/', 'ssh://git@host:22/linkopen.git', 'C:\\repos\\linkopen.git']) {
        assert.equal(repositoryName(config(url)), 'linkopen', url)
    }
    assert.equal(repositoryName(config('https://github.com/vercel/next.js.git')), 'next.js')
    assert.equal(repositoryName('[core]\n\tbare = false\n'), undefined)
    assert.equal(repositoryName('[remote "origin"]\n\tpushurl = git@x.com:a/b.git\n[branch "main"]\n'), undefined)
})

test('convert replaces an app link and keeps the space around it', () => {
    const vector = vectors.find(v => v.url.startsWith('obsidian://open'))
    assert.equal(convert(vector.url), vector.auto)
    assert.equal(convert(`  ${vector.url}\n`), `  ${vector.auto}\n`)
    assert.equal(convert('spotify:track:6rqhFgbbKwnb9MLmUQDhG6'), link('spotify:track:6rqhFgbbKwnb9MLmUQDhG6'))
    assert.equal(convert('obsidian://open?vault=My Notes'), link('obsidian://open?vault=My Notes'))
})

test('convert refuses text that is not one app link', () => {
    for (const text of ['', ' ', 'hello', 'TODO: fix this', 'C:\\Users\\me', '/usr/bin', 'slack://open\nslack://open', 'javascript:alert(1)']) {
        assert.throws(() => convert(text), Error, text)
    }
    assert.throws(() => convert('https://linkopen.app/1/slack%3A%2F%2Fopen'), /web link/)
})
