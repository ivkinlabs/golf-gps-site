import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { SITEMAP_PATHS, robotsTxt, sitemapXml } from './sitemap';

const PAGES_DIR = fileURLToPath(new URL('../pages/', import.meta.url));
const NOT_A_PAGE = new Set(['404']);
const SITE = new URL('https://golfgps.ai');

function pagePaths(): string[] {
  return readdirSync(PAGES_DIR)
    .filter((file) => file.endsWith('.astro'))
    .map((file) => file.replace(/\.astro$/, ''))
    .filter((name) => !NOT_A_PAGE.has(name))
    .map((name) => (name === 'index' ? '/' : `/${name}/`))
    .sort();
}

describe('sitemap', () => {
  it('lists every page the site builds, and nothing else', () => {
    expect([...SITEMAP_PATHS].sort()).toEqual(pagePaths());
  });

  it('writes absolute golfgps.ai URLs', () => {
    expect(sitemapXml(SITE)).toContain('<url><loc>https://golfgps.ai/terms-of-service/</loc></url>');
    expect(sitemapXml(SITE)).toContain('<url><loc>https://golfgps.ai/</loc></url>');
  });
});

describe('robots.txt', () => {
  it('allows every crawler and points at the sitemap', () => {
    expect(robotsTxt(SITE)).toBe('User-agent: *\nAllow: /\n\nSitemap: https://golfgps.ai/sitemap.xml\n');
  });
});
