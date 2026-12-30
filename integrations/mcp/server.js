import { readFileSync } from 'node:fs'
import { McpServer } from '@modelcontextprotocol/server'
import { decodeLink, isWebUrl, makeLink } from 'linkopen'
import * as z from 'zod/v4'

const readJson = (file) => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'))

const { version } = readJson('./package.json')
const SCHEMES_URL = 'https://linkopen.app/schemes.json'

// Trimmed and limited like GET /api/link and the converter on linkopen.app
const linkText = z.string().trim().max(2048)
const linkMode = z.enum(['auto', 'manual'])

// The same answer as the API's format=json
const answer = z.object({
    link: z.string().describe('The LinkOpen link'),
    url: z.string().describe('The app link it opens'),
    mode: linkMode.describe('What the link does when clicked: auto opens the app at once, manual shows an Open button first'),
})

const formats = z.object({
    schemes: z.array(z.object({
        app: z.string(),
        scheme: z.string().describe('The prefix, exactly as the app expects it'),
        example: z.string().describe('A working example; IDs in it are placeholders'),
        note: z.string().optional(),
        docs: z.string().optional().describe('The app’s own documentation of its links'),
    })),
})

const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true }

// The server at https://linkopen.app/mcp has the same tools and texts, in
// utils/mcp-server.js of github.com/inlife/linkopen: change both together
export function createServer() {
    const server = new McpServer({
        name: 'linkopen',
        title: 'LinkOpen',
        version,
        websiteUrl: 'https://linkopen.app',
        icons: [{ src: 'https://linkopen.app/brand/icon-256.png', mimeType: 'image/png', sizes: ['256x256'] }],
    }, {
        instructions: 'Slack, Notion, GitHub, Gmail and many other apps only keep http and https links clickable. '
            + 'Before you put an app link (obsidian://, slack://, vscode:// and so on) in a message, issue, pull request or email, '
            + 'turn it into an https link with make_link. Never write a linkopen.app link yourself: the app link is compressed into it.',
    })

    server.registerTool('make_link', {
        title: 'Make a LinkOpen link',
        description: 'Turn an app link such as obsidian://open?vault=Notes&file=Inbox into an https link on linkopen.app '
            + 'that stays clickable where only web links are, and opens the app when clicked. Works offline; nothing is stored.',
        inputSchema: z.object({
            url: linkText.describe('The app link, starting with its scheme, such as slack:// or vscode://. '
                + 'At most 2048 characters. javascript:, data: and vbscript: links are refused.'),
            mode: linkMode.default('auto').describe('auto opens the app as soon as the link is clicked; manual shows a page with '
                + 'an Open button first. Links to websites always come back as manual.'),
        }),
        outputSchema: answer,
        annotations: { ...readOnly, openWorldHint: false },
    }, ({ url, mode }) => {
        const auto = mode === 'auto'
        return {
            structuredContent: { link: makeLink(url, { auto }), url, mode: auto && !isWebUrl(url) ? 'auto' : 'manual' },
        }
    })

    server.registerTool('decode_link', {
        title: 'Read a LinkOpen link',
        description: 'Find out which app link is inside a LinkOpen link (https://linkopen.app/s/…, /0/… or /1/…) without opening it. Works offline.',
        inputSchema: z.object({
            link: linkText.describe('The LinkOpen link. Links on the old address, shortlink.studio, work too.'),
        }),
        outputSchema: answer,
        annotations: { ...readOnly, openWorldHint: false },
    }, ({ link }) => {
        const { url, auto } = decodeLink(link)
        return { structuredContent: { link, url, mode: auto ? 'auto' : 'manual' } }
    })

    server.registerTool('list_app_link_formats', {
        title: 'List app link formats',
        description: 'List the link formats of Slack, Obsidian, Zoom, VS Code and other apps, each with an example. '
            + 'Use it to write an app link for make_link when you don’t know the app’s format.',
        outputSchema: formats,
        annotations: { ...readOnly, openWorldHint: true },
    }, async () => ({ structuredContent: await appLinkFormats() }))

    return server
}

// The list on linkopen.app grows between releases of this package; the bundled
// copy covers no network and any answer that isn't the list
async function appLinkFormats() {
    try {
        const response = await fetch(SCHEMES_URL, { signal: AbortSignal.timeout(5000) })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return formats.parse(await response.json())
    } catch {
        return readJson('./schemes.json')
    }
}
