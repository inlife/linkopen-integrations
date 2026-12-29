// For sites that use unified, Astro's processor before version 7
import { unified } from '@astrojs/markdown-remark'
import mdx from '@astrojs/mdx'
import { defineConfig } from 'astro/config'
import remarkLinkopen from 'remark-linkopen'

export default defineConfig({
    integrations: [mdx()],
    markdown: {
        processor: unified({ remarkPlugins: [[remarkLinkopen, { bare: true }]] }),
    },
})
