import { createFileRoute } from '@tanstack/react-router';

import { allPosts, allTags } from '@/lib/content/posts';
import type { SitemapEntry } from '@/lib/utils/feeds';
import { buildSitemap } from '@/lib/utils/feeds';
import { getPageCount } from '@/lib/utils/pagination';
import { siteConfig } from '@/site.config';

const getEntries = (): Array<SitemapEntry> => {
  const pageCount = getPageCount(allPosts.length, siteConfig.postsPerPage);
  const latest = allPosts[0]?.modifiedAt ?? allPosts[0]?.publishedAt;

  return [
    { lastModified: latest, path: '/' },
    { lastModified: latest, path: '/blog' },
    ...Array.from({ length: pageCount - 1 }, (_, index) => ({
      path: `/blog/page/${index + 2}`,
    })),
    ...allPosts.map((post) => ({
      lastModified: post.modifiedAt ?? post.publishedAt,
      path: `/blog/${post.slug}`,
    })),
    { path: '/tags' },
    ...allTags.map((tag) => ({ path: `/tags/${tag.slug}` })),
    { path: '/about' },
  ];
};

// Prerendered to dist/client/sitemap.xml at build time (see vite.config.ts).
export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () =>
        new Response(buildSitemap(getEntries()), {
          headers: { 'Content-Type': 'application/xml; charset=utf-8' },
        }),
    },
  },
});
