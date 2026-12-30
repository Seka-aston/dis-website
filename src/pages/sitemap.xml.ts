// /sitemap.xml: the public pages, for search engines. Thank-you and 404 pages are left out (they're noindex).
import type { APIRoute } from 'astro';
import { programs } from '../data/programs';

export const GET: APIRoute = ({ site }) => {
  const paths = ['/', '/programs/', ...programs.map((p) => `/programs/${p.slug}/`), '/partner/'];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
