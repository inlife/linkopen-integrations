import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readApp, upload } from '../upload.js'

const definition = await readApp()
const { app, sections } = definition
const json = key => JSON.parse(sections[key])

test('every section is valid JSON', () => {
    for (const [key, text] of Object.entries(sections)) {
        assert.doesNotThrow(() => JSON.parse(text), key)
    }
})

test('modules only use parameters they define', () => {
    for (const { name } of app.modules) {
        const defined = json(`${name}/expect`).map(parameter => parameter.name)
        const used = [...sections[`${name}/api`].matchAll(/parameters\.(\w+)/g)].map(match => match[1])
        assert.ok(used.length > 0, name)
        for (const parameter of used) assert.ok(defined.includes(parameter), `${name} uses ${parameter}`)
    }
})

test('samples match the interface', () => {
    for (const { name } of app.modules) {
        const fields = json(`${name}/interface`).map(field => field.name)
        assert.deepEqual(Object.keys(json(`${name}/samples`)), fields, name)
    }
})

// A stand-in for the Make SDK that records every call
function fakeMake({ apps = [], modules = [], createdName } = {}) {
    const calls = []
    const record = (name, result) => (...args) => {
        calls.push([name, ...args])
        return Promise.resolve(typeof result === 'function' ? result(...args) : result)
    }
    return {
        calls,
        sdk: {
            apps: {
                list: record('apps.list', apps),
                create: record('apps.create', body => ({ ...body, name: createdName || body.name })),
                update: record('apps.update'),
                setSection: record('apps.setSection'),
            },
            modules: {
                list: record('modules.list', modules),
                create: record('modules.create'),
                update: record('modules.update'),
                setSection: record('modules.setSection'),
            },
        },
    }
}

test('first upload creates the app and its modules, then sets every section', async () => {
    const make = fakeMake({ createdName: 'linkopen-a1b2' })
    const name = await upload(make, definition, 'linkopen', () => {})
    assert.equal(name, 'linkopen-a1b2')

    const [, created] = make.calls.find(([call]) => call === 'apps.create')
    assert.equal(created.label, 'LinkOpen')
    assert.deepEqual(make.calls.filter(([call]) => call === 'modules.create').map(([, , , body]) => body.name), ['makeLink', 'decodeLink'])

    const sectionCalls = make.calls.filter(([call]) => call.endsWith('setSection'))
    assert.equal(sectionCalls.length, 1 + app.modules.length * 4)
    for (const [, appName] of sectionCalls) assert.equal(appName, 'linkopen-a1b2')
    assert.deepEqual(make.calls.find(([call]) => call === 'apps.setSection').slice(2), [1, 'base', sections.base])
})

test('a second upload updates instead of creating', async () => {
    const make = fakeMake({ apps: [{ name: 'linkopen' }], modules: [{ name: 'makeLink' }, { name: 'decodeLink' }] })
    await upload(make, definition, 'linkopen', () => {})
    assert.ok(!make.calls.some(([call]) => call.endsWith('.create')))
    const [, appName, version, body] = make.calls.find(([call]) => call === 'apps.update')
    assert.deepEqual([appName, version, body.label, body.description], ['linkopen', 1, app.label, app.description])
    assert.equal(make.calls.filter(([call]) => call === 'modules.update').length, 2)
})
