// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Public URL, used for canonical and Open Graph URLs. Set SITE_URL once the client's domain is live;
// on Vercel it falls back to the project's production URL automatically.
const site =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://www.example.com');

export default defineConfig({
  site,
  vite: { plugins: [tailwindcss()] },
});
