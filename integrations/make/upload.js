// Uploads the app in app/ to a Make account: creates the app and its modules
// when they're missing, then sets every section. Safe to run again after edits.
//
//   MAKE_API_KEY=... MAKE_ZONE=eu2.make.com npm run upload
//
// MAKE_APP_NAME picks another app name, for when Make gave the app a different
// one on its first upload (the script prints it).
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { Make } from '@makehq/sdk'

const VERSION = 1
const MODULE_SECTIONS = ['api', 'expect', 'interface', 'samples']

export async function readApp(dir = new URL('./app/', import.meta.url)) {
    const read = path => readFile(new URL(path, dir), 'utf8')
    const app = JSON.parse(await read('app.json'))
    const sections = { base: await read('base.json') }
    for (const module of app.modules) {
        for (const section of MODULE_SECTIONS) {
            sections[`${module.name}/${section}`] = await read(`modules/${module.name}/${section}.json`)
        }
    }
    return { app, sections }
}

export async function upload(make, { app, sections }, name = app.name, log = console.log) {
    const { label, description, theme, language, audience } = app
    const apps = await make.sdk.apps.list()
    if (apps.some(existing => existing.name === name)) {
        await make.sdk.apps.update(name, VERSION, { label, description, theme, language, audience })
    } else {
        const created = await make.sdk.apps.create({ name, label, description, theme, language, audience })
        name = created.name
        log(`Created the app "${name}"`)
    }
    await make.sdk.apps.setSection(name, VERSION, 'base', sections.base)

    const modules = await make.sdk.modules.list(name, VERSION)
    for (const { name: moduleName, typeId, label, description } of app.modules) {
        if (modules.some(existing => existing.name === moduleName)) {
            await make.sdk.modules.update(name, VERSION, moduleName, { label, description })
        } else {
            await make.sdk.modules.create(name, VERSION, { name: moduleName, typeId, label, description })
            log(`Created the module "${moduleName}"`)
        }
        for (const section of MODULE_SECTIONS) {
            await make.sdk.modules.setSection(name, VERSION, moduleName, section, sections[`${moduleName}/${section}`])
        }
    }
    log(`Uploaded "${name}" version ${VERSION}`)
    return name
}

// Run only when called as a script, not when the tests import it
if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const { MAKE_API_KEY, MAKE_ZONE, MAKE_APP_NAME } = process.env
    if (!MAKE_API_KEY || !MAKE_ZONE) {
        console.error('Set MAKE_API_KEY (scopes sdk-apps:read and sdk-apps:write) and MAKE_ZONE, like eu2.make.com')
        process.exit(1)
    }
    const app = await readApp()
    await upload(new Make(MAKE_API_KEY, MAKE_ZONE), app, MAKE_APP_NAME || app.app.name)
}
