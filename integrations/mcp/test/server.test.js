import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { after, afterEach, before, describe, it, mock } from 'node:test'
import { fileURLToPath } from 'node:url'
import { Client, InMemoryTransport } from '@modelcontextprotocol/client'
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio'
import { makeLink } from 'linkopen'
import { createServer } from '../server.js'

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))

// The repo's vectors, not the installed package's, so an outdated linkopen fails here
const { vectors, reads } = readJson('../../../packages/core/vectors.json')
const bundled = readJson('../schemes.json')
const pkg = readJson('../package.json')

const CLIENT = { name: 'test', version: '1.0.0' }

// The real process over stdio, the way a host runs it
async function spawnServer(options) {
    const client = new Client(CLIENT, options)
    await client.connect(new StdioClientTransport({
        command: process.execPath,
        args: [fileURLToPath(new URL('../index.js', import.meta.url))],
    }))
    return client
}

function errorText(result) {
    assert.equal(result.isError, true, JSON.stringify(result))
    return result.content[0].text
}

describe('over stdio', () => {
    let client
    before(async () => { client = await spawnServer() })
    after(() => client.close())

    const make = (args) => client.callTool({ name: 'make_link', arguments: args })
    const read = (link) => client.callTool({ name: 'decode_link', arguments: { link } })

    it('says who it is', () => {
        const { name, title, version } = client.getServerVersion()
        assert.deepEqual({ name, title, version }, { name: 'linkopen', title: 'LinkOpen', version: pkg.version })
    })

    it('lists three read-only tools', async () => {
        const { tools } = await client.listTools()
        assert.deepEqual(tools.map((tool) => tool.name), ['make_link', 'decode_link', 'list_app_link_formats'])
        for (const tool of tools) {
            assert.equal(tool.annotations.readOnlyHint, true, tool.name)
            assert.ok(tool.title && tool.description && tool.outputSchema, tool.name)
        }
    })

    for (const v of vectors) {
        it(`make_link: ${JSON.stringify(v.url).slice(0, 80)}`, async () => {
            if (v.refused) {
                assert.ok(errorText(await make({ url: v.url })))
                return
            }
            const auto = await make({ url: v.url, mode: 'auto' })
            const manual = await make({ url: v.url, mode: 'manual' })
            assert.equal(auto.structuredContent.link, v.auto)
            assert.equal(manual.structuredContent.link, v.manual)
        })
    }

    for (const r of reads) {
        it(`decode_link: ${r.link.slice(0, 80)}`, async () => {
            const result = await read(r.link)
            if (r.refused) assert.match(errorText(result), /Not a valid LinkOpen link/)
            else assert.deepEqual(result.structuredContent, { link: r.link, url: r.url, mode: r.mode })
        })
    }

    it('makes an auto link unless asked otherwise, and answers like format=json', async () => {
        const result = await make({ url: ' slack://open\n' })
        const answer = { link: 'https://linkopen.app/1/slack%3A%2F%2Fopen', url: 'slack://open', mode: 'auto' }
        assert.deepEqual(result.structuredContent, answer)
        assert.deepEqual(JSON.parse(result.content[0].text), answer)
    })

    it('says that a website link came back manual', async () => {
        const result = await make({ url: 'https://example.com/login', mode: 'auto' })
        assert.equal(result.structuredContent.mode, 'manual')
    })

    it('says why a link is refused', async () => {
        assert.match(errorText(await make({ url: 'javascript:alert(1)' })), /javascript: links are not allowed/)
        assert.match(errorText(await make({ url: 'open my note' })), /must start with a scheme/)
        assert.match(errorText(await make({ url: '  ' })), /empty/)
        assert.match(errorText(await make({ url: 'slack://open', mode: 'loud' })), /mode/)
    })

    it('takes links up to 2048 characters, like the site', async () => {
        const url = 'x://'.padEnd(2048, 'a')
        assert.equal((await make({ url: ` ${url} ` })).structuredContent.url, url)
        assert.match(errorText(await make({ url: `${url}a` })), /2048/)
        assert.match(errorText(await read(`https://linkopen.app/1/${url}`)), /2048/)
    })
})

it('serves clients on the newest protocol too', async () => {
    const client = await spawnServer({ versionNegotiation: { mode: 'auto' } })
    try {
        const result = await client.callTool({ name: 'make_link', arguments: { url: 'slack://open' } })
        assert.equal(result.structuredContent.link, 'https://linkopen.app/1/slack%3A%2F%2Fopen')
    } finally {
        await client.close()
    }
})

describe('list_app_link_formats', () => {
    afterEach(() => mock.restoreAll())

    // In process, so the test decides what linkopen.app answers
    async function list(answer) {
        const fetched = mock.method(globalThis, 'fetch', answer)
        const [clientSide, serverSide] = InMemoryTransport.createLinkedPair()
        const client = new Client(CLIENT)
        await createServer().connect(serverSide)
        await client.connect(clientSide)
        const result = await client.callTool({ name: 'list_app_link_formats' })
        await client.close()
        assert.deepEqual(fetched.mock.calls.map((call) => String(call.arguments[0])), ['https://linkopen.app/schemes.json'])
        assert.ok(!result.isError, JSON.stringify(result))
        return result.structuredContent
    }

    it('gives the list linkopen.app has now', async () => {
        const live = { schemes: [{ app: 'New App', scheme: 'newapp://', example: 'newapp://open', note: 'Just added.' }] }
        assert.deepEqual(await list(async () => Response.json(live)), live)
    })

    const failures = {
        'there is no network': async () => { throw new TypeError('fetch failed') },
        'the site answers an error': async () => Response.json({ schemes: [] }, { status: 500 }),
        'the answer is not JSON': async () => new Response('<!doctype html>'),
        'the answer has another shape': async () => Response.json({ schemes: [{ name: 'x' }] }),
    }
    for (const [when, answer] of Object.entries(failures)) {
        it(`gives the bundled list when ${when}`, async () => {
            assert.deepEqual(await list(answer), bundled)
        })
    }
})

describe('what ships', () => {
    it('server.json matches package.json', () => {
        const server = readJson('../server.json')
        assert.equal(server.name, pkg.mcpName)
        assert.equal(server.version, pkg.version)
        assert.deepEqual(
            server.packages.map(({ identifier, version }) => ({ identifier, version })),
            [{ identifier: pkg.name, version: pkg.version }],
        )
        assert.ok(server.description.length <= 100, 'the registry takes 100 characters')
    })

    it('every example in the bundled list makes a link', () => {
        assert.ok(bundled.schemes.length > 20)
        for (const { example } of bundled.schemes) assert.match(makeLink(example), /^https:\/\/linkopen\.app\//)
    })
})
