import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkMdx from 'remark-mdx'
import { markdownToMdast } from 'satteri'
import { visit } from 'unist-util-visit'
import remarkLinkopen from '../index.js'
import satteriLinkopen from '../satteri.js'
import { isAppLink } from '../app-links.js'

const { vectors } = JSON.parse(readFileSync(new URL('../../../packages/core/vectors.json', import.meta.url), 'utf8'))
const appLinks = vectors.filter(v => !v.refused && isAppLink(v.url))

const NOTE = 'obsidian://open?vault=Notes&file=Inbox'
const NOTE_LINK = 'https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA'
const SLACK_LINK = 'https://linkopen.app/1/slack%3A%2F%2Fopen'

// Both plugins have to give the same tree
const engines = {
    remark: (markdown, options) => {
        const processor = remark().use(remarkGfm).use(remarkLinkopen, options)
        return processor.runSync(processor.parse(markdown))
    },
    satteri: (markdown, options) => markdownToMdast(markdown, { mdastPlugins: [satteriLinkopen(options)] }),
}

const linksIn = tree => {
    const links = []
    visit(tree, node => {
        if (node.type === 'link' || node.type === 'definition' || node.type === 'image') links.push(node.url)
    })
    return links
}
const textOf = node => node.value ?? node.children.map(textOf).join('')

for (const [name, run] of Object.entries(engines)) {
    const links = (markdown, options) => linksIn(run(markdown, options))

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
            assert.deepEqual(links(`[a](${NOTE} "Title")\n\n[b][ref]\n\n<slack://open>\n\n[ref]: ${NOTE}`), [NOTE_LINK, SLACK_LINK, NOTE_LINK])
        })

        it('keeps the text and the title', () => {
            const [link] = run(`[**My** note](${NOTE} "Inbox")`).children[0].children
            assert.equal(textOf(link), 'My note')
            assert.equal(link.title, 'Inbox')
        })

        it('leaves other links, images and code', () => {
            const markdown = `[a](https://example.com) [b](./b.md) [c](mailto:c@example.com) [d](#d) ![e](e.png)\n\n\`${NOTE}\`\n\n\`\`\`\n${NOTE}\n\`\`\``
            assert.deepEqual(links(markdown, { bare: true }), ['https://example.com', './b.md', 'mailto:c@example.com', '#d', 'e.png'])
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
            const { children } = run(`Open ${NOTE}, then slack://open.`, { bare: true }).children[0]
            assert.deepEqual(children.map(node => [node.type, textOf(node)]), [
                ['text', 'Open '], ['link', NOTE], ['text', ', then '], ['link', 'slack://open'], ['text', '.'],
            ])
        })

        it('converts bare links in tables, lists and emphasis', () => {
            assert.deepEqual(links(`| a |\n|---|\n| slack://open |\n\n- **slack://open**`, { bare: true }), [SLACK_LINK, SLACK_LINK])
        })

        it('reads entities in a bare link', () => {
            assert.deepEqual(links('obsidian://open?vault=Notes&amp;file=Inbox', { bare: true }), [NOTE_LINK])
        })

        it('makes no link inside a link', () => {
            assert.deepEqual(links(`[open **slack://open** now](https://example.com) [slack://open][r]\n\n[r]: https://example.com/r`, { bare: true }),
                ['https://example.com', 'https://example.com/r'])
        })
    })
}

describe('remark with MDX', () => {
    it('converts links in JSX children and leaves expressions', () => {
        const processor = remark().use(remarkMdx).use(remarkLinkopen, { bare: true })
        const tree = processor.runSync(processor.parse(`<Note>\n[a](slack://open)\n</Note>\n\n{"slack://open"}`))
        assert.deepEqual(linksIn(tree), [SLACK_LINK])
    })
})
