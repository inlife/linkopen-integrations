// Loads the OmniFocus plug-in against mocks of Omni Automation and runs its
// action. URL.FetchRequest goes to the live API.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { expected } from '../testing.js'

const SOURCE = readFileSync(new URL('LinkOpen.omnifocusjs', import.meta.url), 'utf8')

function load() {
    const env = { pasteboard: {}, alerts: [], requests: [] }
    class FetchRequest {
        static fromString(url) {
            const request = new FetchRequest()
            request.url = url
            return request
        }
        async fetch() {
            env.requests.push(this.url)
            const response = await fetch(env.fail ? 'https://linkopen.app/api/link?url=nope' : this.url)
            return { statusCode: response.status, bodyString: await response.text() }
        }
    }
    const context = {
        URL: { FetchRequest },
        Pasteboard: { general: env.pasteboard },
        Alert: class { constructor(title, message) { this.title = title; this.message = message } show() { env.alerts.push(this) } },
        PlugIn: { Action: class { constructor(perform) { this.perform = perform } } },
    }
    env.action = vm.runInNewContext(SOURCE, context)
    return env
}

const task = id => ({ id: { primaryKey: id } })
const selection = (tasks = [], projects = []) => ({ tasks, projects })

test('the metadata header is valid JSON with the keys Omni needs', () => {
    const meta = JSON.parse(SOURCE.match(/^\/\*(\{[\s\S]*?\})\*\//)[1])
    assert.equal(meta.type, 'action')
    assert.deepEqual(meta.targets, ['omnifocus'])
    for (const key of ['identifier', 'version', 'label', 'description', 'author']) assert.ok(meta[key], key)
})

test('is available only with a task or project selected', () => {
    const { action } = load()
    assert.equal(action.validate(selection()), false)
    assert.equal(action.validate(selection([task('a')])), true)
    assert.equal(action.validate(selection([], [task('p')])), true)
})

test('copies the site\'s link to the selected task', async () => {
    const env = load()
    await env.action.perform(selection([task('hX4vY_9bKpL')]))
    assert.equal(env.pasteboard.string, expected('omnifocus:///task/hX4vY_9bKpL'))
    assert.deepEqual(env.alerts, [])
})

test('copies one link per line for tasks and projects, in order, each once', async () => {
    const env = load()
    await env.action.perform(selection([task('a1'), task('b2'), task('p3')], [task('p3')]))
    const want = ['a1', 'b2', 'p3'].map(id => expected(`omnifocus:///task/${id}`))
    assert.equal(env.pasteboard.string, want.join('\n'))
    assert.equal(env.requests.length, 3)
})

test('shows the API\'s message and copies nothing when the API refuses', async () => {
    const env = load()
    env.fail = true
    await env.action.perform(selection([task('a1')]))
    assert.equal(env.pasteboard.string, undefined)
    assert.equal(env.alerts.length, 1)
    assert.equal(env.alerts[0].message, 'url must start with a scheme, like obsidian:')
})
