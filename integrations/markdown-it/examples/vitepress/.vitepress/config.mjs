import linkopen from 'markdown-it-linkopen'
import { defineConfig } from 'vitepress'

export default defineConfig({
    title: 'LinkOpen example',
    markdown: {
        config: md => md.use(linkopen, { bare: true }),
    },
})
