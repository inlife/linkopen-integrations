import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { makeLink, decodeLink, isWebUrl } from '../index.js'

const { vectors, reads } = JSON.parse(readFileSync(new URL('../vectors.json', import.meta.url), 'utf8'))
const made = vectors.filter((v) => !v.refused)
const refused = vectors.filter((v) => v.refused)

describe('vectors.json', () => {
    it('covers every kind of link', () => {
        const links = made.flatMap((v) => [v.auto, v.manual])
        assert.ok(links.some((l) => l.startsWith('https://linkopen.app/s/1')), 'compressed auto')
        assert.ok(links.some((l) => l.startsWith('https://linkopen.app/s/0')), 'compressed manual')
        assert.ok(links.some((l) => l.startsWith('https://linkopen.app/1/')), 'plain auto')
        assert.ok(links.some((l) => l.startsWith('https://linkopen.app/0/')), 'plain manual')
        assert.ok(made.some((v) => isWebUrl(v.url)), 'web links')
        assert.ok(refused.length > 0, 'refused URLs')
    })

    it('reads back links an app decoded on the way, and refuses some links', () => {
        assert.ok(reads.some((r) => r.link.includes('/1/altstore:/install?')), 'merged ://')
        assert.ok(reads.some((r) => r.link.includes('/1/things:///add?')), 'scheme:///')
        assert.ok(reads.some((r) => r.link.includes('+')), '+ in the query')
        assert.ok(reads.some((r) => r.refused), 'refused links')
    })
})

describe('makeLink', () => {
    for (const v of made) {
        it(`makes the site's links for ${JSON.stringify(v.url)}`, () => {
            assert.equal(makeLink(v.url), v.auto)
            assert.equal(makeLink(v.url, { auto: true }), v.auto)
            assert.equal(makeLink(v.url, { auto: false }), v.manual)
        })
    }

    for (const v of refused) {
        it(`refuses ${JSON.stringify(v.url)}`, () => {
            assert.throws(() => makeLink(v.url))
            assert.throws(() => makeLink(v.url, { auto: false }))
        })
    }
})

describe('decodeLink', () => {
    for (const v of made) {
        it(`reads back ${JSON.stringify(v.url)}`, () => {
            assert.deepEqual(decodeLink(v.auto), { url: v.url, auto: !isWebUrl(v.url) })
            assert.deepEqual(decodeLink(v.manual), { url: v.url, auto: false })
        })
    }

    for (const r of reads) {
        it(`reads ${r.link} like the API`, () => {
            if (r.refused) assert.throws(() => decodeLink(r.link), /Not a valid LinkOpen link/)
            else assert.deepEqual(decodeLink(r.link), { url: r.url, auto: r.mode === 'auto' })
        })
    }

    it('accepts the hosts the site redirects to linkopen.app', () => {
        for (const origin of ['http://linkopen.app', 'https://www.linkopen.app', 'https://shortlink.studio', 'http://www.shortlink.studio']) {
            assert.deepEqual(decodeLink(`${origin}/1/slack%3A%2F%2Fopen`), { url: 'slack://open', auto: true }, origin)
        }
    })

    it('refuses links the site would not open', () => {
        const bad = [
            '',
            'not a link',
            undefined,
            'ftp://linkopen.app/1/slack%3A%2F%2Fopen',
            'https://linkopen.app/',
            'https://linkopen.app/about',
            'https://linkopen.app/1/spotify',
            'https://linkopen.app/1/javascript%3Aalert(1)',
            'https://linkopen.app/1/%E0%A4%A',
            'https://linkopen.app/s/1!!invalid!!',
            'https://linkopen.app/s/',
        ]
        for (const link of bad) {
            assert.throws(() => decodeLink(link), /Not a valid LinkOpen link/, link)
        }
    })
})
