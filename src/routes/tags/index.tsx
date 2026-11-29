import { createFileRoute } from '@tanstack/react-router';

import TagsPage from '@/lib/pages/tags';
import { buildSeo } from '@/lib/utils/seo';

export const Route = createFileRoute('/tags/')({
  component: TagsPage,
  head: () =>
    buildSeo({
      description: 'Browse posts by topic.',
      path: '/tags',
      title: 'Tags',
    }),
});
