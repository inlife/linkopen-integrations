import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { findAppLinks, isAppLink } from '../app-links.js'

describe('isAppLink', () => {
    for (const url of ['obsidian://open?vault=Notes', 'Slack://open', 'spotify:track:6rqh', 'x-devonthink-item://1A2B', 'things:///add?title=Milk', 'raycast://extensions/x']) {
        it(`takes ${url}`, () => assert.equal(isAppLink(url), true))
    }

    for (const url of [
        'https://example.com', 'HTTP://example.com', 'mailto:a@example.com', 'tel:+15551234567', 'irc://irc.libera.chat/x',
        'file:///etc/hosts', 'pathname:///files/a.pdf', 'C:\\notes.md', 'C:/notes.md',
        'javascript:alert(1)', 'java\tscript:alert(1)', 'data:text/html,hi', 'vbscript:x',
        './guide.md', '/guide', '#top', '?q=1', 'guide.md', '//example.com', '', null, undefined,
        'https://linkopen.app/1/slack%3A%2F%2Fopen',
    ]) {
        it(`leaves ${JSON.stringify(url)}`, () => assert.equal(isAppLink(url), false))
    }
})

describe('findAppLinks', () => {
    const found = text => findAppLinks(text).map(({ url }) => url)

    it('gives the link and where it is', () => {
        const text = 'See obsidian://open?vault=Notes&file=Inbox now'
        assert.deepEqual(findAppLinks(text), [{ url: 'obsidian://open?vault=Notes&file=Inbox', start: 4, end: 42 }])
        assert.equal(text.slice(4, 42), 'obsidian://open?vault=Notes&file=Inbox')
    })

    it('finds several, at the start, after a line break and after an opening bracket', () => {
        assert.deepEqual(found('slack://open and\nvscode://file/a.js:1:2 (zoommtg://zoom.us/join)'),
            ['slack://open', 'vscode://file/a.js:1:2', 'zoommtg://zoom.us/join'])
    })

    it('leaves out the punctuation of the sentence', () => {
        assert.deepEqual(found('Open slack://open. Or slack://user?id=U1, or slack://file?id=F1; (or slack://app?id=A1).'),
            ['slack://open', 'slack://user?id=U1', 'slack://file?id=F1', 'slack://app?id=A1'])
        assert.deepEqual(found('**slack://open**'), ['slack://open'])
    })

    it('keeps brackets that belong to the link', () => {
        assert.deepEqual(found('obsidian://open?file=Plan_(draft)'), ['obsidian://open?file=Plan_(draft)'])
        assert.deepEqual(found('(obsidian://open?file=Plan_(draft))'), ['obsidian://open?file=Plan_(draft)'])
    })

    it('leaves a scheme named in a sentence', () => {
        assert.deepEqual(found('obsidian:// links, obsidian://… and obsidian://... links'), [])
        assert.deepEqual(found('Note: this. spotify:track:6rqh'), [])
    })

    it('leaves web links, also with an app link inside', () => {
        assert.deepEqual(found('https://example.com http://example.com/?url=slack://open'), [])
    })

    it('leaves a scheme in the middle of a word', () => {
        assert.deepEqual(found('xслово:slack://open "slack://open"'), [])
    })

    it('stays fast on hostile text', () => {
        const started = Date.now()
        for (const text of ['a+://' + ')'.repeat(1e5), 'a+' + '://'.repeat(1e5), 'aa://b' + '!'.repeat(1e5) + 'c', 'a'.repeat(1e6), '('.repeat(1e6)]) {
            findAppLinks(text)
        }
        assert.ok(Date.now() - started < 1000)
    })
})
