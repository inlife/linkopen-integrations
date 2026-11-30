// src/codec.js, src/link-policy.js and src/make-link.js are copies of the
// site's utils/ files (inlife/linkopen); only the import paths differ.
export { makeLink, LINK_ORIGIN } from './src/make-link.js'
export { decodeLink } from './src/decode-link.js'
export { schemeOf, isWebUrl, isBlockedUrl, isOpenableUrl } from './src/link-policy.js'
