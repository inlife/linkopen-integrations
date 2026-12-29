import { makeLink } from 'linkopen'

// `prefix` is what Zotero.API.getLibraryPrefix() returns: "library", or "groups/<id>" for a group library
export const itemUrl = (prefix, key) => `zotero://select/${prefix}/items/${key}`

export const itemLink = (prefix, key) => makeLink(itemUrl(prefix, key))
