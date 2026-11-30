import { afterEach, test } from 'node:test'
import assert from 'node:assert/strict'
import nock from 'nock'
import app from '../components/linkopen/linkopen.app.mjs'
import makeLink from '../components/linkopen/actions/make-link/make-link.mjs'
import decodeLink from '../components/linkopen/actions/decode-link/decode-link.mjs'

const api = () => nock('https://linkopen.app').get('/api/link')

const OBSIDIAN = {
    link: 'https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA',
    url: 'obsidian://open?vault=Notes&file=Inbox',
    mode: 'auto',
}

// The app's methods, bound together the way Pipedream binds them
const linkopen = {}
for (const [name, method] of Object.entries(app.methods)) linkopen[name] = method.bind(linkopen)

// A step context that records what the action exports
function step() {
    const exports = {}
    return { exports, export: (key, value) => { exports[key] = value } }
}

afterEach(() => {
    assert.ok(nock.isDone(), 'every mocked request was made')
    nock.cleanAll()
})

test('make link sends url and mode and returns the API answer', async () => {
    api().query({ url: OBSIDIAN.url, mode: 'manual', format: 'json' }).reply(200, { ...OBSIDIAN, mode: 'manual' })
    const $ = step()
    const result = await makeLink.run.call({ linkopen, url: OBSIDIAN.url, mode: 'manual' }, { $ })
    assert.equal(result.mode, 'manual')
    assert.match($.exports.$summary, /^Made a LinkOpen link \(manual\): https:\/\/linkopen\.app\//)
})

test('make link defaults to auto when mode is left empty', async () => {
    api().query({ url: OBSIDIAN.url, mode: 'auto', format: 'json' }).reply(200, OBSIDIAN)
    const result = await makeLink.run.call({ linkopen, url: OBSIDIAN.url }, { $: step() })
    assert.deepEqual(result, OBSIDIAN)
})

test('a bad input shows the API message', async () => {
    api().query(true).reply(400, { error: 'javascript: links are not allowed' })
    await assert.rejects(
        makeLink.run.call({ linkopen, url: 'javascript:alert(1)' }, { $: step() }),
        { name: 'ConfigurationError', message: 'javascript: links are not allowed' },
    )
})

test('a server error still fails', async () => {
    api().query(true).reply(500, 'oops')
    await assert.rejects(makeLink.run.call({ linkopen, url: 'slack://open' }, { $: step() }))
})

test('decode link sends link and returns the API answer', async () => {
    api().query({ link: OBSIDIAN.link, format: 'json' }).reply(200, OBSIDIAN)
    const $ = step()
    const result = await decodeLink.run.call({ linkopen, link: OBSIDIAN.link }, { $ })
    assert.deepEqual(result, OBSIDIAN)
    assert.equal($.exports.$summary, `Decoded the link to ${OBSIDIAN.url}`)
})
