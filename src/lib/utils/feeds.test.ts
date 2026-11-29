import { describe, expect, test } from 'vite-plus/test';

import type { PostMeta } from '@/lib/content/types';
import { siteConfig } from '@/site.config';

import { buildRssFeed, buildSitemap, escapeXml } from './feeds';

const post: PostMeta = {
  categories: [],
  draft: false,
  publishedAt: '2024-01-31',
  readingTime: 3,
  slug: 'hello-world',
  summary: 'Tables & <code>',
  tags: ['Chakra UI'],
  title: 'Hello "world"',
  wordCount: 500,
};

describe('escapeXml', () => {
  test('escapes XML special characters', () => {
    expect(escapeXml(`<a href="x">Tom & Jerry's</a>`)).toBe(
      '&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&apos;s&lt;/a&gt;'
    );
  });
});

describe('buildRssFeed', () => {
  const feed = buildRssFeed([post], siteConfig);

  test('lists each post with an absolute link and escaped text', () => {
    expect(feed).toContain(`<link>${siteConfig.url}/blog/hello-world</link>`);
    expect(feed).toContain('<title>Hello &quot;world&quot;</title>');
    expect(feed).toContain(
      '<description>Tables &amp; &lt;code&gt;</description>'
    );
    expect(feed).toContain('<category>Chakra UI</category>');
    expect(feed).toContain('<pubDate>Wed, 31 Jan 2024 00:00:00 GMT</pubDate>');
  });

  test('is valid without posts', () => {
    const empty = buildRssFeed([], siteConfig);
    expect(empty).not.toContain('<item>');
    expect(empty).not.toContain('lastBuildDate');
  });
});

describe('buildSitemap', () => {
  test('writes absolute locations and day-precision lastmod', () => {
    const sitemap = buildSitemap([
      { path: '/' },
      { lastModified: '2024-01-31', path: '/blog/hello-world' },
    ]);
    expect(sitemap).toContain(`<loc>${siteConfig.url}</loc>`);
    expect(sitemap).toContain(`<loc>${siteConfig.url}/blog/hello-world</loc>`);
    expect(sitemap).toContain('<lastmod>2024-01-31</lastmod>');
  });
});
