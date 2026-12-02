import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zzxavier.github.io',
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', zh: 'zh-CN' },
      },
    }),
  ],
  redirects: {
    '/about/': '/',
    '/resume/': '/cv/',
    '/cv-json/': '/cv/',
    '/resume-json/': '/cv/',
  },
});
