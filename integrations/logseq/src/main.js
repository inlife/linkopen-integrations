import '@logseq/libs'
import { blockLink, isDbGraph } from './block-link.js'

const LABEL = 'Copy LinkOpen link'

// Logseq runs plugins in a frame where navigator.clipboard is blocked, so copy the older way.
function copy(text) {
    const put = event => {
        event.clipboardData.setData('text/plain', text)
        event.preventDefault()
    }
    document.addEventListener('copy', put, { once: true })
    const copied = document.execCommand('copy')
    document.removeEventListener('copy', put)
    if (!copied) throw new Error('Could not write to the clipboard')
}

async function copyBlockLink(event) {
    try {
        const uuid = event?.uuid ?? (await logseq.Editor.getCurrentBlock())?.uuid
        if (!uuid) return logseq.UI.showMsg('Click into a block first', 'warning')

        const graph = await logseq.App.getCurrentGraph()
        if (!graph) return logseq.UI.showMsg('Open your own graph first: a link to the demo graph would open nowhere', 'warning')

        copy(blockLink(graph, uuid))
        // A Markdown graph forgets a block's ID on restart unless it's written in the file, as Logseq's own copy does.
        if (!isDbGraph(graph)) await logseq.Editor.upsertBlockProperty(uuid, 'id', uuid)
        logseq.UI.showMsg('LinkOpen link copied', 'success')
    } catch (error) {
        logseq.UI.showMsg(error.message, 'error')
    }
}

function main() {
    logseq.Editor.registerBlockContextMenuItem(LABEL, copyBlockLink)
    logseq.Editor.registerSlashCommand(LABEL, copyBlockLink)
    logseq.App.registerCommandPalette({ key: 'copy-link', label: LABEL }, copyBlockLink)
}

logseq.ready(main).catch(console.error)
