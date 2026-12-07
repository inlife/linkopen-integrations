// Ported from spx utils/make-link.test.js (vitest) to node:test.
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { makeLink } from '../index.js'
import { decode, shouldCompress } from '../src/codec.js'
import { legacyTarget, readLink } from '../src/make-link.js'

const { vectors } = JSON.parse(readFileSync(new URL('../vectors.json', import.meta.url), 'utf8'))

// Reads a link back the way the /s/ and /<type>/ routes do.
function parse(link) {
    const path = link.slice('https://linkopen.app/'.length)
    if (path.startsWith('s/')) {
        const { url, type } = decode(decodeURIComponent(path.slice(2)))
        return { url, type, compressed: true }
    }
    const slash = path.indexOf('/')
    return {
        type: path.slice(0, slash),
        url: decodeURIComponent(path.slice(slash + 1)),
        compressed: false,
    }
}

const OBSIDIAN = 'obsidian://open?vault=Notes&file=Projects%2FRoadmap'
const SLACK = 'slack://open'

describe('makeLink', () => {
    it('makes an auto link for a custom scheme by default', () => {
        const link = makeLink(OBSIDIAN)
        assert.ok(link.startsWith('https://linkopen.app/s/1'))
        assert.deepEqual(parse(link), { url: OBSIDIAN, type: '1', compressed: true })
    })

    it('makes a manual link when auto is false', () => {
        const link = makeLink(OBSIDIAN, { auto: false })
        assert.ok(link.startsWith('https://linkopen.app/s/0'))
        assert.deepEqual(parse(link), { url: OBSIDIAN, type: '0', compressed: true })
    })

    it('uses the legacy path when it is shorter', () => {
        assert.equal(makeLink(SLACK), 'https://linkopen.app/1/slack%3A%2F%2Fopen')
        assert.equal(makeLink(SLACK, { auto: false }), 'https://linkopen.app/0/slack%3A%2F%2Fopen')
    })

    it('always makes website links manual', () => {
        for (const url of ['https://example.com/a?b=1&c=%2F', 'HTTP://example.com', 'https://github.com/inlife/linkopen/releases/latest/download/app.zip']) {
            assert.equal(parse(makeLink(url)).type, '0')
            assert.equal(parse(makeLink(url, { auto: true })).type, '0')
            assert.equal(parse(makeLink(url, { auto: false })).type, '0')
        }
    })

    it('refuses script-running schemes', () => {
        assert.throws(() => makeLink('javascript:alert(1)'), /javascript: links are not allowed/)
        assert.throws(() => makeLink(' JavaScript:alert(1)'), /not allowed/)
        assert.throws(() => makeLink('data:text/html,<b>hi</b>'), /data: links are not allowed/)
        assert.throws(() => makeLink('vbscript:msgbox', { auto: false }), /vbscript: links are not allowed/)
    })

    it('refuses empty input', () => {
        assert.throws(() => makeLink(''), /empty/)
        assert.throws(() => makeLink('   \n'), /empty/)
        assert.throws(() => makeLink(), /empty/)
        assert.throws(() => makeLink(null), /empty/)
    })

    it('refuses links without a scheme', () => {
        assert.throws(() => makeLink('spotify'), /scheme/)
        assert.throws(() => makeLink('my_app://x'), /scheme/)
    })

    it('round-trips through decode()', () => {
        const urls = [
            OBSIDIAN,
            'obsidian://adv-uri?vault=My%20Vault&filepath=Daily%2F2026-10-31.md&heading=Tasks',
            'zoommtg://zoom.us/join?action=join&confno=123456789&pwd=abc',
            'spotify:track:6rqhFgbbKwnb9MLmUQDhG6',
            'vscode://file/Users/me/project/src/index.js:12:4',
            'myapp://open?q=caf%C3%A9&emoji=%F0%9F%94%97',
            'notion://www.notion.so/0123456789abcdef0123456789abcdef',
        ]
        for (const url of urls) {
            for (const auto of [true, false]) {
                const parsed = parse(makeLink(url, { auto }))
                assert.equal(parsed.url, url)
                assert.equal(parsed.type, auto ? '1' : '0')
            }
        }
    })

    it('matches the path the tools built before makeLink existed', () => {
        for (const url of [OBSIDIAN, SLACK, 'zoommtg://zoom.us/join?action=join&confno=123']) {
            const result = shouldCompress(url, '1')
            const path = result.useCompression ? `s/${result.compressed}` : result.legacy
            assert.equal(makeLink(url), `https://linkopen.app/${path}`)
        }
    })
})

describe('readLink', () => {
    it('reads the app link and what the page does with it', () => {
        assert.deepEqual(readLink('https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA'), { url: 'obsidian://open?vault=Notes&file=Inbox', mode: 'auto' })
        assert.deepEqual(readLink('https://linkopen.app/0/slack%3A%2F%2Fopen'), { url: 'slack://open', mode: 'manual' })
        assert.deepEqual(readLink('https://linkopen.app/1/slack%3A%2F%2Fopen'), { url: 'slack://open', mode: 'auto' })
        // Website links never open on their own
        assert.deepEqual(readLink('https://linkopen.app/1/https%3A%2F%2Fexample.com'), { url: 'https://example.com', mode: 'manual' })
    })

    it('reads links an app decoded on the way', () => {
        assert.deepEqual(readLink('https://linkopen.app/1/altstore:/install?url=https%3A%2F%2Fexample.com%2Fapp.ipa'), { url: 'altstore://install?url=https%3A%2F%2Fexample.com%2Fapp.ipa', mode: 'auto' })
        assert.deepEqual(readLink('https://linkopen.app/0/obsidian://open?vault=My%20Vault'), { url: 'obsidian://open?vault=My%20Vault', mode: 'manual' })
        assert.equal(readLink('https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA/extra'), null)
    })

    it('reads a link the way its page opens after the server drops a trailing / or a doubled one', () => {
        assert.deepEqual(readLink('https://linkopen.app/1/slack%3A%2F%2Fopen/'), { url: 'slack://open', mode: 'auto' })
        assert.deepEqual(readLink('https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA/'), { url: 'obsidian://open?vault=Notes&file=Inbox', mode: 'auto' })
        assert.deepEqual(readLink('https://linkopen.app/s//1kAHDkPYC4KYM6PAHBJAdgIzADyA'), { url: 'obsidian://open?vault=Notes&file=Inbox', mode: 'auto' })
        assert.deepEqual(readLink('https://linkopen.app/1/altstore:/install/?url=x'), { url: 'altstore://install?url=x', mode: 'auto' })
        assert.deepEqual(readLink('https://linkopen.app/1/altstore://install'), { url: 'altstore://install', mode: 'auto' })
        assert.deepEqual(readLink('https://linkopen.app/0/https://example.com//a//b/'), { url: 'https://example.com/a/b', mode: 'manual' })
        // The page gets things:/add, so the third slash is gone there too
        assert.deepEqual(readLink('https://linkopen.app/1/things:///add'), { url: 'things://add', mode: 'auto' })
    })

    it('reads links on the other hosts that open on linkopen.app', () => {
        for (const host of ['www.linkopen.app', 'shortlink.studio', 'www.shortlink.studio']) {
            assert.equal(readLink(`https://${host}/0/slack%3A%2F%2Fopen`)?.url, 'slack://open')
        }
        assert.equal(readLink('http://linkopen.app/0/slack%3A%2F%2Fopen?ref=x#y')?.url, 'slack://open')
        // The default port is no port at all
        assert.equal(readLink('https://linkopen.app:443/0/slack%3A%2F%2Fopen')?.url, 'slack://open')
    })

    it('refuses what the pages would show as invalid, or not open at all', () => {
        for (const link of [
            'https://example.com/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA',
            'https://linkopen.app.example.com/0/slack%3A%2F%2Fopen',
            'https://linkopen.app:8443/0/slack%3A%2F%2Fopen',
            'http://linkopen.app:443/0/slack%3A%2F%2Fopen',
            'ftp://linkopen.app/0/slack%3A%2F%2Fopen',
            'https://linkopen.app/s/zzzz',
            'https://linkopen.app/s/',
            'https://linkopen.app/1/',
            'https://linkopen.app/2/slack%3A%2F%2Fopen',
            'https://linkopen.app/1/javascript%3Aalert(1)',
            'https://linkopen.app/1/spotify',
            'https://linkopen.app/1/%E0%A4%A',
            'https://linkopen.app/tools',
            'linkopen.app/0/slack%3A%2F%2Fopen',
            'slack://open',
            '',
        ]) {
            assert.equal(readLink(link), null, link)
        }
    })
})

describe('legacyTarget', () => {
    it('decodes a link as LinkOpen encodes it, and leaves its address query alone', () => {
        assert.equal(legacyTarget('obsidian%3A%2F%2Fopen%3Fvault%3DMy%2520Vault', '?fbclid=1'), 'obsidian://open?vault=My%20Vault')
        assert.equal(legacyTarget('spotify:track:6rqhFgbbKwnb9MLmUQDhG6'), 'spotify:track:6rqhFgbbKwnb9MLmUQDhG6')
    })

    it('puts back the :// and the query of a link that came decoded', () => {
        // What the server turns /1/altstore://install?url=… into
        assert.equal(legacyTarget('altstore:/install', '?url=https%3A%2F%2Fexample.com%2Fapp.ipa'), 'altstore://install?url=https%3A%2F%2Fexample.com%2Fapp.ipa')
        assert.equal(legacyTarget('exampleapp:/show/00000000-0000-4000-8000-000000000000/notes'), 'exampleapp://show/00000000-0000-4000-8000-000000000000/notes')
        assert.equal(legacyTarget('obsidian://open', '?vault=My%20Vault'), 'obsidian://open?vault=My%20Vault')
        assert.equal(legacyTarget('obsidian:/open', '?vault=My+Vault&q=a%2Bb'), 'obsidian://open?vault=My%20Vault&q=a%2Bb')
        assert.equal(legacyTarget('https:/example.com/a/b'), 'https://example.com/a/b')
    })

    it('reads every link makeLink makes the long way', () => {
        // The site loops over its URL_SCHEMES examples; these are the vectors' inputs
        for (const { url } of vectors.filter((v) => !v.refused)) {
            const path = new URL(makeLink(url, { auto: false })).pathname
            if (path.startsWith('/0/')) assert.equal(legacyTarget(path.slice(3), '?ref=x'), url)
        }
    })
})
