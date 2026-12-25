// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://faycalrafa.github.io',
  output: 'static',
  integrations: [
    react(),
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr', ar: 'ar' } } }),
  ],
  vite: { plugins: [/** @type {any} */ (tailwindcss())] },
  build: { format: 'directory' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Addresses of the previous site that people may have saved.
  redirects: {
    '/career': '/cv/',
    '/projects/kbari-auto': '/projects/kabri-auto/',
    '/projects/startingpack': '/projects/',
  },
});
