import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { HELP_LINKS, NAV_LINKS } from './navigation';
import { jsonLdScript, softwareApplicationLd } from './structuredData';
import {
  APP_NAME,
  BRAND_HOME_URL,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_PATH,
  OG_IMAGE_WIDTH,
  OPERATOR,
  SMART_APP_BANNER,
  STORE_BADGE_PATH,
  SUPPORT_EMAIL,
  canonicalUrl,
} from './site';

const ROOT = join(import.meta.dirname, '../..');

function publicFile(urlPath: string): string {
  return join(ROOT, 'public', urlPath.replace(/^\//, ''));
}

function pngSize(path: string): { width: number; height: number } {
  const bytes = readFileSync(path);
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

describe('site identity', () => {
  it('names the operator, the app, and a real support address', () => {
    expect(OPERATOR).toBe('Ivkin Labs LLC');
    expect(APP_NAME).toBe('SundayStroke GPS & Scorecard');
    expect(SUPPORT_EMAIL).toBe('a@ivkin.dev');
    expect(BRAND_HOME_URL).toBe('https://sundaystroke.com');
    expect(SMART_APP_BANNER).toBe('app-id=6762449303');
  });

  it('links support from the nav and the footer, and does not link reviews', () => {
    expect(NAV_LINKS.map((link) => link.href)).toContain('/support/');
    expect(HELP_LINKS.map((link) => link.href)).toEqual([
      '/support/',
      '/privacy-policy/',
      '/terms-of-service/',
    ]);
    const hrefs = [...NAV_LINKS, ...HELP_LINKS].map((link) => link.href);
    expect(hrefs.some((href) => href.includes('testimonial'))).toBe(false);
  });

  it('ships the official badge and a 1200 by 630 social image', () => {
    expect(existsSync(publicFile(STORE_BADGE_PATH))).toBe(true);
    expect(pngSize(publicFile(OG_IMAGE_PATH))).toEqual({
      width: OG_IMAGE_WIDTH,
      height: OG_IMAGE_HEIGHT,
    });
  });
});

describe('canonicalUrl', () => {
  it('uses the site origin and a trailing slash', () => {
    const site = new URL('https://golfgps.ai');
    expect(canonicalUrl(site, '/support')).toBe('https://golfgps.ai/support/');
    expect(canonicalUrl(site, '/')).toBe('https://golfgps.ai/');
  });
});

describe('software application structured data', () => {
  it('describes the free iOS app and does not invent a rating', () => {
    const data = softwareApplicationLd(new URL('https://golfgps.ai'));
    expect(data.name).toBe(APP_NAME);
    expect(data.offers).toEqual({ '@type': 'Offer', price: '0', priceCurrency: 'USD' });
    expect(data.author.name).toBe(OPERATOR);
    expect(JSON.stringify(data)).not.toContain('aggregateRating');
    expect(JSON.stringify(data)).not.toContain('review');
    expect(jsonLdScript(data)).toContain('"@type":"SoftwareApplication"');
  });
});

describe('legal pages', () => {
  it('does not keep the generic account and employee template', () => {
    for (const page of ['privacy-policy.astro', 'terms-of-service.astro']) {
      const source = readFileSync(join(ROOT, 'src/pages', page), 'utf8');
      expect(source).toContain('SUPPORT_EMAIL');
      expect(source).toContain('OPERATOR');
      expect(source).toContain('APP_NAME');
      expect(source).not.toMatch(/username/i);
      expect(source).not.toMatch(/employees/i);
    }
  });
});
