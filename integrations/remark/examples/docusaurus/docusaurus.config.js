import remarkLinkopen from 'remark-linkopen'

export default {
    title: 'LinkOpen example',
    url: 'https://example.com',
    baseUrl: '/',
    presets: [
        ['classic', {
            blog: false,
            docs: {
                routeBasePath: '/',
                remarkPlugins: [[remarkLinkopen, { bare: true }]],
            },
        }],
    ],
}
