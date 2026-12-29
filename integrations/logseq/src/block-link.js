import { makeLink } from 'linkopen'

// logseq.App.getCurrentGraph() gives a database graph the url logseq_db_<name>.
// The name field cuts a name with a slash in it, so the url is the one to read.
const DB_PREFIX = 'logseq_db_'

export const isDbGraph = graph => graph.url.startsWith(DB_PREFIX)

// The link behind Logseq's own "Copy block URL" on a graph that isn't on Logseq
// Cloud. Logseq reads the name with decodeURIComponent, so encodeURIComponent
// is what keeps a # or a ? in it.
export function blockUrl(graph, uuid) {
    const name = isDbGraph(graph) ? graph.url.slice(DB_PREFIX.length) : graph.name
    return `logseq://graph/${encodeURIComponent(name)}?block-id=${uuid}`
}

export const blockLink = (graph, uuid) => makeLink(blockUrl(graph, uuid))
