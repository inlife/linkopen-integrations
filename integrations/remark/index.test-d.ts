import { remark } from 'remark'
import { markdownToHtml, type MdastPluginList } from 'satteri'
import remarkLinkopen, { type Options } from 'remark-linkopen'
import satteriLinkopen from 'remark-linkopen/satteri'

// Checked by `npm run types`, never run
const options: Options = { auto: false, bare: true }
remark().use(remarkLinkopen, options).use(remarkLinkopen)
const list: MdastPluginList = [satteriLinkopen(options), satteriLinkopen()]
markdownToHtml('x', { mdastPlugins: list })
// @ts-expect-error unknown option
remark().use(remarkLinkopen, { atuo: false })
