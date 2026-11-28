// @ts-check
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  build: {
    inlineStylesheets: 'always'
  },
  vite: {
    plugins: [tailwindcss()],
  },
  site: 'https://davidxie.site',
  base: '/',
  trailingSlash: 'always',
  redirects: {
    '/blog/': '/posts/',
    '/blog/2025/dsm/': '/posts/2025-04-11-dsm/',
    '/blog/2025/gtr-bench/': '/posts/2025-10-09-gtr-bench/',
    '/blog/2025/imaginarium/': '/posts/2025-10-17-imaginarium/',
  },
  integrations: [sitemap()],
});
