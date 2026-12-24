import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import sidenotes from './src/plugins/sidenotes.js';

export default defineConfig({
  site: 'https://lalashutosh.github.io',
  markdown: { processor: unified({ rehypePlugins: [sidenotes] }) },
});
