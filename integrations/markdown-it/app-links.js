// Which links are app links, and where they are in running text. The same file
// is in integrations/remark, integrations/markdown-it and the linkopen-action
// repository; change all three together.

import { isOpenableUrl, schemeOf } from 'linkopen'

const NOT_APP_LINKS = [
    // Work without LinkOpen: browsers, phones and Markdown renderers know them
    'http', 'https', 'mailto', 'tel', 'sms', 'irc', 'ircs', 'xmpp',
    // Name something in the page or on the reader's disk, not in an app
    'about', 'blob', 'file',
    // Docusaurus: pathname:///file.pdf is a path on the same site
    'pathname',
]

export function isAppLink(url) {
    const scheme = schemeOf(url)
    // One letter is a Windows drive: C:\notes.md
    return isOpenableUrl(url) && scheme.length > 1 && !NOT_APP_LINKS.includes(scheme)
}

// A bare app link starts where GitHub lets a bare https link start (at the
// start of the text or after a space, *, _, ~ or an opening bracket) and has ://
const BARE = /(?<=^|[\s*_~(])[a-z][a-z0-9+.-]+:\/\/[^\s<>[\]"`|]+/gi

// Drops what belongs to the sentence, as GitHub does: punctuation at the end,
// and a closing bracket that has no opening one in the link
function withoutSentenceEnd(url) {
    let unopened = url.split(')').length - url.split('(').length
    let end = url.length
    for (; end > 0; end--) {
        const last = url[end - 1]
        if (last === ')' && unopened > 0) unopened--
        else if (!'?!.,:;*_~\'’”…'.includes(last)) break
    }
    return url.slice(0, end)
}

// The app links written out in a text, as [{ url, start, end }]
export function findAppLinks(text) {
    return [...text.matchAll(BARE)]
        .map(({ 0: match, index }) => ({ url: withoutSentenceEnd(match), start: index }))
        // "obsidian:// links" and "obsidian://…" talk about the scheme
        .filter(({ url }) => /^[^:]+:\/\/.*[\p{L}\p{N}]/u.test(url) && isAppLink(url))
        .map(({ url, start }) => ({ url, start, end: start + url.length }))
}
