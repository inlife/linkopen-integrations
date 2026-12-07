import { readLink } from './make-link.js'

// Reads a LinkOpen link back with the site's own readLink, the one behind
// GET /api/link?link=. auto is true when the page opens the app at once.
// Throws for anything that isn't a link linkopen.app would open.
export function decodeLink(link) {
    const target = readLink(link)
    if (!target) throw new Error('Not a valid LinkOpen link')
    return { url: target.url, auto: target.mode === 'auto' }
}
