/** The origin every LinkOpen link starts with: `https://linkopen.app`. */
export const LINK_ORIGIN: 'https://linkopen.app'

/**
 * Makes the https link linkopen.app makes for an app link: the compressed
 * `/s/` form or the plain `/0/` and `/1/` form, whichever is shorter.
 *
 * The URL is used exactly as given; trim it first if it may carry spaces.
 * Website links (http, https) always get the page with an Open button.
 *
 * @param url An app link with a scheme, like `obsidian://open?vault=Notes`.
 * @param options.auto `true` (the default) opens the app as soon as the page
 *   loads; `false` shows a page with an Open button first.
 * @throws If the URL is empty, has no scheme, or uses `javascript:`, `data:`
 *   or `vbscript:`.
 */
export function makeLink(url: string, options?: { auto?: boolean }): string

/**
 * Reads a LinkOpen link back the way linkopen.app does (`GET /api/link?link=`),
 * including `/0/` and `/1/` links that an app decoded on the way, such as
 * `https://linkopen.app/1/altstore:/install?url=…`.
 *
 * @returns The app link, and whether the page opens it at once.
 * @throws If `GET /api/link?link=` would refuse the link.
 */
export function decodeLink(link: string): { url: string; auto: boolean }

/** The scheme in lower case, read the way browsers do, or `''` when there is none. */
export function schemeOf(url: string | null | undefined): string

/** True for `http:` and `https:` links. */
export function isWebUrl(url: string | null | undefined): boolean

/** True for schemes LinkOpen refuses: `javascript:`, `data:` and `vbscript:`. */
export function isBlockedUrl(url: string | null | undefined): boolean

/** True when the URL has a scheme and it isn't a refused one. */
export function isOpenableUrl(url: string | null | undefined): boolean
