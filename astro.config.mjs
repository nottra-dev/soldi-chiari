// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://soldi-chiari.pages.dev',
  output: 'static',
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      customPages: [
        'https://soldi-chiari.pages.dev/calcolatori/bolletta/',
        'https://soldi-chiari.pages.dev/calcolatori/isee/',
        'https://soldi-chiari.pages.dev/trucchi/autolettura-luce-gas/',
      ],
    }),
  ],
});
