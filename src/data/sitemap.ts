export const SITEMAP_PATHS: readonly string[] = ['/', '/privacy-policy/', '/support/', '/terms-of-service/'];

export function sitemapXml(site: URL): string {
  const urls = SITEMAP_PATHS.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function robotsTxt(site: URL): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`;
}
