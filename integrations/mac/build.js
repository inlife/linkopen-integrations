// Builds dist/LinkOpen.alfredworkflow: a zip of the workflow's info.plist,
// its script and the icon. The other tools ship as source (see README.md).

import { execFileSync } from 'node:child_process'
import { mkdirSync, rmSync } from 'node:fs'

const out = 'dist/LinkOpen.alfredworkflow'

mkdirSync('dist', { recursive: true })
rmSync(out, { force: true })

// -j drops folders, -X leaves out extra file attributes; the script keeps its executable bit
execFileSync('zip', ['-j', '-X', out, 'alfred/info.plist', 'alfred/linkopen.zsh', 'assets/icon.png'], { stdio: 'inherit' })

console.log(`Built ${out}`)
