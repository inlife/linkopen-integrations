// #popclip
// name: LinkOpen
// identifier: app.linkopen.popclip
// description: Copy the LinkOpen link for a selected app link, such as obsidian:// or slack://, so it stays clickable in Slack, Notion, GitHub and email.
// keywords: app link deep link url scheme obsidian slack notion clickable
// app: { name: LinkOpen, link: https://linkopen.app }
// icon: linkopen.svg
// regex: (?i)^\s*(?!https?:)[a-z][a-z0-9+.-]*:(?://.*\S|\S+)\s*$
// options: [{ identifier: mode, label: Link type, type: multiple, values: [auto, manual], valueLabels: [Open the app, Show an Open button], defaultValue: auto }]
// entitlements: [network]
// after: copy-result
// popclip version: 6285
// language: javascript

const axios = require('axios')

const url = popclip.input.matchedText.trim()
const query = `url=${encodeURIComponent(url)}&mode=${popclip.options.mode}`

try {
    const response = await axios.get(`https://linkopen.app/api/link?${query}`, { responseType: 'text' })
    return response.data
} catch (error) {
    // Throwing would only shake the bar; this shows LinkOpen's reason
    popclip.showText(error.response ? error.response.data : error.message)
}
