import { convert } from './convert.js'

browser.runtime.onInstalled.addListener(() => {
    browser.contextMenus.create({
        id: 'copy',
        title: 'Copy as LinkOpen link',
        contexts: ['link', 'selection'],
    })
})

browser.contextMenus.onClicked.addListener(async info => {
    const text = info.linkUrl ?? info.selectionText
    const { link } = convert(text)
    if (!link) return showInPopup(text)

    await navigator.clipboard.writeText(link)
    await browser.action.setBadgeText({ text: '✓' })
    setTimeout(() => browser.action.setBadgeText({ text: '' }), 2000)
})

// Not a link LinkOpen can make: the popup opens with the text and says why.
// Firefox opens a popup only straight from the click, so nothing is awaited before it.
async function showInPopup(text) {
    browser.action.setPopup({ popup: `popup.html?${new URLSearchParams({ url: text })}` })
    try {
        await browser.action.openPopup()
    } finally {
        browser.action.setPopup({ popup: 'popup.html' })
    }
}
