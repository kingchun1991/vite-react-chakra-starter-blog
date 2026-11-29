import { createFileRoute } from '@tanstack/react-router';

import { allPosts } from '@/lib/content/posts';
import { buildRssFeed } from '@/lib/utils/feeds';
import { siteConfig } from '@/site.config';

// Prerendered to dist/client/rss.xml at build time (see vite.config.ts).
export const Route = createFileRoute('/rss.xml')({
  server: {
    handlers: {
      GET: () =>
        new Response(buildRssFeed(allPosts, siteConfig), {
          headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
        }),
    },
  },
});
