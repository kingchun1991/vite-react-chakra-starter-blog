import { createFileRoute } from '@tanstack/react-router';

import { allPosts } from '@/lib/content/posts';
import BlogListPage from '@/lib/pages/blog-list';
import { getPageCount, paginate } from '@/lib/utils/pagination';
import { buildSeo } from '@/lib/utils/seo';
import { siteConfig } from '@/site.config';

const DESCRIPTION = 'Every post, newest first.';

const BlogIndexRoute = () => (
  <BlogListPage
    description={DESCRIPTION}
    pagination={{
      currentPage: 1,
      totalPages: getPageCount(allPosts.length, siteConfig.postsPerPage),
    }}
    posts={paginate(allPosts, 1, siteConfig.postsPerPage)}
    title="Blog"
  />
);

export const Route = createFileRoute('/blog/')({
  component: BlogIndexRoute,
  head: () =>
    buildSeo({ description: DESCRIPTION, path: '/blog', title: 'Blog' }),
});
