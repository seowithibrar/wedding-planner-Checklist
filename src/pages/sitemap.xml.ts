import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import checklistsData from '../data/categorized-checklists.json';

const siteUrl = 'https://www.weddingplanningchecklists.org';

// English pages are picked up automatically: fixed .astro pages, checklists and blog posts.
const staticPaths = Object.keys(import.meta.glob('./**/*.astro'))
  .filter((file) => !file.includes('[') && !file.endsWith('404.astro'))
  .map((file) => file.slice(1).replace(/\.astro$/, '').replace(/\/index$/, ''));

function urlNode(loc: string, priority: string, lastmod?: string): string {
  return `  <url>
    <loc>${loc}</loc>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}
  </url>`;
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
    const lastmod = lastmods.get(path);
    urlNodes.push(urlNode(`${siteUrl}${path || '/'}`, path ? '0.8' : '1.0', lastmod));
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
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
