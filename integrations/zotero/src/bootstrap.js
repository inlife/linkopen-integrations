import { itemLink } from './item-link.js'

const copyLinks = items => Zotero.Utilities.Internal.copyTextToClipboard(
    items.map(item => itemLink(Zotero.API.getLibraryPrefix(item.libraryID), item.key)).join('\n')
)

export function startup({ id }) {
    // Zotero removes the menu itself when the plugin is turned off
    Zotero.MenuManager.registerMenu({
        menuID: 'linkopen-copy',
        pluginID: id,
        target: 'main/library/item',
        menus: [{
            menuType: 'menuitem',
            onShowing: (event, { items, menuElem, setVisible }) => {
                menuElem.setAttribute('label', items.length > 1 ? 'Copy LinkOpen Links' : 'Copy LinkOpen Link')
                // Items in a feed have no select link
                setVisible(items.length > 0 && !items.some(item => item.isFeedItem))
            },
            onCommand: (event, { items }) => copyLinks(items),
        }],
    })
}

// Zotero logs an error when one of these is missing
export function install() {}
export function shutdown() {}
export function uninstall() {}
export function onMainWindowLoad() {}
export function onMainWindowUnload() {}
