import type { APIRoute } from 'astro';
import { robotsTxt } from '../data/sitemap';

export const GET: APIRoute = ({ site }) => {
  if (site === undefined) throw new Error('astro.config.mjs must set site for robots.txt');
  return new Response(robotsTxt(site), { headers: { 'Content-Type': 'text/plain' } });
};
