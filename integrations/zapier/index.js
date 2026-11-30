import packageJson from './package.json' with { type: 'json' }
import zapier from 'zapier-platform-core'

// Both actions call the LinkOpen API (https://linkopen.app/integrations) and
// return its answer as is: { link, url, mode }. No auth, nothing else is sent.
const API = 'https://linkopen.app/api/link'

async function callApi(z, params) {
    const response = await z.request({
        url: API,
        params: { ...params, format: 'json' },
        skipThrowForStatus: true,
    })
    // The API explains a bad input in plain words, so show those
    if (response.status === 400 && response.data?.error) {
        throw new z.errors.Error(response.data.error, 'InvalidInput', 400)
    }
    response.throwForStatus()
    return response.data
}

const sample = {
    link: 'https://linkopen.app/s/1kAHDkPYC4KYM6PAHBJAdgIzADyA',
    url: 'obsidian://open?vault=Notes&file=Inbox',
    mode: 'auto',
}

const outputFields = [
    { key: 'link', label: 'LinkOpen Link' },
    { key: 'url', label: 'App Link' },
    { key: 'mode', label: 'Mode' },
]

const makeLink = {
    key: 'make_link',
    noun: 'Link',
    display: {
        label: 'Make Link',
        description: 'Turns an app link, such as obsidian:// or slack://, into an https link that stays clickable in any app.',
    },
    operation: {
        inputFields: [
            {
                key: 'url',
                label: 'App Link',
                required: true,
                helpText: 'The link to share, such as `obsidian://open?vault=Notes&file=Inbox`. It must start with a scheme.',
            },
            {
                key: 'mode',
                label: 'Mode',
                required: true,
                default: 'auto',
                choices: { auto: 'Auto', manual: 'Manual' },
                helpText: 'Auto opens the app as soon as the link is clicked. Manual shows a page with an Open link button first. Links to websites (http, https) always come back as manual.',
            },
        ],
        perform: (z, bundle) => callApi(z, {
            url: bundle.inputData.url,
            mode: bundle.inputData.mode || 'auto',
        }),
        sample,
        outputFields,
    },
}

const decodeLink = {
    key: 'decode_link',
    noun: 'Link',
    display: {
        label: 'Decode Link',
        description: 'Finds the app link inside a LinkOpen link.',
    },
    operation: {
        inputFields: [
            {
                key: 'link',
                label: 'LinkOpen Link',
                required: true,
                helpText: 'A link that starts with `https://linkopen.app/`.',
            },
        ],
        perform: (z, bundle) => callApi(z, { link: bundle.inputData.link }),
        sample,
        outputFields,
    },
}

export default {
    version: packageJson.version,
    platformVersion: zapier.version,
    creates: {
        [makeLink.key]: makeLink,
        [decodeLink.key]: decodeLink,
    },
}
