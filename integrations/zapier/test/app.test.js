import { afterEach, test } from 'node:test'
import assert from 'node:assert/strict'
import nock from 'nock'
import zapier from 'zapier-platform-core'
import App from '../index.js'

const appTester = zapier.createAppTester(App)
const api = () => nock('https://linkopen.app').get('/api/link')

const OBSIDIAN = {
    link: 'https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA',
    url: 'obsidian://open?vault=Notes&file=Inbox',
    mode: 'auto',
}

afterEach(() => {
    assert.ok(nock.isDone(), 'every mocked request was made')
    nock.cleanAll()
})

test('make link sends url and mode and returns the API answer', async () => {
    api().query({ url: OBSIDIAN.url, mode: 'auto', format: 'json' }).reply(200, OBSIDIAN)
    const result = await appTester(App.creates.make_link.operation.perform, {
        inputData: { url: OBSIDIAN.url, mode: 'auto' },
    })
    assert.deepEqual(result, OBSIDIAN)
})

test('make link defaults to auto', async () => {
    api().query({ url: OBSIDIAN.url, mode: 'auto', format: 'json' }).reply(200, OBSIDIAN)
    await appTester(App.creates.make_link.operation.perform, { inputData: { url: OBSIDIAN.url } })
})

test('make link passes manual', async () => {
    const manual = { link: 'https://linkopen.app/0/slack%3A%2F%2Fopen', url: 'slack://open', mode: 'manual' }
    api().query({ url: 'slack://open', mode: 'manual', format: 'json' }).reply(200, manual)
    const result = await appTester(App.creates.make_link.operation.perform, {
        inputData: { url: 'slack://open', mode: 'manual' },
    })
    assert.deepEqual(result, manual)
})

test('a bad input shows the API message', async () => {
    api().query(true).reply(400, { error: 'javascript: links are not allowed' })
    await assert.rejects(
        appTester(App.creates.make_link.operation.perform, { inputData: { url: 'javascript:alert(1)' } }),
        /javascript: links are not allowed/,
    )
})

test('a server error still fails', async () => {
    api().query(true).reply(500, 'oops')
    await assert.rejects(
        appTester(App.creates.make_link.operation.perform, { inputData: { url: 'slack://open' } }),
        /500/,
    )
})

test('decode link sends link and returns the API answer', async () => {
    api().query({ link: OBSIDIAN.link, format: 'json' }).reply(200, OBSIDIAN)
    const result = await appTester(App.creates.decode_link.operation.perform, {
        inputData: { link: OBSIDIAN.link },
    })
    assert.deepEqual(result, OBSIDIAN)
})

test('samples match the output fields', () => {
    for (const create of Object.values(App.creates)) {
        const keys = create.operation.outputFields.map(field => field.key)
        assert.deepEqual(Object.keys(create.operation.sample), keys)
    }
})
