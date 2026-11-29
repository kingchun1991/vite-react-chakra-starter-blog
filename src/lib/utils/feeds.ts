import type { PostMeta } from '@/lib/content/types';
import { toIsoDate } from '@/lib/utils/format-date';
import { absoluteUrl } from '@/lib/utils/seo';
import type { SiteConfig } from '@/site.config';

const XML_ESCAPES: Record<string, string> = {
  "'": '&apos;',
  '"': '&quot;',
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
};
const XML_SPECIAL_CHARACTERS_REGEX = /["&'<>]/gu;

export const escapeXml = (value: string) =>
  value.replace(
    XML_SPECIAL_CHARACTERS_REGEX,
    (character) => XML_ESCAPES[character] ?? character
  );

const toRfc822 = (value: string) => new Date(value).toUTCString();

/** RSS 2.0 feed of `posts` (newest first). */
export const buildRssFeed = (posts: Array<PostMeta>, site: SiteConfig) => {
  const items = posts.map((post) => {
    const url = absoluteUrl(`/blog/${post.slug}`);
    const categories = post.tags
      .map((tag) => `      <category>${escapeXml(tag)}</category>`)
      .join('\n');
    return [
      '    <item>',
      `      <title>${escapeXml(post.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <description>${escapeXml(post.summary)}</description>`,
      `      <pubDate>${toRfc822(post.publishedAt)}</pubDate>`,
      ...(categories ? [categories] : []),
      '    </item>',
    ].join('\n');
  });
  const lastBuildDate = posts[0]
    ? `\n    <lastBuildDate>${toRfc822(posts[0].modifiedAt ?? posts[0].publishedAt)}</lastBuildDate>`
    : '';

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.title)}</title>
    <link>${site.url}</link>
    <description>${escapeXml(site.description)}</description>
    <language>${site.language}</language>${lastBuildDate}
    <atom:link href="${absoluteUrl('/rss.xml')}" rel="self" type="application/rss+xml"/>
${items.join('\n')}
  </channel>
</rss>
`;
};

export type SitemapEntry = {
  lastModified?: string;
  path: string;
};

export const buildSitemap = (entries: Array<SitemapEntry>) => {
  const urls = entries.map(({ lastModified, path }) => {
    const lastmod = lastModified
      ? `\n    <lastmod>${toIsoDate(lastModified).slice(0, 10)}</lastmod>`
      : '';
    return `  <url>\n    <loc>${escapeXml(absoluteUrl(path))}</loc>${lastmod}\n  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
};
