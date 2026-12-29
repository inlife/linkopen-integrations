import { makeLink } from 'linkopen'
import { isAppLink } from './app-links.js'
import { splitText } from './mdast.js'

const isInLink = (node, ctx) => {
    for (let parent = ctx.parent(node); parent; parent = ctx.parent(parent)) {
        if (parent.type === 'link' || parent.type === 'linkReference') return true
    }
    return false
}

// The same plugin for Sätteri, Astro's own Markdown processor since Astro 7
export default function satteriLinkopen({ auto = true, bare = false } = {}) {
    const toLink = url => makeLink(url, { auto })
    const convert = (node, ctx) => {
        if (isAppLink(node.url)) ctx.setField(node, 'url', toLink(node.url))
    }

    const plugin = { name: 'linkopen', link: convert, definition: convert }
    if (bare) {
        plugin.text = (node, ctx) => {
            const nodes = splitText(node.value, toLink)
            if (nodes && !isInLink(node, ctx)) ctx.replaceNode(node, nodes)
        }
    }
    return plugin
}
