// Draws the store screenshots, 1280 × 800 and full bleed, as all three stores take them:
// npm run screenshots. The popup in them is the built one, running in Chrome; the
// right-click menu is drawn, since it belongs to the system.
import { readFileSync } from 'node:fs'
import puppeteer from 'puppeteer-core'

const dist = new URL('../dist/chrome/', import.meta.url)
const inline = (file, type) => `data:${type};base64,${readFileSync(new URL(file, dist)).toString('base64')}`
const NOTE = 'obsidian://open?vault=Work&file=Meeting%20notes'
const PLAN = 'obsidian://open?vault=Work&file=Plans'

const browser = await puppeteer.launch({ channel: 'chrome', pipe: true, enableExtensions: [dist.pathname] })
const worker = await browser.waitForTarget(t => t.type() === 'service_worker' && t.url().endsWith('/background.js'))

async function popup({ url, scheme = 'light', click }) {
    const page = await browser.newPage()
    await page.setViewport({ width: 372, height: 398, deviceScaleFactor: 3 })
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: scheme }])
    await page.goto(worker.url().replace('background.js', `popup.html?${new URLSearchParams({ url })}`))
    await page.click(click)
    await page.evaluate(() => document.activeElement.blur())
    const image = await page.screenshot({ encoding: 'base64' })
    await page.close()
    return `<img class="popup" src="data:image/png;base64,${image}" alt="">`
}

const page = (title, text, picture) => `<!doctype html><meta charset="utf-8"><style>
    @font-face { font-family: Geist; src: url(${inline('fonts/geist.woff2', 'font/woff2')}); font-weight: 100 900; }
    @font-face { font-family: 'Geist Mono'; src: url(${inline('fonts/geist-mono.woff2', 'font/woff2')}); font-weight: 100 900; }
    * { box-sizing: border-box; margin: 0; }
    body { width: 1280px; height: 800px; overflow: hidden; background: radial-gradient(120% 80% at 50% 0, #e5e2db, #cfcbc3); color: #1c1d1f; font: 24px/1.45 Geist; -webkit-font-smoothing: antialiased; }
    .words { position: absolute; left: 72px; top: 0; bottom: 0; width: 440px; display: flex; flex-direction: column; justify-content: center; gap: 22px; }
    h1 { font-size: 56px; font-weight: 500; line-height: 1.05; letter-spacing: -.04em; }
    p { color: #45474b; }
    .popup { position: absolute; right: 84px; top: 82px; width: 594px; border-radius: 18px; box-shadow: 0 40px 70px -30px rgb(70 58 36 / .6), 0 10px 30px rgb(70 58 36 / .25), 0 0 0 1px rgb(0 0 0 / .1); }
    .doc { position: absolute; right: -40px; top: 150px; width: 720px; height: 800px; padding: 52px 56px; border-radius: 16px; background: #fbfaf6; box-shadow: 0 40px 70px -30px rgb(70 58 36 / .5), 0 0 0 1px rgb(0 0 0 / .08); font-size: 23px; }
    .doc small { color: #75736d; font-size: 19px; }
    .doc h2 { margin: 4px 0 34px; font-size: 36px; font-weight: 600; letter-spacing: -.03em; }
    .doc mark { background: #ffd9a0; color: inherit; font: 21px 'Geist Mono'; }
    .menu { position: absolute; right: 96px; top: 366px; width: 430px; padding: 8px; border-radius: 12px; background: #fff; box-shadow: 0 24px 50px rgb(40 34 20 / .3), 0 0 0 1px rgb(0 0 0 / .12); font-size: 21px; }
    .menu div { display: flex; align-items: center; gap: 12px; padding: 9px 14px; border-radius: 8px; }
    .menu .on { background: #1c1d1f; color: #fff; }
    .menu img { width: 26px; }
    .menu hr { margin: 7px 14px; border: 0; border-top: 1px solid #e4e2dc; }
</style><div class="words"><h1>${title}</h1><p>${text}</p></div>${picture}`

const SHOTS = {
    '1-menu': page('Right-click<br>an app link', 'Copy it as an https link that stays clickable in Notion, GitHub and email.', `
        <div class="doc"><small>Team space / Weekly sync</small><h2>Weekly sync, 14 November</h2>Notes: <mark>${PLAN.replace('&', '&amp;')}</mark></div>
        <div class="menu"><div>Copy</div><div class="on"><img src="${inline('icons/icon-48.png', 'image/png')}" alt="">Copy as LinkOpen link</div><hr><div>Print…</div></div>`),
    '2-popup': page('Or paste one in the popup', 'The https link is ready as you type. Press Enter to copy it.', await popup({ url: NOTE, click: 'button' })),
    '3-ask-first': page('Open right away, or ask first', 'You choose what happens when someone clicks. Links are made on your computer and nothing is sent anywhere.', await popup({ url: 'slack://channel?team=T0001&id=C0001', scheme: 'dark', click: '[value=manual]' })),
}

await Promise.all(Object.entries(SHOTS).map(async ([name, html]) => {
    const tab = await browser.newPage()
    await tab.setViewport({ width: 1280, height: 800 })
    await tab.setContent(html)
    await tab.evaluate(() => document.fonts.ready)
    await tab.screenshot({ path: new URL(`screenshots/${name}.png`, import.meta.url).pathname })
}))
await browser.close()
