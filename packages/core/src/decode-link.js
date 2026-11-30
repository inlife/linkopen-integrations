import { decode } from './codec.js'
import { isOpenableUrl, isWebUrl } from './link-policy.js'
import { LINK_ORIGIN } from './make-link.js'

// Reads a LinkOpen link back the way linkopen.app's pages do: /s/<compressed>
// (app/s/[data]) and /<type>/<encoded url> (app/[type]/[url]). auto is true
// when the page would open the app at once: type '1' and not a website link.
// Throws for anything the site would show as invalid or not found.
export function decodeLink(link) {
    let target
    try {
        target = read(link)
    } catch {
        target = null
    }
    if (!target || !isOpenableUrl(target.url)) {
        throw new Error('Not a valid LinkOpen link')
    }
    return { url: target.url, auto: target.type === '1' && !isWebUrl(target.url) }
}

function read(link) {
    const { origin, pathname } = new URL(link)
    if (origin !== LINK_ORIGIN) return null

    // The site redirects a trailing slash away, so /s/<data>/ works there too
    const [, prefix, data, ...rest] = pathname.replace(/\/$/, '').split('/')
    if (!data || rest.length > 0) return null

    if (prefix === 's') return decode(decodeURIComponent(data))
    if (prefix === '0' || prefix === '1') return { url: decodeURIComponent(data), type: prefix }
    return null
}
