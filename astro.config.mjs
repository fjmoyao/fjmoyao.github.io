import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://fjmoyao.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
