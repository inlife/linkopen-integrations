import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const CLI = fileURLToPath(new URL('../cli.js', import.meta.url))
const OBSIDIAN = 'obsidian://open?vault=Notes&file=Projects%2FRoadmap'
const OBSIDIAN_AUTO = 'https://linkopen.app/s/1kAHDkPYC4KYM6PAHAFATmAVlAxhGBSATAGIBKYAhgCYC2pADkA'
const OBSIDIAN_MANUAL = 'https://linkopen.app/s/0kAHDkPYC4KYM6PAHAFATmAVlAxhGBSATAGIBKYAhgCYC2pADkA'
const SLACK_AUTO = 'https://linkopen.app/1/slack%3A%2F%2Fopen'

function run(args, input = '') {
    const { status, stdout, stderr } = spawnSync(process.execPath, [CLI, ...args], { input, encoding: 'utf8' })
    return { status, stdout, stderr }
}

describe('linkopen CLI', () => {
    it('makes an auto link from an argument', () => {
        assert.deepEqual(run([OBSIDIAN]), { status: 0, stdout: OBSIDIAN_AUTO + '\n', stderr: '' })
    })

    it('makes a manual link with --manual', () => {
        assert.equal(run([OBSIDIAN, '--manual']).stdout, OBSIDIAN_MANUAL + '\n')
    })

    it('trims the URL like the API does', () => {
        assert.equal(run(['  slack://open \n']).stdout, SLACK_AUTO + '\n')
    })

    it('prints the API\'s JSON with --json', () => {
        const { status, stdout } = run(['--json', OBSIDIAN])
        assert.equal(status, 0)
        assert.deepEqual(JSON.parse(stdout), { link: OBSIDIAN_AUTO, url: OBSIDIAN, mode: 'auto' })
        assert.deepEqual(JSON.parse(run(['--json', 'https://example.com']).stdout).mode, 'manual')
        assert.deepEqual(JSON.parse(run(['--json', '--manual', OBSIDIAN]).stdout).mode, 'manual')
    })

    it('reads one URL per line from stdin', () => {
        const { status, stdout } = run([], `${OBSIDIAN}\n\n  slack://open\r\n`)
        assert.equal(status, 0)
        assert.equal(stdout, `${OBSIDIAN_AUTO}\n${SLACK_AUTO}\n`)
    })

    it('takes several arguments', () => {
        assert.equal(run([OBSIDIAN, 'slack://open']).stdout, `${OBSIDIAN_AUTO}\n${SLACK_AUTO}\n`)
    })

    it('exits 1 with a message for a refused URL', () => {
        assert.deepEqual(run(['javascript:alert(1)']), {
            status: 1,
            stdout: '',
            stderr: 'linkopen: "javascript:alert(1)": javascript: links are not allowed\n',
        })
        assert.match(run(['spotify']).stderr, /^linkopen: "spotify": URL must start with a scheme/)
    })

    it('still prints the good links when one URL is refused', () => {
        const { status, stdout, stderr } = run([], `${OBSIDIAN}\ndata:text/html,hi\n`)
        assert.equal(status, 1)
        assert.equal(stdout, OBSIDIAN_AUTO + '\n')
        assert.equal(stderr, 'linkopen: "data:text/html,hi": data: links are not allowed\n')
    })

    it('prints a JSON line for a refused URL with --json, so lines match the input', () => {
        const { status, stdout, stderr } = run(['--json'], 'slack://open\nnot a url\n')
        assert.equal(status, 1)
        assert.equal(stderr, '')
        assert.deepEqual(stdout.trim().split('\n').map((line) => JSON.parse(line)), [
            { link: SLACK_AUTO, url: 'slack://open', mode: 'auto' },
            { url: 'not a url', error: 'URL must start with a scheme, like obsidian:' },
        ])
    })

    it('exits 1 when stdin is empty', () => {
        assert.deepEqual(run([], ' \n'), { status: 1, stdout: '', stderr: 'linkopen: URL is empty\n' })
    })

    it('exits 1 on an unknown option', () => {
        const { status, stderr } = run(['--auto', OBSIDIAN])
        assert.equal(status, 1)
        assert.match(stderr, /--help/)
    })

    it('shows help and the version', () => {
        assert.match(run(['--help']).stdout, /^Usage: linkopen/)
        const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
        assert.equal(run(['-v']).stdout, version + '\n')
    })
})
