import type { APIRoute } from 'astro';
import { blogPosts } from '../data/blog.ts';

const SITE = 'https://itmaity.info';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const prerender = true;

export const GET: APIRoute = () => {
  const posts = [...blogPosts].sort(
    (a, b) => new Date(b.published).getTime() - new Date(a.published).getTime(),
  );

  const items = posts
    .map(
      (post) => `    <item>
      <title>${escapeXml(post.h1)}</title>
      <link>${SITE}/blog/${post.slug}/</link>
      <guid isPermaLink="true">${SITE}/blog/${post.slug}/</guid>
      <description>${escapeXml(post.description)}</description>
      <pubDate>${new Date(post.published).toUTCString()}</pubDate>
    </item>`,
    )
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>ITMAITY guides</title>
    <link>${SITE}/blog/</link>
    <description>Practical CCTV, networking, hardware and software guides from Raiganj.</description>
    <language>en-in</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
