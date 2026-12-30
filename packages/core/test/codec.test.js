// Ported from spx utils/codec.test.js (vitest) to node:test.
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
    applyDictionary,
    reverseDictionary,
    encode,
    decode,
    shouldCompress,
} from '../src/codec.js'

describe('dictionary substitution', () => {
    it('applies and reverses dictionary for obsidian open', () => {
        const url = 'obsidian://open?vault=AI&file=Notes/test'
        const substituted = applyDictionary(url)
        assert.notEqual(substituted, url)
        assert.ok(substituted.length < url.length)
        assert.equal(reverseDictionary(substituted), url)
    })

    it('applies and reverses dictionary for altstore', () => {
        const url = 'altstore://install?url=https://github.com/user/repo/releases/latest/download/app.ipa'
        const substituted = applyDictionary(url)
        assert.ok(substituted.length < url.length)
        assert.equal(reverseDictionary(substituted), url)
    })

    it('applies and reverses dictionary for sideloadly', () => {
        const url = 'sideloadly:https://example.com/app.ipa'
        const substituted = applyDictionary(url)
        assert.ok(substituted.length < url.length)
        assert.equal(reverseDictionary(substituted), url)
    })

    it('applies and reverses dictionary for github URL', () => {
        const url = 'https://github.com/user/repo'
        const substituted = applyDictionary(url)
        assert.ok(substituted.length < url.length)
        assert.equal(reverseDictionary(substituted), url)
    })

    it('applies and reverses dictionary for notion URL', () => {
        const url = 'https://www.notion.so/workspace/page-id'
        const substituted = applyDictionary(url)
        assert.ok(substituted.length < url.length)
        assert.equal(reverseDictionary(substituted), url)
    })

    it('leaves URLs with no dictionary matches unchanged', () => {
        const url = 'ftp://files.example.com/data'
        assert.equal(applyDictionary(url), url)
    })
})

describe('encode / decode roundtrip', () => {
    const testUrls = [
        'obsidian://open?vault=AI&file=Notes/test',
        'obsidian://advanced-uri?vault=MyVault&filepath=folder/note.md&uid=abc123',
        'altstore://install?url=https://github.com/user/repo/releases/latest/download/app.ipa',
        'sideloadly:https://example.com/app.ipa',
        'https://github.com/user/repo',
        'https://www.notion.so/workspace/page-id-abc123',
        'reprovision://install?url=https://example.com/app.ipa',
        'https://www.example.com/path?query=value',
        'http://example.com/basic',
        'custom-scheme://something/here',
    ]

    for (const url of testUrls) {
        it(`roundtrips: ${url.slice(0, 60)}...`, () => {
            for (const type of ['0', '1']) {
                const decoded = decode(encode(url, type))
                assert.equal(decoded.url, url)
                assert.equal(decoded.type, type)
            }
        })
    }
})

describe('URL safety', () => {
    it('encoded output contains only URL-safe characters', () => {
        const urls = [
            'obsidian://open?vault=AI&file=Notes/test',
            'https://github.com/user/repo/releases/latest/download/file.zip',
            'altstore://install?url=https://example.com/app.ipa',
        ]
        for (const url of urls) {
            // Remove the leading type character for charset check
            assert.match(encode(url, '1').slice(1), /^[A-Za-z0-9\-._]+$/)
        }
    })

    it('encoded output contains no slashes', () => {
        const encoded = encode('obsidian://open?vault=AI&file=Notes/deep/path/file.md', '1')
        assert.ok(!encoded.includes('/'))
    })
})

describe('edge cases', () => {
    it('handles very short URL', () => {
        const decoded = decode(encode('a://b', '0'))
        assert.equal(decoded.url, 'a://b')
        assert.equal(decoded.type, '0')
    })

    it('handles URL with unicode characters', () => {
        const url = 'https://example.com/path?name=\u00e9\u00e8\u00ea'
        assert.equal(decode(encode(url, '1')).url, url)
    })

    it('throws on invalid compressed data', () => {
        assert.throws(() => decode('1!!invalid!!'))
    })

    // A few characters can hold millions: these once took a server down
    it('refuses a link that unpacks to more than 100,000 characters', () => {
        const fits = 'x:' + 'a'.repeat(99_998)
        assert.equal(decode(encode(fits, '1')).url, fits)
        assert.throws(() => decode(encode(fits + 'a', '1')), /too long/)

        // Short until the dictionary's tokens become the patterns they stand for
        const tokens = encode('x:' + '\uE000'.repeat(50_000), '1')
        assert.ok(tokens.length < 600)
        assert.throws(() => decode(tokens), /too long/)
    })

    it('survives browser decodeURIComponent roundtrip', () => {
        const url = 'obsidian://open?vault=AI&file=Notes/test'
        const encoded = encode(url, '1')
        // The encoded string goes into a URL path and is decoded on the other side
        assert.equal(decode(decodeURIComponent(encodeURIComponent(encoded))).url, url)
    })
})

describe('shouldCompress', () => {
    it('prefers compression for long obsidian URLs', () => {
        const result = shouldCompress('obsidian://open?vault=AI&file=Notes/test', '1')
        assert.equal(result.useCompression, true)
        assert.ok(result.compressed)
        assert.ok(result.legacy)
    })

    it('may fall back for very short URLs', () => {
        const result = shouldCompress('a://b', '0')
        assert.equal(typeof result.useCompression, 'boolean')
        assert.ok(result.compressed)
        assert.ok(result.legacy)
    })

    it('prefers compression for long altstore URLs', () => {
        const url = 'altstore://install?url=https://github.com/user/repo/releases/latest/download/app.ipa'
        assert.equal(shouldCompress(url, '1').useCompression, true)
    })
})

describe('dictionary integrity', () => {
    it('obsidian://open?vault= matches before obsidian://', () => {
        const url = 'obsidian://open?vault=Test'
        assert.equal(reverseDictionary(applyDictionary(url)), url)
    })

    it('obsidian://advanced-uri?vault= matches before obsidian://', () => {
        const url = 'obsidian://advanced-uri?vault=MyVault'
        assert.equal(reverseDictionary(applyDictionary(url)), url)
    })

    // Catches accidental changes to existing pattern↔token mappings.
    // If this fails, you likely edited an existing entry instead of appending.
    it('existing mappings have not changed', () => {
        const frozen = [
            ['obsidian://advanced-uri?vault=', '\uE000'],
            ['obsidian://adv-uri?vault=',     '\uE001'],
            ['obsidian://open?vault=',        '\uE002'],
            ['/releases/latest/download/',    '\uE003'],
            ['https://www.notion.so/',        '\uE004'],
            ['https://github.com/',           '\uE005'],
            ['://install?url=',               '\uE006'],
            ['reprovision://',                '\uE007'],
            ['https://www.',                  '\uE008'],
            ['obsidian://',                   '\uE009'],
            ['altstore://',                   '\uE00A'],
            ['sideloadly:',                   '\uE00B'],
            ['&filepath=',                    '\uE00C'],
            ['https://',                      '\uE00D'],
            ['http://',                       '\uE00E'],
            ['&file=',                        '\uE00F'],
            ['&uid=',                         '\uE010'],
        ]
        for (const [pattern, token] of frozen) {
            assert.ok(applyDictionary(pattern).includes(token))
            assert.equal(reverseDictionary(token), pattern)
        }
    })
})
