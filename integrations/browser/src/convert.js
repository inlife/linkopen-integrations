import { isBlockedUrl, isWebUrl, makeLink, schemeOf } from 'linkopen'

// Same limit as linkopen.app and its API
const MAX_LENGTH = 2048

// Reads an app link the way the converter on linkopen.app does, with its words
// (utils/link-input.js there). Gives { link, message }, plus `web` for a website
// link, or { message } when there's no link to make; `error` says it can't be one.
export function convert(text, { auto = true } = {}) {
    const url = text.trim()
    if (!url) return { message: '' }
    if (url.length > MAX_LENGTH) return { error: true, message: `That link is ${url.length} characters long. LinkOpen takes up to ${MAX_LENGTH}.` }

    const scheme = schemeOf(url)
    // Still typing the scheme itself ("sla", "obsidian"): not wrong yet
    if (!scheme && /^[a-z][a-z0-9+.-]*$/i.test(url)) return { message: 'Keep going: an app link starts with its scheme and a colon, like slack: or obsidian:.' }
    // "Notes: obsidian://…" picked with the words before it reads as a notes: link
    if (!scheme || /^[^:]+:\s/.test(url)) return { error: true, message: 'Start with the app’s scheme, like slack:// or obsidian://. Without it the link can’t open an app.' }
    if (isBlockedUrl(url)) return { error: true, message: `${scheme}: links can’t be shared through LinkOpen.` }

    const link = makeLink(url, { auto })
    if (isWebUrl(url)) return { link, web: true, message: 'This is a website link. People who click it see the address and confirm before they go.' }
    return { link, message: `Opens the app that handles ${scheme}: links.` }
}
