// Rebuilds vectors.json from the live site: asks GET https://linkopen.app/api/link
// for every input below, auto and manual, and to read back every link in
// LINKS, and writes what it answers.
//
//   npm run vectors && git diff --exit-code vectors.json
//
// A diff means the site now makes different links: find out why before
// committing it. Inputs come from spx's utils/*.test.js, plus common app links.
// The API trims input and caps it at 2048 characters, which makeLink doesn't,
// so inputs here carry no outer spaces and stay short.

import { writeFileSync } from 'node:fs'

const API = 'https://linkopen.app/api/link'

const INPUTS = [
    // spx utils/make-link.test.js
    'obsidian://open?vault=Notes&file=Projects%2FRoadmap',
    'slack://open',
    'https://example.com/a?b=1&c=%2F',
    'HTTP://example.com',
    'https://github.com/inlife/linkopen/releases/latest/download/app.zip',
    'obsidian://adv-uri?vault=My%20Vault&filepath=Daily%2F2026-10-31.md&heading=Tasks',
    'zoommtg://zoom.us/join?action=join&confno=123456789&pwd=abc',
    'zoommtg://zoom.us/join?action=join&confno=123',
    'spotify:track:6rqhFgbbKwnb9MLmUQDhG6',
    'vscode://file/Users/me/project/src/index.js:12:4',
    'myapp://open?q=caf%C3%A9&emoji=%F0%9F%94%97',
    'notion://www.notion.so/0123456789abcdef0123456789abcdef',
    'javascript:alert(1)',
    'data:text/html,<b>hi</b>',
    'vbscript:msgbox',
    'spotify',
    'my_app://x',

    // spx utils/codec.test.js
    'obsidian://open?vault=AI&file=Notes/test',
    'obsidian://advanced-uri?vault=MyVault&filepath=folder/note.md&uid=abc123',
    'altstore://install?url=https://github.com/user/repo/releases/latest/download/app.ipa',
    'altstore://install?url=https://example.com/app.ipa',
    'sideloadly:https://example.com/app.ipa',
    'https://github.com/user/repo',
    'https://github.com/user/repo/releases/latest/download/file.zip',
    'https://www.notion.so/workspace/page-id-abc123',
    'reprovision://install?url=https://example.com/app.ipa',
    'https://www.example.com/path?query=value',
    'http://example.com/basic',
    'custom-scheme://something/here',
    'ftp://files.example.com/data',
    'obsidian://open?vault=AI&file=Notes/deep/path/file.md',
    'obsidian://open?vault=Test',
    'obsidian://advanced-uri?vault=MyVault',
    'https://example.com/path?name=\u00e9\u00e8\u00ea',
    'a://b',

    // spx utils/link-policy.test.js
    'Slack://channel?team=T1&id=C1',
    'httpsx://example.com',
    '\x01javascript:alert(1)',
    'java\tscript:alert(1)',
    'java\nscript:alert(1)',
    'not a url',
    '://missing',
    'www.example.com',
    '//example.com',
    '/about',

    // Common app links and edge cases
    'obsidian://open?vault=Work%20Notes&file=Meetings%2F2026-11-30%20Standup%23Action%20items',
    'obsidian://adv-uri?vault=Notes&uid=6f1c2a9e-4b7d-4e2a-9c1f-0a2b3c4d5e6f',
    'slack://channel?team=T0123ABCD&id=C0456EFGH',
    'cursor://file/Users/me/project/README.md:1:1',
    'figma://file/AbCdEf123456/Design-System?node-id=12%3A34',
    'things:///add?title=Buy%20milk&when=today',
    'shortcuts://run-shortcut?name=Copy%20as%20LinkOpen%20link',
    'raycast://extensions/raycast/clipboard-history/clipboard-history',
    'zotero://select/library/items/ABCD1234',
    'logseq://graph/notes?block-id=65a1b2c3-d4e5-4f60-8a7b-9c0d1e2f3a4b',
    'jetbrains://idea/navigate/reference?project=linkopen&path=src/index.js:12',
    'x-devonthink-item://1A2B3C4D-5E6F-7A8B-9C0D-1E2F3A4B5C6D',
    'mailto:someone@example.com?subject=Hello%20there',
    'tel:+15551234567',
    'magnet:?xt=urn:btih:0123456789abcdef0123456789abcdef01234567&dn=file',
    'OBSIDIAN://open?vault=Notes',
    'myapp://open?q=(draft)',
    'myapp://open?q=hello world',
    'myapp://open?q=\ud83d\udd17&p=100%',
    'myapp://open#section',
    'https://www.notion.so/team/Roadmap-0123456789abcdef0123456789abcdef',
    'JavaScript:alert(document.cookie)',
    'DATA:text/plain,hi',
]

// LinkOpen links to read back with ?link=. The links in vectors are read back
// in the tests; these are the ones makeLink never makes.
const LINKS = [
    // Encoded links with extras
    'https://linkopen.app/1/slack%3A%2F%2Fopen?fbclid=1',
    'https://linkopen.app/0/obsidian%3A%2F%2Fopen%3Fvault%3DMy%2520Vault?ref=x',
    'https://linkopen.app/1/spotify:track:6rqhFgbbKwnb9MLmUQDhG6',
    'https://linkopen.app/1/https%3A%2F%2Fexample.com',
    'http://www.linkopen.app/1/slack%3A%2F%2Fopen',
    'https://shortlink.studio/0/slack%3A%2F%2Fopen',
    'https://linkopen.app:443/0/slack%3A%2F%2Fopen',

    // Doubled and trailing slashes, which the server drops with a 308 (inlife/linkopen#30)
    'https://linkopen.app/1/slack%3A%2F%2Fopen/',
    'https://linkopen.app/s/1kAHDkPYC4KYM6PAHAFATmAVlAxhGBSATAGIBKYAhgCYC2pADkA/',
    'https://linkopen.app/s//1kAHDkPYC4KYM6PAHAFATmAVlAxhGBSATAGIBKYAhgCYC2pADkA',
    'https://linkopen.app/1/altstore:/install/?url=x',
    'https://linkopen.app/0/https://example.com//a//b/',

    // Links an app decoded on the way (inlife/linkopen#27)
    'https://linkopen.app/1/altstore:/install?url=https%3A%2F%2Fexample.com%2Fapp.ipa',
    'https://linkopen.app/1/altstore://install?url=https%3A%2F%2Fexample.com%2Fapp.ipa',
    'https://linkopen.app/0/obsidian:/open?vault=My%20Vault&file=Read%20me',
    'https://linkopen.app/1/obsidian:/open?vault=My+Vault&q=a%2Bb',
    'https://linkopen.app/1/things:///add?title=Buy%20milk',
    'https://linkopen.app/1/things:/add?title=Buy%20milk',
    'https://linkopen.app/1/exampleapp:/show/00000000-0000-4000-8000-000000000000/notes',
    'https://linkopen.app/0/https:/example.com/a/b?x=1',
    'https://linkopen.app/1/altstore:/install?url=x#frag',
    'https://linkopen.app/1/altstore:/install/',
    'https://linkopen.app/1/slack:/open',

    // Not LinkOpen links
    'https://linkopen.app/s/1kAHDkPYC4KYM6PAHAFATmAVlAxhGBSATAGIBKYAhgCYC2pADkA/extra',
    'https://linkopen.app:8443/1/slack%3A%2F%2Fopen',
    'http://linkopen.app:443/0/slack%3A%2F%2Fopen',
    'https://linkopen.app/1/javascript:/alert(1)',
    'https://linkopen.app/1/notalink/path',
    'https://linkopen.app/1/',
    'https://linkopen.app/2/slack%3A%2F%2Fopen',
    'https://app.linkopen.app/1/slack%3A%2F%2Fopen',
    'https://example.com/1/slack%3A%2F%2Fopen',
]

async function read(link) {
    const query = new URLSearchParams({ link, format: 'json' })
    const response = await fetch(`${API}?${query}`)
    if (response.status === 400) return { link, refused: true }
    if (response.status !== 200) throw new Error(`${response.status} for ${JSON.stringify(link)}`)
    const { url, mode } = await response.json()
    return { link, url, mode }
}

async function ask(url, mode) {
    const query = new URLSearchParams({ url, mode, format: 'json' })
    const response = await fetch(`${API}?${query}`)
    if (response.status === 400) return null
    if (response.status !== 200) throw new Error(`${response.status} for ${JSON.stringify(url)}`)
    const body = await response.json()
    if (body.url !== url) throw new Error(`The API read ${JSON.stringify(url)} as ${JSON.stringify(body.url)}`)
    return body.link
}

async function vector(url) {
    const [auto, manual] = await Promise.all([ask(url, 'auto'), ask(url, 'manual')])
    if ((auto === null) !== (manual === null)) throw new Error(`Refused in one mode only: ${JSON.stringify(url)}`)
    return auto === null ? { url, refused: true } : { url, auto, manual }
}

const vectors = []
for (let i = 0; i < INPUTS.length; i += 8) {
    vectors.push(...(await Promise.all(INPUTS.slice(i, i + 8).map(vector))))
}

const reads = []
for (let i = 0; i < LINKS.length; i += 8) {
    reads.push(...(await Promise.all(LINKS.slice(i, i + 8).map(read))))
}

const file = {
    about: 'Inputs and the links linkopen.app makes for them, from GET https://linkopen.app/api/link. auto and manual are the links for mode=auto and mode=manual; refused inputs get no link. reads are links and what ?link= reads out of them. Rebuild with npm run vectors.',
    vectors,
    reads,
}
writeFileSync(new URL('../vectors.json', import.meta.url), JSON.stringify(file, null, 4) + '\n')
console.log(`${vectors.length} vectors, ${vectors.filter((v) => v.refused).length} refused`)
console.log(`${reads.length} reads, ${reads.filter((r) => r.refused).length} refused`)
