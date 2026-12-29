import test from 'node:test'
import assert from 'node:assert/strict'
import { executeFormulaFromPackDef } from '@superhuman/plugins-sdk/dist/development.js'
import linkopen from 'linkopen/vectors.json' with { type: 'json' }
import { connector } from '../src/index.js'

// Runs the formula the way the platform does, and checks its result against the declared type
const run = url => executeFormulaFromPackDef(connector, 'LinkOpen', [url])

test('links equal the ones linkopen.app makes', async () => {
    for (const { url, auto, refused } of linkopen.vectors) {
        // the user sees the message of an error marked isUserVisible; the SDK's harness wraps it
        if (refused) await assert.rejects(run(url), error => error.cause.isUserVisible, url)
        else assert.equal(await run(url), auto)
    }
})

test('spaces around a pasted link are ignored', async () => {
    assert.equal(await run('  slack://open\n'), 'https://linkopen.app/1/slack%3A%2F%2Fopen')
})

test('an empty cell stays empty', async () => {
    assert.equal(await run(''), '')
    assert.equal(await run('  '), '')
})

test('the column format uses the formula, which needs one value', () => {
    const [format] = connector.formats
    const formula = connector.formulas.find(f => f.name === format.formulaName)
    assert.deepEqual(formula.parameters.filter(p => !p.optional).map(p => p.name), ['url'])
})
