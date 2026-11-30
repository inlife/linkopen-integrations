// Runs the Drafts script against mocks of the Drafts scripting API. HTTP
// requests go to the live API, synchronously, as they do in Drafts.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { INPUTS, NOT_A_LINK, expected, get } from '../testing.js'

const SCRIPT = readFileSync(new URL('linkopen.js', import.meta.url), 'utf8')

function run({ selection = '', permalink = 'drafts://open?uuid=4F1E5B1C-6C1D-4B5E-9C8A-2D3E4F5A6B7C' } = {}) {
    const result = { requests: [] }
    vm.runInNewContext(SCRIPT, {
        draft: { permalink },
        editor: {
            getSelectedText: () => selection,
            setSelectedText: text => { result.replaced = text },
        },
        app: {
            setClipboard: text => { result.clipboard = text },
            displaySuccessMessage: message => { result.success = message },
            displayErrorMessage: message => { result.error = message },
        },
        context: { cancel: message => { result.cancelled = message } },
        HTTP: {
            create: () => ({
                request: ({ url, method }) => {
                    result.requests.push({ url, method })
                    const { status, body } = get(url)
                    return { success: status >= 200 && status < 300, statusCode: status, responseText: body }
                },
            }),
        },
    })
    return result
}

test('replaces each selected app link with the site\'s link', () => {
    for (const url of INPUTS) {
        const result = run({ selection: url })
        assert.equal(result.replaced, expected(url), url)
        assert.equal(result.clipboard, undefined)
        assert.equal(result.cancelled, undefined)
    }
})

test('keeps the whitespace around the selection', () => {
    const url = INPUTS[1]
    assert.equal(run({ selection: `  ${url}\n` }).replaced, `  ${expected(url)}\n`)
})

test('copies a link to the draft when nothing is selected', () => {
    const permalink = 'drafts://open?uuid=4F1E5B1C-6C1D-4B5E-9C8A-2D3E4F5A6B7C'
    for (const selection of ['', '  \n']) {
        const result = run({ selection, permalink })
        assert.equal(result.clipboard, expected(permalink))
        assert.equal(result.replaced, undefined)
        assert.match(result.success, /Copied/)
    }
})

test('shows the API\'s message once and stops the action for text that is not a link', () => {
    const result = run({ selection: NOT_A_LINK })
    assert.equal(result.replaced, undefined)
    assert.equal(result.error, 'url must start with a scheme, like obsidian:')
    assert.equal(result.cancelled, result.error)
})

test('makes one GET request', () => {
    const result = run({ selection: INPUTS[0] })
    assert.equal(result.requests.length, 1)
    assert.equal(result.requests[0].method, 'GET')
})
