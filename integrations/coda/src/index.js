import * as sdk from '@superhuman/plugins-sdk'
import { makeLink } from 'linkopen'

export const connector = sdk.newConnector()

connector.addFormula({
    name: 'LinkOpen',
    description: 'Turn an app link, such as obsidian:// or slack://, into an https link you can click anywhere.',
    parameters: [
        sdk.makeParameter({
            type: sdk.ParameterType.String,
            name: 'url',
            description: 'The app link, such as "obsidian://open?vault=Notes&file=Inbox".',
        }),
    ],
    examples: [{ params: ['slack://open'], result: 'https://linkopen.app/1/slack%3A%2F%2Fopen' }],
    resultType: sdk.ValueType.String,
    // Every LinkOpen page has the same preview title, so show the link itself
    schema: sdk.makeSchema({
        type: sdk.ValueType.String,
        codaType: sdk.ValueHintType.Url,
        display: sdk.LinkDisplayType.Url,
    }),
    execute([url]) {
        const appLink = url.trim()
        if (!appLink) return ''
        try {
            return makeLink(appLink)
        } catch (error) {
            throw new sdk.UserVisibleError(error.message)
        }
    },
})

connector.addColumnFormat({
    name: 'App Link',
    instructions: 'Paste app links, such as obsidian:// or slack://, into this column. Each one shows as an https link you can click.',
    formulaName: 'LinkOpen',
})
