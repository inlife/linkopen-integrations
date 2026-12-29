import { build } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'

const { version } = JSON.parse(readFileSync('package.json', 'utf8'))

await build({
    entryPoints: ['src/main.js'],
    outfile: 'dist/index.js',
    bundle: true,
    target: 'es2022',
})
// The version keeps Logseq from running the previous release's cached script after an update.
writeFileSync('dist/index.html', `<!doctype html>\n<meta charset="utf-8">\n<script src="index.js?v=${version}"></script>\n`)
