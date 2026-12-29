import assert from 'node:assert/strict'
import { test } from 'node:test'
import data from 'linkopen/vectors.json' with { type: 'json' }
import { convert } from '../src/convert.js'

test('makes the links linkopen.app makes, auto and manual', () => {
    for (const { url, auto, manual, refused } of data.vectors) {
        assert.equal(convert(url).link, refused ? undefined : auto, url)
        assert.equal(convert(url, { auto: false }).link, refused ? undefined : manual, url)
    }
})

test('ignores spaces and line breaks around the link', () => {
    assert.equal(convert('  slack://open\n').link, convert('slack://open').link)
})

test('says nothing about an empty field', () => {
    assert.deepEqual(convert('  '), { message: '' })
})

test('waits while a scheme is being typed', () => {
    const { link, error, message } = convert('obsid')
    assert.equal(link, undefined)
    assert.equal(error, undefined)
    assert.match(message, /^Keep going/)
})

test('refuses what isn’t an app link, and says why', () => {
    for (const [text, reason] of [
        ['www.example.com/page', /^Start with the app’s scheme/],
        ['Buy milk', /^Start with the app’s scheme/],
        ['Notes: obsidian://open?vault=Work', /^Start with the app’s scheme/],
        ['javascript:alert(1)', /^javascript: links can’t be shared/],
        ['slack://' + 'a'.repeat(2041), /^That link is 2049 characters long/],
    ]) {
        const { link, error, message } = convert(text)
        assert.equal(link, undefined, text)
        assert.equal(error, true, text)
        assert.match(message, reason)
    }
})

test('takes a link as long as the site does', () => {
    assert.ok(convert('slack://' + 'a'.repeat(2040)).link)
})

test('marks website links, which always ask first', () => {
    const { link, web } = convert('https://example.com')
    assert.equal(web, true)
    assert.equal(link, convert('https://example.com', { auto: false }).link)
})
