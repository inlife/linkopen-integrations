// Test helpers. The expected link is whatever linkopen.app returns for the
// input sent correctly encoded, so a tool passes only if it encodes the input
// and reads the response the way the site expects.

import { execFileSync } from 'node:child_process'

export const API = 'https://linkopen.app/api/link'

// Inputs that break naive encoding: spaces, &, #, +, an encoded slash, Unicode,
// a triple slash, a website and a link with no scheme.
export const INPUTS = [
    'obsidian://open?vault=My Notes&file=Projects%2FRoadmap#Next steps',
    'slack://channel?team=T0001&id=C0001',
    'things:///show?id=today',
    'drafts://open?uuid=4F1E5B1C-6C1D-4B5E-9C8A-2D3E4F5A6B7C',
    'omnifocus:///task/hX4vY_9bKpL',
    'mailto:ann+news@example.com?subject=Hi there',
    'shortcuts://run-shortcut?name=Café Ünïcode',
    'https://example.com/a?b=c',
]

export const NOT_A_LINK = 'just some text'

// Synchronous GET, for mocks of synchronous app APIs (Drafts) and for tests.
export function get(url) {
    const out = execFileSync('curl', ['-sS', '--max-time', '20', '-w', '\n%{http_code}', url], { encoding: 'utf8' })
    const cut = out.lastIndexOf('\n')
    return { status: Number(out.slice(cut + 1)), body: out.slice(0, cut) }
}

const cache = new Map()

export function expected(url, mode = 'auto') {
    const key = `${mode} ${url}`
    if (!cache.has(key)) {
        const { status, body } = get(`${API}?${new URLSearchParams({ url, mode })}`)
        if (status !== 200) throw new Error(`API refused ${url}: ${body}`)
        cache.set(key, body)
    }
    return cache.get(key)
}

// What a request URL asks for, decoded, so tests can compare intent rather
// than one way of encoding it.
export function query(requestUrl) {
    const parsed = new URL(requestUrl)
    return { origin: parsed.origin + parsed.pathname, ...Object.fromEntries(parsed.searchParams) }
}
