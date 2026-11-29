import { createFileRoute, notFound } from '@tanstack/react-router';

import { getPostsByTag, getTag } from '@/lib/content/posts';
import BlogListPage from '@/lib/pages/blog-list';
import { buildSeo } from '@/lib/utils/seo';

const describe = (count: number) =>
  `${count} ${count === 1 ? 'post' : 'posts'} tagged with this topic.`;

export const Route = createFileRoute('/tags/$tag')({
  loader: ({ params }) => {
    const tag = getTag(params.tag);
    if (!tag) {
      throw notFound();
    }
    return tag;
  },
  head: ({ loaderData: tag, params }) =>
    buildSeo({
      description: tag ? describe(tag.count) : undefined,
      path: `/tags/${params.tag}`,
      title: tag ? `#${tag.name}` : 'Tag not found',
    }),
  component: TagRoute,
});

function TagRoute() {
  const tag = Route.useLoaderData();

  return (
    <BlogListPage
      description={describe(tag.count)}
      posts={getPostsByTag(tag.slug)}
      tag={tag.slug}
      title={`#${tag.name}`}
    />
  );
}
