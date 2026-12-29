import type { Definition, Link, Text } from 'mdast'
import type { Options } from './index.js'

export type { Options }

/** A Sätteri mdast plugin that turns app links in Markdown into LinkOpen links. */
export default function satteriLinkopen(options?: Options): {
    name: string
    link(node: Readonly<Link>, ctx: any): void
    definition(node: Readonly<Definition>, ctx: any): void
    text?(node: Readonly<Text>, ctx: any): void
}
