// Ported from spx utils/link-policy.test.js (vitest) to node:test.
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { schemeOf, isWebUrl, isBlockedUrl, isOpenableUrl } from '../index.js'

describe('schemeOf', () => {
    it('returns the lowercased scheme', () => {
        assert.equal(schemeOf('obsidian://open?vault=Notes'), 'obsidian')
        assert.equal(schemeOf('  Slack://channel?team=T1&id=C1'), 'slack')
        assert.equal(schemeOf('spotify:track:6rqhFgbbKwnb9MLmUQDhG6'), 'spotify')
    })

    it('returns empty string when there is no scheme', () => {
        assert.equal(schemeOf(''), '')
        assert.equal(schemeOf('not a url'), '')
        assert.equal(schemeOf('://missing'), '')
    })

    it('reads the scheme the way browsers do', () => {
        assert.equal(schemeOf('\x01javascript:alert(1)'), 'javascript')
        assert.equal(schemeOf('java\tscript:alert(1)'), 'javascript')
        assert.equal(schemeOf('\xa0spotify:abc'), '')
    })
})

describe('isWebUrl', () => {
    it('is true for http and https in any case', () => {
        assert.equal(isWebUrl('https://example.com'), true)
        assert.equal(isWebUrl('HTTP://example.com'), true)
    })

    it('is false for app schemes', () => {
        assert.equal(isWebUrl('obsidian://open?vault=Notes'), false)
        assert.equal(isWebUrl('httpsx://example.com'), false)
    })
})

describe('isBlockedUrl', () => {
    it('blocks script-running schemes', () => {
        assert.equal(isBlockedUrl('javascript:alert(1)'), true)
        assert.equal(isBlockedUrl(' JavaScript:alert(1)'), true)
        assert.equal(isBlockedUrl('data:text/html,<b>hi</b>'), true)
        assert.equal(isBlockedUrl('vbscript:msgbox'), true)
        assert.equal(isBlockedUrl('\x01javascript:alert(1)'), true)
        assert.equal(isBlockedUrl('java\nscript:alert(1)'), true)
    })

    it('allows app and web schemes', () => {
        assert.equal(isBlockedUrl('slack://open'), false)
        assert.equal(isBlockedUrl('https://example.com'), false)
    })
})

describe('isOpenableUrl', () => {
    it('allows links that name an app or a website', () => {
        assert.equal(isOpenableUrl('spotify:track:6rqhFgbbKwnb9MLmUQDhG6'), true)
        assert.equal(isOpenableUrl('obsidian://open?vault=Notes'), true)
        assert.equal(isOpenableUrl('https://example.com'), true)
    })

    it('refuses targets without a scheme, which the browser would read as a path', () => {
        for (const url of ['spotify', 'www.example.com', '//example.com', '/about', '\xa0spotify:abc', '']) {
            assert.equal(isOpenableUrl(url), false, JSON.stringify(url))
        }
    })

    it('refuses blocked schemes', () => {
        assert.equal(isOpenableUrl('javascript:alert(1)'), false)
    })
})
