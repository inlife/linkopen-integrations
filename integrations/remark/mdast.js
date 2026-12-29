import { findAppLinks } from './app-links.js'

// Splits a text at the app links written out in it: text and link nodes, or
// null when there are none. toLink gives the address for an app link.
export function splitText(value, toLink) {
    const links = findAppLinks(value)
    if (links.length === 0) return null

    const nodes = []
    let end = 0
    for (const link of links) {
        if (link.start > end) nodes.push({ type: 'text', value: value.slice(end, link.start) })
        nodes.push({ type: 'link', url: toLink(link.url), children: [{ type: 'text', value: link.url }] })
        end = link.end
    }
    if (end < value.length) nodes.push({ type: 'text', value: value.slice(end) })
    return nodes
}
