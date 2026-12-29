import { makeLink } from 'linkopen'
import { SKIP, visit } from 'unist-util-visit'
import { isAppLink } from './app-links.js'
import { splitText } from './mdast.js'

export default function remarkLinkopen({ auto = true, bare = false } = {}) {
    const toLink = url => makeLink(url, { auto })

    return tree => {
        visit(tree, (node, index, parent) => {
            if ((node.type === 'link' || node.type === 'definition') && isAppLink(node.url)) {
                node.url = toLink(node.url)
            }
            // A link's own text stays: there are no links inside links
            if (node.type === 'link' || node.type === 'linkReference') return SKIP

            if (bare && node.type === 'text') {
                const nodes = splitText(node.value, toLink)
                if (!nodes) return
                parent.children.splice(index, 1, ...nodes)
                return [SKIP, index + nodes.length]
            }
        })
    }
}
