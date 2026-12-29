import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import MarkdownIt from 'markdown-it'
import MarkdownIt14 from 'markdown-it-14'
import linkopen from '../index.js'
import { isAppLink } from '../app-links.js'

const { vectors } = JSON.parse(readFileSync(new URL('../../../packages/core/vectors.json', import.meta.url), 'utf8'))
const appLinks = vectors.filter(v => !v.refused && isAppLink(v.url))

const NOTE = 'obsidian://open?vault=Notes&file=Inbox'
const NOTE_LINK = 'https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA'
const SLACK_LINK = 'https://linkopen.app/1/slack%3A%2F%2Fopen'

it('finds app links as remark-linkopen does', () => {
    const file = path => readFileSync(new URL(path, import.meta.url), 'utf8')
    assert.equal(file('../app-links.js'), file('../../remark/app-links.js'))
    assert.equal(file('./app-links.test.js'), file('../../remark/test/app-links.test.js'))
})

for (const [name, Md] of [['markdown-it 15', MarkdownIt], ['markdown-it 14', MarkdownIt14]]) {
    const render = (markdown, options, mdOptions) => new Md(mdOptions).use(linkopen, options).render(markdown)
    const links = (...args) => [...render(...args).matchAll(/(?:href|src)="([^"]*)"/g)].map(m => m[1].replaceAll('&amp;', '&'))

    describe(name, () => {
        it('has vectors to check', () => assert.ok(appLinks.length >= 30))
        for (const { url, auto, manual } of appLinks) {
            // <> takes spaces; & and \ could start an entity or an escape
            const destination = `<${url.replace(/[&\\]/g, '\\$&')}>`
            it(`makes the site's links for ${url}`, () => {
                assert.deepEqual(links(`[x](${destination})`), [auto])
                assert.deepEqual(links(`[x](${destination})`, { auto: false }), [manual])
            })
        }

        it('converts links, reference definitions and <autolinks>', () => {
            assert.deepEqual(links(`[a](${NOTE} "Title")\n\n[b][ref]\n\n<slack://open>\n\n[ref]: ${NOTE}`), [NOTE_LINK, NOTE_LINK, SLACK_LINK])
        })

        it('keeps the text and the title', () => {
            assert.equal(render(`[**My** note](${NOTE} "Inbox")`), `<p><a href="${NOTE_LINK}" title="Inbox"><strong>My</strong> note</a></p>\n`)
            assert.equal(render('<slack://open>'), `<p><a href="${SLACK_LINK}">slack://open</a></p>\n`)
        })

        it('leaves other links, images and code', () => {
            const markdown = `[a](https://example.com/é) [b](./b.md) [c](mailto:c@example.com) [d](#d) ![e](e.png)\n\n\`${NOTE}\`\n\n\`\`\`\n${NOTE}\n\`\`\``
            assert.deepEqual(links(markdown, { bare: true }), ['https://example.com/%C3%A9', './b.md', 'mailto:c@example.com', '#d', 'e.png'])
        })

        it('still refuses javascript: links', () => {
            assert.deepEqual(links('[a](javascript:alert(1)) <vbscript:x>', { bare: true }), [])
        })

        it('leaves its own links alone', () => {
            assert.deepEqual(links(`[a](${NOTE_LINK})`), [NOTE_LINK])
        })

        it('leaves app links written out in the text, unless bare is on', () => {
            assert.deepEqual(links(`Open ${NOTE} now`), [])
            assert.deepEqual(links(`Open ${NOTE} now`, { bare: true }), [NOTE_LINK])
            assert.deepEqual(links(`Open ${NOTE} now`, { bare: true, auto: false }), [NOTE_LINK.replace('/s/1', '/s/0')])
        })

        it('splits the text round bare links', () => {
            assert.equal(render('Open slack://open, then slack://open.', { bare: true }),
                `<p>Open <a href="${SLACK_LINK}">slack://open</a>, then <a href="${SLACK_LINK}">slack://open</a>.</p>\n`)
        })

        it('converts bare links in tables, lists and emphasis', () => {
            assert.deepEqual(links('| a |\n|---|\n| slack://open |\n\n- **slack://open**', { bare: true }), [SLACK_LINK, SLACK_LINK])
        })

        it('makes no link inside a link', () => {
            assert.deepEqual(links('[open **slack://open** now](https://example.com)', { bare: true }), ['https://example.com'])
        })

        it('makes no link inside an HTML link', () => {
            const html = '<a href="https://example.com">slack://open</a>'
            assert.equal(render(html, { bare: true }, { html: true }), `<p>${html}</p>\n`)
        })

        it('reads entities in a bare link', () => {
            assert.deepEqual(links('obsidian://open?vault=Notes&amp;file=Inbox', { bare: true }), [NOTE_LINK])
        })

        it('leaves a scheme in the middle of a word', () => {
            assert.deepEqual(links('1slack://open x:slack://open /slack://open slack://', { bare: true }), [])
        })

        it('works with linkify', () => {
            const url = 'altstore://install?url=https://example.com/app.ipa'
            const { auto } = vectors.find(v => v.url === url)
            assert.deepEqual(links(`${url} and https://example.com`, { bare: true }, { linkify: true }), [auto, 'https://example.com'])
        })
    })
}
