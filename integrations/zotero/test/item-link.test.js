import test from 'node:test'
import assert from 'node:assert/strict'
import { decodeLink, makeLink } from 'linkopen'
import linkopen from 'linkopen/vectors.json' with { type: 'json' }
import { itemLink, itemUrl } from '../src/item-link.js'

test('an item in My Library', () => {
    assert.equal(itemUrl('library', 'ABCD2345'), 'zotero://select/library/items/ABCD2345')
    assert.equal(itemLink('library', 'ABCD2345'), 'https://linkopen.app/1/zotero%3A%2F%2Fselect%2Flibrary%2Fitems%2FABCD2345')
})

test('an item in a group library', () => {
    assert.equal(itemUrl('groups/4321', 'ABCD2345'), 'zotero://select/groups/4321/items/ABCD2345')
    assert.deepEqual(decodeLink(itemLink('groups/4321', 'ABCD2345')), { url: 'zotero://select/groups/4321/items/ABCD2345', auto: true })
})

test('links equal the ones linkopen.app makes', () => {
    for (const { url, auto, refused } of linkopen.vectors) {
        if (refused) assert.throws(() => makeLink(url))
        else assert.equal(makeLink(url), auto)
    }
})
