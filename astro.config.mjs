// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  // Canonical origin. Drives absolute URLs for the canonical link and the
  // Open Graph / Twitter card metadata in src/layouts/Layout.astro.
  site: 'https://cadeloar.com',
  output: 'server',
  adapter: vercel({
    webAnalytics: { enabled: true },
  }),
});
