// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Adresse publique du sous-domaine (sitemap, Open Graph, adresses canoniques).
const SITE_URL = process.env.SITE_URL || 'https://research.hatuafoundation.org';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'ignore',
  vite: { plugins: [tailwindcss()] },
});
