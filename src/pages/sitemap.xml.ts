import type { APIRoute } from 'astro';
import { sitemapXml } from '../data/sitemap';

export const GET: APIRoute = ({ site }) => {
  if (site === undefined) throw new Error('astro.config.mjs must set site for the sitemap');
  return new Response(sitemapXml(site), { headers: { 'Content-Type': 'application/xml' } });
};
