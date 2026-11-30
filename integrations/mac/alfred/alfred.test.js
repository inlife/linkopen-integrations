// Runs the Alfred workflow's script the way Alfred does: the argument in argv,
// the "mode" setting in the environment. A fake pbpaste stands in for the
// clipboard. Requests go to the live API.

import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, chmodSync, readFileSync, statSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { INPUTS, NOT_A_LINK, expected } from '../testing.js'

const SCRIPT = fileURLToPath(new URL('linkopen.zsh', import.meta.url))

// A fake pbpaste that prints the file the CLIPBOARD variable names
const bin = mkdtempSync(join(tmpdir(), 'linkopen-alfred-'))
writeFileSync(join(bin, 'pbpaste'), '#!/bin/sh\ncat "$CLIPBOARD"\n')
chmodSync(join(bin, 'pbpaste'), 0o755)
after(() => rmSync(bin, { recursive: true }))

function run(args, { clipboard = '', mode } = {}) {
    writeFileSync(join(bin, 'clipboard'), clipboard)
    const env = { PATH: `${bin}:/usr/bin:/bin`, CLIPBOARD: join(bin, 'clipboard'), ...(mode && { mode }) }
    return execFileSync('/bin/zsh', [SCRIPT, ...args], { env, encoding: 'utf8' })
}

test('prints the site\'s link for the argument', () => {
    for (const url of INPUTS) assert.equal(run([url]), expected(url), url)
})

test('uses the mode setting', () => {
    const url = INPUTS[1]
    assert.equal(run([url], { mode: 'manual' }), expected(url, 'manual'))
})

test('reads the clipboard when there is no argument or an empty one', () => {
    const url = INPUTS[0]
    assert.equal(run([], { clipboard: `${url}\n` }), expected(url))
    assert.equal(run([''], { clipboard: url }), expected(url))
})

test('prints the API\'s message, which does not start with https://, for text that is not a link', () => {
    assert.equal(run([NOT_A_LINK]), 'url must start with a scheme, like obsidian:')
    assert.equal(run([], { clipboard: '' }), 'url is missing')
})

// info.plist, read through plutil as Alfred would read it
const plist = fileURLToPath(new URL('info.plist', import.meta.url))
const workflow = JSON.parse(execFileSync('plutil', ['-convert', 'json', '-o', '-', plist], { encoding: 'utf8' }))
const byType = type => workflow.objects.filter(object => object.type === `alfred.workflow.${type}`)
const next = uid => (workflow.connections[uid] || []).map(link => ({ ...link, to: workflow.objects.find(object => object.uid === link.destinationuid) }))

test('info.plist: every connection joins two objects that exist', () => {
    const uids = new Set(workflow.objects.map(object => object.uid))
    for (const [from, links] of Object.entries(workflow.connections)) {
        assert.ok(uids.has(from), from)
        for (const link of links) assert.ok(uids.has(link.destinationuid), link.destinationuid)
    }
    assert.deepEqual(Object.keys(workflow.uidata).sort(), [...uids].sort())
})

test('info.plist: keyword and hotkey both run the script, which runs linkopen.zsh with argv', () => {
    const [script] = byType('action.script')
    assert.deepEqual(script.config, { ...script.config, type: 8, scriptfile: 'linkopen.zsh', scriptargtype: 1 })
    for (const trigger of [...byType('input.keyword'), ...byType('trigger.hotkey')]) {
        assert.deepEqual(next(trigger.uid).map(link => link.to.uid), [script.uid])
    }
})

test('info.plist: links go to the clipboard and a notification, anything else to an error notification', () => {
    const [script] = byType('action.script')
    const [branch] = next(script.uid).map(link => link.to)
    const [condition] = branch.config.conditions
    assert.equal(branch.type, 'alfred.workflow.utility.conditional')
    assert.equal(condition.matchmode, 4)
    const matches = new RegExp(condition.matchstring)
    assert.ok(matches.test(expected(INPUTS[0])))
    assert.ok(!matches.test('url must start with a scheme, like obsidian:'))
    assert.ok(!matches.test('curl: (6) Could not resolve host: linkopen.app'))

    const [onLink, onElse] = next(branch.uid)
    assert.equal(onLink.sourceoutputuid, condition.uid)
    assert.equal(onLink.to.type, 'alfred.workflow.output.clipboard')
    assert.equal(onLink.to.config.clipboardtext, '{query}')
    assert.equal(next(onLink.to.uid)[0].to.type, 'alfred.workflow.output.notification')
    assert.equal(onElse.sourceoutputuid, undefined)
    assert.equal(onElse.to.type, 'alfred.workflow.output.notification')
})

test('info.plist: Gallery rules: configurable keyword of 3+ characters, no hotkey set, a mode the script reads', () => {
    const [keyword] = byType('input.keyword')
    const settings = Object.fromEntries(workflow.userconfigurationconfig.map(item => [item.variable, item]))
    assert.equal(keyword.config.keyword, '{var:keyword}')
    assert.ok(settings.keyword.config.default.length >= 3)
    const [hotkey] = byType('trigger.hotkey')
    assert.equal(hotkey.config.hotkey, 0)
    assert.equal(hotkey.config.hotmod, 0)
    assert.deepEqual(settings.mode.config.pairs.map(([, value]) => value), ['auto', 'manual'])
    assert.equal(settings.mode.config.default, 'auto')
    assert.match(readFileSync(SCRIPT, 'utf8'), /\$\{mode:-auto\}/)
})

test('the script is executable, as Alfred runs it directly', () => {
    assert.ok(statSync(SCRIPT).mode & 0o100)
})
