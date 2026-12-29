import MarkdownIt from 'markdown-it'
import type MarkdownIt14 from './node_modules/@types/markdown-it/index.mjs'
import linkopen, { type Options } from 'markdown-it-linkopen'

// Checked by `npm run types`, never run
const options: Options = { auto: false, bare: true }
new MarkdownIt().use(linkopen, options).use(linkopen)
declare const md14: MarkdownIt14
md14.use(linkopen, options).use(linkopen)
// @ts-expect-error unknown option
linkopen(new MarkdownIt(), { atuo: false })
