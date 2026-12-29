// Loads dist/chrome unpacked into Chrome with a throwaway profile and uses it: the
// context menu's listener, the popup and the clipboard. Chrome's own menu can't be
// clicked from here, so the listener gets the click's data directly.
import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import data from 'linkopen/vectors.json' with { type: 'json' }
import puppeteer from 'puppeteer-core'

let browser, worker, page

before(async () => {
    browser = await puppeteer.launch({
        channel: 'chrome',
        pipe: true,
        enableExtensions: [new URL('../dist/chrome', import.meta.url).pathname],
    })
    const target = await browser.waitForTarget(t => t.type() === 'service_worker' && t.url().endsWith('/background.js'))
    worker = await target.worker()
    page = await browser.newPage()
})

after(() => browser?.close())

const openPopup = () => page.goto(worker.url().replace('background.js', 'popup.html'))

const clipboard = async () => {
    await page.bringToFront()
    await page.evaluate(() => {
        document.body.insertAdjacentHTML('beforeend', '<textarea id="paste"></textarea>')
        document.querySelector('#paste').focus()
    })
    await page.keyboard.press('v', { commands: ['Paste'] })
    return page.$eval('#paste', area => { const text = area.value; area.remove(); return text })
}

// The menu's click on a link or on selected text
const click = info => worker.evaluate(info => browser.contextMenus.onClicked.dispatch({ menuItemId: 'copy', ...info }, {}), info)

test('asks only for the menu and the clipboard', async () => {
    const { permissions, origins } = await worker.evaluate(() => browser.permissions.getAll())
    assert.deepEqual(permissions.sort(), ['clipboardWrite', 'contextMenus'])
    assert.deepEqual(origins, [])
})

test('adds its item to the menu', async () => {
    // update() fails for an item that isn't there
    await worker.evaluate(() => browser.contextMenus.update('copy', { title: 'Copy as LinkOpen link' }))
})

test('popup makes, switches and copies the link', async () => {
    const [{ url, auto, manual }] = data.vectors
    await openPopup()
    await page.type('#url', url)
    assert.equal(await page.$eval('#link', el => el.textContent), auto)
    await page.click('[value=manual]')
    assert.equal(await page.$eval('#link', el => el.textContent), manual)
    await page.focus('#url')
    await page.keyboard.press('Enter')
    await page.waitForFunction(() => document.querySelector('button').textContent === 'Copied')
    assert.equal(await clipboard(), manual)
})

test('menu copies a link and a selected app link', async () => {
    const [{ url, auto }, second] = data.vectors
    await openPopup()
    await click({ linkUrl: url, selectionText: 'something else' })
    await worker.evaluate(() => new Promise(resolve => setTimeout(resolve, 300)))
    assert.equal(await worker.evaluate(() => browser.action.getBadgeText({})), '✓')
    assert.equal(await clipboard(), auto)
    await click({ selectionText: ` ${second.url} ` })
    await worker.evaluate(() => new Promise(resolve => setTimeout(resolve, 300)))
    assert.equal(await clipboard(), second.auto)
})

test('menu opens the popup with text it can’t use, and says why', async () => {
    await click({ selectionText: 'Notes: buy milk' })
    const target = await browser.waitForTarget(t => t.url().includes('/popup.html?url='), { timeout: 5000 })
    const popup = await target.asPage()
    assert.equal(await popup.$eval('#url', field => field.value), 'Notes: buy milk')
    assert.match(await popup.$eval('#message', el => el.textContent), /^Start with the app’s scheme/)
    // The toolbar button opens an empty popup again
    assert.match(await worker.evaluate(() => browser.action.getPopup({})), /\/popup\.html$/)
})
