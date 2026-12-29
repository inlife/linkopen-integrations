import { satteri } from '@astrojs/markdown-satteri'
import mdx from '@astrojs/mdx'
import { defineConfig } from 'astro/config'
import linkopen from 'remark-linkopen/satteri'

export default defineConfig({
    integrations: [mdx()],
    markdown: {
        processor: satteri({ mdastPlugins: [linkopen({ bare: true })] }),
    },
})
