// Checks built pages: the example's app links are the links linkopen.app makes
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { makeLink } from '../node_modules/linkopen/index.js'

const LINKS = [
    'obsidian://open?vault=Notes&file=Projects%2FRoadmap',
    'slack://channel?team=T0123ABCD&id=C0456EFGH',
    'zoommtg://zoom.us/join?action=join&confno=123',
]
const JSX_LINK = 'vscode://file/Users/me/project/src/index.js:12:4'

for (const page of process.argv.slice(2)) {
    const hrefs = [...readFileSync(page, 'utf8').matchAll(/href="?([^"\s>]+)/g)].map(match => match[1])
    for (const url of page.includes('mdx') ? [...LINKS, JSX_LINK] : LINKS) {
        assert.ok(hrefs.includes(makeLink(url)), `${page} has no link for ${url}`)
    }
    assert.ok(hrefs.includes('https://example.com'), `${page} lost its web link`)
    assert.ok(!hrefs.some(href => /^(obsidian|slack|zoommtg|vscode):/.test(href)), `${page} still has an app link`)
    console.log(`${page}: all links are right`)
}
