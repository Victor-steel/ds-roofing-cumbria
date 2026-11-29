/**
 * sitemap.xml, built automatically from the pages in src/pages.
 * New pages are picked up on the next build. Pages listed in EXCLUDE are left out.
 */
import type { APIRoute } from 'astro';

const EXCLUDE = ['./404.astro', './thank-you.astro'];

const pageFiles = Object.keys(import.meta.glob('./**/*.astro')).filter(
  (file) => !EXCLUDE.includes(file),
);

function toPath(file: string): string {
  let path = file.replace(/^\./, '').replace(/\.astro$/, '');
  path = path.replace(/\/index$/, '/');
  if (!path.endsWith('/')) path += '/';
  return path;
}

export const GET: APIRoute = ({ site }) => {
  const basePrefix = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const origin = site ?? new URL('https://dsroofingcumbria.co.uk');
  const urls = pageFiles
    .map((file) => {
      const pagePath = toPath(file);
      const joinedPath = `${basePrefix}${pagePath}`;
      return new URL(joinedPath, origin).href;
    })
    .sort((a, b) => a.length - b.length || a.localeCompare(b));

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
