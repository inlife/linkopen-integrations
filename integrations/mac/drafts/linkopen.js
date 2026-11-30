// LinkOpen for Drafts: https://linkopen.app/integrations
// With an app link selected, replaces it with its LinkOpen link. With nothing
// selected, copies a LinkOpen link to this draft. LinkOpen links are https
// links that open the app and stay clickable in Slack, Notion, GitHub and email.

// 'manual' makes links that show an Open button before the app opens.
const MODE = 'auto'

function linkOpen(url) {
    const response = HTTP.create().request({
        url: `https://linkopen.app/api/link?mode=${MODE}&url=${encodeURIComponent(url)}`,
        method: 'GET',
    })
    if (response.statusCode === 200) return response.responseText
    throw new Error(response.responseText || response.error || 'Could not reach linkopen.app')
}

try {
    const [, before, url, after] = editor.getSelectedText().match(/^(\s*)([\s\S]*?)(\s*)$/)
    if (url) {
        editor.setSelectedText(before + linkOpen(url) + after)
        app.displaySuccessMessage('Converted to a LinkOpen link')
    } else {
        app.setClipboard(linkOpen(draft.permalink))
        app.displaySuccessMessage('Copied a LinkOpen link to this draft')
    }
} catch (error) {
    app.displayErrorMessage(error.message)
    context.cancel(error.message)
}
