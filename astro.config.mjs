// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://vyfoo.com',
  // Canonical URLs have no trailing slash. Pages are built as directories (dist/x/index.html), and vercel.json
  // ("trailingSlash": false) redirects any /x/ request to /x so only one variant can be indexed.
  trailingSlash: 'never',
  integrations: [
    sitemap({
      // Only canonical, indexable URLs belong in the sitemap. /contact/sales is a
      // redirect stub (noindex, canonical -> /contact/enterprise); /404 is an error page.
      filter: (page) => !/\/(contact\/sales|404)\/?$/.test(page),
    }),
  ],
  build: {
    format: 'directory',
  },
});
