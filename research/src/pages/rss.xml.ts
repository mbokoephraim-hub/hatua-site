import type { APIRoute } from 'astro';
import { KIND_INFO, SITE_NAME, getRecherches } from '../utils/recherches';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site }) => {
  const items = (await getRecherches()).slice(0, 30);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>\n<title>${esc(SITE_NAME)}</title>\n<link>${site!.href}</link>\n<description>Études, campagnes, revues, rapports et données de HATUA Foundation</description>\n<language>fr</language>\n${items
    .map((r) => `<item><title>${esc(r.data.title)}</title><link>${new URL(`/r/${r.id}/`, site).href}</link><guid>${new URL(`/r/${r.id}/`, site).href}</guid><pubDate>${r.data.date.toUTCString()}</pubDate><category>${esc(KIND_INFO[r.data.kind].label)}</category><description>${esc(r.data.summary)}</description></item>`)
    .join('\n')}\n</channel></rss>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
