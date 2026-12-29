import { makeLink } from 'linkopen'
import { findAppLinks, isAppLink } from './app-links.js'

export default function markdownItLinkopen(md, { auto = true, bare = false } = {}) {
    const toLink = url => makeLink(url, { auto })

    // Every address goes through normalizeLink, which would percent-encode the
    // app link first and so make another link than linkopen.app does
    const { normalizeLink } = md
    md.normalizeLink = url => isAppLink(url) ? toLink(url) : normalizeLink(url)

    // Before linkify, which would link the https part of altstore://install?url=https://…
    if (bare) md.inline.ruler.before('linkify', 'linkopen', bareLinks(md, toLink))
}

// An inline rule for app links written out in the text. Like markdown-it's own
// linkify rule it acts on ://, when the scheme is already in the pending text.
function bareLinks(md, toLink) {
    return (state, silent) => {
        const { src, pos, pending } = state
        if (state.linkLevel > 0 || !src.startsWith('://', pos)) return false

        let start = pos
        while (start > 0 && /[a-z0-9+.-]/i.test(src[start - 1])) start--
        if (!pending.endsWith(src.slice(start, pos))) return false

        // From one character earlier: what a link may follow is for findAppLinks to say
        const from = Math.max(start - 1, 0)
        const [link] = findAppLinks(src.slice(from).match(/^[^]\S*/)[0])
        if (!link || from + link.start !== start) return false

        if (!silent) {
            const url = md.utils.unescapeAll(link.url)
            state.pending = pending.slice(0, start - pos)
            state.push('link_open', 'a', 1).attrs = [['href', toLink(url)]]
            state.push('text', '', 0).content = url
            state.push('link_close', 'a', -1)
        }
        state.pos = start + link.url.length
        return true
    }
}
