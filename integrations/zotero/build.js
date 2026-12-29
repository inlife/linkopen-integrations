// Builds build/zotero-linkopen.xpi, and build/update.json, which tells Zotero about new versions
import { build } from 'esbuild'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const { version, description, homepage } = JSON.parse(readFileSync('package.json', 'utf8'))
const RELEASES = 'https://github.com/inlife/zotero-linkopen/releases'
const id = 'linkopen@linkopen.app'
const versions = { strict_min_version: '8.0', strict_max_version: '11.*' }

rmSync('build', { recursive: true, force: true })
cpSync('addon', 'build/addon', { recursive: true })

await build({
    entryPoints: ['src/bootstrap.js'],
    outfile: 'build/addon/bootstrap.js',
    bundle: true,
    format: 'iife',
    globalName: 'LinkOpen',
    footer: { js: 'var { install, startup, shutdown, uninstall, onMainWindowLoad, onMainWindowUnload } = LinkOpen' },
    target: 'firefox140',
})

const json = (file, value) => writeFileSync(file, JSON.stringify(value, null, 4) + '\n')

json('build/addon/manifest.json', {
    manifest_version: 2,
    name: 'LinkOpen',
    version,
    description,
    author: 'LinkOpen',
    homepage_url: homepage,
    icons: { 48: 'icon-48.png', 128: 'icon-128.png' },
    applications: { zotero: { id, update_url: `${RELEASES}/latest/download/update.json`, ...versions } },
})

execFileSync('zip', ['-Xqr', '../zotero-linkopen.xpi', '.'], { cwd: 'build/addon' })

const hash = createHash('sha256').update(readFileSync('build/zotero-linkopen.xpi')).digest('hex')
json('build/update.json', {
    addons: {
        [id]: {
            updates: [{
                version,
                update_link: `${RELEASES}/download/v${version}/zotero-linkopen.xpi`,
                update_hash: `sha256:${hash}`,
                applications: { zotero: versions },
            }],
        },
    },
})
