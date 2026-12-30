// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Public URL, used for canonical and Open Graph URLs, and the sitemap. SITE_URL overrides it.
const site = process.env.SITE_URL ?? 'https://www.thedishub.com';

export default defineConfig({
  site,
  vite: { plugins: [tailwindcss()] },
});
