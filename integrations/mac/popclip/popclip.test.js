// Runs the PopClip extension as PopClip does: the code wrapped in an async
// function, `popclip` and `require('axios')` provided. The axios stand-in
// throws on non-2xx statuses like axios, and calls the live API.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { INPUTS, NOT_A_LINK, expected } from '../testing.js'

const SOURCE = readFileSync(new URL('LinkOpen.popclipext/Config.js', import.meta.url), 'utf8')

const header = Object.fromEntries(
    SOURCE.split('\n')
        .filter(line => /^\/\/ [\w ]+: /.test(line))
        .map(line => line.slice(3).split(/: (.*)/s, 2)),
)

const axios = {
    async get(url, config = {}) {
        assert.equal(config.responseType, 'text')
        const response = await fetch(url)
        const data = await response.text()
        if (!response.ok) throw Object.assign(new Error(`Request failed with status code ${response.status}`), { response: { status: response.status, data } })
        return { status: response.status, data }
    },
}

async function run(text, options = {}) {
    const shown = []
    const popclip = {
        input: { text, matchedText: text },
        options: { mode: 'auto', ...options },
        showText: message => shown.push(message),
    }
    const require = name => {
        assert.equal(name, 'axios')
        return axios
    }
    const result = await vm.runInNewContext(`(async () => {\n${SOURCE}\n})()`, { popclip, require })
    return { result, shown }
}

test('the header has the fields the directory requires', () => {
    for (const key of ['name', 'identifier', 'description', 'popclip version']) assert.ok(header[key], key)
    assert.match(header.entitlements, /network/)
    assert.equal(header.after, 'copy-result')
})

test('the button shows for a selection that is one app link, and only then', () => {
    const regex = new RegExp(header.regex.replace('(?i)', ''), 'i')
    const links = [...INPUTS.filter(url => url.includes('://') && !url.startsWith('https:')), 'message:%3C1234@example.com%3E', 'X-DEVONthink-Item://ABC']
    for (const url of links) {
        assert.match(url, regex)
        assert.match(` ${url}\n`, regex)
    }
    const others = ['https://example.com', 'HTTP://example.com', NOT_A_LINK, 'see obsidian://open later', 'Note: buy milk', 're:invent is next week', 'obsidian://open\nmore text', '']
    for (const text of others) assert.doesNotMatch(text, regex)
})

test('returns the site\'s link for the selected app link', async () => {
    for (const url of INPUTS) {
        const { result, shown } = await run(url)
        assert.equal(result, expected(url), url)
        assert.deepEqual(shown, [])
    }
})

test('trims the selection', async () => {
    const url = INPUTS[1]
    assert.equal((await run(`  ${url}\n`)).result, expected(url))
})

test('uses the link type setting', async () => {
    const url = INPUTS[1]
    assert.equal((await run(url, { mode: 'manual' })).result, expected(url, 'manual'))
})

test('shows the API\'s message and returns nothing to copy when the API refuses', async () => {
    const { result, shown } = await run('javascript:alert(1)')
    assert.equal(result, undefined)
    assert.equal(shown.length, 1)
    assert.match(shown[0], /javascript/)
})
