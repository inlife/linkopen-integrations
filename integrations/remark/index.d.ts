import type { Root } from 'mdast'

export interface Options {
    /**
     * `true` (the default) makes links that open the app at once; `false` makes
     * links that show a page with an Open button first.
     */
    auto?: boolean
    /**
     * `true` also turns app links written out in the text, such as
     * `obsidian://open?vault=Notes`, into links. Default: `false`.
     */
    bare?: boolean
}

/** A remark plugin that turns app links in Markdown into LinkOpen links. */
export default function remarkLinkopen(options?: Options): (tree: Root) => void
