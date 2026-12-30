// Builds every image in this folder: npm install && npm run build. Needs Chrome and a network.
// The screens are the live linkopen.app and the extensions' own screenshots; only the words
// beside the three extension screens are added here.
import { readFileSync } from 'node:fs'
import puppeteer from 'puppeteer-core'

const read = (path, type) => `data:${type};base64,${readFileSync(new URL(path, import.meta.url)).toString('base64')}`
const file = name => new URL(name, import.meta.url).pathname

const browser = await puppeteer.launch({ channel: 'chrome', pipe: true })

// 1270 × 760 is Product Hunt's gallery size
async function tab(url, size = { width: 1270, height: 760 }) {
    const page = await browser.newPage()
    await page.setViewport(size)
    if (url) await page.goto(url, { waitUntil: 'networkidle2' })
    return page
}

async function shoot(page, name, y = 0) {
    await page.evaluate(top => scrollTo({ top, behavior: 'instant' }), y)
    await new Promise(done => setTimeout(done, 500))
    await page.screenshot({ path: file(name) })
}

async function converter() {
    const page = await tab('https://linkopen.app/')
    await page.type('#link-input', 'obsidian://open?vault=Work&file=Meeting%20notes')
    await page.waitForFunction(() => document.body.innerText.includes('Opens in Obsidian'))
    await shoot(page, '1-converter.png', 20)
}

// A shared link that asks first, so nothing opens here
async function askFirst() {
    const page = await tab(`https://linkopen.app/0/${encodeURIComponent('obsidian://open?vault=Work&file=Meeting%20notes')}`)
    // Its top edge would show as a line along the bottom
    await page.evaluate(() => document.querySelector('footer').remove())
    await shoot(page, '5-ask-first.png')
}

async function mcp() {
    await shoot(await tab('https://linkopen.app/integrations/mcp'), '4-mcp.png')
}

// Words on the left, a cut of a real screenshot on the right
async function beside(name, title, text, { src, size, cut: [x, y, width, height], box: [left, top, boxWidth], style }) {
    const page = await tab()
    const scale = boxWidth / width
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>
        @font-face { font-family: Geist; src: url(${read('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2', 'font/woff2')}); font-weight: 100 900; }
        * { box-sizing: border-box; margin: 0; }
        body { width: 1270px; height: 760px; overflow: hidden; background: radial-gradient(120% 80% at 50% 0, #e5e2db, #cfcbc3); color: #1c1d1f; font: 24px/1.45 Geist; -webkit-font-smoothing: antialiased; }
        .words { position: absolute; left: 72px; top: 0; bottom: 0; width: 420px; display: flex; flex-direction: column; justify-content: center; gap: 22px; }
        h1 { font-size: 56px; font-weight: 500; line-height: 1.05; letter-spacing: -.04em; }
        h1, p { text-wrap: balance; }
        p { color: #45474b; }
        .screen { position: absolute; left: ${left}px; top: ${top}px; width: ${boxWidth}px; height: ${height * scale}px; background: url(${read(src, 'image/png')}) ${-x * scale}px ${-y * scale}px / ${size * scale}px auto; box-shadow: 0 40px 70px -30px rgb(70 58 36 / .6), 0 10px 30px rgb(70 58 36 / .25); ${style} }
    </style><div class="words"><h1>${title}</h1><p>${text}</p></div><div class="screen"></div>`)
    await page.evaluate(() => document.fonts.ready)
    await shoot(page, name)
}

const extension = () => beside('2-browser-extension.png', 'Make links in your browser',
    'Paste an app link in the popup and copy the https link. It’s made on your computer.', {
        src: '../../integrations/browser/store/screenshots/2-popup.png',
        size: 1280, cut: [602, 82, 594, 636], box: [594, 62, 594], style: 'border-radius: 18px;',
    })

const vscode = () => beside('3-vscode.png', 'Link to a line of code',
    'The VS Code extension copies an https link that opens the file at that line.', {
        src: '../../integrations/vscode/images/menu.png',
        size: 2560, cut: [856, 136, 1144, 1032], box: [560, 54, 720], style: 'border-radius: 12px 0 0 12px; outline: 9px solid #2b2c2f;',
    })

const raycast = () => beside('6-raycast.png', 'Convert links from Raycast',
    'Turn the app link you copied or selected into an https link, without leaving the keyboard.', {
        src: '../../integrations/raycast/extension/metadata/linkopen-3.png',
        size: 2000, cut: [250, 150, 980, 950], box: [560, 31, 720], style: 'border-radius: 40px 0 0 40px;',
    })

async function icon(name, size) {
    const page = await tab(null, { width: size, height: size })
    const svg = await (await fetch('https://linkopen.app/icon.svg')).text()
    await page.setContent(`<style>* { margin: 0 } svg { display: block; width: ${size}px; height: ${size}px }</style>${svg}`)
    await page.screenshot({ path: file(name), omitBackground: true })
}

await Promise.all([converter(), extension(), vscode(), raycast(), mcp(), askFirst(), icon('icon-240.png', 240), icon('icon-512.png', 512)])
await browser.close()
