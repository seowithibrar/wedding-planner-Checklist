import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import checklistsData from '../data/categorized-checklists.json';
import { NON_DEFAULT_LANGUAGES } from '../i18n/config';

const siteUrl = 'https://www.weddingplanningchecklists.org';
const allLanguages: readonly string[] = NON_DEFAULT_LANGUAGES;

// English pages are picked up automatically: fixed .astro pages, checklists and blog posts.
const staticPaths = Object.keys(import.meta.glob('./**/*.astro'))
  .filter((file) => !file.includes('[') && !file.endsWith('404.astro'))
  .map((file) => file.slice(1).replace(/\.astro$/, '').replace(/\/index$/, ''));

// Translated URLs are listed only where the page text is really translated.
// Add a path here once its translation is finished.
const translated: Record<string, readonly string[]> = Object.fromEntries(
  [
    '',
    '/about-us',
    '/contact',
    '/blog/20-tips-for-your-wedding-planning-checklist',
    '/checklists/indian-wedding-checklist',
    '/checklists/pakistani-wedding-checklist',
    '/checklists/wedding-budget-calculator-10k',
    '/checklists/wedding-budget-calculator-20k',
    '/checklists/wedding-budget-calculator-30k',
    '/checklists/wedding-budget-calculator-50k',
    '/tools/guest-list-manager',
    '/tools/timeline-generator',
    '/tools/wedding-checklist-generator',
    '/tools/wedding-countdown',
    '/tools/wedding-planning-calendar',
    '/tools/wedding-planning-dashboard',
    '/tools/wedding-planning-timeline',
  ].map((path) => [path, allLanguages]),
);
translated['/tools/budget-calculator'] = ['ur', 'hi', 'es', 'fr'];

function urlNode(loc: string, priority: string, alternates: string, lastmod?: string): string {
  return `  <url>
    <loc>${loc}</loc>${alternates}
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}
  </url>`;
}

function alternatesXml(path: string): string {
  const languages = translated[path];
  if (!languages) return '';
  const enUrl = `${siteUrl}${path || '/'}`;
  return [
    ['en', enUrl],
    ...languages.map((lang) => [lang, `${siteUrl}/${lang}${path}`]),
    ['x-default', enUrl],
  ]
    .map(([lang, href]) => `\n    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`)
    .join('');
}

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const lastmods = new Map<string, string | undefined>(staticPaths.map((path) => [path, undefined]));

  for (const post of posts) {
    const slug = post.data.slug || post.id.replace(/\.(md|mdx)$/, '');
    const date = post.data.dateModified || post.data.pubDate?.toISOString();
    lastmods.set(`/blog/${slug}`, date?.slice(0, 10));
  }

  for (const item of checklistsData.checklists) {
    lastmods.set(`/checklists/${item.slug}`, undefined);
  }

  const urlNodes: string[] = [];
  for (const path of [...lastmods.keys()].sort()) {
    const alternates = alternatesXml(path);
    const lastmod = lastmods.get(path);
    urlNodes.push(urlNode(`${siteUrl}${path || '/'}`, path ? '0.8' : '1.0', alternates, lastmod));
    for (const lang of translated[path] ?? []) {
      urlNodes.push(urlNode(`${siteUrl}/${lang}${path}`, '0.7', alternates, lastmod));
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlNodes.join('\n')}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400'
    }
  });
};
