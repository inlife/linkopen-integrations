import test from 'node:test'
import assert from 'node:assert/strict'
import { decodeLink, makeLink } from 'linkopen'
import linkopen from 'linkopen/vectors.json' with { type: 'json' }
import { blockLink, blockUrl, isDbGraph } from '../src/block-link.js'

const UUID = '6b338ea0-dc3c-4c83-a9b4-841b00f14149'
// What logseq.App.getCurrentGraph() returned in 2.0.4 and in 0.10.15
const db = { url: 'logseq_db_Demo', name: 'logseq_db_Demo', path: '/Users/me/logseq/graphs/Demo' }
const markdown = { url: 'logseq_local_/Users/me/Work notes', name: 'Work notes', path: '/Users/me/Work notes' }

test('a block in a database graph', () => {
    assert.equal(isDbGraph(db), true)
    assert.equal(blockUrl(db, UUID), `logseq://graph/Demo?block-id=${UUID}`)
})

test('a block in a Markdown graph', () => {
    assert.equal(isDbGraph(markdown), false)
    assert.equal(blockUrl(markdown, UUID), `logseq://graph/Work%20notes?block-id=${UUID}`)
})

test('Logseq reads the graph name back, whatever it contains', () => {
    for (const name of ['R&D #1', 'What? / 100%', 'Нотатки', 'a+b=c']) {
        // the same parsing as electron/deeplink.cljs
        const url = new URL(blockUrl({ url: `logseq_db_${name}`, name: `logseq_db_${name}` }, UUID))
        assert.equal(decodeURIComponent(url.pathname.replace(/^\/+/, '')), name)
        assert.equal(url.searchParams.get('block-id'), UUID)
    }
})

test('the link opens the app at once and carries the block URL', () => {
    assert.equal(blockLink(db, UUID), `https://linkopen.app/1/logseq%3A%2F%2Fgraph%2FDemo%3Fblock-id%3D${UUID}`)
    assert.deepEqual(decodeLink(blockLink(markdown, UUID)), { url: blockUrl(markdown, UUID), auto: true })
})

test('links equal the ones linkopen.app makes', () => {
    for (const { url, auto, refused } of linkopen.vectors) {
        if (refused) assert.throws(() => makeLink(url))
        else assert.equal(makeLink(url), auto)
    }
})
