import type { INodeType, INodeTypeDescription } from 'n8n-workflow'
import { NodeConnectionTypes } from 'n8n-workflow'

// Declarative node: both operations are one GET to the LinkOpen API
// (https://linkopen.app/integrations), which answers { link, url, mode }.
// n8n's own request engine sends it, so the package has no runtime dependencies.
const request = {
    method: 'GET' as const,
    url: '/link',
    qs: { format: 'json' },
}

export class LinkOpen implements INodeType {
    description: INodeTypeDescription = {
        displayName: 'LinkOpen',
        name: 'linkOpen',
        // The icon has its own dark tile, so one file suits both themes
        icon: { light: 'file:linkopen.svg', dark: 'file:linkopen.svg' },
        group: ['transform'],
        version: 1,
        subtitle: '={{$parameter["operation"] === "decode" ? "Decode link" : "Make link"}}',
        description: 'Turn app links such as obsidian:// into https links that stay clickable',
        defaults: {
            name: 'LinkOpen',
        },
        usableAsTool: true,
        inputs: [NodeConnectionTypes.Main],
        outputs: [NodeConnectionTypes.Main],
        requestDefaults: {
            baseURL: 'https://linkopen.app/api',
            headers: {
                Accept: 'application/json',
            },
        },
        properties: [
            {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                options: [
                    {
                        name: 'Decode Link',
                        value: 'decode',
                        action: 'Decode a link',
                        description: 'Find the app link inside a LinkOpen link',
                        routing: { request },
                    },
                    {
                        name: 'Make Link',
                        value: 'make',
                        action: 'Make a link',
                        description: 'Turn an app link into an https link that stays clickable',
                        routing: { request },
                    },
                ],
                default: 'make',
            },
            {
                displayName: 'App Link',
                name: 'url',
                type: 'string',
                required: true,
                default: '',
                placeholder: 'e.g. obsidian://open?vault=Notes&file=Inbox',
                description: 'The link to share. It must start with a scheme, like obsidian:.',
                displayOptions: { show: { operation: ['make'] } },
                routing: { send: { type: 'query', property: 'url' } },
            },
            {
                displayName: 'Mode',
                name: 'mode',
                type: 'options',
                options: [
                    {
                        name: 'Auto',
                        value: 'auto',
                        description: 'Open the app as soon as the link is clicked',
                    },
                    {
                        name: 'Manual',
                        value: 'manual',
                        description: 'Show a page with an Open link button first',
                    },
                ],
                default: 'auto',
                description: 'Links to websites (http, https) always come back as manual',
                displayOptions: { show: { operation: ['make'] } },
                routing: { send: { type: 'query', property: 'mode' } },
            },
            {
                displayName: 'LinkOpen Link',
                name: 'link',
                type: 'string',
                required: true,
                default: '',
                placeholder: 'e.g. https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA',
                description: 'A link that starts with https://linkopen.app/',
                displayOptions: { show: { operation: ['decode'] } },
                routing: { send: { type: 'query', property: 'link' } },
            },
        ],
    }
}
