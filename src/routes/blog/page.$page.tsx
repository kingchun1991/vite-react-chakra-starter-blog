import { createFileRoute, notFound, redirect } from '@tanstack/react-router';

import { allPosts } from '@/lib/content/posts';
import BlogListPage from '@/lib/pages/blog-list';
import { getPageCount, paginate } from '@/lib/utils/pagination';
import { buildSeo } from '@/lib/utils/seo';
import { siteConfig } from '@/site.config';

export const Route = createFileRoute('/blog/page/$page')({
  loader: ({ params }) => {
    const currentPage = Number(params.page);
    const totalPages = getPageCount(allPosts.length, siteConfig.postsPerPage);

    if (currentPage === 1) {
      throw redirect({ to: '/blog' });
    }
    // Reject `/blog/page/02`, `/blog/page/1.5` and pages past the end.
    if (
      String(currentPage) !== params.page ||
      currentPage < 1 ||
      currentPage > totalPages
    ) {
      throw notFound();
    }
    return { currentPage, totalPages };
  },
  head: ({ params }) =>
    buildSeo({
      path: `/blog/page/${params.page}`,
      title: `Blog – page ${params.page}`,
    }),
  component: BlogPageRoute,
});

function BlogPageRoute() {
  const { currentPage, totalPages } = Route.useLoaderData();

  return (
    <BlogListPage
      description={`Page ${currentPage} of ${totalPages}.`}
      pagination={{ currentPage, totalPages }}
      posts={paginate(allPosts, currentPage, siteConfig.postsPerPage)}
      title="Blog"
    />
  );
}
