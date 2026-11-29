import type { APIRoute } from 'astro';
import { getRecherches } from '../utils/recherches';

export const GET: APIRoute = async ({ site }) => {
  const fixed = ['/', '/bibliotheque/', '/campagnes/', '/donnees/', '/a-propos/'];
  const items = await getRecherches();
  const urls = [
    ...fixed.map((p) => ({ loc: new URL(p, site).href })),
    ...items.map((r) => ({ loc: new URL(`/r/${r.id}/`, site).href, lastmod: r.data.date.toISOString().slice(0, 10) })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u.loc}</loc>${'lastmod' in u ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
