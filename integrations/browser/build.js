// Builds dist/chrome (Chrome and Edge) and dist/firefox from src/. The two differ
// only in the manifest keys below.
import { cp, readFile, rm, writeFile } from 'node:fs/promises'
import { build } from 'esbuild'

const read = async file => JSON.parse(await readFile(new URL(file, import.meta.url)))
const { version } = await read('package.json')
const manifest = await read('src/manifest.json')

const TARGETS = {
    chrome: {
        background: { service_worker: 'background.js' },
        // The first version whose service workers can write to the clipboard
        minimum_chrome_version: '157',
    },
    firefox: {
        background: { scripts: ['background.js'] },
        browser_specific_settings: {
            gecko: {
                id: 'browser@linkopen.app',
                // The first version that reads data_collection_permissions on every platform
                strict_min_version: '142.0',
                data_collection_permissions: { required: ['none'] },
            },
        },
    },
}

process.chdir(import.meta.dirname)
await rm('dist', { recursive: true, force: true })

for (const [target, keys] of Object.entries(TARGETS)) {
    const out = `dist/${target}`
    await build({
        entryPoints: ['src/background.js', 'src/popup.js'],
        outdir: out,
        bundle: true,
        // Not minified, so store reviewers can read it
        banner: { js: '/* Includes linkopen and lz-string, both under the MIT license */' },
    })
    for (const file of ['popup.html', 'popup.css', 'icons']) await cp(`src/${file}`, `${out}/${file}`, { recursive: true })
    for (const font of ['geist', 'geist-mono']) {
        const source = `node_modules/@fontsource-variable/${font}`
        await cp(`${source}/files/${font}-latin-wght-normal.woff2`, `${out}/fonts/${font}.woff2`)
        await cp(`${source}/LICENSE`, `${out}/fonts/${font}-LICENSE.txt`)
    }
    await writeFile(`${out}/manifest.json`, JSON.stringify({ version, ...manifest, ...keys }, null, 4) + '\n')
}
