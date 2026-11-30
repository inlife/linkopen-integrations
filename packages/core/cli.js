#!/usr/bin/env node
import { readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'
import { makeLink, isWebUrl } from './index.js'

const USAGE = `Usage: linkopen <url>... [--manual] [--json]
       <command> | linkopen [--manual] [--json]

Turns app links such as obsidian://, slack:// and vscode:// into https links
that stay clickable everywhere: the same links linkopen.app makes, made offline.
With no <url>, reads one URL per line from stdin.

Options:
  --manual       show a page with an Open button instead of opening the app at once
  --json         print {"link", "url", "mode"} per URL, like the API's format=json,
                 or {"url", "error"} for a refused one
  -h, --help     show this help
  -v, --version  show the version
`

// No process.exit(): it can cut off output still on its way down a pipe
process.exitCode = await main()

async function main() {
    let args
    try {
        args = parseArgs({
            allowPositionals: true,
            options: {
                manual: { type: 'boolean' },
                json: { type: 'boolean' },
                help: { type: 'boolean', short: 'h' },
                version: { type: 'boolean', short: 'v' },
            },
        })
    } catch (error) {
        return fail(`${error.message}\nRun linkopen --help for usage.`)
    }

    const { manual, json, help, version } = args.values
    if (help) {
        process.stdout.write(USAGE)
        return 0
    }
    if (version) {
        const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))
        console.log(pkg.version)
        return 0
    }

    let inputs = args.positionals
    if (inputs.length === 0) {
        if (process.stdin.isTTY) return fail(`no URL given\n\n${USAGE}`)
        inputs = (await readStdin()).split(/\r?\n/).filter((line) => line.trim() !== '')
        if (inputs.length === 0) return fail('URL is empty')
    }

    let code = 0
    for (const input of inputs) {
        // Trimmed like GET /api/link does, so both give the same link
        const url = input.trim()
        try {
            const link = makeLink(url, { auto: !manual })
            if (json) {
                const mode = !manual && !isWebUrl(url) ? 'auto' : 'manual'
                console.log(JSON.stringify({ link, url, mode }))
            } else {
                console.log(link)
            }
        } catch (error) {
            // Name the input, so a refused line in a batch can be found
            if (json) console.log(JSON.stringify({ url, error: error.message }))
            else console.error(`linkopen: ${JSON.stringify(url)}: ${error.message}`)
            code = 1
        }
    }
    return code
}

async function readStdin() {
    let text = ''
    process.stdin.setEncoding('utf8')
    for await (const chunk of process.stdin) text += chunk
    return text
}

function fail(message) {
    console.error(`linkopen: ${message}`)
    return 1
}
